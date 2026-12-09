import { expect, test, type APIRequestContext, type Page } from '@playwright/test';
import { TOKENS, authHeaders, createProject, login, setMembership } from './helpers';

// Lọc theo người tạo ở danh sách phiếu (design §4.8, TV2-18): chỉ giám sát viên và Owner thấy.

const created: string[] = [];

test.afterEach(async ({ request }) => {
  for (const id of created.splice(0)) {
    await setMembership(request, id, 'u_lan', null);
    await setMembership(request, id, 'u_minh', null);
  }
});

/** Dự án riêng một biểu mẫu; mỗi người trong `authors` tạo một phiếu mang tên mình. */
async function seed(request: APIRequestContext, authors: ('lan' | 'minh')[]) {
  const id = `c-${crypto.randomUUID().slice(0, 8)}`;
  const name = `Dự án người tạo ${id}`;
  await createProject(request, id, name);
  created.push(id);
  await setMembership(request, id, 'u_lan', 'supervisor');
  await setMembership(request, id, 'u_minh', 'surveyor');
  const api = (path: string) => `http://localhost:3001/api/projects/${id}${path}`;
  const form = await request.post(api('/forms'), {
    headers: authHeaders(TOKENS.lan),
    data: { id: 'm1', title: `Mẫu ${id}`, fields: [{ id: 'ten', type: 'text', label: 'Tên' }] },
  });
  expect(form.status()).toBe(201);
  for (const author of authors) {
    const res = await request.put(api(`/records/${crypto.randomUUID()}`), {
      headers: { ...authHeaders(TOKENS[author]), 'Idempotency-Key': crypto.randomUUID() },
      data: { formId: 'm1', formVersion: 1, baseVersion: 0, data: { ten: `Phiếu ${author}` }, deleted: false },
    });
    expect(res.status()).toBe(201);
  }
  return { id, name };
}

async function openProject(page: Page, user: 'lan' | 'minh', name: string) {
  await login(page, user);
  const switcher = page.getByTestId('project-switcher');
  await switcher.getByRole('button', { expanded: false }).click();
  await switcher.getByRole('listitem').getByRole('button').filter({ hasText: name }).click();
  await expect(switcher.getByRole('button', { expanded: false })).toHaveAccessibleName(name);
}

test('giám sát viên: thấy tên người tạo trên dòng, lọc theo người tạo', async ({ page, request }) => {
  const s = await seed(request, ['lan', 'minh']);
  await openProject(page, 'lan', s.name);
  await expect(page.getByTestId('record-title')).toHaveCount(2);

  const creator = page.getByRole('combobox', { name: 'Người tạo' });
  const minh = (await creator.locator('option').allTextContents()).find((t) => /minh/i.test(t));
  expect(minh).toBeDefined();
  await creator.selectOption({ label: minh });
  await expect(page.getByTestId('record-title')).toHaveText(['Phiếu minh']);
  await expect(page.getByTestId('record-creator')).toHaveText([`Người tạo: ${minh}`]);

  await creator.selectOption('');
  await expect(page.getByTestId('record-title')).toHaveCount(2);
});

test('giám sát viên: chỉ một người có phiếu thì không có ô lọc, vẫn hiện tên', async ({ page, request }) => {
  const s = await seed(request, ['minh']);
  await openProject(page, 'lan', s.name);
  await expect(page.getByTestId('record-creator')).toHaveCount(1);
  await expect(page.getByRole('combobox', { name: 'Người tạo' })).toHaveCount(0);
});

test('điều tra viên: không có ô lọc và tên người tạo', async ({ page, request }) => {
  const s = await seed(request, ['lan', 'minh']);
  await openProject(page, 'minh', s.name);
  await expect(page.getByTestId('record-title')).toHaveText(['Phiếu minh']);
  await expect(page.getByRole('combobox', { name: 'Người tạo' })).toHaveCount(0);
  await expect(page.getByTestId('record-creator')).toHaveCount(0);
});

test('giám sát viên: người tạo đã bị rút ghi "(đã rời dự án)" sau khi mở màn Thành viên', async ({ page, request }) => {
  const s = await seed(request, ['lan', 'minh']);
  await openProject(page, 'lan', s.name);
  const minhRow = page.getByTestId('record-creator').filter({ hasText: /minh/i });
  await expect(minhRow).toHaveCount(1);

  // Minh bị rút khỏi dự án; máy chưa tải danh sách thành viên mới thì không đoán là đã rời (design §6.2)
  await setMembership(request, s.id, 'u_minh', null);
  await expect(page.getByText('(đã rời dự án)')).toHaveCount(0);

  await page.getByRole('link', { name: 'Thành viên' }).click();
  await expect(page.getByTestId('members')).toBeVisible({ timeout: 10_000 });
  await page.getByRole('link', { name: 'Phiếu', exact: true }).click();
  await expect(minhRow).toHaveText(/\(đã rời dự án\)$/, { timeout: 10_000 });
  await expect(page.getByTestId('record-creator').filter({ hasText: '(đã rời dự án)' })).toHaveCount(1);
});
