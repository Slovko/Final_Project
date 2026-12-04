import { FormEvent, useState } from "react";
import { today } from "@/lib/budget";
import type { Category, Transaction, TransactionType } from "@/lib/types";

type Props = {
  categories: Category[];
  onSubmit: (transaction: Omit<Transaction, "id">) => void;
};

export function TransactionForm({ categories, onSubmit }: Props) {
  const [type, setType] = useState<TransactionType>("expense");
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState(categories[0]?.id ?? "");
  const [date, setDate] = useState(today());

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = Number(amount);
    if (!title.trim() || !Number.isFinite(value) || value <= 0) return;
    onSubmit({ title: title.trim(), category, amount: value, type, date });
  }

  return <>
    <span className="modal-kicker">Новий запис</span>
    <h2 id="dialog-title">Додати операцію</h2>
    <div className="type-switch">
      <button className={type === "expense" ? "chosen" : ""} onClick={() => setType("expense")}>Витрата</button>
      <button className={type === "income" ? "chosen" : ""} onClick={() => setType("income")}>Дохід</button>
    </div>
    <form className="modal-form" onSubmit={handleSubmit}>
      <label>Назва<input required autoFocus value={title} onChange={(event) => setTitle(event.target.value)} placeholder={type === "expense" ? "Наприклад, обід" : "Наприклад, стипендія"} /></label>
      <label>Сума, ₴<input required type="number" min="1" step="1" value={amount} onChange={(event) => setAmount(event.target.value)} placeholder="0" /></label>
      <label>Категорія<select value={category} onChange={(event) => setCategory(event.target.value)}>{categories.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
      <label>Дата<input type="date" value={date} onChange={(event) => setDate(event.target.value)} /></label>
      <button className="submit-button" type="submit">Зберегти операцію</button>
    </form>
  </>;
}
