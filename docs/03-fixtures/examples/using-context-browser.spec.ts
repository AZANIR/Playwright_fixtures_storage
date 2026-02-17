/**
 * Приклад використання фікстур context та browserName.
 * context дає доступ до налаштувань контексту (cookies, storage тощо);
 * browserName — для умовної логіки залежно від браузера.
 */

import { test, expect } from '@playwright/test';

test('використання context та page', async ({ context, page }) => {
  // context — це BrowserContext; page належить цьому контексту
  // Можна встановити, наприклад, viewport або геолокацію для всього контексту
  await page.goto('https://playwright.dev/');
  await expect(page).toHaveTitle(/Playwright/);
});

test('умовна логіка залежно від браузера', async ({ page, browserName }) => {
  await page.goto('https://playwright.dev/');

  // browserName: 'chromium' | 'firefox' | 'webkit'
  if (browserName === 'webkit') {
    // Додаткова перевірка або обхід для WebKit
  }

  await expect(page).toHaveTitle(/Playwright/);
});
