/**
 * Допоміжні функції для роботи з sessionStorage в Playwright.
 * Інтерфейс такий самий, як у localStorage; відрізняється лише тривалість життя даних.
 */

import { Page } from '@playwright/test';

/**
 * Записує значення в sessionStorage на сторінці.
 * Дані будуть доступні лише в поточній вкладці до її закриття.
 */
export async function writeToSessionStorage(
  page: Page,
  key: string,
  value: string
): Promise<void> {
  await page.evaluate(
    ({ k, v }: { k: string; v: string }) => {
      sessionStorage.setItem(k, v);
    },
    { k: key, v: value }
  );
}

/**
 * Читає значення з sessionStorage за ключем.
 * @returns значення або null, якщо ключа немає
 */
export async function readFromSessionStorage(
  page: Page,
  key: string
): Promise<string | null> {
  return page.evaluate(
    (k: string) => sessionStorage.getItem(k),
    key
  );
}

/**
 * Приклад використання в тесті:
 *
 * const keyName = 'user';
 * const userName = 'John Doe';
 * await writeToSessionStorage(page, keyName, userName);
 *
 * const retrieved = await readFromSessionStorage(page, keyName);
 * console.log(retrieved); // 'John Doe'
 */
