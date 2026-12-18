import type { Category, Transaction } from "@/lib/types";
import { Modal } from "./Modal";
import { TransactionForm } from "./TransactionForm";

type Props = {
  categories: Category[];
  onAdd: (transaction: Omit<Transaction, "id">) => void;
  onClose: () => void;
};

/** Модальне вікно «Додати операцію» — спільне для екранів «Огляд» і «Операції». */
export function AddTransactionModal({ categories, onAdd, onClose }: Props) {
  return <Modal onClose={onClose}>
    <TransactionForm categories={categories} onSubmit={(transaction) => { onAdd(transaction); onClose(); }} />
  </Modal>;
}
