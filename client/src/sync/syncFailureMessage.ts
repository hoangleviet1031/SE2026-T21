// Chữ và kiểu của lỗi vòng đồng bộ, tách khỏi syncFailure.ts vì trang chủ import file này mà không được kéo theo api.ts (bất biến 7).

/**
 * Lỗi vòng đồng bộ gần nhất mà người dùng cần biết (khoá `syncFailure` trong `account`):
 * - `server`: `/me`, forms hoặc pull trả `5xx`/mã lạ → "Máy chủ đang lỗi, sẽ thử lại".
 * - `local`: lỗi không rõ (vd. IndexedDB lỗi) → báo để bấm "Đồng bộ" thử lại.
 */
export type SyncFailure = 'server' | 'local';

/** Câu báo ở đầu trang chủ (design §8). */
export const SYNC_FAILURE_MESSAGE: Record<SyncFailure, string> = {
  server: 'Máy chủ đang lỗi, sẽ thử lại',
  local: 'Đồng bộ gặp lỗi. Bấm "Đồng bộ" để thử lại',
};
