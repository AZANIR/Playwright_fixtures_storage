/**
 * Приклад базових операцій з localStorage у Playwright.
 * Цей код призначений для використання всередині тесту (page вже створено фікстурою).
 *
 * Перед використанням: await page.goto('/'); або будь-яка сторінка в тому ж origin.
 */

import { Page } from '@playwright/test';

/**
 * Демонстрація запису, читання та видалення в localStorage.
 * Викликати з тесту, передавши об'єкт page.
 */
export async function demonstrateBasicOperations(page: Page): Promise<void> {
  // ——— Запис ———
  // Виконуємо код у контексті сторінки: setItem зберігає рядок за ключем
  await page.evaluate(() => {
    localStorage.setItem('key', 'value');
  });

  // ——— Читання ———
  // evaluate повертає результат виконання функції з браузера в тест
  const storedValue = await page.evaluate(() => {
    return localStorage.getItem('key');
  });
  console.log(storedValue); // 'value'

  // ——— Перевірка кількості записів ———
  const length = await page.evaluate(() => localStorage.length);
  console.log('Кількість записів:', length);

  // ——— Отримання ключа за індексом ———
  const firstKey = await page.evaluate(() => localStorage.key(0));
  console.log('Перший ключ:', firstKey); // 'key'

  // ——— Видалення одного ключа ———
  await page.evaluate(() => {
    localStorage.removeItem('key');
  });
  const afterRemove = await page.evaluate(() => localStorage.getItem('key'));
  console.log('Після removeItem:', afterRemove); // null

  // ——— Очищення всього сховища (обережно: видаляє всі ключі для цього origin) ———
  await page.evaluate(() => {
    localStorage.clear();
  });
}
