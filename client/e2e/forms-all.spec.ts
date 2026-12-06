import { expect, test, type APIRequestContext, type Page } from '@playwright/test';
import { TOKENS, authHeaders, createProject, login, setMembership } from './helpers';

// Trang chủ nhiều biểu mẫu + trang "Tất cả biểu mẫu" (ui.md màn hình 2, 2b): từ 3 biểu mẫu trang chủ chỉ hiện
// 2 thẻ gần dùng nhất và "Xem tất cả (N) →"; trang riêng có dòng gọn, ô tìm, "⋯" cho Sửa form / Xuất.

const created: string[] = [];

test.afterEach(async ({ request }) => {
  for (const id of created.splice(0)) {
    await setMembership(request, id, 'u_lan', null);
    await setMembership(request, id, 'u_minh', null);
  }
});

/**
 * Dự án riêng với `count` biểu mẫu "Mẫu 1…" (tên có đuôi id để không trùng giữa các lần chạy). Chỉ phiếu của
 * mẫu `count` (mới nhất) và mẫu 2 (cũ hơn) có phiếu, nên hai thẻ gần dùng nhất là mẫu `count` rồi mẫu 2.
 */
async function seed(request: APIRequestContext, count: number) {
  const id = `b-${crypto.randomUUID().slice(0, 8)}`;
  const name = `Dự án mẫu ${id}`;
  await createProject(request, id, name);
  created.push(id);
  await setMembership(request, id, 'u_lan', 'supervisor');
  await setMembership(request, id, 'u_minh', 'surveyor');
  const api = (path: string) => `http://localhost:3001/api/projects/${id}${path}`;
  const title = (n: number) => `Mẫu ${n} ${id}`;
  for (let n = 1; n <= count; n++) {
    const res = await request.post(api('/forms'), {
      headers: authHeaders(TOKENS.lan),
      data: { id: `m${n}`, title: title(n), fields: [{ id: 'ten', type: 'text', label: 'Tên' }] },
    });
    expect(res.status()).toBe(201);
  }
  for (const n of [2, count]) {
    const res = await request.put(api(`/records/${crypto.randomUUID()}`), {
      headers: { ...authHeaders(TOKENS.lan), 'Idempotency-Key': crypto.randomUUID() },
      data: { formId: `m${n}`, formVersion: 1, baseVersion: 0, data: { ten: `Phiếu ${n}` }, deleted: false },
    });
    expect(res.status()).toBe(201);
  }
  return { id, name, title };
}

async function openProject(page: Page, user: 'lan' | 'minh', name: string) {
  await login(page, user);
  const switcher = page.getByTestId('project-switcher');
  await switcher.getByRole('button', { expanded: false }).click();
  await switcher.getByRole('listitem').getByRole('button').filter({ hasText: name }).click();
  await expect(switcher.getByRole('button', { expanded: false })).toHaveAccessibleName(name);
}

test('2 biểu mẫu: hiện cả hai thẻ, không có "Xem tất cả"', async ({ page, request }) => {
  const s = await seed(request, 2);
  await openProject(page, 'lan', s.name);
  await expect(page.getByRole('button', { name: 'Tạo phiếu mới' })).toHaveCount(2);
  await expect(page.getByTestId('all-forms-link')).toHaveCount(0);
});

