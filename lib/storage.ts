export const STORAGE_KEYS = {
  categories: "family-budget-categories",
  transactions: "family-budget-transactions",
  limit: "family-budget-limit",
  deletedDemo: "family-budget-deleted-demo",
} as const;

export function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) as T : fallback;
  } catch { return fallback; }
}

export function writeStorage(key: string, value: unknown) {
  window.localStorage.setItem(key, JSON.stringify(value));
}
