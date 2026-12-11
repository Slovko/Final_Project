import { categoryLimitOf, isPositiveLimit, isTransaction } from "./budget";
import type { CategoryId, Transaction } from "./types";

export const STORAGE_KEYS = {
  categories: "family-budget-categories",
  transactions: "family-budget-transactions",
  limit: "family-budget-limit",
  deletedDemo: "family-budget-deleted-demo",
} as const;

type StorageKey = (typeof STORAGE_KEYS)[keyof typeof STORAGE_KEYS];

/** Результат роботи зі сховищем: замість винятку виклик отримує контрольовану помилку. */
export type StorageResult<T> = { ok: true; value: T } | { ok: false; error: string };

function reason(error: unknown) {
  return error instanceof Error ? error.message : String(error);
}

/** Сирий JSON за ключем; `null` — ключа ще немає. */
function readJson(key: StorageKey): StorageResult<unknown> {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return { ok: true, value: null };
    const parsed: unknown = JSON.parse(raw);
    return { ok: true, value: parsed };
  } catch (error) {
    return { ok: false, error: `Не вдалося прочитати «${key}»: ${reason(error)}` };
  }
}

export function writeStorage(key: StorageKey, value: unknown): StorageResult<null> {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return { ok: true, value: null };
  } catch (error) {
    return { ok: false, error: `Не вдалося зберегти «${key}»: ${reason(error)}` };
  }
}

function notArray(key: StorageKey): StorageResult<never> {
  return { ok: false, error: `Дані «${key}» пошкоджені: очікувався список` };
}

/** Операції користувача; некоректні записи відкидаються поштучно, решта лишається. */
export function loadTransactions(): StorageResult<Transaction[] | null> {
  const result = readJson(STORAGE_KEYS.transactions);
  if (!result.ok) return result;
  if (result.value === null) return { ok: true, value: null };
  if (!Array.isArray(result.value)) return notArray(STORAGE_KEYS.transactions);
  return { ok: true, value: result.value.filter(isTransaction) };
}

/** Збережені ліміти категорій каталогу; невідомі категорії й ліміти ≤ 0 ігноруються. */
export function loadCategoryLimits(): StorageResult<Partial<Record<CategoryId, number>> | null> {
  const result = readJson(STORAGE_KEYS.categories);
  if (!result.ok) return result;
  if (result.value === null) return { ok: true, value: null };
  if (!Array.isArray(result.value)) return notArray(STORAGE_KEYS.categories);
  const limits: Partial<Record<CategoryId, number>> = {};
  for (const item of result.value) {
    const entry = categoryLimitOf(item);
    if (entry) limits[entry.id] = entry.limit;
  }
  return { ok: true, value: limits };
}

/** Загальний місячний ліміт; значення ≤ 0 чи не число — контрольована помилка. */
export function loadMonthlyLimit(): StorageResult<number | null> {
  const result = readJson(STORAGE_KEYS.limit);
  if (!result.ok) return result;
  if (result.value === null) return { ok: true, value: null };
  if (!isPositiveLimit(result.value)) return { ok: false, error: `Некоректний ліміт у «${STORAGE_KEYS.limit}»` };
  return { ok: true, value: result.value };
}

/** Ідентифікатори демо-операцій, які користувач видалив. */
export function loadDeletedDemoIds(): StorageResult<string[] | null> {
  const result = readJson(STORAGE_KEYS.deletedDemo);
  if (!result.ok) return result;
  if (result.value === null) return { ok: true, value: null };
  if (!Array.isArray(result.value)) return notArray(STORAGE_KEYS.deletedDemo);
  return { ok: true, value: result.value.filter((id): id is string => typeof id === "string") };
}
