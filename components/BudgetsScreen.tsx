"use client";

import { useBudgetData } from "@/hooks/useBudgetData";
import { LimitForm } from "./LimitForm";
import { PageHeading } from "./PageHeading";

/** Екран «Бюджети» (`/budgets`) — каркас: загальний ліміт уже працює, ліміти категорій прийдуть у T05. */
export function BudgetsScreen() {
  const { monthlyLimit, setMonthlyLimit } = useBudgetData();

  return <>
    <PageHeading title="Бюджети." description="Тут родина задає, скільки планує витратити за місяць загалом і на кожну категорію." />
    <section className="budgets-grid">
      <article className="budget-block">
        {/* key: форма перечитує ліміт, коли хук завантажить його зі сховища. */}
        <LimitForm key={monthlyLimit} currentLimit={monthlyLimit} onSubmit={(limit) => { if (limit !== null) setMonthlyLimit(limit); }} />
      </article>
      <article className="budget-block budget-block-stub">
        <span className="modal-kicker">Заглушка</span>
        <h2>Ліміти категорій</h2>
        <p className="modal-help">Редагування лімітів семи категорій з’явиться в задачі T05.</p>
      </article>
    </section>
  </>;
}
