import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import { spawn } from 'node:child_process';
import { createHash, randomBytes } from 'node:crypto';
import { createServer, type Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { DatabaseSync } from 'node:sqlite';

// Sao lưu ngoài máy ảo (tech-debt N9): scripts/backup-offsite.mjs, restore-offsite.mjs, offsite-lib.mjs.
// Chạy script thật trong tiến trình riêng với một máy chủ Azure Blob giả cục bộ, không đụng cloud thật.

const scriptPath = (n: string) => fileURLToPath(new URL(`../../scripts/${n}`, import.meta.url));
const lib = await import(scriptPath('offsite-lib.mjs').replace(/^([A-Za-z]):/, 'file:///$1:').replace(/\\/g, '/'));

const SAS = 'sv=2023-11-03&sig=BI-MAT-KHONG-DUOC-LOG';
const KEY = randomBytes(32).toString('hex');
const sha = (b: Buffer) => createHash('sha256').update(b).digest('hex');

// --- Azure Blob giả: Put Block, Put Block List, Put Blob, Get, Head, List ---------------------
interface Fake {
  store: Map<string, Buffer>;
  blocks: Map<string, Buffer>;
  /** Trả mã lỗi cho N request PUT đầu (đếm lùi) hoặc mãi mãi nếu là Infinity. */
  failPuts: { status: number; times: number };
  corruptOnCommit: boolean;
  requests: number;
}
let fake: Fake;
let httpServer: Server;
let containerUrl: string;

function resetFake() {
  fake = { store: new Map(), blocks: new Map(), failPuts: { status: 0, times: 0 }, corruptOnCommit: false, requests: 0 };
}

beforeAll(async () => {
  resetFake();
  httpServer = createServer((req, res) => {
    fake.requests++;
    const url = new URL(req.url ?? '/', 'http://x');
    if (url.searchParams.get('sig') !== 'BI-MAT-KHONG-DUOC-LOG') {
      res.writeHead(403).end();
      return;
    }
    const name = decodeURIComponent(url.pathname.replace(/^\/survey-backup\/?/, ''));
    const chunks: Buffer[] = [];
    req.on('data', (c: Buffer) => chunks.push(c));
    req.on('end', () => {
      const body = Buffer.concat(chunks);
      const comp = url.searchParams.get('comp');
      if (req.method === 'PUT') {
        if (fake.failPuts.times > 0) {
          fake.failPuts.times--;
          res.writeHead(fake.failPuts.status).end();
          return;
        }
        if (comp === 'block') {
          fake.blocks.set(`${name}|${url.searchParams.get('blockid')}`, body);
          res.writeHead(201).end();
          return;
        }
        if (req.headers['if-none-match'] === '*' && fake.store.has(name)) {
          res.writeHead(409).end();
          return;
        }
        if (comp === 'blocklist') {
          const ids = [...body.toString().matchAll(/<Latest>([^<]+)<\/Latest>/g)].map((m) => m[1]);
          let whole = Buffer.concat(ids.map((id) => fake.blocks.get(`${name}|${id}`) ?? Buffer.alloc(0)));
          if (fake.corruptOnCommit) whole = Buffer.concat([whole.subarray(0, 10), Buffer.from([(whole[10] ?? 0) ^ 1]), whole.subarray(11)]);
          fake.store.set(name, whole);
        } else {
          fake.store.set(name, body);
        }
        res.writeHead(201).end();
        return;
      }
      if (req.method === 'GET' && comp === 'list') {
        const prefix = url.searchParams.get('prefix') ?? '';
        const names = [...fake.store.keys()].filter((n) => n.startsWith(prefix)).sort();
        res.writeHead(200).end(`<EnumerationResults><Blobs>${names.map((n) => `<Blob><Name>${n}</Name></Blob>`).join('')}</Blobs><NextMarker /></EnumerationResults>`);
        return;
      }
      const data = fake.store.get(name);
      if (!data) {
        res.writeHead(404).end();
        return;
      }
      res.writeHead(200, { 'Content-Length': data.length });
      res.end(req.method === 'HEAD' ? undefined : data);
    });
  });
  await new Promise<void>((r) => httpServer.listen(0, '127.0.0.1', r));
  containerUrl = `http://127.0.0.1:${(httpServer.address() as AddressInfo).port}/survey-backup?${SAS}`;
});
afterAll(() => httpServer.close());
afterEach(resetFake);

// --- Dữ liệu thử: một thư mục daily giống đầu ra của backup-daily.mjs ---------------------------
const work = mkdtempSync(join(tmpdir(), 'offsite-test-'));
afterAll(() => rmSync(work, { recursive: true, force: true }));

const keyFile = join(work, 'key');
writeFileSync(keyFile, `${KEY}\n`);

function makeDaily(name = '20261205-030000') {
  const daily = mkdtempSync(join(work, 'daily-'));
  const dir = join(daily, name);
  const image = randomBytes(300_000);
  mkdirSync(join(dir, 'uploads', 'p1', 'a1'), { recursive: true });
  writeFileSync(join(dir, 'uploads', 'p1', 'a1', 'file'), image);
  const db = new DatabaseSync(join(dir, 'survey.db'));
  db.exec('CREATE TABLE attachments (project_id TEXT, id TEXT, size INTEGER, sha256 TEXT)');
  db.prepare('INSERT INTO attachments VALUES (?, ?, ?, ?)').run('p1', 'a1', image.length, sha(image));
  db.close();
  return { daily, image };
}

// Phải chạy bất đồng bộ: máy chủ Blob giả nằm trong cùng tiến trình test, spawnSync sẽ chặn nó.
function run(script: string, args: string[], env: Record<string, string> = {}) {
  return new Promise<{ status: number | null; stdout: string; stderr: string }>((resolve) => {
    const child = spawn(process.execPath, ['--no-warnings', scriptPath(script), ...args], {
      env: { ...process.env, OFFSITE_CONTAINER_URL: containerUrl, OFFSITE_KEY_FILE: keyFile, OFFSITE_RETRY_MS: '10', ...env },
    });
    let stdout = '';
    let stderr = '';
    child.stdout.on('data', (d: Buffer) => (stdout += d));
    child.stderr.on('data', (d: Buffer) => (stderr += d));
    child.on('close', (status) => resolve({ status, stdout, stderr }));
  });
}
const upload = (daily: string, env?: Record<string, string>) => run('backup-offsite.mjs', [daily, join(work, 'tmp')], env);
const names = () => [...fake.store.keys()].sort();

describe('mã hoá theo khối', () => {
  const k = Buffer.from(KEY, 'hex');
  const roundTrip = async (data: Buffer) => {
    const src = join(work, 'plain');
    const enc = join(work, 'enc');
    const out = join(work, 'out');
    writeFileSync(src, data);
    await lib.encryptFile(src, enc, k);
    await lib.decryptFile(enc, out, k);
    return { enc, out };
  };

  it.each([0, 1, 1024 * 1024, 2.5 * 1024 * 1024])('mã hoá rồi giải mã %i byte ra đúng dữ liệu', async (size) => {
    const data = randomBytes(size);
    const { out, enc } = await roundTrip(data);
    expect(readFileSync(out).equals(data)).toBe(true);
    // Bản mã không chứa nguyên văn dữ liệu.
    if (size > 16) expect(readFileSync(enc).includes(data.subarray(0, 16))).toBe(false);
  });

  it('sai khoá thì ném lỗi', async () => {
    const { enc } = await roundTrip(randomBytes(5000));
    await expect(lib.decryptFile(enc, join(work, 'x'), randomBytes(32))).rejects.toThrow(/Giải mã thất bại/);
  });

  it('sửa một byte thì ném lỗi', async () => {
    const { enc } = await roundTrip(randomBytes(5000));
    const b = readFileSync(enc);
    b[b.length - 20] = (b[b.length - 20] ?? 0) ^ 1;
    writeFileSync(enc, b);
    await expect(lib.decryptFile(enc, join(work, 'x'), k)).rejects.toThrow(/Giải mã thất bại/);
  });

  it('cắt cụt đúng ranh giới khung thì ném lỗi, không trả dữ liệu thiếu', async () => {
    const { enc } = await roundTrip(randomBytes(2.5 * 1024 * 1024));
    const b = readFileSync(enc);
    // Giữ header + khung đầu (1 MiB + 4 + 16): khung đó được mã hoá là "chưa phải cuối".
    writeFileSync(enc, b.subarray(0, 13 + 4 + 1024 * 1024 + 16));
    await expect(lib.decryptFile(enc, join(work, 'x'), k)).rejects.toThrow(/Giải mã thất bại|cắt cụt/);
  });

  it('file không phải định dạng sao lưu thì ném lỗi rõ', async () => {
    writeFileSync(join(work, 'rac'), 'khong phai sao luu');
    await expect(lib.decryptFile(join(work, 'rac'), join(work, 'x'), k)).rejects.toThrow(/sai định dạng/);
  });

  it('khoá không đủ 64 ký tự hex bị từ chối', async () => {
    expect(() => lib.parseKey('abc')).toThrow(/64 ký tự hex/);
  });
});

describe('đẩy bản sao lưu ra ngoài máy ảo', () => {
  it('tải lên blob mã hoá + manifest, rồi khôi phục lại đúng CSDL và ảnh', async () => {
    const { daily, image } = makeDaily();
    const r = await upload(daily);
    expect(r.status, r.stderr).toBe(0);
    expect(names()).toEqual(['20261205-030000.manifest.json', '20261205-030000.tar.gz.enc']);
    const manifest = JSON.parse(fake.store.get('20261205-030000.manifest.json')?.toString() ?? '{}');
    expect(manifest.sha256).toBe(sha(fake.store.get('20261205-030000.tar.gz.enc') ?? Buffer.alloc(0)));
    // Dữ liệu trên "đám mây" không chứa ảnh nguyên văn.
    expect(fake.store.get('20261205-030000.tar.gz.enc')?.includes(image.subarray(0, 64))).toBe(false);

    const out = join(work, 'restore-1');
    const g = await run('restore-offsite.mjs', ['get', 'latest', out]);
    expect(g.status, g.stderr).toBe(0);
    expect(g.stdout).toContain('1 ảnh khớp SHA-256');
    expect(readFileSync(join(out, 'uploads', 'p1', 'a1', 'file')).equals(image)).toBe(true);
    // Không để lại file tạm trong thư mục khôi phục.
    expect(existsSync(join(out, 'backup.enc'))).toBe(false);
  });

  it('chạy lại cho cùng bản thì bỏ qua, không tải lên lần nữa', async () => {
    const { daily } = makeDaily();
    expect((await upload(daily)).status).toBe(0);
    const before = fake.requests;
    const r = await upload(daily);
    expect(r.status).toBe(0);
    expect(r.stdout).toContain('đã có ngoài máy ảo');
    expect(fake.requests - before).toBe(1); // chỉ một lần HEAD manifest
  });

  it('chọn bản hằng ngày mới nhất', async () => {
    const { daily } = makeDaily('20261204-030000');
    mkdirSync(join(daily, '20261205-030000', 'uploads'), { recursive: true });
    const db = new DatabaseSync(join(daily, '20261205-030000', 'survey.db'));
    db.exec('CREATE TABLE attachments (project_id TEXT, id TEXT, size INTEGER, sha256 TEXT)');
    db.close();
    expect((await upload(daily)).status).toBe(0);
    expect(names()).toEqual(['20261205-030000.manifest.json', '20261205-030000.tar.gz.enc']);
  });

  it('lỗi 503 thoáng qua thì thử lại và vẫn thành công', async () => {
    const { daily } = makeDaily();
    fake.failPuts = { status: 503, times: 2 };
    const r = await upload(daily);
    expect(r.status, r.stderr).toBe(0);
    expect(names()).toContain('20261205-030000.manifest.json');
  });

  it('máy chủ lỗi mãi: thất bại, không có manifest, không lộ SAS trong log', async () => {
    const { daily } = makeDaily();
    fake.failPuts = { status: 500, times: Infinity };
    const r = await upload(daily);
    expect(r.status).toBe(1);
    expect(r.stderr).toContain('không thành');
    expect(`${r.stdout}${r.stderr}`).not.toContain('BI-MAT-KHONG-DUOC-LOG');
    expect(names().filter((n) => n.endsWith('.manifest.json'))).toEqual([]);
  });

  it('SAS sai (403) thì dừng ngay, không thử lại và không lộ SAS', async () => {
    const { daily } = makeDaily();
    const r = await upload(daily, { OFFSITE_CONTAINER_URL: containerUrl.replace('BI-MAT-KHONG-DUOC-LOG', 'sai') });
    expect(r.status).toBe(1);
    expect(r.stderr).toContain('403');
    expect(`${r.stdout}${r.stderr}`).not.toContain('sai');
  });

  it('dữ liệu trên máy chủ khác lúc gửi thì không ghi manifest', async () => {
    const { daily } = makeDaily();
    fake.corruptOnCommit = true;
    const r = await upload(daily);
    expect(r.status).toBe(1);
    expect(r.stderr).toContain('không khớp');
    expect(names().filter((n) => n.endsWith('.manifest.json'))).toEqual([]);
  });

  it('chưa có bản hằng ngày nào thì báo lỗi, không tải gì lên', async () => {
    const empty = mkdtempSync(join(work, 'empty-'));
    const r = await upload(empty);
    expect(r.status).toBe(1);
    expect(r.stderr).toContain('Chưa có bản sao lưu');
    expect(names()).toEqual([]);
  });

  it('không để file tạm trên máy sau khi chạy (cả khi lỗi)', async () => {
    const { daily } = makeDaily();
    fake.failPuts = { status: 500, times: Infinity };
    await upload(daily);
    const tmp = join(work, 'tmp');
    expect(existsSync(tmp) ? readdirSync(tmp) : []).toEqual([]);
  });
});

describe('khôi phục từ bản ngoài máy ảo', () => {
  it('list chỉ nêu bản có manifest, bỏ blob dở', async () => {
    const { daily } = makeDaily('20261203-030000');
    expect((await upload(daily)).status).toBe(0);
    fake.store.set('20261204-030000.tar.gz.enc', Buffer.from('do dang'));
    const r = await run('restore-offsite.mjs', ['list']);
    expect(r.status, r.stderr).toBe(0);
    expect(r.stdout.trim().split('\n')).toEqual(['20261203-030000']);
  });

  it('sai khoá thì từ chối và không để lại CSDL giải mã dở', async () => {
    const { daily } = makeDaily();
    expect((await upload(daily)).status).toBe(0);
    const wrong = join(work, 'wrong-key');
    writeFileSync(wrong, randomBytes(32).toString('hex'));
    const out = join(work, 'restore-wrong');
    const r = await run('restore-offsite.mjs', ['get', 'latest', out], { OFFSITE_KEY_FILE: wrong });
    expect(r.status).toBe(1);
    expect(r.stderr).toContain('Giải mã thất bại');
    expect(existsSync(join(out, 'survey.db'))).toBe(false);
  });

  it('blob bị sửa trên đám mây thì bị chặn bởi SHA-256 trước khi giải mã', async () => {
    const { daily } = makeDaily();
    expect((await upload(daily)).status).toBe(0);
    const blob = fake.store.get('20261205-030000.tar.gz.enc') as Buffer;
    blob[blob.length - 1] = (blob[blob.length - 1] ?? 0) ^ 1;
    const r = await run('restore-offsite.mjs', ['get', 'latest', join(work, 'restore-bad')]);
    expect(r.status).toBe(1);
    expect(r.stderr).toContain('không khớp manifest');
  });

  it('từ chối ghi vào thư mục đích đã có', async () => {
    const { daily } = makeDaily();
    expect((await upload(daily)).status).toBe(0);
    const out = mkdtempSync(join(work, 'exists-'));
    const r = await run('restore-offsite.mjs', ['get', 'latest', out]);
    expect(r.status).toBe(1);
    expect(r.stderr).toContain('đã tồn tại');
  });

  it('chưa có bản nào thì báo rõ', async () => {
    const r = await run('restore-offsite.mjs', ['get', 'latest', join(work, 'restore-none')]);
    expect(r.status).toBe(1);
    expect(r.stderr).toContain('Chưa có bản sao lưu nào');
  });
});
