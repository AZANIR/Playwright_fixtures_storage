/**
 * Setup: логін та збереження стану авторизації у файл.
 *
 * Виконується проектом "setup" першим (dependencies у chromium-authenticated).
 * Зберігає cookies, localStorage, sessionStorage у JSON — наступні тести
 * відкривають браузер з уже завантаженим станом, без повторного логіну.
 *
 * Сайт: the-internet.herokuapp.com (публічні credentials для навчання)
 *
 * @see docs/05-storage-state/README.md
 */

import { test as setup, expect } from '@playwright/test';

const authFile = 'playwright/.auth/user.json';

setup('authenticate', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/login', {
    waitUntil: 'domcontentloaded',
    timeout: 60_000,
  });
  await page.locator('#username').fill('tomsmith');
  await page.locator('#password').fill('SuperSecretPassword!');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL(/\/secure/, { timeout: 15_000 });
  await expect(page.getByText('You logged into a secure area!')).toBeVisible();

  // Зберігаємо стан контексту (cookies, storage) — використовується в chromium-authenticated
  await page.context().storageState({ path: authFile });
});
