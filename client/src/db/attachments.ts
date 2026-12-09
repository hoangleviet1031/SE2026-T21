import { NO_CLEANUP, addCleanupTotals, findOrphanPhotos, sumPhotos, type CleanupTotals } from '../photoCleanup';
import { accountDb } from './accountDb';
import { openProjectDb, projectDbExists } from './current';
import type { LocalAttachment, ProjectDb } from './projectDb';
import { listTypingBuffers } from './typingBuffer';

// Ghi ảnh vào bảng attachments của dự án (design §4.4, §5.6). Component gọi qua đây,
// không ghi thẳng db.attachments (client/CLAUDE.md).

/** IndexedDB đầy (design §8): không lưu được ảnh mới. */
export class StorageFullError extends Error {
  constructor(options?: { cause?: unknown }) {
    super('bộ nhớ trình duyệt đã đầy', options);
    this.name = 'StorageFullError';
  }
}

/** Lỗi đầy bộ nhớ có thể tới thẳng, hoặc bị Dexie bọc trong `inner`, hoặc nằm trong `cause`. */
export function isQuotaError(e: unknown): boolean {
  let current: unknown = e;
  for (let depth = 0; depth < 5 && typeof current === 'object' && current !== null; depth++) {
    if ((current as { name?: unknown }).name === 'QuotaExceededError') return true;
    const next = current as { inner?: unknown; cause?: unknown };
    current = next.inner ?? next.cause;
  }
  return false;
}

/** Lưu ảnh đã nén, trả id để đưa vào giá trị trường photo. Ảnh chờ upload ở vòng đồng bộ (TV3-06). */
export async function addPhoto(db: ProjectDb, input: { recordId: string; fieldId: string; blob: Blob }): Promise<string> {
  const id = crypto.randomUUID();
  try {
    await db.attachments.add({
      id,
      recordId: input.recordId,
      fieldId: input.fieldId,
      blob: input.blob,
      mimeType: input.blob.type,
      uploadedChunks: [],
      uploadState: 'pending',
      attempts: 0,
      // Hàng đợi upload cũ trước mới sau (design §5.6); giờ thiết bị chỉ dùng để xếp thứ tự trên máy.
      createdAt: Date.now(),
    });
  } catch (e) {
    if (isQuotaError(e)) throw new StorageFullError({ cause: e });
    throw e;
  }
  return id;
}

// Dọn ảnh trên máy (design §5.6 "Dọn ảnh trên máy", nút ở Cài đặt): ảnh `done` (server đã có file, xoá trên máy
// không mất gì) và ảnh chưa gửi mồ côi (nợ N27): `pending`/`failed`, chọn từ hơn một giờ trước, không còn phiếu,
// op, xung đột hay bộ đệm đang nhập nào tham chiếu (`findOrphanPhotos`). Người dùng đã xác nhận với câu ghi
// riêng số ảnh chưa gửi (CLAUDE.md bất biến 1). Ảnh chưa gửi của phiếu đang dùng không bao giờ bị đụng.

const uploadedPhotos = (db: ProjectDb) => db.attachments.where('uploadState').equals('done');

/** Mọi chỗ có thể giữ id ảnh: phiếu chưa xoá (phiếu đã xoá mà còn op hay xung đột thì nằm ở hai bảng kia). */
async function orphanPhotos(db: ProjectDb, now: number): Promise<LocalAttachment[]> {
  const unsent = await db.attachments.where('uploadState').anyOf('pending', 'failed').toArray();
  if (unsent.length === 0) return [];
  const records = await db.records.filter((r) => !r.deleted).toArray();
  const sources = [records, await db.outbox.toArray(), await db.conflicts.toArray(), await listTypingBuffers(db)];
  return findOrphanPhotos(unsent, sources, now);
}

async function cleanupTotals(db: ProjectDb, now: number): Promise<{ rows: LocalAttachment[]; totals: CleanupTotals }> {
  const orphans = await orphanPhotos(db, now);
  const rows = [...(await uploadedPhotos(db).toArray()), ...orphans];
  return { rows, totals: { ...sumPhotos(rows), unsent: orphans.length } };
}

/** Số ảnh sẽ dọn và dung lượng blob của chúng. */
export async function cleanupPhotoStats(db: ProjectDb): Promise<CleanupTotals> {
  return (await cleanupTotals(db, Date.now())).totals;
}

/**
 * Xoá cả dòng chứ không chỉ blob: không còn dòng thì ô ảnh coi như "máy chưa có blob" và tự tải lại khi mở
 * phiếu (sync/photoDownload.ts). Một transaction đọc lại mọi chỗ tham chiếu rồi xoá: không đụng phiếu, không
 * tạo op. Nơi gọi giữ khoá vòng đồng bộ để không có op hay ảnh nào đổi trạng thái giữa chừng. Trả số thật đã
 * xoá, có thể khác số lúc hỏi xác nhận.
 */
export async function deleteCleanupPhotos(db: ProjectDb): Promise<CleanupTotals> {
  return db.transaction('rw', [db.attachments, db.records, db.outbox, db.conflicts, db.meta], async () => {
    const { rows, totals } = await cleanupTotals(db, Date.now());
    await db.attachments.bulkDelete(rows.map((row) => row.id));
    return totals;
  });
}

/**
 * CSDL của các tổ chức đang tham gia có trên máy. Bỏ tổ chức đã rời (`removed`): ảnh ở đó không tải lại được
 * nữa, và CSDL ấy chỉ còn chờ người dùng xuất dữ liệu chưa gửi. Chỉ mở CSDL đã tồn tại để không tạo CSDL rỗng.
 */
async function activeProjectDbs(): Promise<ProjectDb[]> {
  const dbs: ProjectDb[] = [];
  for (const p of await accountDb.projects.toArray()) {
    if (p.status === 'active' && (await projectDbExists(p.id))) dbs.push(openProjectDb(p.id));
  }
  return dbs;
}

/** Tổng trên mọi tổ chức đang tham gia: dòng "Đã dùng" ở Cài đặt cũng là của cả máy. */
export async function cleanupPhotoStatsOnDevice(): Promise<CleanupTotals> {
  let totals = NO_CLEANUP;
  for (const db of await activeProjectDbs()) totals = addCleanupTotals(totals, await cleanupPhotoStats(db));
  return totals;
}

/**
 * Dọn từng tổ chức, mỗi tổ chức một transaction. Một tổ chức lỗi thì vẫn dọn các tổ chức còn lại và báo
 * `failed`, kèm số thật đã dọn: màn hình hiện cả hai, không báo "đã dọn" sai số (design §8).
 */
export async function deleteCleanupPhotosOnDevice(): Promise<{ cleaned: CleanupTotals; failed: boolean }> {
  let cleaned = NO_CLEANUP;
  let failed = false;
  for (const db of await activeProjectDbs()) {
    try {
      cleaned = addCleanupTotals(cleaned, await deleteCleanupPhotos(db));
    } catch (e) {
      console.warn('không dọn được ảnh của tổ chức', db.projectId, e);
      failed = true;
    }
  }
  return { cleaned, failed };
}
