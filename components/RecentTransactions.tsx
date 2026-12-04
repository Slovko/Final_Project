import { IconChevronRight } from "@tabler/icons-react";
import type { Category, Transaction } from "@/lib/types";
import { TransactionList } from "./TransactionList";

type Props = { items: Transaction[]; categories: Category[]; onShowAll: () => void };

export function RecentTransactions({ items, categories, onShowAll }: Props) {
  return <article className="recent-panel">
    <div className="section-heading"><h2>Останні операції</h2><button className="view-all" onClick={onShowAll}>Усі операції <IconChevronRight size={16} /></button></div>
    <TransactionList items={items.slice(0, 5)} categories={categories} />
  </article>;
}
