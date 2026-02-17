# Кастомні фікстури в Playwright

## Навіщо потрібні кастомні фікстури

Вбудованих фікстур (`page`, `context`, `browser`) часто достатньо. Але коли в кожному тесті потрібна однакова підготовка (наприклад, відкрита сторінка з уже заповненою формою або Page Object для певного додатку), логіку можна винести в **кастомну фікстуру**. Це робить тести коротшими і зрозумілішими.

Для створення кастомних фікстур використовується **`test.extend()`**.

## test.extend

Ви імпортуєте базовий `test` під іншим ім’ям (наприклад `base`), потім викликаєте `base.extend({ ... })`. У об’єкті передаєте:

- **Опції** — значення за замовчуванням, які можна перевизначити в конфігу (формат: `[defaultValue, { option: true }]`).
- **Фікстури** — асинхронні функції, які отримують інші фікстури та опції і викликають `use(value)`.

**Приклад опції:**

```ts
defaultItem: ['Do stuff', { option: true }],
```

**Приклад фікстури:** вона може використовувати `page` і опцію `defaultItem`, створити Page Object, підготувати сторінку, передати об’єкт у тест через `use()`, а після тесту виконати очищення.

## Три стадії фікстури

Життєвий цикл фікстури можна умовно розбити на три частини:

1. **Pre-conditions** — весь код **до** виклику `use(...)`. Виконується до того, як тест отримає значення фікстури (наприклад, створення сторінки, перехід, додавання тестових даних).
2. **Using** — тест виконується з тим, що передано в `use(...)`.
3. **Post-conditions** — код **після** виклику `use(...)`. Виконується після завершення тесту (наприклад, очищення даних, видалення створеного).

```
Pre-conditions → use(fixtureValue) → [тест виконується] → Post-conditions
```

## Приклад з TodoPage

У прикладах використовується сторінка [TodoMVC](https://demo.playwright.dev/todomvc):

- **todo-page.ts** — клас (Page Object) з методами для роботи зі списком справ: `goto()`, `addToDo()`, `removeAll()` тощо.
- **my-test.ts** — розширення `test` фікстурою `todoPage`: перед тестом відкривається сторінка і додається один елемент (`defaultItem`), після тесту список очищається.

У тесті ви просто отримуєте `{ todoPage }` і працюєте з уже підготовленим станом, без дублювання коду підготовки.

## Організація фікстур: API та UI з mergeTests

Playwright надає **`mergeTests`** для об'єднання фікстур з кількох модулів:

- **API-тести** — імпортують `apiTest`, мають тільки `request`, `apiBaseUrl`.
- **UI-тести** — імпортують `mergedTest`, мають `page`, `request`, `apiBaseUrl` (об'єднані фікстури).

### mergeTests

```ts
// fixtures.ts
import { mergeTests } from '@playwright/test';
import { test as apiTest } from './fixtures/api-test';
import { test as uiTest } from './fixtures/ui-test';

export const mergedTest = mergeTests(apiTest, uiTest);
```

```ts
// test.spec.ts
import { mergedTest, expect } from './fixtures';

mergedTest('passes', async ({ database, page, a11y }) => {
  // використовуємо фікстури з обох модулів
});
```

### Файли

| Файл | Призначення |
|------|-------------|
| `fixtures/api-test.ts` | Фікстури для API-тестів (`apiBaseUrl`) |
| `fixtures/ui-test.ts` | Фікстури для UI-тестів (`page` тощо) |
| `fixtures.ts` | `mergeTests(apiTest, uiTest)` — об'єднаний test |
| `tests/04a-api-fixtures-tests.spec.ts` | Тести тільки з API (`apiTest`) |
| `tests/04b-ui-with-api-fixtures-tests.spec.ts` | Тести UI+API (`mergedTest`) |

## Файли прикладів

У папці [examples/](examples/):

- **todo-page.ts** — клас TodoPage для https://demo.playwright.dev/todomvc
- **my-test.ts** — кастомний test з фікстурою `todoPage`
- **fixtures/api-test.ts** — фікстури для API-тестів
- **fixtures/ui-test.ts** — фікстури для UI-тестів
- **fixtures.ts** — `mergeTests(apiTest, uiTest)` — об'єднаний test для UI+API

Робочі тести: `04-custom-fixtures-tests.spec.ts`, `04a-api-fixtures-tests.spec.ts`, `04b-ui-with-api-fixtures-tests.spec.ts`
