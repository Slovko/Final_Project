import { money, percentOf } from "@/lib/budget";
import type { CategoryTotal } from "@/lib/types";
import { categoryIcon } from "./categoryIcon";
import { SectionHeading } from "./ui/SectionHeading";

export function CategoryBudgets({ totals, expenses }: { totals: CategoryTotal[]; expenses: number }) {
  return <article className="category-panel" id="categories">
    <SectionHeading title="Бюджети за категоріями" note={"Всього: " + money(expenses)} />
    <div className="category-list">{totals.filter((item) => item.spent > 0).map((item) => {
      const percent = percentOf(item.spent, item.limit);
      const CategoryIcon = categoryIcon(item.icon);
      return <div className="category-row" key={item.id}>
        <span className={"category-icon " + item.color}><CategoryIcon size={18} stroke={1.8} /></span>
        <strong>{item.name}</strong>
        <div className="category-track"><span className={percent > 100 ? "over" : ""} style={{ width: percent + "%" }} /></div>
        <span className="category-amount">{money(item.spent)} <i>/</i> {money(item.limit)}</span>
        <span className="category-percent">{percent}%</span>
      </div>;
    })}</div>
  </article>;
}
