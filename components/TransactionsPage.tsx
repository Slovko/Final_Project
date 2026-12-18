import { IconSearch, IconX } from "@tabler/icons-react";
import type { Category, Transaction } from "@/lib/types";
import { TransactionList } from "./TransactionList";
import { SectionHeading } from "./ui/SectionHeading";

type Props = {
  items: Transaction[];
  categories: Category[];
  search: string;
  onSearchChange: (value: string) => void;
  onDelete: (id: string) => void;
};

export function TransactionsPage({ items, categories, search, onSearchChange, onDelete }: Props) {
  return <section className="transactions-page">
    <SectionHeading title="Операції за місяць" note={items.length + " записів"}>
      <label className="search">
        <IconSearch size={17} />
        <input value={search} onChange={(event) => onSearchChange(event.target.value)} placeholder="Пошук операції" />
        {search && <button onClick={() => onSearchChange("")} aria-label="Очистити пошук"><IconX size={16} /></button>}
      </label>
    </SectionHeading>
    <TransactionList items={items} categories={categories} onDelete={onDelete} />
  </section>;
}
