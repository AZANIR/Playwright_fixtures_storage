/**
 * Тести демонстрації вбудованих фікстур Playwright.
 *
 * Фікстури — це заздалегідь підготовлені ресурси (page, context, browser),
 * які Playwright передає в тест. Аргумент { page } у функції тесту означає,
 * що потрібна фікстура page; Playwright сам її створить і очистить після тесту.
 *
 * @see docs/03-fixtures/README.md
 */

import { test, expect } from '@playwright/test';

test('базовий тест з фікстурою page', async ({ page }) => {
  // { page } — дефолтна фікстура: ізольована сторінка браузера для цього тесту
  await page.goto('/');
  await expect(page).toHaveTitle(/Playwright/);
});

test('використання context і page', async ({ context, page }) => {
  // context — BrowserContext; page належить цьому контексту.
  // Потрібен, коли треба налаштовувати cookies, permissions, viewport для всього контексту
  await page.goto('/');
  await expect(page).toHaveTitle(/Playwright/);
});

test('умовна логіка за browserName', async ({ page, browserName }) => {
  // browserName — рядок 'chromium' | 'firefox' | 'webkit'.
  // Корисно для умовної логіки, наприклад обхід багів у конкретному браузері
  await page.goto('/');
  expect(['chromium', 'firefox', 'webkit']).toContain(browserName);
  await expect(page).toHaveTitle(/Playwright/);
});
