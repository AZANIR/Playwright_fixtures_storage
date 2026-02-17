/**
 * Допоміжні функції для роботи з localStorage в Playwright.
 * Зручно використовувати в тестах для запису та читання даних у браузерному сховищі.
 */

import { Page } from '@playwright/test';

/**
 * Записує значення в localStorage на сторінці.
 * @param page — сторінка Playwright (контекст браузера)
 * @param key — ключ (рядок)
 * @param value — значення (зберігається як рядок)
 */
export async function writeToLocalStorage(
  page: Page,
  key: string,
  value: string
): Promise<void> {
  // page.evaluate приймає лише один аргумент; передаємо об'єкт
  await page.evaluate(
    ({ k, v }) => {
      localStorage.setItem(k, v);
    },
    { k: key, v: value }
  );
}

/**
 * Читає значення з localStorage за ключем.
 * @param page — сторінка Playwright
 * @param key — ключ
 * @returns значення або null, якщо ключа немає
 */
export async function readFromLocalStorage(
  page: Page,
  key: string
): Promise<string | null> {
  return page.evaluate(
    (k: string) => localStorage.getItem(k),
    key
  );
}

/**
 * Видаляє один запис за ключем.
 */
export async function removeFromLocalStorage(
  page: Page,
  key: string
): Promise<void> {
  await page.evaluate(
    (k) => {
      localStorage.removeItem(k);
    },
    key
  );
}

/**
 * Приклад використання в тесті (псевдокод):
 *
 * const keyName = 'user';
 * const userName = 'John Doe';
 * await writeToLocalStorage(page, keyName, userName);
 *
 * const retrieved = await readFromLocalStorage(page, keyName);
 * console.log(retrieved); // 'John Doe'
 */
