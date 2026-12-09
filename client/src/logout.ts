import { clearToken, getToken } from './auth';
import { NetworkError, logoutSession } from './sync/api';
import { accountDb } from './db/accountDb';
import { deleteProjectDb, openProjectDb, projectDbExists, resetProjectDb } from './db/current';
import { SYNC_LOCK } from './sync/engine';
import { forgetProject, hasUnsentData } from './sync/membership';
import { RUNTIME_CACHES } from './swCaches';

// Đăng xuất (design §4.7, ui.md màn hình 8): chỉ khi mọi dự án không còn dữ liệu chưa gửi, rồi xoá
// mọi CSDL dự án và token. Không bao giờ xoá dữ liệu chưa gửi (CLAUDE.md bất biến 1).

/** Dự án còn dữ liệu chưa gửi, kèm tên để hiện cho người dùng. */
export interface BlockedProject {
  id: string;
  name: string;
}

/**
 * Mọi dự án có CSDL trên máy: dự án đã biết từ /me, kể cả đã rời. Dự án đang chọn luôn nằm trong
 * danh sách này (current.ts chỉ chọn trong `projects`). Chỉ lấy CSDL đã tồn tại, để việc kiểm tra
 * không tự tạo CSDL rỗng.
 */
export async function projectsOnDevice(): Promise<BlockedProject[]> {
  const result: BlockedProject[] = [];
  for (const { id, name } of await accountDb.projects.toArray()) {
    if (await projectDbExists(id)) result.push({ id, name });
  }
  return result;
}

/** Các dự án đang chặn đăng xuất; mảng rỗng nghĩa là đăng xuất được. */
export async function projectsBlockingLogout(): Promise<BlockedProject[]> {
  const blocked: BlockedProject[] = [];
  for (const p of await projectsOnDevice()) {
    if (await hasUnsentData(openProjectDb(p.id))) blocked.push(p);
  }
  return blocked;
}

/**
 * Xoá mọi dữ liệu của người đang dùng máy, trừ token: cache runtime của SW, mọi CSDL dự án, danh
 * sách dự án, người dùng, dự án đang chọn. Dùng cho đăng xuất và đổi sang người khác (signIn.ts).
 * Nơi gọi phải đang giữ SYNC_LOCK và đã kiểm không còn dữ liệu chưa gửi (CLAUDE.md bất biến 1).
 */
export async function clearLocalAccountData(): Promise<void> {
  // Cache /me và form của người cũ không được nằm lại trên máy dùng chung. Xoá trước CSDL: lỗi
  // giữa chừng thì CSDL và token còn nguyên, làm lại được. Giữ precache để app vẫn mở được
  // offline (design §4.7)
  for (const name of Object.values(RUNTIME_CACHES)) await caches.delete(name);
  for (const p of await projectsOnDevice()) await deleteProjectDb(p.id);
  await accountDb.transaction('rw', accountDb.projects, accountDb.account, async () => {
    await accountDb.projects.clear();
    await accountDb.account.delete('user');
    await accountDb.account.delete('currentProjectId');
  });
}

/**
 * Chạy trong SYNC_LOCK như vòng đồng bộ; trình duyệt thiếu Web Locks thì engine cũng chạy không khoá (engine.ts).
 * Dùng cả cho dọn ảnh mồ côi ở Cài đặt (nợ N27): xét "còn ai tham chiếu" lúc vòng đồng bộ không chạy.
 */
export async function withSyncLock<T>(run: () => Promise<T>): Promise<T> {
  if (!('locks' in navigator)) return run();
  return navigator.locks.request(SYNC_LOCK, run);
}

/**
 * Nút "Xoá dữ liệu trên máy" (design §4.2, §9): như Đăng xuất nhưng giữ token, `user`, danh sách dự án và
 * dự án đang chọn, nên vẫn đăng nhập và vòng đồng bộ sau tải lại từ đầu. Cùng điều kiện, cùng khoá, kiểm lại
 * ngay trước khi xoá như `logout`. Còn dữ liệu chưa gửi thì không xoá gì, trả các dự án đó.
 */
export async function wipeDeviceData(): Promise<BlockedProject[]> {
  return withSyncLock(async () => {
    const blocked = await projectsBlockingLogout();
    if (blocked.length > 0) return blocked;
    // Xoá cache trước CSDL như clearLocalAccountData: lỗi giữa chừng thì làm lại được
    for (const name of Object.values(RUNTIME_CACHES)) await caches.delete(name);
    for (const p of await accountDb.projects.toArray()) {
      if (!(await projectDbExists(p.id))) continue;
      // Dự án đã rời không tải lại được nên bỏ hẳn khỏi máy. Dự án đang tham gia giữ đối tượng Dexie: trang
      // đang mở dự án đó vẫn chạy trên CSDL rỗng tạo lại, pull lại từ cursor 0 (như khi bị hạ vai trò)
      if (p.status === 'removed') await forgetProject(p.id);
      else await resetProjectDb(p.id);
    }
    return [];
  });
}

/**
 * Kiểm lại rồi xoá, trong cùng khoá với vòng đồng bộ: vòng đang chạy dở xong mới tới lượt, và
 * không vòng nào ghi vào CSDL đang bị xoá. Còn dữ liệu chưa gửi thì không xoá gì, trả các dự án đó.
 */
export async function logout(): Promise<BlockedProject[]> {
  const run = async () => {
    const blocked = await projectsBlockingLogout();
    if (blocked.length > 0) return blocked;
    await clearLocalAccountData();
    const token = await getToken();
    if (token && navigator.onLine) {
      try {
        // Huỷ phiên của máy này trên server (design §4.7). Lỗi mạng thì vẫn đăng xuất trên máy:
        // phiên còn trên server nhưng máy không còn token, admin thu hồi được bằng user:revoke-sessions.
        await logoutSession(token);
      } catch (err) {
        if (!(err instanceof NetworkError)) throw err;
      }
    }
    // Xoá token sau cùng: App thấy token mất thì về màn hình đăng nhập
    await clearToken();
    return [];
  };
  return withSyncLock(run);
}
