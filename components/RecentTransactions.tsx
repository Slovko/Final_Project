import Link from "next/link";
import { IconChevronRight } from "@tabler/icons-react";
import type { Category, Transaction } from "@/lib/types";
import { TransactionList } from "./TransactionList";
import { SectionHeading } from "./ui/SectionHeading";

type Props = { items: Transaction[]; categories: Category[]; month: string };

export function RecentTransactions({ items, categories, month }: Props) {
  return <article className="recent-panel">
    <SectionHeading title="Останні операції">
      <Link className="view-all" href={"/transactions?month=" + month}>Усі операції <IconChevronRight size={16} /></Link>
    </SectionHeading>
    <TransactionList items={items.slice(0, 5)} categories={categories} />
  </article>;
}
