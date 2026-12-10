import { test, expect } from '@playwright/test';

const url = 'https://page.blubybcadigital.id/bluconsent?mid=';

test.skip(!!process.env.CI, 'Disabled in CI');
test.describe.configure({ mode: 'parallel' });

test.describe('Unsubscribe BCA', () => {
  for (let i = 10000; i < 11000; i++) {
    test(`Submitted: ${i}`, async ({ page }) => {
      await page.goto(`${url}${i}`);
      await page.getByRole('button', { name: 'Aku Unsubscribe yah' }).click();
      await expect(page).toHaveURL('https://page.blubybcadigital.id/bluconsent/success');
      //await expect(page.getByRole('heading', { name: 'Kamu sudah Unsubscribe' })).toBeVisible();
      //console.info(`Submitted: ${i}`);
      //await page.waitForTimeout(1000);
    });
  }
});
