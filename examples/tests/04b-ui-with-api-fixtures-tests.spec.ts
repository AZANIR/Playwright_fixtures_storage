/**
 * Тести UI з доступом до API-фікстур (mergeTests).
 *
 * Використовують mergedTest = mergeTests(apiTest, uiTest) — мають і page, і request, і apiBaseUrl.
 *
 * @see docs/04-custom-fixtures/README.md
 * @see examples/fixtures.ts
 */

import { mergedTest, expect } from '../fixtures';

mergedTest('UI: заголовок сторінки Playwright', async ({ page }) => {
  // UI-фікстура page — перевіряємо інтерфейс
  await page.goto('https://playwright.dev');
  await expect(page).toHaveTitle(/Playwright/);
});

mergedTest('UI + API: дані з API збігаються з очікуваннями для UI', async ({
  page,
  request,
  apiBaseUrl,
}) => {
  // Отримуємо дані через API (підготовка)
  const response = await request.get(`${apiBaseUrl}/users/1`);
  const user = await response.json();
  expect(user.name).toBeDefined();

  // Переходимо на сторінку та перевіряємо щось (симуляція: могли б показати user.name в UI)
  await page.goto('https://playwright.dev');
  await expect(page).toHaveTitle(/Playwright/);
  // У реальному сценарії: expect(page.getByText(user.name)).toBeVisible()
});
