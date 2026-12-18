import type { Category, CategoryId, Transaction } from "./types";

export const DEFAULT_MONTHLY_LIMIT = 60000;

export const initialCategories: Category[] = [
  { id: "food", name: "Продукти", icon: "basket", color: "blue", limit: 15000 },
  { id: "housing", name: "Житло", icon: "home", color: "yellow", limit: 17000 },
  { id: "utilities", name: "Комунальні", icon: "bolt", color: "blue", limit: 6500 },
  { id: "transport", name: "Транспорт", icon: "bus", color: "yellow", limit: 4500 },
  { id: "health", name: "Здоров’я", icon: "heart", color: "blue", limit: 3000 },
  { id: "kids", name: "Діти й освіта", icon: "school", color: "yellow", limit: 7500 },
  { id: "fun", name: "Дозвілля", icon: "music", color: "blue", limit: 4000 },
];

export function demoTransactions(): Transaction[] {
  return [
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
}

/** Чи належить рядок до фіксованого каталогу категорій MVP. */
export function isCategoryId(value: string): value is CategoryId {
  return initialCategories.some((item) => item.id === value);
}

/** Сума або ліміт: скінченне число, більше за 0. */
export function isPositiveAmount(value: number) {
  return Number.isFinite(value) && value > 0;
}

/** Дата у форматі YYYY-MM-DD, що існує в календарі (без 2026-02-30). */
export function isValidDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(value + "T00:00:00Z");
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

/** Ліміт зі сховища: число, скінченне й більше за 0. */
export function isPositiveLimit(value: unknown): value is number {
  return typeof value === "number" && isPositiveAmount(value);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/** Операція зі сховища відповідає DATA_MODEL.md: відома категорія, сума > 0, валідна дата. */
export function isTransaction(value: unknown): value is Transaction {
  if (!isRecord(value)) return false;
  const { id, title, category, amount, type, date } = value;
  return typeof id === "string" && id !== ""
    && typeof title === "string" && title.trim() !== ""
    && typeof category === "string" && isCategoryId(category)
    && isPositiveLimit(amount)
    && (type === "expense" || type === "income")
    && typeof date === "string" && isValidDate(date);
}

/** Запис категорії зі сховища: з нього беремо лише ліміт відомої категорії. */
export function categoryLimitOf(value: unknown): { id: CategoryId; limit: number } | null {
  if (!isRecord(value)) return null;
  const { id, limit } = value;
  return typeof id === "string" && isCategoryId(id) && isPositiveLimit(limit) ? { id, limit } : null;
}

export const money = (amount: number) => new Intl.NumberFormat("uk-UA", { maximumFractionDigits: 0 }).format(amount) + " ₴";
export const today = () => new Date().toISOString().slice(0, 10);
export const monthKey = (date: string) => date.slice(0, 7);

/** Місяць у форматі YYYY-MM, наприклад з адреси `?month=2026-12`. */
export function isMonthKey(value: string | null): value is string {
  return value !== null && /^\d{4}-(0[1-9]|1[0-2])$/.test(value);
}

export const sumOf = (items: Transaction[]) => items.reduce((sum, item) => sum + item.amount, 0);

/** Операції, дата яких належить місяцю `YYYY-MM`. */
export const transactionsOfMonth = (items: Transaction[], month: string) => items.filter((item) => monthKey(item.date) === month);

/** Від новіших до старіших. */
export const newestFirst = (items: Transaction[]) => [...items].sort((a, b) => b.date.localeCompare(a.date));

export function monthLabel(month: string) {
  return new Intl.DateTimeFormat("uk-UA", { month: "long" }).format(new Date(month + "-02")) + " " + month.slice(0, 4);
}

export function shiftMonthKey(month: string, delta: number) {
  const next = new Date(month + "-02T12:00:00");
  next.setMonth(next.getMonth() + delta);
  return monthKey(next.toISOString().slice(0, 10));
}

export function percentOf(part: number, whole: number) {
  return Math.min(100, Math.round(part / Math.max(1, whole) * 100));
}
