import { describe, expect, it } from 'vitest';
import type { FieldDef } from '@field-survey/shared';
import { fieldMode, filterForms, matchesQuery, formTone, homeForms, latestForms } from './formDisplay';

const text: FieldDef = { id: 'ten', type: 'text', label: 'Tên' };
const hidden: FieldDef = { ...text, hidden: true };

describe('fieldMode', () => {
  it('trường thường luôn sửa được, kể cả khi rỗng', () => {
    expect(fieldMode(text, undefined)).toBe('edit');
    expect(fieldMode(text, 'An')).toBe('edit');
  });

  it('trường ẩn không có giá trị thì không hiện (phiếu mới)', () => {
    expect(fieldMode(hidden, undefined)).toBe('hidden');
    expect(fieldMode(hidden, null)).toBe('hidden');
    expect(fieldMode(hidden, '  ')).toBe('hidden');
    expect(fieldMode({ ...hidden, type: 'photo' }, [])).toBe('hidden');
  });

  it('trường ẩn đã có giá trị thì hiện chỉ đọc', () => {
    expect(fieldMode(hidden, 'An')).toBe('readonly');
    expect(fieldMode({ ...hidden, type: 'number' }, 0)).toBe('readonly');
    expect(fieldMode({ ...hidden, type: 'multiselect' }, ['A'])).toBe('readonly');
  });

  it('trường ẩn có giá trị đang báo lỗi thì cho sửa để phiếu ra khỏi nháp', () => {
    expect(fieldMode({ ...hidden, type: 'number' }, 'abc', true)).toBe('edit');
    expect(fieldMode(hidden, undefined, true)).toBe('hidden');
    expect(fieldMode(text, 'An', true)).toBe('edit');
  });
});

describe('latestForms', () => {
  it('mỗi form một bản, lấy version cao nhất, giữ thứ tự xuất hiện lần đầu', () => {
    const forms = [
      { id: 'b', version: 2 },
      { id: 'a', version: 1 },
      { id: 'b', version: 1 },
      { id: 'c', version: 1 },
      { id: 'a', version: 3 },
    ];
    expect(latestForms(forms)).toEqual([
      { id: 'a', version: 3 },
      { id: 'b', version: 2 },
      { id: 'c', version: 1 },
    ]);
  });

  it('không sửa mảng đầu vào', () => {
    const forms = [{ id: 'b', version: 2 }, { id: 'a', version: 1 }];
    latestForms(forms);
    expect(forms.map((f) => f.id)).toEqual(['b', 'a']);
  });
});

describe('formTone', () => {
  it('5 màu theo thứ tự rồi vòng lại', () => {
    expect([0, 1, 2, 3, 4, 5, 6, 10].map(formTone)).toEqual([1, 2, 3, 4, 5, 1, 2, 1]);
  });

  it('form không có trong danh sách thì màu 1', () => {
    expect(formTone(-1)).toBe(1);
  });
});

describe('homeForms', () => {
  const f = (id: string) => ({ id, title: id });
  it('từ 2 form trở xuống thì hiện hết theo thứ tự cũ', () => {
    expect(homeForms([f('a'), f('b')], [{ formId: 'b', updatedAt: '2026-01-02' }]).map((x) => x.form.id)).toEqual(['a', 'b']);
  });
  it('nhiều form: 2 form có phiếu sửa gần nhất, index giữ vị trí trong danh sách đầy đủ', () => {
    const records = [
      { formId: 'c', updatedAt: '2026-01-03' },
      { formId: 'a', updatedAt: '2026-01-01' },
      { formId: 'c', updatedAt: '2026-01-01' },
      { formId: 'd', updatedAt: '2026-01-02' },
    ];
    const r = homeForms([f('a'), f('b'), f('c'), f('d')], records);
    expect(r.map((x) => [x.form.id, x.index])).toEqual([['c', 2], ['d', 3]]);
  });
  it('chưa có phiếu nào thì lấy 2 form đầu theo thứ tự cũ', () => {
    expect(homeForms([f('a'), f('b'), f('c')], []).map((x) => x.form.id)).toEqual(['a', 'b']);
  });
});

describe('filterForms', () => {
  const list = [
    { form: { title: 'Khảo sát hộ gia đình' }, index: 0 },
    { form: { title: 'Đất nông nghiệp' }, index: 1 },
  ];
  it('ô tìm trống thì giữ hết', () => {
    expect(filterForms(list, '  ')).toHaveLength(2);
  });
  it('không phân biệt dấu và hoa thường, kể cả đ', () => {
    expect(filterForms(list, 'HO GIA DINH').map((x) => x.index)).toEqual([0]);
    expect(filterForms(list, 'dat nong').map((x) => x.index)).toEqual([1]);
    expect(filterForms(list, 'zzz')).toEqual([]);
  });
});

describe('matchesQuery', () => {
  it('ô trống thì khớp hết, tìm không phân biệt dấu và hoa thường', () => {
    expect(matchesQuery('Trần Thị Bình', ' ')).toBe(true);
    expect(matchesQuery('Trần Thị Bình', 'tran thi')).toBe(true);
    expect(matchesQuery('Đỗ Văn An', 'DO VAN')).toBe(true);
    expect(matchesQuery('Trần Thị Bình', 'lê')).toBe(false);
  });
});
