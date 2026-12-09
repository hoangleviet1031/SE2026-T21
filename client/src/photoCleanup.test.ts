import { describe, expect, it } from 'vitest';
import {
  NO_CLEANUP,
  NO_PHOTOS,
  ORPHAN_MIN_AGE_MS,
  addCleanupTotals,
  addTotals,
  cleanupConfirmText,
  cleanupDoneText,
  findOrphanPhotos,
  sumPhotos,
} from './photoCleanup';

// Nút "Dọn ảnh đã tải lên" ở Cài đặt (design §4.2, §5.6): con số trong hộp xác nhận và dòng kết quả.

const photo = (size: number) => ({ blob: { size } });

describe('sumPhotos', () => {
  it('không có ảnh thì 0 ảnh, 0 byte', () => {
    expect(sumPhotos([])).toEqual(NO_PHOTOS);
  });

  it('đếm số ảnh và cộng dung lượng blob', () => {
    expect(sumPhotos([photo(1024)])).toEqual({ count: 1, bytes: 1024 });
    expect(sumPhotos([photo(300_000), photo(0), photo(724)])).toEqual({ count: 3, bytes: 300_724 });
  });
});

describe('addTotals', () => {
  it('cộng tổng của nhiều tổ chức, không sửa giá trị đưa vào', () => {
    const a = { count: 2, bytes: 500 };
    const b = { count: 1, bytes: 24 };
    expect(addTotals(a, b)).toEqual({ count: 3, bytes: 524 });
    expect(addTotals(NO_PHOTOS, a)).toEqual(a);
    expect(a).toEqual({ count: 2, bytes: 500 });
    expect(NO_PHOTOS).toEqual({ count: 0, bytes: 0 });
  });
});

describe('chữ hiển thị', () => {
  it('hộp xác nhận ghi số ảnh, dung lượng kiểu Việt Nam, và nói ảnh chưa gửi được giữ', () => {
    expect(cleanupConfirmText({ count: 12, bytes: 3.5 * 1024 * 1024 })).toBe(
      'Xoá 12 ảnh đã tải lên khỏi máy này (3,5 MB)? Ảnh vẫn còn trên máy chủ, mở lại phiếu khi có mạng thì tự tải về. Ảnh chưa gửi được giữ nguyên.',
    );
  });

  it('dòng kết quả ghi số thật đã dọn', () => {
    expect(cleanupDoneText({ count: 1, bytes: 512 })).toBe('Đã dọn 1 ảnh (512 B).');
    expect(cleanupDoneText({ count: 40, bytes: 20 * 1024 * 1024 })).toBe('Đã dọn 40 ảnh (20,0 MB).');
  });
});

describe('ảnh chưa gửi mồ côi (nợ N27, design §5.6)', () => {
  const now = 10 * ORPHAN_MIN_AGE_MS;
  const old = now - ORPHAN_MIN_AGE_MS;
  const photo = (id: string, uploadState: string, createdAt: number | undefined = old) => ({ id, uploadState, createdAt });

  it('ảnh pending/failed không ai tham chiếu là mồ côi; ảnh done, uploading không xét', () => {
    const photos = [photo('a', 'pending'), photo('b', 'failed'), photo('c', 'uploading'), photo('d', 'done')];
    expect(findOrphanPhotos(photos, [], now).map((p) => p.id)).toEqual(['a', 'b']);
  });

  it('id nằm ở bất kỳ đâu trong phiếu, op, xung đột, bộ đệm (mảng, đối tượng lồng nhau) thì giữ', () => {
    const photos = ['a', 'b', 'c', 'd', 'e'].map((id) => photo(id, 'pending'));
    const sources = [
      [{ id: 'r1', data: { anh: ['a'] }, baseData: {} }],
      [{ opId: 'o1', data: { anh: ['b', 'x'] } }],
      [{ recordId: 'r2', server: { data: { anh: ['c'] } }, merge: { merged: { anh: [] } } }],
      [{ recordId: 'r3', buffer: { data: { anh: ['d'] }, base: {} } }],
    ];
    expect(findOrphanPhotos(photos, sources, now).map((p) => p.id)).toEqual(['e']);
  });

  it('ảnh chọn chưa tới một giờ thì chưa xét (form đang mở có thể chưa ghi bộ đệm); không có createdAt coi như cũ', () => {
    const photos = [photo('moi', 'pending', now - ORPHAN_MIN_AGE_MS + 1), photo('cu', 'pending', undefined), photo('vua-du', 'failed')];
    expect(findOrphanPhotos(photos, [], now).map((p) => p.id)).toEqual(['cu', 'vua-du']);
  });

  it('cộng tổng giữ riêng số ảnh chưa gửi', () => {
    expect(addCleanupTotals({ count: 2, bytes: 300, unsent: 1 }, { count: 1, bytes: 200, unsent: 0 })).toEqual({
      count: 3,
      bytes: 500,
      unsent: 1,
    });
    expect(NO_CLEANUP).toEqual({ count: 0, bytes: 0, unsent: 0 });
  });

  it('hộp xác nhận nói rõ số ảnh chưa gửi sẽ mất; không có thì giữ câu cũ', () => {
    expect(cleanupConfirmText({ count: 3, bytes: 2 * 1024 * 1024, unsent: 2 })).toBe(
      'Xoá 3 ảnh khỏi máy này (2,0 MB)? Trong đó 2 ảnh chưa gửi đã bị bỏ khỏi phiếu hoặc thuộc phiếu đã xoá: xoá rồi không lấy lại được. Ảnh đã tải lên vẫn còn trên máy chủ. Ảnh chưa gửi của phiếu đang dùng được giữ nguyên.',
    );
    expect(cleanupConfirmText({ count: 1, bytes: 512, unsent: 0 })).toBe(cleanupConfirmText({ count: 1, bytes: 512 }));
  });
});
