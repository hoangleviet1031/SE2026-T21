import { createHash } from 'node:crypto';
import { existsSync, readdirSync, rmSync, statSync } from 'node:fs';
import { mkdir, open, readdir, readFile as fsReadFile, rename, rm, writeFile } from 'node:fs/promises';
import { join, resolve, sep } from 'node:path';

// Lưu ảnh trên đĩa: uploads/<projectId>/<id>/<i>.part khi đang tải lên, ghép xong thành
// uploads/<projectId>/<id>/file (qua file tạm file.tmp). Xem docs/design.md §4.4, §5.6, §9 (Upload).

export const MAX_CHUNK_BYTES = 256 * 1024;
export const MAX_IMAGE_BYTES = 10 * 1024 * 1024;
/** 40 × 256 KB = 10 MB: chỉ số chunk từ 40 trở lên chắc chắn vượt giới hạn ảnh. */
export const MAX_CHUNKS = MAX_IMAGE_BYTES / MAX_CHUNK_BYTES;
export const STALE_CHUNK_MS = 7 * 24 * 60 * 60 * 1000;

export type ImageType = 'image/jpeg' | 'image/png' | 'image/webp';
export const IMAGE_TYPES: readonly ImageType[] = ['image/jpeg', 'image/png', 'image/webp'];

const FINAL_FILE = 'file';
// Ghép dở (server tắt giữa chừng) thì lịch dọn coi như ảnh tải dở, xoá sau 7 ngày.
const TEMP_FILE = 'file.tmp';
// detectImageType cần tối đa 12 byte đầu.
const HEAD_BYTES = 12;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Id ảnh do client tạo là UUID. Chỉ id qua được hàm này mới được ghép vào đường dẫn file. */
export function isAttachmentId(id: string): boolean {
  return UUID.test(id);
}

