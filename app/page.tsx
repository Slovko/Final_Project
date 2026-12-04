"use client";

import { useMemo, useState } from "react";
import { CategoryBudgets } from "@/components/CategoryBudgets";
import { LimitForm } from "@/components/LimitForm";
import { Metrics } from "@/components/Metrics";
import { Modal } from "@/components/Modal";
import { MonthSwitch } from "@/components/MonthSwitch";
import { PageHeading } from "@/components/PageHeading";
import { RecentTransactions } from "@/components/RecentTransactions";
import { Sidebar } from "@/components/Sidebar";
import { Topbar } from "@/components/Topbar";
import { TransactionForm } from "@/components/TransactionForm";
import { TransactionsPage } from "@/components/TransactionsPage";
import { useBudgetData } from "@/hooks/useBudgetData";
import { monthKey, shiftMonthKey, today } from "@/lib/budget";
import type { ModalKind, Tab, Transaction } from "@/lib/types";

const sumOf = (items: Transaction[]) => items.reduce((sum, item) => sum + item.amount, 0);

export default function Home() {
  const { categories, transactions, monthlyLimit, setMonthlyLimit, addTransaction, deleteTransaction } = useBudgetData();
  const [month, setMonth] = useState(monthKey(today()));
  const [tab, setTab] = useState<Tab>("overview");
  const [modal, setModal] = useState<ModalKind | null>(null);
  const [search, setSearch] = useState("");

  const monthTransactions = useMemo(() => transactions.filter((item) => monthKey(item.date) === month), [transactions, month]);
  const expenses = sumOf(monthTransactions.filter((item) => item.type === "expense"));
  const income = sumOf(monthTransactions.filter((item) => item.type === "income"));
  const visibleTransactions = [...monthTransactions]
    .filter((item) => item.title.toLocaleLowerCase("uk").includes(search.toLocaleLowerCase("uk")))
    .sort((a, b) => b.date.localeCompare(a.date));
  const categoryTotals = categories.map((item) => ({
    ...item,
    spent: sumOf(monthTransactions.filter((tx) => tx.type === "expense" && tx.category === item.id)),
  }));

  const closeModal = () => setModal(null);

  return <main className="app-shell">
    <Sidebar tab={tab} transactionCount={monthTransactions.length} onTabChange={setTab} onOpenBudget={() => setModal("budget")} />

    <section className="main-column">
      <Topbar />
      <PageHeading tab={tab} onAdd={() => setModal("transaction")} />
      <MonthSwitch month={month} onShift={(delta) => setMonth(shiftMonthKey(month, delta))} />

      {tab === "overview" ? <>
        <Metrics monthlyLimit={monthlyLimit} expenses={expenses} income={income} />
        <section className="dashboard-grid">
          <CategoryBudgets totals={categoryTotals} expenses={expenses} />
          <RecentTransactions items={visibleTransactions} categories={categories} onShowAll={() => setTab("transactions")} />
        </section>
      </> : <TransactionsPage items={visibleTransactions} categories={categories} search={search} onSearchChange={setSearch} onDelete={deleteTransaction} />}
    </section>

    {modal && <Modal onClose={closeModal}>
      {modal === "transaction"
        ? <TransactionForm categories={categories} onSubmit={(transaction) => { addTransaction(transaction); closeModal(); }} />
        : <LimitForm currentLimit={monthlyLimit} onSubmit={(limit) => { if (limit !== null) setMonthlyLimit(limit); closeModal(); }} />}
    </Modal>}
  </main>;
}
