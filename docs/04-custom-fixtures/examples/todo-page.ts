/**
 * Page Object для TodoMVC (https://demo.playwright.dev/todomvc).
 * Інкапсулює селектори та дії зі сторінкою списку справ.
 */

import { Page } from '@playwright/test';

const TODO_URL = 'https://demo.playwright.dev/todomvc';

export class TodoPage {
  constructor(private readonly page: Page) {}

  /** Перехід на сторінку TodoMVC */
  async goto(): Promise<void> {
    await this.page.goto(TODO_URL);
  }

  /** Додати нове завдання в список (введення в поле та Enter) */
  async addToDo(title: string): Promise<void> {
    await this.page.getByPlaceholder('What needs to be done?').fill(title);
    await this.page.keyboard.press('Enter');
  }

  /** Отримати кількість елементів у списку (лічильник або список .todo-list li) */
  async getTodoCount(): Promise<number> {
    const items = this.page.locator('.todo-list li');
    return items.count();
  }

  /** Видалити всі завдання: для кожного елемента списку hover + клік по .destroy */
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
