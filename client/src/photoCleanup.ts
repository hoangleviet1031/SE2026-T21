import { formatBytes } from './formatBytes';

// Chữ, phép cộng và luật ảnh mồ côi của nút "Dọn ảnh đã tải lên" ở Cài đặt (design §4.2, §5.6; ui.md màn hình 8).
// Hàm thuần, không đụng Dexie, để unit test được; phần đọc/xoá nằm ở db/attachments.ts.

/** Số ảnh và tổng dung lượng blob, tính trên các ảnh server đã có. */
export interface PhotoTotals {
  count: number;
  bytes: number;
}

export const NO_PHOTOS: PhotoTotals = { count: 0, bytes: 0 };

export const CLEANUP_BUTTON = 'Dọn ảnh đã tải lên';
export const CLEANUP_CONFIRM_LABEL = 'Dọn ảnh';
export const CLEANUP_EMPTY_MSG = 'Chưa có ảnh đã tải lên nào trên máy.';
export const CLEANUP_FAILED_MSG = 'Không dọn được ảnh. Thử lại sau.';

export function sumPhotos(rows: readonly { blob: { size: number } }[]): PhotoTotals {
  return { count: rows.length, bytes: rows.reduce((sum, row) => sum + row.blob.size, 0) };
}

export function addTotals(a: PhotoTotals, b: PhotoTotals): PhotoTotals {
  return { count: a.count + b.count, bytes: a.bytes + b.bytes };
}

/** Số ảnh sẽ dọn: tổng (đã tải lên + chưa gửi mồ côi) và riêng số ảnh chưa gửi mồ côi (nợ N27). */
export interface CleanupTotals extends PhotoTotals {
  unsent: number;
}

export const NO_CLEANUP: CleanupTotals = { count: 0, bytes: 0, unsent: 0 };

export function addCleanupTotals(a: CleanupTotals, b: CleanupTotals): CleanupTotals {
  return { ...addTotals(a, b), unsent: a.unsent + b.unsent };
}

/**
 * Nói rõ ảnh còn trên máy chủ và ảnh chưa gửi nào bị xoá: người dùng xác nhận khi biết mình mất gì (bất biến 1).
 * Không có ảnh chưa gửi mồ côi thì giữ đúng câu cũ.
 */
export function cleanupConfirmText(totals: PhotoTotals & { unsent?: number }): string {
  const unsent = totals.unsent ?? 0;
  if (unsent === 0) {
    return `Xoá ${totals.count} ảnh đã tải lên khỏi máy này (${formatBytes(totals.bytes)})? Ảnh vẫn còn trên máy chủ, mở lại phiếu khi có mạng thì tự tải về. Ảnh chưa gửi được giữ nguyên.`;
  }
  return `Xoá ${totals.count} ảnh khỏi máy này (${formatBytes(totals.bytes)})? Trong đó ${unsent} ảnh chưa gửi đã bị bỏ khỏi phiếu hoặc thuộc phiếu đã xoá: xoá rồi không lấy lại được. Ảnh đã tải lên vẫn còn trên máy chủ. Ảnh chưa gửi của phiếu đang dùng được giữ nguyên.`;
}

// Ảnh mồ côi chưa gửi (nợ N27; design §5.6 "Dọn ảnh trên máy"). Ảnh vừa chọn ở form đang mở (có thể ở tab khác)
// chỉ có trong bộ nhớ trang tới khi bộ đệm đang nhập ghi xuống, nên chỉ xét ảnh đã chọn từ hơn một giờ trước.
export const ORPHAN_MIN_AGE_MS = 60 * 60 * 1000;

type PhotoRow = { id: string; uploadState: string; createdAt?: number };

/** Mọi chuỗi nằm trong một giá trị (đối tượng, mảng lồng nhau): id ảnh nằm trong giá trị trường photo. */
function collectStrings(value: unknown, out: Set<string>): void {
  if (typeof value === 'string') out.add(value);
  else if (Array.isArray(value)) for (const v of value) collectStrings(v, out);
  else if (value !== null && typeof value === 'object') for (const v of Object.values(value)) collectStrings(v, out);
}

/**
 * Ảnh chưa gửi (`pending`, `failed`) không còn chỗ nào trên máy tham chiếu. `sources` là mọi chỗ có thể giữ id
 * ảnh: phiếu chưa xoá (cả `baseData`), op chờ gửi, xung đột, bộ đệm đang nhập. Ảnh `uploading` không đụng:
 * vòng đồng bộ đang gửi. Ảnh không có `createdAt` (lưu trước TV3-06) coi như đã cũ.
 */
export function findOrphanPhotos<T extends PhotoRow>(photos: readonly T[], sources: readonly unknown[], now: number): T[] {
  const referenced = new Set<string>();
  for (const source of sources) collectStrings(source, referenced);
  return photos.filter(
    (p) =>
      (p.uploadState === 'pending' || p.uploadState === 'failed') &&
      (p.createdAt === undefined || now - p.createdAt >= ORPHAN_MIN_AGE_MS) &&
      !referenced.has(p.id),
  );
}

/** Dung lượng tính từ blob đã xoá: số "Đã dùng" của trình duyệt có thể chưa giảm ngay. */
export function cleanupDoneText(totals: PhotoTotals): string {
  return `Đã dọn ${totals.count} ảnh (${formatBytes(totals.bytes)}).`;
}
