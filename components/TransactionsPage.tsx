import { IconSearch, IconX } from "@tabler/icons-react";
import type { Category, Transaction } from "@/lib/types";
import { TransactionList } from "./TransactionList";

type Props = {
  items: Transaction[];
  categories: Category[];
  search: string;
  onSearchChange: (value: string) => void;
  onDelete: (id: string) => void;
};

export function TransactionsPage({ items, categories, search, onSearchChange, onDelete }: Props) {
  return <section className="transactions-page">
    <div className="section-heading">
      <div><h2>Операції за місяць</h2><span>{items.length} записів</span></div>
      <label className="search">
        <IconSearch size={17} />
        <input value={search} onChange={(event) => onSearchChange(event.target.value)} placeholder="Пошук операції" />
        {search && <button onClick={() => onSearchChange("")} aria-label="Очистити пошук"><IconX size={16} /></button>}
      </label>
    </div>
    <TransactionList items={items} categories={categories} onDelete={onDelete} />
  </section>;
}
