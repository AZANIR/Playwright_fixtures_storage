<div align="center">

# Playwright: Fixtures та Browser Storage

### Навчальний курс для студентів «Автомейшен тестери»

**Браузерне сховище (localStorage, sessionStorage), фікстури та збереження стану в Playwright**

[![Playwright](https://img.shields.io/badge/Playwright-1.49+-2EAD33?logo=playwright)](https://playwright.dev)
[![Node](https://img.shields.io/badge/Node.js-18+-339933?logo=node.js)](https://nodejs.org)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

</div>

---

## Про курс

Цей репозиторій — навчальний ресурс для вивчення роботи з **браузерним сховищем** та **фікстурами** в Playwright: як отримувати доступ до localStorage/sessionStorage через `page.evaluate`, як користуватися вбудованими та кастомними фікстурами, як зберігати та відновлювати стан браузера (storage state) для прискорення тестів з авторизацією.

### Що ви отримаєте

| Компонент | Опис |
|-----------|------|
| **5 модулів** | Local Storage → Session Storage → Fixtures → Custom Fixtures → Storage State |
| **Теорія** | README з описом кожної теми в `docs/` |
| **Приклади** | Робочий код з коментарями українською в `docs/*/examples/` |
| **Фреймворк** | Повноцінний Playwright-проєкт у `examples/` з усіма тестами |
| **Презентації** | Текстові матеріали у папці `prezentations/` |

---

## Швидкий старт

```bash
cd examples
npm install
npx playwright install
npm run test
```

**Передумови:** Node.js 18+, npm

Після встановлення можна запускати окремі групи тестів або відкрити HTML-звіт:

```bash
npm run report   # Відкрити HTML-звіт останнього запуску
```

---

## Зміст курсу

### 1. Local Storage

Доступ до `localStorage` у браузері через `page.evaluate`, запис/читання, допоміжні функції.

[Документація](docs/01-local-storage/README.md) · [Приклади](docs/01-local-storage/examples/)

---

### 2. Session Storage

Те саме API для `sessionStorage`: відмінності від localStorage, сценарії використання.

[Документація](docs/02-session-storage/README.md) · [Приклади](docs/02-session-storage/examples/)

---

### 3. Fixtures

Вбудовані фікстури Playwright: `page`, `context`, `browser`, `browserName`, `request`. Ізоляція тестів.

[Документація](docs/03-fixtures/README.md) · [Приклади](docs/03-fixtures/examples/)

---

### 4. Custom Fixtures

Кастомні фікстури через `test.extend`: опції, стадії фікстури (pre/using/post), приклад з Page Object (TodoPage).

[Документація](docs/04-custom-fixtures/README.md) · [Приклади](docs/04-custom-fixtures/examples/)

---

### 5. Storage State

Збереження та відновлення стану браузера (cookies, storage) після логіну. Setup-проект, `storageState`, `dependencies`.

[Документація](docs/05-storage-state/README.md) · [Приклади](docs/05-storage-state/examples/)

---

## Готовий фреймворк

У папці **`examples/`** знаходиться повноцінний Playwright-проєкт:

- **tests/01-local-storage-tests.spec.ts** — тести localStorage
- **tests/02-session-storage-tests.spec.ts** — тести sessionStorage
- **tests/03-fixtures-tests.spec.ts** — використання вбудованих фікстур
- **tests/04-custom-fixtures-tests.spec.ts** — тести з кастомною фікстурою todoPage (TodoMVC)
- **tests/04a-api-fixtures-tests.spec.ts** — API-тести (тільки request, apiBaseUrl)
- **tests/04b-ui-with-api-fixtures-tests.spec.ts** — UI-тести з доступом до API (мердж)
- **tests/05-storage-state-tests.spec.ts** — тести з попередньо збереженим станом авторизації
- **auth.setup.ts** — setup для логіну та збереження storage state (у корені examples/)

Усі файли з коментарями українською.

### Команди запуску

```bash
npm run test                  # Усі тести (chromium, firefox, webkit; без storage-state)
npm run test:ui               # UI mode
npm run test:local-storage    # Тільки тести localStorage
npm run test:session-storage  # Тільки тести sessionStorage
npm run test:fixtures         # Тільки тести фікстур
npm run test:custom-fixtures  # Тільки тести кастомних фікстур
npm run test:api-fixtures    # API-тести (request, apiBaseUrl)
npm run test:ui-with-api     # UI-тести з API-фікстурами (мердж)
npm run test:storage-state   # Тести з авторизацією (спочатку виконується setup)
npm run report                # Відкрити HTML-звіт
```

### Додаткові опції

```bash
npx playwright test --project=chromium   # Один браузер
npx playwright test --project=firefox    # Тільки Firefox
npx playwright show-report               # HTML-звіт
```

---

## Структура проєкту

```
Playwright_fixtures_storage/
├── docs/                      # Документація по темах
│   ├── 01-local-storage/
│   │   ├── README.md
│   │   └── examples/
│   ├── 02-session-storage/
│   │   ├── README.md
│   │   └── examples/
│   ├── 03-fixtures/
│   │   ├── README.md
│   │   └── examples/
│   ├── 04-custom-fixtures/
│   │   ├── README.md
│   │   └── examples/
│   └── 05-storage-state/
│       ├── README.md
│       └── examples/
├── examples/                  # Робочий тестовий фреймворк
│   ├── playwright.config.ts
│   ├── package.json
│   ├── auth.setup.ts
│   ├── fixtures.ts
│   ├── my-test.ts
│   ├── fixtures/
│   │   └── todo-page.ts
│   └── tests/
│       ├── 01-local-storage-tests.spec.ts
│       ├── 02-session-storage-tests.spec.ts
│       ├── 03-fixtures-tests.spec.ts
│       ├── 04-custom-fixtures-tests.spec.ts
│       ├── 04a-api-fixtures-tests.spec.ts
│       ├── 04b-ui-with-api-fixtures-tests.spec.ts
│       └── 05-storage-state-tests.spec.ts
├── prezentations/             # Текстові матеріали
│   ├── 01_localStorage_sessionStorage.md
│   ├── 02_ fixtures.md
│   └── 03_storageState.md
└── README.md
```

---

## Як використовувати

### Рекомендована послідовність

1. **Local Storage** — основи `page.evaluate` та localStorage
2. **Session Storage** — відмінності та сценарії
3. **Fixtures** — вбудовані фікстури
4. **Custom Fixtures** — `test.extend` та Page Object
5. **Storage State** — збереження стану після логіну

### Для студентів

1. Встановіть залежності: `cd examples && npm install && npx playwright install`
2. Читайте README кожної теми в `docs/`
3. Переглядайте презентації в `prezentations/`
4. Вивчайте приклади в `docs/*/examples/`
5. Запускайте тести в `examples/` та експериментуйте з кодом

---

## Для кого цей курс

- Початківці в автоматизованому тестуванні
- Студенти курсів QA / тестування
- Розробники, які переходять на Playwright
- QA-інженери, які хочуть глибше використовувати фікстури та браузерне сховище

---

## Додаткові ресурси

- [Playwright Documentation](https://playwright.dev/docs/intro)
- [Playwright Fixtures](https://playwright.dev/docs/test-fixtures)
- [Playwright Storage State](https://playwright.dev/docs/auth)
- [MDN: Window.localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
- [MDN: Window.sessionStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/sessionStorage)

---

<div align="center">

**Ліцензія:** MIT · [LICENSE](LICENSE)

</div>
