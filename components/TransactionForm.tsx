import { FormEvent, useRef, useState } from "react";
import { isCategoryId, today } from "@/lib/budget";
import type { Category, CategoryId, Transaction, TransactionFormField, TransactionFormInput, TransactionType } from "@/lib/types";
import { transactionFormErrors, validateTransactionForm } from "@/lib/validation";
import { Button } from "./ui/Button";
import { errorIdFor, FormField } from "./ui/FormField";

type Props = {
  categories: Category[];
  onSubmit: (transaction: Omit<Transaction, "id">) => void;
};

/** Порядок полів на екрані: на перше поле з помилкою переходить фокус. */
const fieldOrder: TransactionFormField[] = ["title", "amount", "category", "date"];
const fieldIds: Record<TransactionFormField, string> = {
  title: "transaction-title",
  amount: "transaction-amount",
  category: "transaction-category",
  date: "transaction-date",
};

/** Форма «Додати операцію» — правила в docs/FORMS.md. */
export function TransactionForm({ categories, onSubmit }: Props) {
  const [type, setType] = useState<TransactionType>("expense");
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState<CategoryId>(categories[0]?.id ?? "food");
  const [date, setDate] = useState(today());
  // Помилки показуються після першої спроби зберегти й далі оновлюються з кожною зміною.
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);
  const savingRef = useRef(false);

  const input: TransactionFormInput = { type, title, amount, category, date };
  const errors = submitted ? transactionFormErrors(input) : {};

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (savingRef.current) return; // подвійний клік: другий запис не створюється
    setSubmitted(true);
    const result = validateTransactionForm(input);
    if (!result.ok) {
      const first = fieldOrder.find((field) => result.errors[field]);
      if (first) document.getElementById(fieldIds[first])?.focus();
      return;
    }
    savingRef.current = true;
    setSaving(true);
    onSubmit(result.transaction);
  }

  /** Атрибути доступності для поля з можливою помилкою. */
  const a11y = (field: TransactionFormField) => ({
    id: fieldIds[field],
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? errorIdFor(fieldIds[field]) : undefined,
  });

  return <>
    <span className="modal-kicker">Новий запис</span>
    <h2 id="dialog-title">Додати операцію</h2>
    <div className="type-switch">
      <button className={type === "expense" ? "chosen" : ""} onClick={() => setType("expense")}>Витрата</button>
      <button className={type === "income" ? "chosen" : ""} onClick={() => setType("income")}>Дохід</button>
    </div>
    <form className="modal-form" onSubmit={handleSubmit} noValidate>
      <FormField label="Назва" htmlFor={fieldIds.title} error={errors.title}>
        <input {...a11y("title")} autoFocus value={title} onChange={(event) => setTitle(event.target.value)} placeholder={type === "expense" ? "Наприклад, обід" : "Наприклад, стипендія"} />
      </FormField>
      <FormField label="Сума, ₴" htmlFor={fieldIds.amount} error={errors.amount}>
        <input {...a11y("amount")} inputMode="numeric" autoComplete="off" value={amount} onChange={(event) => setAmount(event.target.value)} placeholder="0" />
      </FormField>
      <FormField label="Категорія" htmlFor={fieldIds.category} error={errors.category}>
        <select {...a11y("category")} value={category} onChange={(event) => { if (isCategoryId(event.target.value)) setCategory(event.target.value); }}>
          {categories.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
        </select>
      </FormField>
      <FormField label="Дата" htmlFor={fieldIds.date} error={errors.date}>
        <input {...a11y("date")} type="date" value={date} onChange={(event) => setDate(event.target.value)} />
      </FormField>
      <Button variant="submit" type="submit" disabled={saving}>{saving ? "Збереження…" : "Зберегти операцію"}</Button>
    </form>
  </>;
}
