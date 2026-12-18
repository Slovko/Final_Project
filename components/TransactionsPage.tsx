import type { Category, Transaction } from "@/lib/types";
import { TransactionList } from "./TransactionList";
import { Button } from "./ui/Button";
import { EmptyState } from "./ui/EmptyState";
import { SearchInput } from "./ui/SearchInput";
import { SectionHeading } from "./ui/SectionHeading";

type Props = {
  /** Записи, що відповідають пошуку. */
  items: Transaction[];
  /** Скільки всього записів у місяці — щоб відрізнити «нічого не знайдено» від порожнього місяця. */
  monthCount: number;
  categories: Category[];
  search: string;
  onSearchChange: (value: string) => void;
  onDelete: (id: string) => void;
};

export function TransactionsPage({ items, monthCount, categories, search, onSearchChange, onDelete }: Props) {
  const nothingFound = monthCount > 0 && items.length === 0;
  return <section className="transactions-page">
    <SectionHeading title="Операції за місяць" note={items.length + " записів"}>
      <SearchInput value={search} onChange={onSearchChange} placeholder="Пошук операції" />
    </SectionHeading>
    {nothingFound
      ? <EmptyState title="Нічого не знайдено" text={"У цьому місяці немає операцій з «" + search.trim() + "» в описі."}>
          <Button variant="secondary" onClick={() => onSearchChange("")}>Скинути пошук</Button>
        </EmptyState>
      : <TransactionList items={items} categories={categories} onDelete={onDelete} />}
  </section>;
}
