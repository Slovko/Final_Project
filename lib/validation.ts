import { isCategoryId, isValidDate } from "./budget";
import type { TransactionFormErrors, TransactionFormInput, TransactionFormResult } from "./types";

// Перевірка форми «Додати операцію» — правила й тексти помилок з docs/FORMS.md.

function amountError(raw: string): string | undefined {
  const text = raw.trim().replace(",", ".");
  if (text === "") return "Вкажіть суму.";
  const value = Number(text);
  if (!/^[-+]?\d*\.?\d+$/.test(text) || !Number.isFinite(value)) return "Сума має бути числом.";
  if (value <= 0) return "Сума має бути більшою за 0.";
  if (!Number.isInteger(value)) return "Вкажіть суму цілим числом гривень.";
  return undefined;
}

function dateError(raw: string): string | undefined {
  if (raw === "") return "Вкажіть дату.";
  return isValidDate(raw) ? undefined : "Вкажіть правильну дату.";
}

/** Помилки по полях; порожній об'єкт — форма правильна. */
export function transactionFormErrors(input: TransactionFormInput): TransactionFormErrors {
  const errors: TransactionFormErrors = {};
  if (input.title.trim() === "") errors.title = "Вкажіть назву операції.";
  const amount = amountError(input.amount);
  if (amount) errors.amount = amount;
  if (!isCategoryId(input.category)) errors.category = "Оберіть категорію зі списку.";
  const date = dateError(input.date);
  if (date) errors.date = date;
  return errors;
}

/** Або готова операція (назва обрізана, сума — число), або помилки по полях. */
export function validateTransactionForm(input: TransactionFormInput): TransactionFormResult {
  const errors = transactionFormErrors(input);
  if (Object.keys(errors).length > 0 || !isCategoryId(input.category)) return { ok: false, errors };
  return {
    ok: true,
    transaction: {
      type: input.type,
      title: input.title.trim(),
      amount: Number(input.amount.trim().replace(",", ".")),
      category: input.category,
      date: input.date,
    },
  };
}
