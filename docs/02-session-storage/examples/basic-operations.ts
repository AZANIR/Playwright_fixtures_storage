/**
 * Приклад базових операцій з sessionStorage у Playwright.
 * API аналогічне localStorage; дані живуть лише в межах поточної вкладки.
 *
 * Перед використанням: await page.goto('/'); або будь-яка сторінка в тому ж origin.
 */

import { Page } from '@playwright/test';

/**
 * Демонстрація запису, читання та видалення в sessionStorage.
 */
export async function demonstrateBasicOperations(page: Page): Promise<void> {
  // ——— Запис ———
  await page.evaluate(() => {
    sessionStorage.setItem('key', 'value');
  });

  // ——— Читання ———
  const storedValue = await page.evaluate(() => {
    return sessionStorage.getItem('key');
  });
  console.log(storedValue); // 'value'

  // ——— Кількість записів ———
  const length = await page.evaluate(() => sessionStorage.length);

  // ——— Видалення за ключем ———
  await page.evaluate(() => {
    sessionStorage.removeItem('key');
  });

  // ——— Очищення всього sessionStorage для цієї вкладки ———
  await page.evaluate(() => {
    sessionStorage.clear();
  });
}
