/**
 * Page Object для TodoMVC (https://demo.playwright.dev/todomvc).
 *
 * Інкапсулює селектори та дії зі сторінкою списку справ.
 * Використовується в кастомній фікстурі todoPage (my-test.ts).
 */

import { Page } from '@playwright/test';

const TODO_URL = 'https://demo.playwright.dev/todomvc';

export class TodoPage {
  constructor(private readonly page: Page) {}

  /** Перехід на сторінку TodoMVC */
  async goto(): Promise<void> {
    await this.page.goto(TODO_URL);
  }

  /** Додати завдання: ввести текст у поле й натиснути Enter */
  async addToDo(title: string): Promise<void> {
    await this.page.getByPlaceholder('What needs to be done?').fill(title);
    await this.page.keyboard.press('Enter');
  }

  /** Кількість елементів у списку (.todo-list li) */
  async getTodoCount(): Promise<number> {
    return this.page.locator('.todo-list li').count();
  }

  /** Видалити всі завдання: hover показує кнопку .destroy, клік видаляє */
  async removeAll(): Promise<void> {
    await this.page.getByRole('link', { name: 'All' }).click();
    let count = await this.page.locator('.todo-list li').count();
    while (count > 0) {
      await this.page.locator('.todo-list li').first().hover();
      await this.page.locator('.todo-list li .destroy').first().click();
      count = await this.page.locator('.todo-list li').count();
    }
  }
}
