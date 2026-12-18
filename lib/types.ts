// Доменні типи — відповідають docs/DATA_MODEL.md.

export type CategoryId =
  | "food"
  | "housing"
  | "utilities"
  | "transport"
  | "health"
  | "kids"
  | "fun";

export type CategoryIcon =
  | "basket"
  | "home"
  | "bolt"
  | "bus"
  | "heart"
  | "school"
  | "music";

export type CategoryColor = "blue" | "yellow";
export type TransactionType = "expense" | "income";

export interface Category {
  id: CategoryId;
  name: string;
  icon: CategoryIcon;
  color: CategoryColor;
  limit: number;
}

export interface Transaction {
  id: string;
  title: string;
  category: CategoryId;
  amount: number;
  type: TransactionType;
  date: string; // YYYY-MM-DD
}

export interface BudgetSettings {
  monthlyLimit: number;
}

// Типи стану інтерфейсу.
export type Tab = "overview" | "transactions";
export type ModalKind = "transaction" | "budget";
export type CategoryTotal = Category & { spent: number };

// Форма «Додати операцію» (docs/FORMS.md): сирі значення полів і помилки по полях.
export interface TransactionFormInput {
  type: TransactionType;
  title: string;
  amount: string;
  category: string;
  date: string;
}
export type TransactionFormField = "title" | "amount" | "category" | "date";
export type TransactionFormErrors = Partial<Record<TransactionFormField, string>>;
export type TransactionFormResult =
  | { ok: true; transaction: Omit<Transaction, "id"> }
  | { ok: false; errors: TransactionFormErrors };
