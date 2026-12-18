"use client";

import { useState } from "react";
import { useBudgetData } from "@/hooks/useBudgetData";
import { useMonth } from "@/hooks/useMonth";
import { newestFirst, shiftMonthKey, transactionsOfMonth } from "@/lib/budget";
import { Modal } from "./Modal";
import { MonthSwitch } from "./MonthSwitch";
import { PageHeading } from "./PageHeading";
import { TransactionForm } from "./TransactionForm";
import { TransactionsPage } from "./TransactionsPage";

/** Екран «Операції» (`/transactions`): повна історія місяця з пошуком за описом. */
export function TransactionsScreen() {
  const { categories, transactions, addTransaction, deleteTransaction } = useBudgetData();
  const [month, setMonth] = useMonth();
  const [search, setSearch] = useState("");
  const [adding, setAdding] = useState(false);

  const query = search.toLocaleLowerCase("uk");
  const visible = newestFirst(transactionsOfMonth(transactions, month))
    .filter((item) => item.title.toLocaleLowerCase("uk").includes(query));

  return <>
    <PageHeading title="Операції за місяць." onAdd={() => setAdding(true)} />
    <MonthSwitch month={month} onShift={(delta) => setMonth(shiftMonthKey(month, delta))} />
    <TransactionsPage items={visible} categories={categories} search={search} onSearchChange={setSearch} onDelete={deleteTransaction} />

    {adding && <Modal onClose={() => setAdding(false)}>
      <TransactionForm categories={categories} onSubmit={(transaction) => { addTransaction(transaction); setAdding(false); }} />
    </Modal>}
  </>;
}
