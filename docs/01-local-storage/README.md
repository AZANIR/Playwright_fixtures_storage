# Local Storage в Playwright

## Середовища виконання

Тести Playwright запускаються у **середовищі Node.js** (ваш тестовий процес). Скрипти веб-сторінки виконуються в **середовищі браузера** (контекст сторінки). Ці середовища не перетинаються: вони працюють у різних процесах і навіть на різних машинах. Тому ми не можемо напряму зчитувати `localStorage` з тесту — він існує лише в браузері.

Щоб виконати код у контексті сторінки, Playwright надає метод **`page.evaluate()`**.

## Метод page.evaluate

Він приймає функцію та опційні аргументи. Функція серіалізується, передається в браузер, виконується там і результат повертається назад у тест.

**Приклади:**

```ts
// Примітив
await page.evaluate(num => num, 42);

// Масив
await page.evaluate(arr => arr.length, [1, 2, 3]);

// Об'єкт
await page.evaluate(obj => obj.foo, { foo: 'bar' });
```

Через `page.evaluate` ми отримуємо доступ до **`window`** — глобальної області видимості в браузері, де доступні `localStorage`, `sessionStorage`, `document` тощо.

## Робота з localStorage

`localStorage` зберігає пари ключ–значення (рядки) без терміну дії; дані не зникають після закриття вкладки чи браузера.

| Метод | Опис |
|-------|------|
| `setItem(key, value)` | Записати значення за ключем |
| `getItem(key)` | Прочитати значення за ключем (або `null`) |
| `removeItem(key)` | Видалити запис за ключем |
| `clear()` | Очистити всі записи |
| `length` | Кількість записів |
| `key(index)` | Ім'я ключа за індексом |

**Запис і читання:**

```ts
// Записати
await page.evaluate(() => {
  localStorage.setItem('key', 'value');
});

// Прочитати
const value = await page.evaluate(() => localStorage.getItem('key'));
console.log(value); // 'value'
```

Повний опис API: [MDN: Window.localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage).

## Відмінність від sessionStorage

- **localStorage** — дані зберігаються постійно (до явного видалення або очищення сховища).
- **sessionStorage** — дані живуть лише в межах однієї вкладки; при закритті вкладки вони видаляються.

API однакове: замість `localStorage` використовується `sessionStorage`. Детальніше в темі [Session Storage](../02-session-storage/README.md).

## Приклади коду

У папці [examples/](examples/) знаходяться:

- **basic-operations.ts** — запис, читання, видалення з коментарями.
- **helper-functions.ts** — функції `writeToLocalStorage` та `readFromLocalStorage` для зручного використання в тестах.

Ці фрагменти можна використовувати в тестах у папці репозиторію `examples/` (файл `01-local-storage-tests.spec.ts`).
