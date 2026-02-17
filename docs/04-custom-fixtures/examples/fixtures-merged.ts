/**
 * Приклад mergeTests: об'єднання API- та UI-фікстур.
 *
 * @see examples/fixtures.ts
 * @see https://playwright.dev/docs/test-fixtures#combine-custom-fixtures-from-multiple-modules
 */

import { mergeTests } from '@playwright/test';
import { apiTest } from './api-test';
import { uiTest } from './ui-test';

export const mergedTest = mergeTests(apiTest, uiTest);
