# Session Storage в Playwright

## Що таке sessionStorage

**sessionStorage** — це браузерне сховище з таким самим API, як у **localStorage** (методи `setItem`, `getItem`, `removeItem`, `clear`, властивості `length`, `key(index)`). Відмінність у **життєвому циклі даних**:

- **localStorage** — дані зберігаються постійно (до явного видалення або очищення).
- **sessionStorage** — дані прив’язані до **поточної вкладки**; вони зникають після закриття вкладки і **не поділяються між вкладками**.

Тому sessionStorage зручний для тимчасових даних сесії (наприклад, токени, стан форми) в межах однієї вкладки.

## Доступ з Playwright

Як і для [localStorage](../01-local-storage/README.md), доступ здійснюється через **`page.evaluate()`**, оскільки скрипти тесту виконуються в Node.js, а сховище — у контексті сторінки браузера. Усередині `evaluate` замість `localStorage` використовуємо **`sessionStorage`**.

**Запис і читання:**

```ts
// Записати
await page.evaluate(() => {
  sessionStorage.setItem('key', 'value');
});

// Прочитати
const value = await page.evaluate(() => sessionStorage.getItem('key'));
console.log(value); // 'value'
```

Посилання на API: [MDN: Window.sessionStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/sessionStorage).

## Типові сценарії

1. **Перевірка збереження між переходами в одній вкладці** — записати значення, перейти на іншу сторінку (той самий origin), повернутися і перевірити, що значення на місці.
2. **Ізоляція між вкладками** — у новій вкладці (новий контекст сторінки) sessionStorage буде порожнім; це можна використати в тестах при роботі з кількома контекстами/вкладками.

## Приклади коду

У папці [examples/](examples/) знаходяться:

- **basic-operations.ts** — запис, читання, видалення через `sessionStorage` (аналог прикладів для localStorage).
- **helper-functions.ts** — функції `writeToSessionStorage` та `readFromSessionStorage` для зручного використання в тестах.

Робочі тести: у корені репозиторію в папці `examples/` — файл `02-session-storage-tests.spec.ts`.
