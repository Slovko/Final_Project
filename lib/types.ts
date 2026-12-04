export type Category = { id: string; name: string; icon: string; color: string; limit: number };
export type TransactionType = "expense" | "income";
export type Transaction = { id: string; title: string; category: string; amount: number; type: TransactionType; date: string };
export type Tab = "overview" | "transactions";
export type ModalKind = "transaction" | "budget";
export type CategoryTotal = Category & { spent: number };
