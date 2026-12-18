import { useEffect, useState } from "react";
import { getCategories, getDefaultBudgetSettings, getDemoTransactions } from "@/lib/data";
import {
  loadCategoryLimits, loadDeletedDemoIds, loadMonthlyLimit, loadTransactions, STORAGE_KEYS, writeStorage,
} from "@/lib/storage";
import type { Category, Transaction } from "@/lib/types";

/** Стан бюджету, який завантажується з localStorage і зберігається туди при кожній зміні. */
export function useBudgetData() {
  const [categories, setCategories] = useState<Category[]>(getCategories);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [monthlyLimit, setMonthlyLimit] = useState(() => getDefaultBudgetSettings().monthlyLimit);
  const [deletedDemoIds, setDeletedDemoIds] = useState<string[]>([]);
  const [ready, setReady] = useState(false);
  // Остання помилка сховища; показати її в інтерфейсі — задача T03.
  const [storageError, setStorageError] = useState<string | null>(null);

  useEffect(() => {
    const errors: string[] = [];

    const limits = loadCategoryLimits();
    if (!limits.ok) errors.push(limits.error);
    const storedLimits = limits.ok ? limits.value : null;
    setCategories(getCategories().map((base) => {
      const limit = storedLimits?.[base.id];
      return limit === undefined ? base : { ...base, limit };
    }));

    // Демо-операції щоразу беруться з коду, тому зі сховища читаємо лише операції користувача
    // і список демо-операцій, які користувач видалив.
    const demo = getDemoTransactions();
    const demoIds = new Set(demo.map((item) => item.id));
    const deletedResult = loadDeletedDemoIds();
    if (!deletedResult.ok) errors.push(deletedResult.error);
    const deleted = (deletedResult.ok && deletedResult.value) || [];
    const stored = loadTransactions();
    if (!stored.ok) errors.push(stored.error);
    const userTransactions = ((stored.ok && stored.value) || []).filter((item) => !demoIds.has(item.id));
    setTransactions([...demo.filter((item) => !deleted.includes(item.id)), ...userTransactions]);
    setDeletedDemoIds(deleted);

    const limit = loadMonthlyLimit();
    if (!limit.ok) errors.push(limit.error);
    setMonthlyLimit((limit.ok && limit.value) || getDefaultBudgetSettings().monthlyLimit);

    setStorageError(errors[0] ?? null);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    const failed = [
      writeStorage(STORAGE_KEYS.categories, categories),
      writeStorage(STORAGE_KEYS.transactions, transactions),
      writeStorage(STORAGE_KEYS.limit, monthlyLimit),
      writeStorage(STORAGE_KEYS.deletedDemo, deletedDemoIds),
    ].find((result) => !result.ok);
    if (failed && !failed.ok) setStorageError(failed.error);
  }, [categories, transactions, monthlyLimit, deletedDemoIds, ready]);

  function addTransaction(transaction: Omit<Transaction, "id">) {
    setTransactions((items) => [...items, { ...transaction, id: crypto.randomUUID() }]);
  }

  function deleteTransaction(id: string) {
    setTransactions((items) => items.filter((item) => item.id !== id));
    if (getDemoTransactions().some((item) => item.id === id)) {
      setDeletedDemoIds((ids) => ids.includes(id) ? ids : [...ids, id]);
    }
  }

  return { categories, transactions, monthlyLimit, setMonthlyLimit, addTransaction, deleteTransaction, storageError };
}
