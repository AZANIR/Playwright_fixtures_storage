/**
 * Розширення Playwright test кастомною фікстурою todoPage.
 *
 * test.extend додає до базового test:
 * - опцію defaultItem (можна перевизначити в playwright.config)
 * - фікстуру todoPage — екземпляр TodoPage з уже відкритою сторінкою й одним елементом
 *
 * Життєвий цикл фікстури:
 * 1. Pre-conditions: goto TodoMVC, addToDo(defaultItem)
 * 2. use(todoPage) — тест виконується
 * 3. Post-conditions: removeAll() — очищення для ізоляції
 */

import { test as base } from '@playwright/test';
import { TodoPage } from './fixtures/todo-page';

export type Options = { defaultItem: string };

export const test = base.extend<Options & { todoPage: TodoPage }>({
  defaultItem: ['Do stuff', { option: true }],

  todoPage: async ({ page, defaultItem }, use) => {
    const todoPage = new TodoPage(page);
    await todoPage.goto();
    await todoPage.addToDo(defaultItem);
    await use(todoPage);
    await todoPage.removeAll();
  },
});
