import { expect, test, type Page } from '@playwright/test';
import { login } from './helpers';

// N30 (design §8): `5xx` ở pull, forms của vòng đồng bộ không bị nuốt: trang chủ báo "Máy chủ đang lỗi,
// sẽ thử lại", nút Đồng bộ thử lại được, vòng sau thành công thì hết báo. Phiếu vẫn được gửi.

const FAULTS = 'http://localhost:3001/api/__test/faults';

test.afterEach(async ({ request }) => {
  await request.delete(FAULTS);
});

async function ready(page: Page) {
  await login(page);
  await expect(page.getByText('Khảo sát hộ gia đình', { exact: true })).toBeVisible();
}

for (const [step, match] of [
  ['pull', '/records'],
  ['forms', '/forms'],
] as const) {
  test(`N30: ${step} trả 500: báo máy chủ lỗi, bấm Đồng bộ thì hết báo`, async ({ page, request }) => {
    await ready(page);
    await request.post(FAULTS, { data: { mode: '500', count: 1, match } });
    await page.getByRole('button', { name: 'Đồng bộ' }).click();
    await expect(page.getByTestId('sync-failure')).toHaveText('⚠ Máy chủ đang lỗi, sẽ thử lại');

    await page.getByRole('button', { name: 'Đồng bộ' }).click();
    await expect(page.getByTestId('sync-failure')).toHaveCount(0);
  });
}

test('N30: forms lỗi sau khi gửi phiếu: phiếu vẫn lên server (Đã đồng bộ), vẫn báo lỗi', async ({ page, request }) => {
  await ready(page);
  await request.post(FAULTS, { data: { mode: '500', count: 1, match: '/forms' } });
  const name = `Hộ N30 ${crypto.randomUUID().slice(0, 8)}`;
  await page.getByRole('button', { name: 'Tạo phiếu mới' }).click();
  await page.locator('input[name=householdName]').fill(name);
  await page.getByRole('button', { name: 'Lưu' }).click();
  const state = page.getByTestId('records').getByRole('listitem').filter({ hasText: name }).getByTestId('sync-state');
  await expect(state).toHaveText('Đã đồng bộ');
  await expect(page.getByTestId('sync-failure')).toBeVisible();
});
