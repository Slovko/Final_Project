// Мок-дані за docs/DATA_MODEL.md — єдине джерело тестових даних для екранів.
// Екрани отримують їх через hooks/useBudgetData.ts; коли підключимо бекенд, замінюється цей файл.
import type { BudgetSettings, Category, Transaction } from "./types";

/** Фіксований каталог MVP: 7 сімейних категорій із початковими місячними лімітами. */
const categories: Category[] = [
  { id: "food", name: "Продукти", icon: "basket", color: "blue", limit: 15000 },
  { id: "housing", name: "Житло", icon: "home", color: "yellow", limit: 17000 },
  { id: "utilities", name: "Комунальні", icon: "bolt", color: "blue", limit: 6500 },
  { id: "transport", name: "Транспорт", icon: "bus", color: "yellow", limit: 4500 },
  { id: "health", name: "Здоров’я", icon: "heart", color: "blue", limit: 3000 },
  { id: "kids", name: "Діти й освіта", icon: "school", color: "yellow", limit: 7500 },
  { id: "fun", name: "Дозвілля", icon: "music", color: "blue", limit: 4000 },
];

/** Демо-операції за листопад 2026. Id `d1`–`d10` не змінювати: за ними браузер пам’ятає видалені демо-записи. */
const demoTransactions: Transaction[] = [
  { id: "d1", title: "Супермаркет", category: "food", amount: 2950, type: "expense", date: "2026-11-22" },
  { id: "d2", title: "Комунальні послуги", category: "utilities", amount: 3200, type: "expense", date: "2026-11-21" },
  { id: "d3", title: "Оренда житла", category: "housing", amount: 14500, type: "expense", date: "2026-11-20" },
  { id: "d4", title: "Заробітна плата", category: "housing", amount: 45000, type: "income", date: "2026-11-19" },
  { id: "d5", title: "Аптека", category: "health", amount: 850, type: "expense", date: "2026-11-18" },
  { id: "d6", title: "Закупи на тиждень", category: "food", amount: 5250, type: "expense", date: "2026-11-15" },
  { id: "d7", title: "Пальне", category: "transport", amount: 1200, type: "expense", date: "2026-11-12" },
  { id: "d8", title: "Шкільні потреби", category: "kids", amount: 3800, type: "expense", date: "2026-11-10" },
  { id: "d9", title: "Проїзд містом", category: "transport", amount: 900, type: "expense", date: "2026-11-07" },
  { id: "d10", title: "Сімейна прогулянка", category: "fun", amount: 1450, type: "expense", date: "2026-11-04" },
];

/** Один загальний ліміт бюджету: у моделі це єдиний запис. */
const defaultBudgetSettings: BudgetSettings = { monthlyLimit: 60000 };

// Функції повертають копії, щоб екран випадково не змінив мок-дані.
export const getCategories = (): Category[] => categories.map((item) => ({ ...item }));
export const getDemoTransactions = (): Transaction[] => demoTransactions.map((item) => ({ ...item }));
export const getDefaultBudgetSettings = (): BudgetSettings => ({ ...defaultBudgetSettings });
