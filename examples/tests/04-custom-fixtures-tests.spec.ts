/**
 * Тести з кастомною фікстурою todoPage.
 *
 * Використовується розширений test з my-test.ts: фікстура todoPage перед тестом
 * відкриває TodoMVC, додає один елемент (defaultItem), після тесту — очищає список.
 * Тест отримує готову сторінку й фокусується лише на перевірці логіки.
 *
 * @see docs/04-custom-fixtures/README.md
 * @see examples/my-test.ts
 */

import { expect } from '@playwright/test';
import { test } from '../my-test';

test('додати todo через фікстуру todoPage', async ({ todoPage }) => {
  // todoPage вже містить один елемент (defaultItem) — фікстура підготувала його до тесту
  await todoPage.addToDo('my todo');
  const count = await todoPage.getTodoCount();
  // Має бути 2: defaultItem + щойно доданий 'my todo'
  expect(count).toBe(2);
});

test('фікстура готує сторінку з defaultItem', async ({ todoPage }) => {
  // Перевіряємо, що pre-conditions фікстури виконані: сторінка відкрита, defaultItem вже є
  const count = await todoPage.getTodoCount();
  expect(count).toBeGreaterThanOrEqual(1);
});
