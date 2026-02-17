/**
 * Приклад використання вбудованої фікстури page.
 * Playwright автоматично створює сторінку для тесту та передає її як аргумент.
 */

import { test, expect } from '@playwright/test';

test('базовий тест з фікстурою page', async ({ page }) => {
  // page вже створено; переходимо на сторінку (baseURL задано в конфігу)
  await page.goto('/');

  // Перевіряємо заголовок сторінки
  await expect(page).toHaveTitle(/Playwright/);
});

test('тест з кількома діями на page', async ({ page }) => {
  await page.goto('/');

  // Клік по посиланню — перехід на іншу сторінку
  await page.getByRole('link', { name: 'Get started' }).first().click();

  // Перевіряємо, що перейшли на сторінку з документацією
  await expect(page).toHaveURL(/.*intro/);
});