test('4 biểu mẫu: trang chủ chỉ 2 thẻ gần dùng nhất, "Xem tất cả (4)" mở trang riêng, tìm, tạo phiếu, quay lại', async ({
  page,
  request,
}) => {
  const s = await seed(request, 4);
  await openProject(page, 'lan', s.name);

  // Hai thẻ: mẫu 4 (phiếu mới nhất) rồi mẫu 2; mẫu 1 và 3 không hiện thẻ
  const cards = page.locator('ul.forms > li');
  await expect(cards).toHaveCount(2);
  await expect(cards.nth(0)).toContainText(s.title(4));
  await expect(cards.nth(1)).toContainText(s.title(2));
  await expect(cards.filter({ hasText: s.title(1) })).toHaveCount(0);

  await page.getByTestId('all-forms-link').click();
  await expect(page).toHaveURL(/#\/forms$/);
  const all = page.getByTestId('all-forms');
  await expect(all.getByRole('heading', { name: 'Tất cả biểu mẫu (4)' })).toBeVisible();
  await expect(all.getByRole('listitem')).toHaveCount(4);

  // Ô tìm: không phân biệt dấu và hoa thường
  await all.getByRole('searchbox', { name: 'Tìm biểu mẫu' }).fill(`mau 3 ${s.id.toUpperCase()}`);
  await expect(all.getByRole('listitem')).toHaveCount(1);
  await expect(all.getByRole('listitem')).toContainText(s.title(3));
  await all.getByRole('searchbox', { name: 'Tìm biểu mẫu' }).fill('không có biểu mẫu này');
  await expect(page.getByTestId('no-forms')).toHaveText('Không có biểu mẫu nào khớp.');
  await all.getByRole('searchbox', { name: 'Tìm biểu mẫu' }).fill('');

  // "Tạo" mở phiếu mới của đúng biểu mẫu
  await all.getByRole('listitem').filter({ hasText: s.title(1) }).getByRole('button', { name: 'Tạo' }).click();
  await expect(page).toHaveURL(/#\/fill\/m1\//);
  await page.goBack();
  await expect(all.getByRole('heading', { name: 'Tất cả biểu mẫu (4)' })).toBeVisible();

  await all.getByRole('link', { name: '← Quay lại' }).click();
  await expect(page.getByRole('heading', { name: 'Biểu mẫu', exact: true })).toBeVisible();
});

test('giám sát viên: "⋯" mở Sửa form và Xuất, mỗi lần một dòng; "+ Biểu mẫu mới" ở cuối', async ({ page, request }) => {
  const s = await seed(request, 3);
  await openProject(page, 'lan', s.name);
  await page.getByTestId('all-forms-link').click();
  const all = page.getByTestId('all-forms');
  const row = (n: number) => all.getByRole('listitem').filter({ hasText: s.title(n) });

  await expect(row(1).getByRole('link', { name: 'Sửa form' })).toHaveCount(0);
  await row(1).getByRole('button', { name: `Thêm tuỳ chọn cho ${s.title(1)}` }).click();
  await expect(row(1).getByRole('link', { name: 'Sửa form' })).toHaveAttribute('href', '#/builder/m1');
  await expect(row(1).getByRole('button', { name: 'Xuất', exact: true })).toBeVisible();

  await row(2).getByRole('button', { name: `Thêm tuỳ chọn cho ${s.title(2)}` }).click();
  await expect(row(1).getByRole('link', { name: 'Sửa form' })).toHaveCount(0);
  await expect(row(2).getByRole('link', { name: 'Sửa form' })).toBeVisible();
  await expect(all.getByRole('link', { name: '+ Biểu mẫu mới' })).toHaveAttribute('href', '#/builder');
});

test('điều tra viên: thấy danh sách và nút Tạo, không có "⋯", Sửa form, Biểu mẫu mới', async ({ page, request }) => {
  const s = await seed(request, 3);
  await openProject(page, 'minh', s.name);
  await page.getByTestId('all-forms-link').click();
  const all = page.getByTestId('all-forms');
  await expect(all.getByRole('listitem')).toHaveCount(3);
  await expect(all.getByRole('button', { name: 'Tạo' })).toHaveCount(3);
  await expect(all.getByRole('button', { name: /Thêm tuỳ chọn/ })).toHaveCount(0);
  await expect(all.getByRole('link', { name: '+ Biểu mẫu mới' })).toHaveCount(0);
});

test('trang riêng dùng được khi ngoại tuyến (chỉ đọc IndexedDB)', async ({ page, request }) => {
  const s = await seed(request, 3);
  await openProject(page, 'lan', s.name);
  await page.context().setOffline(true);
  await page.getByTestId('all-forms-link').click();
  await expect(page.getByTestId('all-forms').getByRole('listitem')).toHaveCount(3);
  await page.context().setOffline(false);
});

test('2 biểu mẫu: danh sách phiếu không có ô tìm tên và ô lọc biểu mẫu', async ({ page, request }) => {
  const few = await seed(request, 2);
  await openProject(page, 'lan', few.name);
  await expect(page.getByTestId('record-group')).toHaveCount(1);
  await expect(page.getByRole('searchbox', { name: 'Tìm tên phiếu' })).toHaveCount(0);
  await expect(page.getByRole('combobox', { name: 'Biểu mẫu' })).toHaveCount(0);
});

test('4 biểu mẫu: ô tìm tên và lọc theo biểu mẫu ở danh sách phiếu', async ({ page, request }) => {
  const s = await seed(request, 4);
  await openProject(page, 'lan', s.name);
  await expect(page.getByTestId('record-group')).toHaveCount(2);

  // Tìm không dấu, không phân biệt hoa thường: "phieu 4" chỉ ra phiếu của mẫu 4
  const search = page.getByRole('searchbox', { name: 'Tìm tên phiếu' });
  await search.fill('PHIEU 4');
  await expect(page.getByTestId('record-title')).toHaveText(['Phiếu 4']);
  await search.fill('khong co');
  await expect(page.getByTestId('no-records')).toHaveText('Không có phiếu nào khớp.');

  // Lọc theo biểu mẫu: chọn mẫu 2 thì chỉ còn phiếu của mẫu 2; ô tìm trống lại
  await search.fill('');
  await page.getByRole('combobox', { name: 'Biểu mẫu' }).selectOption({ label: s.title(2) });
  await expect(page.getByTestId('record-group')).toHaveCount(1);
  await expect(page.getByTestId('record-title')).toHaveText(['Phiếu 2']);
  // Chọn mẫu 2 mà tìm "4" thì rỗng: hai bộ lọc cùng áp dụng
  await search.fill('4');
  await expect(page.getByTestId('no-records')).toHaveText('Không có phiếu nào khớp.');
});
