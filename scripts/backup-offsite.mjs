// Đẩy bản sao lưu hằng ngày mới nhất ra ngoài máy ảo (tech-debt N9, docs/deploy.md "Sao lưu ngoài máy ảo").
//   OFFSITE_CONTAINER_URL=<URL container + SAS> OFFSITE_KEY_FILE=<file khoá> \
//     node --no-warnings scripts/backup-offsite.mjs <thư mục daily> [thư mục tạm]
// Nén → mã hoá AES-256-GCM → tải lên → tải lại đối chiếu SHA-256 → ghi manifest. Manifest ghi
// sau cùng: blob không có manifest là lần chạy dở, không bao giờ được coi là một bản sao lưu.
// Script không xoá gì trên đám mây; thời hạn giữ do lifecycle policy phía Azure lo.
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createBlobClient, encryptFile, hashFile, parseKey } from './offsite-lib.mjs';

const BACKUP_NAME = /^\d{8}-\d{6}$/;
const [dailyDir, tmpRoot = tmpdir()] = process.argv.slice(2);
const containerUrl = process.env.OFFSITE_CONTAINER_URL;
const keyFile = process.env.OFFSITE_KEY_FILE;
if (!dailyDir || !containerUrl || !keyFile) {
  console.error('Cách dùng: OFFSITE_CONTAINER_URL=... OFFSITE_KEY_FILE=... node scripts/backup-offsite.mjs <thư mục daily> [thư mục tạm]');
  process.exit(1);
}

let work;
try {
  const key = parseKey(readFileSync(keyFile, 'utf8'));
  const client = createBlobClient(containerUrl, { retryMs: Number(process.env.OFFSITE_RETRY_MS ?? 2000) });

  const latest = existsSync(dailyDir) ? readdirSync(dailyDir).filter((n) => BACKUP_NAME.test(n)).sort().pop() : undefined;
  if (!latest) throw new Error(`Chưa có bản sao lưu hằng ngày nào trong ${dailyDir}`);
  const blobName = `${latest}.tar.gz.enc`;
  const manifestName = `${latest}.manifest.json`;

  if (await client.exists(manifestName)) {
    console.log(`Bản ${latest} đã có ngoài máy ảo, bỏ qua`);
    process.exit(0);
  }

  mkdirSync(tmpRoot, { recursive: true });
  work = mkdtempSync(join(tmpRoot, 'offsite-'));
  const tarFile = join(work, 'backup.tar.gz');
  const encFile = join(work, 'backup.enc');

  // File lưu tar để tương đối (cwd = thư mục tạm): GNU tar trên Windows hiểu "C:" là máy từ xa.
  const tar = spawnSync('tar', ['-czf', 'backup.tar.gz', '-C', join(dailyDir, latest), 'survey.db', 'uploads'], { cwd: work, encoding: 'utf8' });
  if (tar.status !== 0) throw new Error(`tar lỗi: ${tar.stderr || tar.error?.message}`);
  await encryptFile(tarFile, encFile, key);
  rmSync(tarFile);

  const local = await hashFile(encFile);
  await client.uploadFile(blobName, encFile, { sha256: local.sha256 });
  // Đọc lại từ Azure: chắc chắn đúng những byte vừa gửi trước khi coi là xong.
  const remote = await client.download(blobName);
  if (remote.sha256 !== local.sha256 || remote.size !== local.size) {
    throw new Error(`Đối chiếu sau khi tải lên không khớp cho ${blobName}`);
  }
  await client.putSmall(
    manifestName,
    JSON.stringify({ format: 'SVBK1', name: latest, blob: blobName, size: local.size, sha256: local.sha256, createdAt: new Date().toISOString() }),
  );
  console.log(`Đã đẩy ${latest} ra ngoài máy ảo (${(local.size / 1024 / 1024).toFixed(1)} MB mã hoá, SHA-256 ${local.sha256.slice(0, 12)}…)`);
} catch (e) {
  console.error(`Sao lưu ngoài máy ảo không thành. ${e instanceof Error ? e.message : e}`);
  process.exitCode = 1;
} finally {
  if (work) rmSync(work, { recursive: true, force: true });
}
