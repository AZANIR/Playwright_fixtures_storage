/**
 * Фікстури для UI-тестів.
 *
 * UI-тести мають page, context, browser (з базового test).
 * У реальному проєкті тут можна додати Page Object, baseURL, тощо.
 */

import { test as base } from '@playwright/test';

export const uiTest = base.extend({});
