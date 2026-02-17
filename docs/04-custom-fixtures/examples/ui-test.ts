/**
 * Приклад: UI-тести з мерджем API-фікстур.
 * uiTest extends apiTest — має page, request, apiBaseUrl.
 *
 * @see examples/fixtures/ui-test.ts
 */

import { apiTest } from './api-test';

export const uiTest = apiTest.extend({});
