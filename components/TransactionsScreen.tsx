"use client";

import { useState } from "react";
import { useBudgetData } from "@/hooks/useBudgetData";
import { useMonth } from "@/hooks/useMonth";
import { newestFirst, searchByTitle, shiftMonthKey, transactionsOfMonth } from "@/lib/budget";
import { AddTransactionModal } from "./AddTransactionModal";
import { MonthSwitch } from "./MonthSwitch";
import { PageHeading } from "./PageHeading";
import { TransactionsPage } from "./TransactionsPage";

/** Екран «Операції» (`/transactions`): повна історія місяця з пошуком за описом. */
export function TransactionsScreen() {
  const { categories, transactions, addTransaction, deleteTransaction } = useBudgetData();
  const [month, setMonth] = useMonth();
  const [search, setSearch] = useState("");
  const [adding, setAdding] = useState(false);

  const monthItems = newestFirst(transactionsOfMonth(transactions, month));
  const visible = searchByTitle(monthItems, search);

  return <>
    <PageHeading title="Операції за місяць." onAdd={() => setAdding(true)} />
    <MonthSwitch month={month} onShift={(delta) => setMonth(shiftMonthKey(month, delta))} />
    <TransactionsPage items={visible} monthCount={monthItems.length} categories={categories} search={search} onSearchChange={setSearch} onDelete={deleteTransaction} />

    {adding && <AddTransactionModal categories={categories} onAdd={addTransaction} onClose={() => setAdding(false)} />}
  </>;
}
