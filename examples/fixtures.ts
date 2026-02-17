/**
 * Мердж API- та UI-фікстур через mergeTests.
 *
 * API-тести імпортують apiTest — мають лише request, apiBaseUrl.
 * UI-тести імпортують mergedTest — мають page, request, apiBaseUrl.
 *
 * @see https://playwright.dev/docs/test-fixtures#combine-custom-fixtures-from-multiple-modules
 */

import { mergeTests } from '@playwright/test';
import { apiTest } from './fixtures/api-test';
import { uiTest } from './fixtures/ui-test';

export const mergedTest = mergeTests(apiTest, uiTest);
export { expect } from '@playwright/test';
