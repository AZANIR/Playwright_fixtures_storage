/**
 * Тести тільки з API-фікстурами.
 *
 * Використовують apiTest — мають request та apiBaseUrl.
 * Браузерний UI не потрібен; перевіряємо лише HTTP-відповіді.
 *
 * API: jsonplaceholder.typicode.com (публічний fake API для демо)
 *
 * @see docs/04-custom-fixtures/README.md
 * @see examples/fixtures/api-test.ts
 */

import { expect } from '@playwright/test';
import { apiTest } from '../fixtures/api-test';

apiTest('GET /users/1 повертає користувача', async ({ request, apiBaseUrl }) => {
  const response = await request.get(`${apiBaseUrl}/users/1`);
  expect(response.ok()).toBeTruthy();

  const body = await response.json();
  expect(body).toHaveProperty('id', 1);
  expect(body).toHaveProperty('name');
  expect(body).toHaveProperty('email');
});

apiTest('GET /posts/1 повертає пост', async ({ request, apiBaseUrl }) => {
  const response = await request.get(`${apiBaseUrl}/posts/1`);
  expect(response.ok()).toBeTruthy();

  const body = await response.json();
  expect(body).toHaveProperty('id', 1);
  expect(body).toHaveProperty('title');
  expect(body).toHaveProperty('body');
});
