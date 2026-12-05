// Kiểm bản sao lưu: dùng chung cho backup-daily.mjs (lúc tạo) và restore-offsite.mjs (lúc khôi phục).
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';

// Tên file ảnh đã ghép xong trong uploads/<projectId>/<id>/ (server/src/uploads.ts).
export const FINAL_FILE = 'file';

/** Mọi ảnh bản sao CSDL nhắc tới phải có trong bản sao ảnh, đúng cỡ và SHA-256. Trả số ảnh đã kiểm. */
export function verifyImages(backupDbFile, imagesDir) {
  const db = new DatabaseSync(backupDbFile, { readOnly: true });
  let rows;
  try {
    rows = db.prepare('SELECT project_id, id, size, sha256 FROM attachments').all();
  } finally {
    db.close();
  }
  const bad = [];
  for (const row of rows) {
    const file = join(imagesDir, row.project_id, row.id, FINAL_FILE);
    if (!existsSync(file)) {
      bad.push(`${row.project_id}/${row.id}: thiếu file`);
      continue;
    }
    const data = readFileSync(file);
    if (data.length !== row.size || createHash('sha256').update(data).digest('hex') !== row.sha256) {
      bad.push(`${row.project_id}/${row.id}: khác cỡ hoặc SHA-256`);
    }
  }
  if (bad.length > 0) throw new Error(`Bản sao lưu thiếu hoặc sai ${bad.length} ảnh:\n  ${bad.join('\n  ')}`);
  return rows.length;
}
