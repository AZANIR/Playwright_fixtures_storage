/**
 * Тести з попередньо збереженим storage state.
 *
 * Перед цими тестами виконується auth.setup: логін і збереження cookies/storage
 * у файл. Проект chromium-authenticated завантажує цей файл — браузер стартує
 * вже залогінений. Тести перевіряють функціонал для авторизованого користувача
 * без повторного логіну в кожному тесті.
 *
 * Запуск: npm run test:storage-state (або --project=chromium-authenticated)
 *
 * @see docs/05-storage-state/README.md
 * @see examples/auth.setup.ts
 */

import { test, expect } from '@playwright/test';

test('сторінка вже залогінована завдяки storageState', async ({ page }) => {
  // Контекст має cookies після логіну з auth.setup — переходимо на захищену сторінку
  await page.goto('https://the-internet.herokuapp.com/secure');
  await expect(page.getByText('You logged into a secure area!')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Logout' })).toBeVisible();
});
