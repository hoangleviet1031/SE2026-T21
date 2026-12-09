import { describe, expect, it } from 'vitest';
import { RECORD_FILTERS, creatorLabel, creatorOfRecord, matchesFilter, needsAttention, recordCreators } from './recordFilter';
import type { DisplayKind } from './sync/displayState';

// Bộ lọc trạng thái của danh sách phiếu (design §4.8): Tất cả, Cần xử lý, Chưa đồng bộ, Nháp, Lỗi.

const ALL_KINDS: DisplayKind[] = ['draft', 'pending', 'synced', 'conflict', 'error', 'uploading', 'photo-error'];
const pick = (filter: (typeof RECORD_FILTERS)[number]['id']) => ALL_KINDS.filter((k) => matchesFilter(k, filter));

describe('matchesFilter', () => {
  it('đủ năm lựa chọn theo đúng thứ tự §4.8', () => {
    expect(RECORD_FILTERS.map((f) => f.label)).toEqual(['Tất cả', 'Cần xử lý', 'Chưa đồng bộ', 'Nháp', 'Lỗi']);
  });

  it('Tất cả: mọi trạng thái', () => {
    expect(pick('all')).toEqual(ALL_KINDS);
  });

  it('Cần xử lý: xung đột và lỗi (kể cả lỗi ảnh), những gì người dùng phải làm gì đó', () => {
    expect(pick('attention')).toEqual(['conflict', 'error', 'photo-error']);
  });

  it('Chưa đồng bộ: chờ đồng bộ và còn ảnh đang tải', () => {
    expect(pick('unsynced')).toEqual(['pending', 'uploading']);
  });

  it('Nháp, Lỗi', () => {
    expect(pick('draft')).toEqual(['draft']);
    expect(pick('error')).toEqual(['error', 'photo-error']);
  });
});

describe('needsAttention', () => {
  it('khớp với bộ lọc Cần xử lý', () => {
    for (const k of ALL_KINDS) expect(needsAttention(k)).toBe(matchesFilter(k, 'attention'));
  });
});

describe('lọc theo người tạo', () => {
  const me = { id: 'u_lan', name: 'Lan' };

  it('phiếu chưa gửi (chưa có createdBy) là của người đang đăng nhập', () => {
    expect(creatorOfRecord({}, me)).toEqual(me);
  });

  it('tên rỗng thì hiện userId', () => {
    expect(creatorOfRecord({ createdBy: 'u_x', createdByName: '' }, me)).toEqual({ id: 'u_x', name: 'u_x' });
  });

  it('mỗi người một lần, xếp theo tên; phiếu chưa gửi gộp với phiếu đã gửi của mình', () => {
    const records = [
      { createdBy: 'u_minh', createdByName: 'Minh' },
      {},
      { createdBy: 'u_lan', createdByName: 'Lan' },
      { createdBy: 'u_an', createdByName: 'Ân' },
      { createdBy: 'u_minh', createdByName: 'Minh' },
    ];
    expect(recordCreators(records, me).map((c) => c.id)).toEqual(['u_an', 'u_lan', 'u_minh']);
  });
});

describe('creatorLabel – "(đã rời dự án)" (design §6.2, nợ N37)', () => {
  const minh = { id: 'u_minh', name: 'Minh' };

  it('còn trong danh sách thành viên thì chỉ hiện tên', () => {
    expect(creatorLabel(minh, ['u_lan', 'u_minh'])).toBe('Minh');
  });

  it('không có trong danh sách thì thêm "(đã rời dự án)"', () => {
    expect(creatorLabel(minh, ['u_lan'])).toBe('Minh (đã rời dự án)');
  });

  it('chưa có danh sách trên máy thì không đoán', () => {
    expect(creatorLabel(minh, null)).toBe('Minh');
  });
});
