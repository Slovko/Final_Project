# DATA MODEL — Сімейний бюджет

**Модуль 14 · Проєктування даних**  
Проєкт: **Сімейний бюджет — The Money Map**  
Автор: Чухній Ярослав · 4 грудня 2026 року

## Межі моделі

Модель описує MVP із ручним внесенням операцій у браузері. Реєстрації, спільних профілів, банківських рахунків, імпорту з Privat24 та серверної бази немає. Локальні дані належать одному браузеру. Каталог категорій наперед визначений у коді, а користувач змінює їхні місячні ліміти.

## Сутності

### 1. Category — категорія витрат

| Поле | Тип TypeScript | Обов’язкове | Правило / призначення |
|---|---|---:|---|
| `id` | `CategoryId` | Так | Стабільний slug з фіксованого каталогу; первинний ключ. |
| `name` | `string` | Так | Назва для інтерфейсу. |
| `icon` | `CategoryIcon` | Так | Ключ піктограми з дозволеного переліку. |
| `color` | `CategoryColor` | Так | Токен кольору інтерфейсу. |
| `limit` | `number` | Так | Позитивний місячний ліміт у гривнях. Для витрат за категорією. |

Каталог MVP: продукти, житло, комунальні послуги, транспорт, здоров’я, діти й освіта, дозвілля. Власні категорії не входять у MVP. Назва, піктограма та колір — системний довідник; зберігається змінений ліміт.

### 2. Transaction — операція

| Поле | Тип TypeScript | Обов’язкове | Правило / призначення |
|---|---|---:|---|
| `id` | `string` | Так | Унікальний ідентифікатор запису. |
| `title` | `string` | Так | Опис після обрізання пробілів; не може бути порожнім. |
| `category` | `CategoryId` | Так | Посилання на одну з фіксованих категорій. |
| `amount` | `number` | Так | Додатна сума у гривнях; у MVP — ціле число. |
| `type` | `TransactionType` | Так | `expense` або `income`. |
| `date` | `string` | Так | Валідна календарна дата у форматі `YYYY-MM-DD`. |

Для доходу категорія лишається обов’язковим технічним полем форми поточної версії, але на огляді дохід агрегується окремо й не додається до витрат категорії. Підсумок обчислюється за місяцем поля `date`.

### 3. BudgetSettings — загальний ліміт бюджету

| Поле | Тип TypeScript | Обов’язкове | Правило / призначення |
|---|---|---:|---|
| `monthlyLimit` | `number` | Так | Додатний загальний місячний ліміт витрат у гривнях. |

У MVP зберігається один загальний ліміт і один набір категорійних лімітів. Історія окремих місячних планів не ведеться. Поточний код серіалізує `monthlyLimit` як JSON-число під ключем `family-budget-limit`; інтерфейс нижче описує його доменну форму.

## TypeScript-інтерфейси

```ts
export type CategoryId =
  | "food"
  | "housing"
  | "utilities"
  | "transport"
  | "health"
  | "kids"
  | "fun";

export type CategoryIcon =
  | "basket"
  | "home"
  | "bolt"
  | "bus"
  | "heart"
  | "school"
  | "music";

export type CategoryColor = "blue" | "yellow";
export type TransactionType = "expense" | "income";

export interface Category {
  id: CategoryId;
  name: string;
  icon: CategoryIcon;
  color: CategoryColor;
  limit: number;
}

export interface Transaction {
  id: string;
  title: string;
  category: CategoryId;
  amount: number;
  type: TransactionType;
  date: string; // YYYY-MM-DD
}

export interface BudgetSettings {
  monthlyLimit: number;
}
```

## Приклади заповнених об’єктів

```ts
export const exampleCategory: Category = {
  id: "food",
  name: "Продукти",
  icon: "basket",
  color: "blue",
  limit: 15000,
};

export const exampleTransaction: Transaction = {
  id: "tx-8c14d1",
  title: "Покупки на тиждень",
  category: "food",
  amount: 2460,
  type: "expense",
  date: "2026-12-03",
};

export const exampleIncome: Transaction = {
  id: "tx-20a5f7",
  title: "Заробітна плата",
  category: "housing",
  amount: 42000,
  type: "income",
  date: "2026-12-01",
};

export const exampleBudgetSettings: BudgetSettings = {
  monthlyLimit: 60000,
};
```

## Зв’язки та правила цілісності

- Одна категорія може мати багато операцій: `Category 1 → 0..N Transaction`.
- Кожна операція має рівно одну категорію: `Transaction N → 1 Category`.
- `BudgetSettings` — одна локальна конфігурація без зв’язку з окремим користувачем або місяцем.
- Підсумки місяця й прогрес категорій — обчислювані значення, окремо не зберігаються.
- `amount` і всі ліміти мають бути скінченними числами більшими за нуль. Витрата додається до загальних і категорійних витрат; дохід — лише до суми доходів.
- Операція з невідомим `category` не повинна непомітно зникати з історії: форма приймає тільки каталог MVP, а пошкоджений запис має бути пропущений або явно показаний як помилка даних.

## LocalStorage

| Ключ | Вміст | Призначення |
|---|---|---|
| `family-budget-categories` | `Category[]` | Каталог категорій із локальними лімітами. |
| `family-budget-transactions` | `Transaction[]` | Демо-операції та додані користувачем записи. |
| `family-budget-limit` | JSON `number` | Загальний місячний ліміт. |

Сховище читається лише після запуску клієнта Next.js. Запис має обробляти помилки браузера; інтерфейс не повинен повідомляти про успіх, якщо `localStorage` відхилив запис.

## ER-діаграма

```mermaid
erDiagram
    CATEGORY ||--o{ TRANSACTION : "класифікує"
    BUDGET_SETTINGS {
        number monthlyLimit "гривень, > 0"
    }
    CATEGORY {
        string id PK "фіксований CategoryId"
        string name "назва"
        string icon "ключ піктограми"
        string color "blue або yellow"
        number limit "ліміт категорії, > 0"
    }
    TRANSACTION {
        string id PK "унікальний ключ"
        string title "опис"
        string category FK "посилання на Category.id"
        number amount "гривень, > 0"
        string type "expense або income"
        string date "YYYY-MM-DD"
    }
```
