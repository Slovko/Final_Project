import { getCategories } from "./data";
import type { CategoryId, Transaction } from "./types";

/** Чи належить рядок до фіксованого каталогу категорій MVP. */
export function isCategoryId(value: string): value is CategoryId {
  return getCategories().some((item) => item.id === value);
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
/** Сьогоднішня дата за місцевим часом користувача, YYYY-MM-DD (не за UTC: після півночі UTC може бути ще вчора). */
export function today() {
  const now = new Date();
  const pad = (value: number) => String(value).padStart(2, "0");
  return now.getFullYear() + "-" + pad(now.getMonth() + 1) + "-" + pad(now.getDate());
}
export const monthKey = (date: string) => date.slice(0, 7);

/** Місяць у форматі YYYY-MM, наприклад з адреси `?month=2026-12`. */
export function isMonthKey(value: string | null): value is string {
  return value !== null && /^\d{4}-(0[1-9]|1[0-2])$/.test(value);
}

export const sumOf = (items: Transaction[]) => items.reduce((sum, item) => sum + item.amount, 0);

/** Операції, дата яких належить місяцю `YYYY-MM`. */
export const transactionsOfMonth = (items: Transaction[], month: string) => items.filter((item) => monthKey(item.date) === month);

/** Операції, в описі яких є запит (без урахування регістру й пробілів по краях). Порожній запит — усі операції. */
export function searchByTitle(items: Transaction[], query: string) {
  const needle = query.trim().toLocaleLowerCase("uk");
  return needle ? items.filter((item) => item.title.toLocaleLowerCase("uk").includes(needle)) : items;
}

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
