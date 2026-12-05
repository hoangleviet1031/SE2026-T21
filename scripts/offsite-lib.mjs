// Phần dùng chung của sao lưu ngoài máy ảo (tech-debt N9): mã hoá theo khối và gọi Azure Blob REST.
// Chỉ dùng node:crypto và fetch có sẵn, không thêm thư viện.
import { createCipheriv, createDecipheriv, createHash, randomBytes } from 'node:crypto';
import { createWriteStream } from 'node:fs';
import { open } from 'node:fs/promises';
import { Readable, Transform, Writable } from 'node:stream';
import { pipeline } from 'node:stream/promises';

// ---------------------------------------------------------------------------------------------
// Định dạng file mã hoá: "SVBK1" + 8 byte tiền tố nonce ngẫu nhiên, rồi các khung
//   [4 byte độ dài bản mã (BE)] [bản mã] [16 byte tag GCM]
// Nonce mỗi khung = tiền tố + số thứ tự khung (4 byte). AAD = 1 byte "khung cuối": cắt cụt file,
// đảo hoặc bỏ khung đều làm giải mã thất bại thay vì trả về dữ liệu thiếu.
// ---------------------------------------------------------------------------------------------
export const MAGIC = Buffer.from('SVBK1');
export const FRAME_BYTES = 1024 * 1024;
const TAG = 16;
const PREFIX = 8;

export function parseKey(text) {
  const hex = text.trim();
  if (!/^[0-9a-fA-F]{64}$/.test(hex)) throw new Error('Khoá mã hoá phải là 64 ký tự hex (32 byte)');
  return Buffer.from(hex, 'hex');
}

const nonceOf = (prefix, counter) => {
  const n = Buffer.alloc(12);
  prefix.copy(n, 0);
  n.writeUInt32BE(counter, PREFIX);
  return n;
};

/** Đọc đúng `length` byte (trừ khi hết file) tại `position`. */
async function readFull(fh, length, position) {
  const buf = Buffer.alloc(length);
  let got = 0;
  while (got < length) {
    const { bytesRead } = await fh.read(buf, got, length - got, position + got);
    if (bytesRead === 0) break;
    got += bytesRead;
  }
  return buf.subarray(0, got);
}

/** Mã hoá `src` thành `dst` theo từng khối 1 MiB, bộ nhớ không phụ thuộc cỡ file. */
export async function encryptFile(src, dst, key) {
  const prefix = randomBytes(PREFIX);
  const input = await open(src, 'r');
  async function* frames() {
    yield Buffer.concat([MAGIC, prefix]);
    try {
      let pos = 0;
      let counter = 0;
      let current = await readFull(input, FRAME_BYTES, pos);
      pos += current.length;
      for (;;) {
        // Đọc trước khối kế để biết khối hiện tại có phải khối cuối không.
        const next = current.length === FRAME_BYTES ? await readFull(input, FRAME_BYTES, pos) : Buffer.alloc(0);
        pos += next.length;
        const last = next.length === 0;
        const cipher = createCipheriv('aes-256-gcm', key, nonceOf(prefix, counter++));
        cipher.setAAD(Buffer.from([last ? 1 : 0]));
        const body = Buffer.concat([cipher.update(current), cipher.final()]);
        const head = Buffer.alloc(4);
        head.writeUInt32BE(body.length);
        yield Buffer.concat([head, body, cipher.getAuthTag()]);
        if (last) return;
        current = next;
      }
    } finally {
      await input.close();
    }
  }
  await pipeline(Readable.from(frames()), createWriteStream(dst));
}

/** Giải mã `src` ra `dst`. Sai khoá, file bị sửa hoặc cắt cụt thì ném lỗi. */
export async function decryptFile(src, dst, key) {
  const input = await open(src, 'r');
  const output = await open(dst, 'w');
  try {
    const { size } = await input.stat();
    const header = await readFull(input, MAGIC.length + PREFIX, 0);
    if (header.length < MAGIC.length + PREFIX || !header.subarray(0, MAGIC.length).equals(MAGIC)) {
      throw new Error('Không phải file sao lưu mã hoá (sai định dạng)');
    }
    const prefix = header.subarray(MAGIC.length);
    let pos = header.length;
    let counter = 0;
    let wrote = 0;
    if (pos >= size) throw new Error('File sao lưu bị cắt cụt');
    while (pos < size) {
      const head = await readFull(input, 4, pos);
      if (head.length < 4) throw new Error('File sao lưu bị cắt cụt');
      const len = head.readUInt32BE();
      if (len > FRAME_BYTES) throw new Error('File sao lưu hỏng (khung quá lớn)');
      const frame = await readFull(input, len + TAG, pos + 4);
      if (frame.length < len + TAG) throw new Error('File sao lưu bị cắt cụt');
      pos += 4 + len + TAG;
      const decipher = createDecipheriv('aes-256-gcm', key, nonceOf(prefix, counter++));
      decipher.setAAD(Buffer.from([pos >= size ? 1 : 0]));
      decipher.setAuthTag(frame.subarray(len));
      let plain;
      try {
        plain = Buffer.concat([decipher.update(frame.subarray(0, len)), decipher.final()]);
      } catch {
        // Lỗi xác thực: nêu nguyên nhân có thể có thay vì lộ chi tiết thư viện.
        throw new Error('Giải mã thất bại: sai khoá, hoặc file bị sửa/cắt cụt');
      }
      const { bytesWritten } = await output.write(plain, 0, plain.length, wrote);
      wrote += bytesWritten;
    }
  } finally {
    await input.close();
    await output.close();
  }
}

