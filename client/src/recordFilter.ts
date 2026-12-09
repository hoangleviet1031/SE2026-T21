import type { DisplayKind } from './sync/displayState';

// Bộ lọc trạng thái của danh sách phiếu (design §4.8). Lọc theo nhãn hiển thị (sync/displayState.ts),
// không theo syncState thô: phiếu đã đồng bộ mà còn ảnh lỗi vẫn là "Cần xử lý".

export const RECORD_FILTERS = [
  { id: 'all', label: 'Tất cả' },
  { id: 'attention', label: 'Cần xử lý' },
  { id: 'unsynced', label: 'Chưa đồng bộ' },
  { id: 'draft', label: 'Nháp' },
  { id: 'error', label: 'Lỗi' },
] as const;

export type RecordFilter = (typeof RECORD_FILTERS)[number]['id'];

const KINDS: Record<Exclude<RecordFilter, 'all'>, DisplayKind[]> = {
  // Người dùng phải làm gì đó: chọn giá trị xung đột, thử lại hoặc bỏ thứ máy chủ từ chối.
  attention: ['conflict', 'error', 'photo-error'],
  unsynced: ['pending', 'uploading'],
  draft: ['draft'],
  error: ['error', 'photo-error'],
};

export function matchesFilter(kind: DisplayKind, filter: RecordFilter): boolean {
  return filter === 'all' || KINDS[filter].includes(kind);
}

/** Số "Cần xử lý" ở đầu trang (§4.8) đếm đúng những phiếu bộ lọc "Cần xử lý" hiện ra. */
export function needsAttention(kind: DisplayKind): boolean {
  return matchesFilter(kind, 'attention');
}

// Lọc theo người tạo, cho giám sát viên và Owner (design §4.8, TV2-18).

export interface Creator {
  id: string;
  name: string;
}

type Authored = { createdBy?: string; createdByName?: string };

/**
 * Phiếu chưa được server nhận thì chưa có createdBy: chỉ có thể do người đang đăng nhập tạo trên máy này.
 * Server không tìm thấy tài khoản thì tên rỗng, hiện userId thay vào (shared `createdByName`).
 */
export function creatorOfRecord(record: Authored, me: Creator): Creator {
  if (record.createdBy === undefined) return me;
  return { id: record.createdBy, name: record.createdByName || record.createdBy };
}

/**
 * Tên người tạo trên dòng phiếu (design §4.8, §6.2). Không có trong danh sách thành viên đã lưu thì thêm
 * "(đã rời dự án)". Chưa có danh sách (chưa mở màn Thành viên trên máy này) thì không đoán, chỉ hiện tên.
 */
export function creatorLabel(creator: Creator, memberIds: readonly string[] | null): string {
  if (memberIds === null || memberIds.includes(creator.id)) return creator.name;
  return `${creator.name} (đã rời dự án)`;
}

/** Những người có phiếu trong danh sách, mỗi người một lần, xếp theo tên. */
export function recordCreators(records: Authored[], me: Creator): Creator[] {
  const byId = new Map<string, Creator>();
  for (const record of records) {
    const creator = creatorOfRecord(record, me);
    byId.set(creator.id, creator);
  }
  return [...byId.values()].sort((a, b) => a.name.localeCompare(b.name, 'vi'));
}
