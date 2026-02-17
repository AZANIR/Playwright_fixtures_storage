/**
 * Приклад тесту, який використовує попередньо збережений стан авторизації.
 * Запускати з проектом, у якому вказано storageState та dependencies: ['setup'].
 * Контекст браузера вже містить cookies після логіну — додатково логінитися не потрібно.
 */

import { test, expect } from '@playwright/test';

test('сторінка вже залогінована', async ({ page }) => {
  // Переходимо на захищену сторінку — сесія вже є завдяки storageState
  await page.goto('https://the-internet.herokuapp.com/secure');

  // Перевіряємо, що бачимо контент для залогінених
  await expect(page.getByText('You logged into a secure area!')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Logout' })).toBeVisible();
});
