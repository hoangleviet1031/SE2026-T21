import type { ProjectDb } from './projectDb';

// Dấu "phiếu này đã bị xoá và rời máy", nằm trong bảng `meta` (không đổi schema), khoá `gone:<recordId>`.
// Không có nó thì địa chỉ cũ của phiếu không phân biệt được với phiếu mới (design §5.7).

const key = (recordId: string) => `gone:${recordId}`;

/** Gọi trong cùng transaction với lúc xoá phiếu khỏi `records`, nên transaction phải gồm `meta`. */
export async function markRecordRemoved(db: ProjectDb, recordId: string): Promise<void> {
  await db.meta.put({ key: key(recordId), value: true });
}

export async function wasRecordRemoved(db: ProjectDb, recordId: string): Promise<boolean> {
  return (await db.meta.get(key(recordId))) !== undefined;
}
