import { hasValue, type FieldDef, type FieldValue } from '@field-survey/shared';

/** Cách hiện một trường trên trang điền phiếu. */
export type FieldMode = 'edit' | 'readonly' | 'hidden';

/**
 * Trường `hidden` thay cho xoá trường (design §4.1): phiếu mới không hiện nó, nhưng phiếu đã có
 * giá trị thì vẫn hiện để không giấu dữ liệu người dùng đã nhập; chỉ đọc vì form không còn dùng trường đó.
 * Giá trị sai định dạng thì vẫn bị validateRecord báo lỗi, nên phải cho sửa, không thì phiếu kẹt ở nháp.
 */
export function fieldMode(field: FieldDef, value: FieldValue | undefined, hasError = false): FieldMode {
  if (!field.hidden) return 'edit';
  if (!hasValue(value ?? null)) return 'hidden';
  return hasError ? 'edit' : 'readonly';
}

/**
 * Bản mới nhất của mỗi form, theo thứ tự trang chủ hiện thẻ: mã form xuất hiện lần đầu ở đâu khi xếp theo
 * version thì đứng ở đó. Trang điền phiếu dùng lại để đầu trang cùng màu với thẻ của form đó.
 */
export function latestForms<T extends { id: string; version: number }>(forms: readonly T[]): T[] {
  const byId = new Map<string, T>();
  for (const f of [...forms].sort((a, b) => a.version - b.version)) byId.set(f.id, f);
  return [...byId.values()];
}

/** Số màu "Dịu ấm" (1–5) của form ở vị trí `index` trên trang chủ, xoay vòng. Không có trong danh sách thì màu 1. */
export function formTone(index: number): number {
  return index < 0 ? 1 : (index % 5) + 1;
}

/** Trang chủ chỉ hiện thẻ khi có tối đa chừng này biểu mẫu; nhiều hơn thì 2 thẻ đầu + "Xem tất cả" (ui.md màn hình 2). */
export const HOME_FORM_LIMIT = 2;

/**
 * Các thẻ biểu mẫu hiện ở trang chủ. Ít biểu mẫu thì hiện hết theo thứ tự cũ; nhiều thì chọn
 * `HOME_FORM_LIMIT` form có phiếu sửa gần nhất (form chưa có phiếu xếp sau, theo thứ tự cũ).
 * `index` là vị trí trong danh sách đầy đủ: màu thẻ và màu nhóm phiếu bám theo nó nên không đổi khi thẻ đổi chỗ.
 */
export function homeForms<T extends { id: string }>(
  forms: readonly T[],
  records: readonly { formId: string; updatedAt: string }[],
): { form: T; index: number }[] {
  const all = forms.map((form, index) => ({ form, index }));
  if (forms.length <= HOME_FORM_LIMIT) return all;
  const lastEdit = new Map<string, string>();
  for (const r of records) {
    if ((lastEdit.get(r.formId) ?? '') < r.updatedAt) lastEdit.set(r.formId, r.updatedAt);
  }
  // Sort ổn định: hai form cùng mốc (hoặc đều chưa có phiếu) giữ thứ tự cũ
  return all
    .sort((a, b) => (lastEdit.get(b.form.id) ?? '').localeCompare(lastEdit.get(a.form.id) ?? ''))
    .slice(0, HOME_FORM_LIMIT);
}

/** Bỏ dấu tiếng Việt và hạ chữ thường để tìm "ho gia dinh" ra "Khảo sát hộ gia đình". */
export function foldText(s: string): string {
  // Hạ chữ thường trước: "Đ" hoa chỉ thành "đ" sau bước này, rồi mới đổi sang "d"
  return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd');
}

/** Lọc biểu mẫu theo ô tìm ở trang "Tất cả biểu mẫu": khớp một phần tên, không phân biệt dấu và hoa thường. */
export function filterForms<T extends { title: string }>(forms: readonly { form: T; index: number }[], query: string) {
  const q = foldText(query.trim());
  return q === '' ? [...forms] : forms.filter((x) => foldText(x.form.title).includes(q));
}

/** Ô tìm tên phiếu ở trang chủ: khớp một phần, không phân biệt dấu và hoa thường; ô trống thì khớp hết. */
export function matchesQuery(text: string, query: string): boolean {
  const q = foldText(query.trim());
  return q === '' || foldText(text).includes(q);
}
