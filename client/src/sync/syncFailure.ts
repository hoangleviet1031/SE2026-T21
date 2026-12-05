import { AdminAccountError, AuthError, NetworkError, ServerError } from './api';

// Phân loại lỗi của vòng đồng bộ để quyết định: dừng, đi tiếp sang tổ chức khác, hay báo người dùng
// (design §8). Hàm thuần, không đụng IndexedDB.

export type SyncErrorAction =
  /** Mất mạng: không báo, chờ sự kiện `online` / vòng 30 s như offline (design §8 dòng Offline). */
  | 'quiet'
  /** Server lỗi ở một tổ chức: ghi lại, đi tiếp tổ chức sau. */
  | 'server'
  /** 401, tài khoản admin: nơi khác đã đưa người dùng về màn hình Đăng nhập; vòng dừng, không báo thêm. */
  | 'stop'
  /** Lỗi không phân loại được: không nuốt, ném tiếp. */
  | 'unknown';

export function classifySyncError(err: unknown): SyncErrorAction {
  if (err instanceof NetworkError) return 'quiet';
  if (err instanceof ServerError) return 'server';
  if (err instanceof AuthError || err instanceof AdminAccountError) return 'stop';
  return 'unknown';
}
