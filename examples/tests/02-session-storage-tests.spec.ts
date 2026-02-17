/**
 * Тести роботи з sessionStorage у Playwright.
 *
 * sessionStorage має те саме API, що й localStorage (setItem, getItem, removeItem),
 * але дані зберігаються лише в межах поточної вкладки й зникають після її закриття.
 *
 * @see docs/02-session-storage/README.md
 */

import { test, expect } from '@playwright/test';

test.describe('sessionStorage', () => {
  test.beforeEach(async ({ page }) => {
    // Відкриваємо сторінку — sessionStorage прив'язаний до origin і вкладки
    await page.goto('/');
  });

  test('запис і читання значення', async ({ page }) => {
    // Базова перевірка API: запис і читання працюють так само, як у localStorage
    const key = 'sessionKey';
    const value = 'sessionValue';

    await page.evaluate(
      ({ k, v }) => {
        sessionStorage.setItem(k, v);
      },
      { k: key, v: value }
    );

    const stored = await page.evaluate((k) => sessionStorage.getItem(k), key);
    expect(stored).toBe(value);
  });

  test('дані зберігаються при переході в межах тієї ж вкладки', async ({
    page,
  }) => {
    // Важлива властивість: sessionStorage зберігає дані між переходами в одній вкладці.
    // На відміну від закриття вкладки, navigate на інший URL не очищує сховище.
    await page.evaluate(() => {
      sessionStorage.setItem('persistInTab', 'ok');
    });

    await page.goto('/docs/intro');
    const value = await page.evaluate(() =>
      sessionStorage.getItem('persistInTab')
    );
    expect(value).toBe('ok');
  });
});
