/**
 * Приклад: фікстури для API-тестів.
 * API-тести мають тільки request та apiBaseUrl.
 *
 * @see examples/fixtures/api-test.ts
 */

import { test as base } from '@playwright/test';

export const apiTest = base.extend({
  apiBaseUrl: ['https://jsonplaceholder.typicode.com', { option: true }],
});
