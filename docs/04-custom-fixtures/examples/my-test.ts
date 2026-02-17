/**
 * Приклад розширення Playwright test кастомною фікстурою та опцією.
 * Фікстура todoPage готує сторінку TodoMVC з одним елементом (defaultItem),
 * передає TodoPage в тест, після тесту очищає список.
 */

import { test as base } from '@playwright/test';
import { TodoPage } from './todo-page';

export type Options = { defaultItem: string };

// Розширюємо базовий test: додаємо опцію defaultItem та фікстуру todoPage
export const test = base.extend<Options & { todoPage: TodoPage }>({
  // Опція з значенням за замовчуванням; можна перевизначити в playwright.config
  defaultItem: ['Do stuff', { option: true }],

  // Кастомна фікстура: використовує page та defaultItem
  todoPage: async ({ page, defaultItem }, use) => {
    // ——— Pre-conditions: підготовка до тесту ———
    const todoPage = new TodoPage(page);
    await todoPage.goto();
    await todoPage.addToDo(defaultItem);

    // ——— Using: передаємо об'єкт у тест ———
    await use(todoPage);

    // ——— Post-conditions: очищення після тесту ———
    await todoPage.removeAll();
  },
});
