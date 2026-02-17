# Storage State в Playwright

## Навіщо зберігати стан

Playwright виконує тести в **ізольованих контекстах браузера**. Це покращує відтворюваність і запобігає впливу одного тесту на інший. Часто тестам потрібен **вже залогінений користувач**. Виконувати логін у кожному тесті — повільно і надмірно. Тому можна **один раз** виконати логін у спеціальному setup-тесті, **зберегти стан** (cookies, localStorage, sessionStorage) у файл і в наступних тестах **завантажувати** цей стан. Так тести стартують уже з авторизацією.

## Що зберігається

Метод **`context.storageState({ path: 'шлях/до/файлу.json' })`** зберігає у файл:

- **Cookies**
- **localStorage**
- **sessionStorage**

Файл потрібно зберігати в безпечному місці і не комітити в репозиторій, якщо там є секрети (наприклад, токени). Для навчальних цілей використовуємо тестовий сайт з публічними credentials.

## Кроки реалізації

1. **Setup-проект** — окремий проект у `playwright.config`, який запускається першим і має `testMatch` лише для файлів типу `*.setup.ts`.
2. **Setup-тест** — у ньому відкривається сторінка логіну, виконуються кроки авторизації, після успішного логіну викликається `await page.context().storageState({ path: authFile });`.
3. **Основні проекти** — у конфігу в `use` вказується `storageState: 'шлях/до/збереженого/файлу.json'` і `dependencies: ['setup']`. Тоді Playwright спочатку виконає setup, потім тести цього проекту будуть стартувати з уже завантаженим станом.

## Приклад конфігу

```ts
projects: [
  { name: 'setup', testMatch: /.*\.setup\.ts/ },
  {
    name: 'chromium',
    use: {
      ...devices['Desktop Chrome'],
      storageState: 'playwright/.auth/user.json',
    },
    dependencies: ['setup'],
  },
],
```

## Навчальний сайт для логіну

Для курсів зручно використовувати **не** реальний GitHub (потрібні реальні credentials), а публічний демо-сайт:

- **URL:** [https://the-internet.herokuapp.com/login](https://the-internet.herokuapp.com/login)
- **Логін:** `tomsmith`
- **Пароль:** `SuperSecretPassword!`

Після логіну відкривається сторінка з повідомленням про успіх — по ній можна перевірити, що стан збережено, і в інших тестах перевіряти наявність залогіненого контенту.

## Приклади у репозиторії

У папці [examples/](examples/):

- **auth.setup.ts** — setup: логін на the-internet.herokuapp.com та збереження `storageState` у файл (у корені `examples/`).
- **playwright.config.storage-state.ts** — фрагмент конфігурації з проектами setup та з `storageState` і `dependencies`.
- **example-authenticated.spec.ts** — приклад тесту, який використовує збережений стан (перевірка залогіненого контенту).

Робочі тести та setup: `examples/auth.setup.ts` (корінь), `examples/tests/05-storage-state-tests.spec.ts`.
