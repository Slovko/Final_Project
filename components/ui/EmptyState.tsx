import type { ReactNode } from "react";

type Props = {
  title: string;
  text: string;
  /** Необов'язкова дія під текстом, наприклад кнопка скидання фільтра. */
  children?: ReactNode;
};

/** Порожній стан списку: що сталося і що робити далі. */
export function EmptyState({ title, text, children }: Props) {
  return <div className="empty-list"><strong>{title}</strong><span>{text}</span>{children}</div>;
}
