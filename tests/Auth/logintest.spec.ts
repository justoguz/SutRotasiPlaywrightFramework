import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('https://admin.dev.sutrotasi.com/');
});

test.describe('Login Test', () => {
  test('Successful Login', async ({ page }) => {

    const usernameInput = page.locator('input[name="username"]');
    const passwordInput = page.locator('input[name="password"]');
    const loginButton   = page.getByRole('button', { name: 'Giriş Yap' });

    await expect(usernameInput).toBeVisible();
    await usernameInput.fill('lastadmintest');

    await expect(passwordInput).toBeVisible();
    await passwordInput.fill('test123');

    await expect(loginButton).toBeEnabled();
    await loginButton.click();

    await expect(page).toHaveURL(/dashboard|panel|admin/i);
  });
});