/** SHA-256 và cỡ của một file, đọc theo luồng. */
export async function hashFile(file) {
  const fh = await open(file, 'r');
  try {
    const hash = createHash('sha256');
    let size = 0;
    for (let pos = 0; ; ) {
      const buf = await readFull(fh, FRAME_BYTES, pos);
      if (buf.length === 0) break;
      hash.update(buf);
      size += buf.length;
      pos += buf.length;
    }
    return { sha256: hash.digest('hex'), size };
  } finally {
    await fh.close();
  }
}

// ---------------------------------------------------------------------------------------------
// Azure Blob REST qua URL container có SAS: https://<tài khoản>.blob.core.windows.net/<container>?<SAS>
// SAS là bí mật: không bao giờ đưa URL vào thông báo lỗi hay log.
// ---------------------------------------------------------------------------------------------
const API_VERSION = '2023-11-03';
export const BLOCK_BYTES = 4 * 1024 * 1024;

export class BlobError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}

export function createBlobClient(containerUrl, { retries = 3, retryMs = 2000 } = {}) {
  const base = new URL(containerUrl);
  if (!base.search) throw new Error('OFFSITE_CONTAINER_URL thiếu SAS token (?sv=...)');
  const basePath = base.pathname.replace(/\/$/, '');

  const urlOf = (name, params = {}) => {
    const u = new URL(base);
    if (name) u.pathname = `${basePath}/${name.split('/').map(encodeURIComponent).join('/')}`;
    for (const [k, v] of Object.entries(params)) u.searchParams.set(k, v);
    return u;
  };

  /** Thử lại khi lỗi mạng hoặc 5xx/429; 4xx khác là lỗi chắc chắn, ném ngay. */
  async function call(label, name, params, init) {
    let last;
    for (let attempt = 0; attempt <= retries; attempt++) {
      if (attempt > 0) await new Promise((r) => setTimeout(r, retryMs * 2 ** (attempt - 1)));
      let res;
      try {
        res = await fetch(urlOf(name, params), { ...init, headers: { 'x-ms-version': API_VERSION, ...init.headers } });
      } catch {
        // Lỗi mạng của fetch: không chép message vì có thể chứa URL (SAS).
        last = new BlobError(`${label} lỗi mạng`, 0);
        continue;
      }
      if (res.ok) return res;
      await res.body?.cancel();
      last = new BlobError(`${label} lỗi HTTP ${res.status}`, res.status);
      if (res.status < 500 && res.status !== 429) throw last;
    }
    throw last;
  }

  return {
    /** Tải file lên bằng các khối 4 MiB rồi chốt bằng Put Block List. Không ghi đè blob đã có. */
    async uploadFile(name, file, { sha256 } = {}) {
      const fh = await open(file, 'r');
      const ids = [];
      try {
        for (let pos = 0, i = 0; ; i++) {
          const block = await readFull(fh, BLOCK_BYTES, pos);
          if (block.length === 0 && i > 0) break;
          pos += block.length;
          const id = Buffer.from(String(i).padStart(8, '0')).toString('base64');
          await call('Put Block', name, { comp: 'block', blockid: id }, { method: 'PUT', body: new Uint8Array(block) });
          ids.push(id);
          if (block.length < BLOCK_BYTES) break;
        }
      } finally {
        await fh.close();
      }
      const xml = `<?xml version="1.0" encoding="utf-8"?><BlockList>${ids.map((id) => `<Latest>${id}</Latest>`).join('')}</BlockList>`;
      await call('Put Block List', name, { comp: 'blocklist' }, {
        method: 'PUT',
        body: xml,
        headers: {
          'Content-Type': 'application/xml',
          'If-None-Match': '*',
          ...(sha256 ? { 'x-ms-meta-sha256': sha256 } : {}),
        },
      });
    },
    async putSmall(name, text) {
      await call('Put Blob', name, {}, {
        method: 'PUT',
        body: text,
        headers: { 'x-ms-blob-type': 'BlockBlob', 'If-None-Match': '*', 'Content-Type': 'application/json' },
      });
    },
    async exists(name) {
      try {
        await call('Head', name, {}, { method: 'HEAD' });
        return true;
      } catch (e) {
        if (e instanceof BlobError && e.status === 404) return false;
        throw e;
      }
    },
    async getText(name) {
      return (await call('Get Blob', name, {}, { method: 'GET' })).text();
    },
    /** Tải blob về `dst` (nếu có) và trả SHA-256 + cỡ của đúng những byte đã nhận. */
    async download(name, dst) {
      const res = await call('Get Blob', name, {}, { method: 'GET' });
      const hash = createHash('sha256');
      let size = 0;
      const meter = new Transform({
        transform(chunk, _enc, cb) {
          hash.update(chunk);
          size += chunk.length;
          cb(null, chunk);
        },
      });
      const sink = dst ? createWriteStream(dst) : new Writable({ write: (_c, _e, cb) => cb() });
      await pipeline(Readable.fromWeb(res.body), meter, sink);
      return { sha256: hash.digest('hex'), size };
    },
    /** Tên mọi blob có tiền tố, qua các trang kết quả. */
    async list(prefix = '') {
      const names = [];
      let marker = '';
      do {
        const res = await call('List Blobs', '', { restype: 'container', comp: 'list', prefix, ...(marker ? { marker } : {}) }, { method: 'GET' });
        const xml = await res.text();
        for (const m of xml.matchAll(/<Name>([^<]*)<\/Name>/g)) names.push(m[1]);
        marker = /<NextMarker>([^<]+)<\/NextMarker>/.exec(xml)?.[1] ?? '';
      } while (marker);
      return names;
    },
  };
}