/** Nhận loại ảnh theo magic bytes, không tin Content-Type hay mimeType client khai. */
export function detectImageType(buf: Buffer): ImageType | undefined {
  if (buf.length >= 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return 'image/jpeg';
  if (buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return 'image/png';
  if (buf.subarray(0, 4).toString('latin1') === 'RIFF' && buf.subarray(8, 12).toString('latin1') === 'WEBP') {
    return 'image/webp';
  }
  return undefined;
}

/** Kết quả ghép chunk ra file tạm: đủ để route kiểm cỡ, SHA-256 và loại ảnh mà không giữ cả ảnh trong RAM. */
export interface AssembledUpload {
  size: number;
  sha256: string;
  /** Vài byte đầu để nhận loại ảnh bằng magic bytes. */
  head: Buffer;
}

// I/O trên đường request đều bất đồng bộ: ảnh tới 10 MB, ghi/đọc đồng bộ sẽ giữ event loop (nợ N32).
export interface UploadStore {
  listChunks(projectId: string, id: string): Promise<number[]>;
  /** `false` nếu chunk đã có: giữ bản cũ, không ghi lại (PUT chunk idempotent, §4.4). */
  writeChunk(projectId: string, id: string, index: number, data: Buffer): Promise<boolean>;
  /**
   * Ghép chunk 0..total-1 ra file tạm, đọc từng chunk một nên RAM chỉ cỡ một chunk. Quá `maxBytes`
   * thì dừng, bỏ file tạm và trả `'too_large'`. File tạm chỉ thành ảnh thật khi gọi `commitFile`.
   */
  assemble(projectId: string, id: string, total: number, maxBytes: number): Promise<AssembledUpload | 'too_large'>;
  /** Đổi file tạm thành file ảnh. Đổi tên trong cùng thư mục: không bao giờ có file ảnh ghi dở. */
  commitFile(projectId: string, id: string): Promise<void>;
  readFile(projectId: string, id: string): Promise<Buffer>;
  /** Xoá chunk và file tạm (ảnh bị từ chối hoặc đã ghép xong); thư mục trống thì xoá luôn. */
  removeChunks(projectId: string, id: string): Promise<void>;
  /**
   * Xoá thư mục ảnh chưa ghép xong mà file mới nhất cũ hơn `maxAgeMs` (§5.6). Chạy mỗi ngày một lần
   * ngoài luồng request nên vẫn đồng bộ, giữ lịch dọn ở cleanup.ts như cũ. Trả số thư mục đã xoá.
   */
  cleanupStale(now: Date, maxAgeMs: number): number;
}

export function createUploadStore(rootDir: string): UploadStore {
  const root = resolve(rootDir);

  function dirOf(projectId: string, id: string): string {
    // Lớp chặn thứ hai sau isAttachmentId: đường dẫn cuối cùng phải nằm trong thư mục upload.
    if (!isAttachmentId(id)) throw new Error(`id ảnh không hợp lệ: ${id}`);
    const dir = resolve(root, projectId, id);
    if (!dir.startsWith(root + sep)) throw new Error(`đường dẫn ảnh ra ngoài thư mục upload: ${dir}`);
    return dir;
  }

  const chunkPath = (projectId: string, id: string, i: number) => join(dirOf(projectId, id), `${i}.part`);
  const tempPath = (projectId: string, id: string) => join(dirOf(projectId, id), TEMP_FILE);

  async function namesIn(dir: string): Promise<string[]> {
    try {
      return await readdir(dir);
    } catch (e) {
      if ((e as NodeJS.ErrnoException).code === 'ENOENT') return [];
      throw e;
    }
  }

  return {
    async listChunks(projectId, id) {
      return (await namesIn(dirOf(projectId, id)))
        .map((name) => /^(\d+)\.part$/.exec(name)?.[1])
        .filter((n): n is string => n !== undefined)
        .map(Number)
        .sort((a, b) => a - b);
    },

    async writeChunk(projectId, id, index, data) {
      await mkdir(dirOf(projectId, id), { recursive: true });
      try {
        // 'wx': không ghi đè chunk đã có, kể cả khi hai request cùng chunk tới gần như cùng lúc.
        await writeFile(chunkPath(projectId, id, index), data, { flag: 'wx' });
        return true;
      } catch (e) {
        if ((e as NodeJS.ErrnoException).code === 'EEXIST') return false;
        throw e;
      }
    },

    async assemble(projectId, id, total, maxBytes) {
      const hash = createHash('sha256');
      const heads: Buffer[] = [];
      let headLength = 0;
      let size = 0;
      const temp = tempPath(projectId, id);
      const out = await open(temp, 'w');
      let tooLarge = false;
      try {
        for (let i = 0; i < total; i++) {
          const part = await fsReadFile(chunkPath(projectId, id, i));
          size += part.length;
          if (size > maxBytes) {
            tooLarge = true;
            break;
          }
          if (headLength < HEAD_BYTES) {
            heads.push(part.subarray(0, HEAD_BYTES - headLength));
            headLength += Math.min(part.length, HEAD_BYTES - headLength);
          }
          hash.update(part);
          await out.write(part);
        }
      } finally {
        await out.close();
      }
      if (tooLarge) {
        await rm(temp, { force: true });
        return 'too_large';
      }
      return { size, sha256: hash.digest('hex'), head: Buffer.concat(heads) };
    },

    async commitFile(projectId, id) {
      await rename(tempPath(projectId, id), join(dirOf(projectId, id), FINAL_FILE));
    },

    async readFile(projectId, id) {
      return fsReadFile(join(dirOf(projectId, id), FINAL_FILE));
    },

    async removeChunks(projectId, id) {
      const dir = dirOf(projectId, id);
      for (const name of await namesIn(dir)) {
        if (name.endsWith('.part') || name === TEMP_FILE) await rm(join(dir, name), { force: true });
      }
      // Không còn gì (ảnh bị từ chối, chưa có file ghép) thì bỏ luôn thư mục.
      if ((await namesIn(dir)).length === 0) await rm(dir, { recursive: true, force: true });
    },

    cleanupStale(now, maxAgeMs) {
      if (!existsSync(root)) return 0;
      let removed = 0;
      for (const project of readdirSync(root, { withFileTypes: true })) {
        if (!project.isDirectory()) continue;
        const projectDir = join(root, project.name);
        for (const upload of readdirSync(projectDir, { withFileTypes: true })) {
          if (!upload.isDirectory()) continue;
          const dir = join(projectDir, upload.name);
          const names = readdirSync(dir);
          // Đã có file ghép thì giữ nguyên: record_history có thể còn tham chiếu ảnh.
          if (names.includes(FINAL_FILE)) continue;
          const newest = Math.max(0, ...names.map((n) => statSync(join(dir, n)).mtimeMs));
          if (now.getTime() - newest > maxAgeMs) {
            rmSync(dir, { recursive: true });
            removed++;
          }
        }
      }
      return removed;
    },
  };
}

/** Lịch dọn ở index.ts gọi hàm này; đi qua `UploadStore` để đổi nơi lưu ảnh chỉ phải sửa một chỗ (nợ N32). */
export function cleanupStaleChunks(rootDir: string, now: Date, maxAgeMs = STALE_CHUNK_MS): number {
  return createUploadStore(rootDir).cleanupStale(now, maxAgeMs);
}
