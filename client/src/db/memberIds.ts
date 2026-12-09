import { openProjectDb } from './current';
import { getMeta, setMeta, type ProjectDb } from './projectDb';

// Mã thành viên của dự án, lưu lần gần nhất màn Thành viên tải được danh sách (design §6.2, nợ N37).
// Trang Phiếu chỉ đọc IndexedDB nên dựa vào bản này để ghi "(đã rời dự án)"; chưa lưu lần nào thì null.
const KEY = 'memberIds';

export function saveMemberIds(projectId: string, userIds: string[]) {
  return setMeta(openProjectDb(projectId), KEY, userIds);
}

export function getMemberIds(db: ProjectDb): Promise<string[] | null> {
  return getMeta<string[] | null>(db, KEY, null);
}
