/**
 * Setup-тест для збереження стану авторизації.
 * Виконується першим (проект "setup"); після логіну зберігає cookies та storage у файл.
 * Для навчальних цілей використовується the-internet.herokuapp.com (публічні credentials).
 */

import { test as setup, expect } from '@playwright/test';

const authFile = 'playwright/.auth/user.json';

setup('authenticate', async ({ page }) => {
  // Переходимо на сторінку логіну
  await page.goto('https://the-internet.herokuapp.com/login');

  // Заповнюємо форму (публічні тестові дані)
  await page.getByLabel('Username').fill('tomsmith');
  await page.getByLabel('Password').fill('SuperSecretPassword!');
  await page.getByRole('button', { name: 'Login' }).click();

  // Чекаємо успішного переходу (редирект на /secure)
  await expect(page).toHaveURL(/\/secure/);
  await expect(page.getByText('You logged into a secure area!')).toBeVisible();

  // Зберігаємо стан контексту (cookies, localStorage, sessionStorage) у файл
  await page.context().storageState({ path: authFile });
});
