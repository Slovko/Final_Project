# Журнал роботи з агентом

## Задача №1: T01 — Узгодити TypeScript-модель і каталог категорій

- **Агент:** Claude Code (Opus 5.5) у VS Code, гілка `homework/module-15`, 11.12.2026.
- **Промпт:** спершу дав агенту текст ДЗ модуля 15 і попросив адаптувати під проєкт. Агент зіставив назви (`PROJECT_CONCEPT.md` → `docs/Project-Concept-Family-Budget.pdf`, «задача №1» → T01) і запропонував промпт за шаблоном:
  > Виконай задачу T01 з docs/TASKS.md. Перед початком прочитай docs/DATA_MODEL.md і критерії для цієї задачі в docs/ACCEPTANCE_CRITERIA.md та в самій T01. Спочатку склади план і перелічи файли, які зміниш. Не змінюй файли, які не стосуються задачі. Після виконання запусти npm run build і покажи, які критерії приймання виконані.

  Після цього написав «зроби все сам» — тобто делегував виконання повністю, без окремого кроку схвалення плану в plan mode.
- **Аналіз до плану:** агент знайшов, що `lib/types.ts` не відповідає `DATA_MODEL.md` — `id`, `category`, `icon`, `color` мали тип `string`, тож TypeScript пропускав будь-яку категорію; `categoryIcon.ts` ховав це через `as`.
- **План агента (4 файли):**
  1. `lib/types.ts` — `CategoryId`, `CategoryIcon`, `CategoryColor`, інтерфейси `Category`, `Transaction`, `BudgetSettings` точно за `DATA_MODEL.md`.
  2. `lib/budget.ts` — чисті функції `isCategoryId`, `isPositiveAmount`, `isValidDate`.
  3. `components/TransactionForm.tsx` — стан категорії типу `CategoryId`, валідація через нові функції.
  4. `components/categoryIcon.ts` — параметр `CategoryIcon`, прибрати `as`.
- **Що змінилося в плані і чому:**
  - `hooks/useBudgetData.ts` і `lib/storage.ts` свідомо не чіпали: перевірка даних із `localStorage` — це T02, а не T01.
  - Незакомічені зміни з Playwright (`package.json`, `tests/`), що лежали в робочій копії, винесли в окремий коміт до початку T01, щоб не змішувати їх із задачею.
  - Значення з `<select>` — це `string`; замість приведення `as CategoryId` агент додав type guard `isCategoryId`. З цього з'явилося нове правило в `CLAUDE.md`.
- **Скільки разів відкочував зміни (Esc Esc):** 0.
- **Проблеми по ходу:** у PowerShell 5.1 `node -e "<скрипт>"` губить лапки всередині скрипта — браузерну перевірку довелося запускати з окремого `.cjs`-файлу.
- **Чи виконані критерії приймання T01:** так.
  - Типи відповідають `DATA_MODEL.md` — так (поля й union-типи збігаються 1:1).
  - TypeScript не дозволяє невідомий тип операції або категорію — так: тимчасовий файл з `@ts-expect-error` для `category: "cars"`, `type: "transfer"` і `id: "pets"` пройшов `npx tsc --noEmit`, тобто всі три рядки дають помилку типу; файл видалено.
  - Каталог не містить користувацьких категорій — так: `initialCategories` має рівно 7 записів типу `CategoryId`, збережені категорії з `localStorage` накладаються лише на цей каталог.
  - Перевірки суми й дати — так: `isPositiveAmount` відхиляє `0`, `-5`, `NaN`, `Infinity`; `isValidDate` відхиляє `2026-02-30`, `2026-1-5`, порожній рядок.
  - `npx tsc --noEmit` і `npm run build` — проходять без помилок.
  - Регресія: `npx playwright test` — 4/4 passed; у браузері нова витрата зберігається з `category: "fun"`, сума `0` не створює запис.
- **Коміт:** `feat: define family budget data types`.
- **Помічено, але не виправлено (поза T01):** hydration mismatch у `components/Topbar.tsx` — `today()` дає різну дату на сервері й у браузері.
