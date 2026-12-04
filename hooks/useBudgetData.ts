import { useEffect, useState } from "react";
import { DEFAULT_MONTHLY_LIMIT, demoTransactions, initialCategories } from "@/lib/budget";
import { readStorage, STORAGE_KEYS, writeStorage } from "@/lib/storage";
import type { Category, Transaction } from "@/lib/types";

/** Стан бюджету, який завантажується з localStorage і зберігається туди при кожній зміні. */
export function useBudgetData() {
  const [categories, setCategories] = useState<Category[]>(initialCategories);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [monthlyLimit, setMonthlyLimit] = useState(DEFAULT_MONTHLY_LIMIT);
  const [deletedDemoIds, setDeletedDemoIds] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const storedCategories = readStorage<Category[] | null>(STORAGE_KEYS.categories, null);
    setCategories(storedCategories ? initialCategories.map((base) => {
      const stored = storedCategories.find((item) => item.id === base.id);
      return stored ? { ...base, limit: stored.limit } : base;
    }) : initialCategories);
    // Демо-операції щоразу беруться з коду, тому зі сховища читаємо лише операції користувача
    // і список демо-операцій, які користувач видалив.
    const demo = demoTransactions();
    const demoIds = new Set(demo.map((item) => item.id));
    const deleted = readStorage<string[]>(STORAGE_KEYS.deletedDemo, []);
    const storedTransactions = readStorage<Transaction[] | null>(STORAGE_KEYS.transactions, null);
    const userTransactions = storedTransactions ? storedTransactions.filter((item) => !demoIds.has(item.id)) : [];
    setTransactions([...demo.filter((item) => !deleted.includes(item.id)), ...userTransactions]);
    setDeletedDemoIds(deleted);
    setMonthlyLimit(readStorage(STORAGE_KEYS.limit, DEFAULT_MONTHLY_LIMIT));
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    writeStorage(STORAGE_KEYS.categories, categories);
    writeStorage(STORAGE_KEYS.transactions, transactions);
    writeStorage(STORAGE_KEYS.limit, monthlyLimit);
    writeStorage(STORAGE_KEYS.deletedDemo, deletedDemoIds);
  }, [categories, transactions, monthlyLimit, deletedDemoIds, ready]);

  function addTransaction(transaction: Omit<Transaction, "id">) {
    setTransactions((items) => [...items, { ...transaction, id: crypto.randomUUID() }]);
  }

  function deleteTransaction(id: string) {
    setTransactions((items) => items.filter((item) => item.id !== id));
    if (demoTransactions().some((item) => item.id === id)) {
      setDeletedDemoIds((ids) => ids.includes(id) ? ids : [...ids, id]);
    }
  }

  return { categories, transactions, monthlyLimit, setMonthlyLimit, addTransaction, deleteTransaction };
}
