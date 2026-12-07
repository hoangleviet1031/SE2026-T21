import { expect, test, type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { API, TOKENS, authHeaders, login } from './helpers';

// Nút Xuất ở trang chủ (design §4.6, ui.md màn hình 2, ticket TV3-09): supervisor/owner tải được file
// thật, surveyor không thấy nút, cần mạng.

const FORM_TITLE = 'Khảo sát hộ gia đình';
const formRow = (page: Page) => page.getByRole('listitem').filter({ hasText: FORM_TITLE });

/**
 * lan là supervisor ở demo-yte nhưng chỉ là surveyor ở demo-nongnghiep, và /me sắp theo id nên app mở
 * demo-nongnghiep trước. Chọn demo-yte bằng bộ chọn dự án như người dùng.
 */
async function loginSupervisorYte(page: Page) {
  await login(page, 'lan');
  const switcher = page.getByTestId('project-switcher');
  await switcher.getByRole('button', { expanded: false }).click();
  await switcher.getByRole('listitem').getByRole('button', { name: /Y tế xã \(demo\)/ }).click();
  await expect(switcher.getByRole('button', { expanded: false })).toHaveAccessibleName('Y tế xã (demo)');
}

test('supervisor bấm "Xuất CSV": tải file .csv có BOM, có phiếu của dự án', async ({ page, request }) => {
  const name = `Hộ xuất ${Date.now()}`;
  const put = await request.put(`${API}/records/${crypto.randomUUID()}`, {
    headers: { ...authHeaders(TOKENS.minh), 'Idempotency-Key': crypto.randomUUID() },
    data: { formId: 'household-survey', formVersion: 1, baseVersion: 0, deleted: false, data: { householdName: name } },
  });
  expect(put.status()).toBe(201);

  await loginSupervisorYte(page);
  // Hai lựa chọn nằm trong nút [Xuất ▾] (TV1-12 b2, design §4.6)
  await formRow(page).getByRole('button', { name: 'Xuất', exact: true }).click();
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    formRow(page).getByRole('button', { name: 'Xuất CSV' }).click(),
  ]);
  expect(download.suggestedFilename()).toBe('household-survey.csv');
  const bytes = readFileSync(await download.path());
  expect([...bytes.subarray(0, 3)]).toEqual([0xef, 0xbb, 0xbf]);
  const text = bytes.toString('utf8');
  expect(text).toContain('id,version,updatedAt,updatedBy,updatedByName,formVersion,deleted,householdName');
  expect(text).toContain(name);
});

test('supervisor bấm "Xuất JSON": file có forms và records', async ({ page }) => {
  await loginSupervisorYte(page);
  await formRow(page).getByRole('button', { name: 'Xuất', exact: true }).click();
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    formRow(page).getByRole('button', { name: 'Xuất JSON' }).click(),
  ]);
  expect(download.suggestedFilename()).toBe('household-survey.json');
  const body = JSON.parse(readFileSync(await download.path(), 'utf8')) as { forms: unknown[]; records: unknown[] };
  expect(body.forms.length).toBeGreaterThan(0);
  expect(Array.isArray(body.records)).toBe(true);
});

test('supervisor bấm "Xuất GeoJSON": file .geojson là FeatureCollection', async ({ page }) => {
  await loginSupervisorYte(page);
  await formRow(page).getByRole('button', { name: 'Xuất', exact: true }).click();
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    formRow(page).getByRole('button', { name: 'Xuất GeoJSON' }).click(),
  ]);
  expect(download.suggestedFilename()).toBe('household-survey.geojson');
  const body = JSON.parse(readFileSync(await download.path(), 'utf8')) as { type: string; features: unknown[] };
  expect(body.type).toBe('FeatureCollection');
  expect(Array.isArray(body.features)).toBe(true);
});

test('chọn khoảng ngày: ngày bắt đầu sau ngày kết thúc thì báo, không tải; khoảng tương lai thì file không có phiếu', async ({ page }) => {
  await loginSupervisorYte(page);
  const row = formRow(page);
  await row.getByRole('button', { name: 'Xuất', exact: true }).click();
  await row.getByLabel('Từ ngày').fill('2099-01-10');
  await row.getByLabel('Đến ngày').fill('2099-01-05');
  await row.getByRole('button', { name: 'Xuất CSV' }).click();
  await expect(row.getByRole('alert')).toHaveText('⚠ Ngày bắt đầu phải trước hoặc bằng ngày kết thúc');

  await row.getByLabel('Đến ngày').fill('2099-01-20');
  const [download] = await Promise.all([page.waitForEvent('download'), row.getByRole('button', { name: 'Xuất CSV' }).click()]);
  const lines = readFileSync(await download.path(), 'utf8').split(/\r?\n/).filter((l) => l !== '');
  expect(lines).toHaveLength(1); // chỉ có dòng tiêu đề
});

test('surveyor không thấy nút Xuất', async ({ page }) => {
  await login(page, 'minh');
  await expect(formRow(page).getByRole('button', { name: 'Tạo phiếu mới' })).toBeVisible();
  await expect(formRow(page).getByRole('button', { name: 'Xuất CSV' })).toHaveCount(0);
  await expect(formRow(page).getByRole('button', { name: 'Xuất JSON' })).toHaveCount(0);
  await expect(formRow(page).getByRole('button', { name: 'Xuất GeoJSON' })).toHaveCount(0);
  await expect(formRow(page).getByRole('button', { name: 'Xuất', exact: true })).toHaveCount(0);
});

test('offline: nút Xuất bị khoá, báo cần mạng', async ({ page, context }) => {
  await loginSupervisorYte(page);
  await expect(formRow(page).getByRole('button', { name: 'Xuất', exact: true })).toBeEnabled();
  await context.setOffline(true);
  await expect(formRow(page).getByRole('button', { name: 'Xuất', exact: true })).toBeDisabled();
  await expect(formRow(page).getByTestId('export-offline')).toHaveText('Cần kết nối mạng để xuất');
});

test('đang mở [Xuất ▾] mà mất mạng: có mạng lại thì hai lựa chọn không tự hiện', async ({ page, context }) => {
  await loginSupervisorYte(page);
  const toggle = formRow(page).getByRole('button', { name: 'Xuất', exact: true });
  await toggle.click();
  await expect(formRow(page).getByRole('button', { name: 'Xuất CSV' })).toBeVisible();
  await context.setOffline(true);
  await expect(toggle).toBeDisabled();
  await context.setOffline(false);
  await expect(toggle).toBeEnabled();
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(formRow(page).getByRole('button', { name: 'Xuất CSV' })).toHaveCount(0);
  await expect(formRow(page).getByRole('button', { name: 'Xuất JSON' })).toHaveCount(0);
});
