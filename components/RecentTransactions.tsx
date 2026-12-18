import Link from "next/link";
import { IconChevronRight } from "@tabler/icons-react";
import type { Category, Transaction } from "@/lib/types";
import { TransactionList } from "./TransactionList";

type Props = { items: Transaction[]; categories: Category[]; month: string };

export function RecentTransactions({ items, categories, month }: Props) {
  return <article className="recent-panel">
    <div className="section-heading"><h2>Останні операції</h2><Link className="view-all" href={"/transactions?month=" + month}>Усі операції <IconChevronRight size={16} /></Link></div>
    <TransactionList items={items.slice(0, 5)} categories={categories} />
  </article>;
}
