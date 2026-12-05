import { mkdirSync } from 'node:fs';
import { openDb, seed } from './db';
import { seedDemo } from './seedDemo';
import { createApp, testRoutesEnabled } from './app';
import { deleteExpiredKeys } from './repo/idempotency';
import { cleanupStaleChunks } from './uploads';
import { startCleanupSchedule } from './cleanup';

const port = Number(process.env.PORT ?? 3001);
const dbPath = process.env.DB_PATH ?? 'data/survey.db';
const uploadDir = process.env.UPLOAD_DIR ?? 'uploads';
const publicBaseUrl = process.env.PUBLIC_BASE_URL ?? `http://localhost:${port}`;
if (dbPath !== ':memory:') mkdirSync('data', { recursive: true });

const db = openDb(dbPath);
seed(db);
// Token demo cố định: chỉ bật khi chủ động đặt SEED_DEMO=1 (dev/E2E), không bao giờ mặc định.
if (process.env.SEED_DEMO === '1') seedDemo(db);
// Dọn key idempotency quá 30 ngày khi khởi động và mỗi 24 giờ (ADR 0001 quy tắc 3).
// Ảnh tải dở (chưa complete) quá 7 ngày thì xoá chunk, cùng lịch (design §5.6).
// Mỗi tác vụ tự bắt lỗi riêng, xem cleanup.ts (N29).
startCleanupSchedule([
  {
    name: 'cleanKeys',
    run: () => deleteExpiredKeys(db, new Date()),
    describe: (n) => `Đã dọn ${n} idempotency key quá 30 ngày`,
  },
  {
    name: 'cleanChunks',
    run: () => cleanupStaleChunks(uploadDir, new Date()),
    describe: (n) => `Đã dọn ${n} ảnh tải dở quá 7 ngày`,
  },
]);

const app = createApp(db, { enableTestRoutes: testRoutesEnabled(process.env), uploadDir, publicBaseUrl });
app.listen(port, () => {
  console.log(`API chạy tại http://localhost:${port}`);
});
