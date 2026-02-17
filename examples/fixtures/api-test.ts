/**
 * Фікстури для API-тестів.
 *
 * API-тести використовують тільки ці фікстури: request, apiBaseUrl.
 * Браузерний UI не потрібен для чистих API-перевірок.
 *
 * Опція apiBaseUrl дозволяє перевизначити базовий URL у playwright.config.
 */

import { test as base } from '@playwright/test';

export type ApiTestOptions = {
  apiBaseUrl: string;
};

export const apiTest = base.extend<ApiTestOptions>({
  apiBaseUrl: ['https://jsonplaceholder.typicode.com', { option: true }],
});
