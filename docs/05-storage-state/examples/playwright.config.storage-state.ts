/**
 * Фрагмент playwright.config для використання storage state.
 * Додається до основного конфігу: проект setup + проект з storageState та dependencies.
 */

import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  projects: [
    // 1. Проект setup — виконується першим, зберігає стан у файл
    { name: 'setup', testMatch: /.*\.setup\.ts/ },

    // 2. Основні проекти використовують збережений стан
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        storageState: 'playwright/.auth/user.json',
      },
      dependencies: ['setup'],
    },
    {
      name: 'firefox',
      use: {
        ...devices['Desktop Firefox'],
        storageState: 'playwright/.auth/user.json',
      },
      dependencies: ['setup'],
    },
  ],
});
