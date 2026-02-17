/**
 * Тести роботи з localStorage у Playwright.
 *
 * localStorage — сховище браузера, що зберігає дані без терміну дії.
 * Доступ лише через page.evaluate(), бо тести виконуються в Node.js,
 * а localStorage існує в контексті сторінки браузера.
 *
 * @see docs/01-local-storage/README.md
 */

import { test, expect } from '@playwright/test';

test.describe('localStorage', () => {
  test.beforeEach(async ({ page }) => {
    // Спочатку відкриваємо будь-яку сторінку в origin — тоді localStorage стане доступним
    await page.goto('/');
  });

  test('запис і читання значення', async ({ page }) => {
    // Перевіряємо базову операцію: записати пару ключ-значення й одразу прочитати
    const key = 'testKey';
    const value = 'testValue';

    // page.evaluate виконує код у браузері. Другий аргумент — дані для функції.
    // Важливо: передавати лише один аргумент (об'єкт), бо Playwright серіалізує його.
    await page.evaluate(({ k, v }) => {
      localStorage.setItem(k, v);
    }, { k: key, v: value });

    // Результат функції в evaluate повертається з браузера назад у тест
    const stored = await page.evaluate((k) => localStorage.getItem(k), key);
    expect(stored).toBe(value);
  });

  test('видалення ключа', async ({ page }) => {
    // Перевіряємо removeItem: після видалення getItem має повертати null
    await page.evaluate(() => {
      localStorage.setItem('toRemove', 'data');
    });

    await page.evaluate(() => {
      localStorage.removeItem('toRemove');
    });

    const after = await page.evaluate(() => localStorage.getItem('toRemove'));
    expect(after).toBeNull();
  });

  test('допоміжні функції write/read', async ({ page }) => {
    // Паттерн: передача кількох значень через один об'єкт (page.evaluate приймає один аргумент)
    const keyName = 'user';
    const userName = 'John Doe';

    await page.evaluate(
      ({ k, v }) => localStorage.setItem(k, v),
      { k: keyName, v: userName }
    );

    const retrieved = await page.evaluate(
      (k) => localStorage.getItem(k),
      keyName
    );
    expect(retrieved).toBe(userName);
  });
});
