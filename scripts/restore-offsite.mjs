// Lấy lại bản sao lưu ngoài máy ảo (tech-debt N9). Chỉ đọc từ Azure, ghi vào thư mục đích mới;
// không đụng CSDL hay ảnh đang chạy. Các bước đưa vào chạy thật ở docs/deploy.md "Khôi phục khi mất máy ảo".
//   OFFSITE_CONTAINER_URL=<URL container + SAS đọc> node scripts/restore-offsite.mjs list
//   OFFSITE_CONTAINER_URL=... OFFSITE_KEY_FILE=... node --no-warnings scripts/restore-offsite.mjs get <bản|latest> <thư mục đích mới>
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { join, relative } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { verifyImages } from './backup-verify.mjs';
import { createBlobClient, decryptFile, parseKey } from './offsite-lib.mjs';

const [command, which, outDir] = process.argv.slice(2);
const containerUrl = process.env.OFFSITE_CONTAINER_URL;
const usage = () => {
  console.error('Cách dùng: node scripts/restore-offsite.mjs list | get <bản|latest> <thư mục đích mới>');
  process.exit(1);
};
if (!containerUrl || (command !== 'list' && command !== 'get')) usage();

const client = createBlobClient(containerUrl, { retryMs: Number(process.env.OFFSITE_RETRY_MS ?? 2000) });
// Chỉ bản có manifest mới là bản hoàn chỉnh.
const listBackups = async () => (await client.list()).filter((n) => n.endsWith('.manifest.json')).map((n) => n.replace('.manifest.json', '')).sort();

let work;
try {
  if (command === 'list') {
    for (const name of await listBackups()) console.log(name);
  } else {
    if (!which || !outDir) usage();
    if (!process.env.OFFSITE_KEY_FILE) throw new Error('Thiếu OFFSITE_KEY_FILE');
    if (existsSync(outDir)) throw new Error(`Thư mục đích đã tồn tại: ${outDir} (dùng thư mục mới, không ghi đè)`);
    const key = parseKey(readFileSync(process.env.OFFSITE_KEY_FILE, 'utf8'));
    const name = which === 'latest' ? (await listBackups()).pop() : which;
    if (!name) throw new Error('Chưa có bản sao lưu nào ngoài máy ảo');

    const manifest = JSON.parse(await client.getText(`${name}.manifest.json`));
    mkdirSync(outDir, { recursive: true });
    work = mkdtempSync(join(outDir, '.tmp-'));
    const encFile = join(work, 'backup.enc');
    const tarFile = join(work, 'backup.tar.gz');

    const got = await client.download(manifest.blob, encFile);
    if (got.sha256 !== manifest.sha256 || got.size !== manifest.size) throw new Error('SHA-256 hoặc cỡ file tải về không khớp manifest');
    await decryptFile(encFile, tarFile, key);
    // cwd = thư mục đích, file tar tương đối: GNU tar trên Windows hiểu "C:" là máy từ xa.
    const x = spawnSync('tar', ['-xzf', relative(outDir, tarFile).replaceAll('\\', '/')], { cwd: outDir, encoding: 'utf8' });
    if (x.status !== 0) throw new Error(`tar lỗi: ${x.stderr || x.error?.message}`);

    const db = new DatabaseSync(join(outDir, 'survey.db'), { readOnly: true });
    try {
      const { integrity_check: r } = db.prepare('PRAGMA integrity_check').get();
      if (r !== 'ok') throw new Error(`CSDL khôi phục hỏng: ${r}`);
    } finally {
      db.close();
    }
    const images = verifyImages(join(outDir, 'survey.db'), join(outDir, 'uploads'));
    console.log(`Đã lấy ${name} → ${outDir} (CSDL toàn vẹn, ${images} ảnh khớp SHA-256)`);
  }
} catch (e) {
  console.error(`Khôi phục không thành. ${e instanceof Error ? e.message : e}`);
  process.exitCode = 1;
} finally {
  if (work) rmSync(work, { recursive: true, force: true });
}
