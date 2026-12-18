"use client";

import { useState } from "react";
import { useBudgetData } from "@/hooks/useBudgetData";
import { useMonth } from "@/hooks/useMonth";
import { newestFirst, shiftMonthKey, sumOf, transactionsOfMonth } from "@/lib/budget";
import { CategoryBudgets } from "./CategoryBudgets";
import { Metrics } from "./Metrics";
import { Modal } from "./Modal";
import { MonthSwitch } from "./MonthSwitch";
import { PageHeading } from "./PageHeading";
import { RecentTransactions } from "./RecentTransactions";
import { TransactionForm } from "./TransactionForm";

/** Екран «Огляд» (`/`): підсумок місяця, ліміти категорій і останні операції. */
export function OverviewScreen() {
  const { categories, transactions, monthlyLimit, addTransaction } = useBudgetData();
  const [month, setMonth] = useMonth();
  const [adding, setAdding] = useState(false);

  const monthTransactions = transactionsOfMonth(transactions, month);
  const expenses = sumOf(monthTransactions.filter((item) => item.type === "expense"));
  const income = sumOf(monthTransactions.filter((item) => item.type === "income"));
  const categoryTotals = categories.map((item) => ({
    ...item,
    spent: sumOf(monthTransactions.filter((tx) => tx.type === "expense" && tx.category === item.id)),
  }));

  return <>
    <PageHeading title="Сімейний бюджет." onAdd={() => setAdding(true)} />
    <MonthSwitch month={month} onShift={(delta) => setMonth(shiftMonthKey(month, delta))} />
    <Metrics monthlyLimit={monthlyLimit} expenses={expenses} income={income} />
    <section className="dashboard-grid">
      <CategoryBudgets totals={categoryTotals} expenses={expenses} />
      <RecentTransactions items={newestFirst(monthTransactions)} categories={categories} month={month} />
    </section>

    {adding && <Modal onClose={() => setAdding(false)}>
      <TransactionForm categories={categories} onSubmit={(transaction) => { addTransaction(transaction); setAdding(false); }} />
    </Modal>}
  </>;
}
