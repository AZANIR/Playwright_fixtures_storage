import { defineConfig, devices } from '@playwright/test';

/**
 * Конфігурація Playwright для навчальних прикладів.
 * Теми: localStorage, sessionStorage, фікстури, кастомні фікстури, storage state.
 */
export default defineConfig({
  testDir: '.',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: 'https://playwright.dev',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  timeout: 30_000,
  expect: { timeout: 5_000 },
  projects: [
    // Проект setup: виконується першим, зберігає стан авторизації (зовнішній сайт може бути повільним)
    {
      name: 'setup',
      testMatch: /.*\.setup\.ts/,
      timeout: 90_000,
    },
    // Основні проекти: тести без авторизації (localStorage, sessionStorage, fixtures)
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
      testIgnore: [/\.setup\.ts/, /05-storage-state-tests\.spec\.ts/],
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
      testIgnore: [/\.setup\.ts/, /05-storage-state-tests\.spec\.ts/],
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
      testIgnore: [/\.setup\.ts/, /05-storage-state-tests\.spec\.ts/],
    },
    // Проект з попередньо збереженим storage state (тільки storage-state тести)
    {
      name: 'chromium-authenticated',
      use: {
        ...devices['Desktop Chrome'],
        storageState: 'playwright/.auth/user.json',
      },
      dependencies: ['setup'],
      testMatch: /05-storage-state-tests\.spec\.ts/,
    },
  ],
});
