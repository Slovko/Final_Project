import { IconDownload, IconTrash } from "@tabler/icons-react";
import { money } from "@/lib/budget";
import type { Category, Transaction } from "@/lib/types";
import { categoryIcon } from "./categoryIcon";
import { EmptyState } from "./ui/EmptyState";

type Props = {
  items: Transaction[];
  categories: Category[];
  /** Якщо передано — у кожному рядку з'являється кнопка видалення. */
  onDelete?: (id: string) => void;
};

export function TransactionList({ items, categories, onDelete }: Props) {
  if (!items.length) return <EmptyState title="Поки немає операцій" text="Додай перший дохід або витрату." />;
  return <div className={"transaction-table" + (onDelete ? " with-actions" : "")}>
    <div className="transaction-head"><span>Дата</span><span>Категорія</span><span>Опис</span><span>Сума</span>{onDelete && <span aria-hidden="true" />}</div>
    {items.map((item) => {
      const cat = categories.find((category) => category.id === item.category);
      const isIncome = item.type === "income";
      const CategoryIcon = isIncome ? IconDownload : categoryIcon(cat?.icon);
      return <div className="transaction-line" key={item.id}>
        <span className="transaction-date">{item.date}</span>
        <span className={"transaction-category " + (isIncome ? "income" : "")}><CategoryIcon size={15} />{isIncome ? "Доходи" : cat?.name || "Інше"}</span>
        <span className="transaction-description">{item.title}</span>
        <strong className={"transaction-amount " + item.type}>{isIncome ? "+" : "−"}{money(item.amount)}</strong>
        {onDelete && <button
          className="transaction-delete"
          aria-label={"Видалити операцію «" + item.title + "»"}
          title="Видалити"
          onClick={() => { if (window.confirm("Видалити операцію «" + item.title + "»?")) onDelete(item.id); }}
        ><IconTrash size={17} /></button>}
      </div>;
    })}
  </div>;
}
