import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  /**
   * primary — головна дія екрана (синя кнопка в заголовку), submit — кнопка збереження форми,
   * secondary — другорядна дія (контурна кнопка, наприклад «Скинути пошук»).
   */
  variant?: "primary" | "submit" | "secondary";
  /** Якщо передано — рендериться посилання з виглядом кнопки. */
  href?: string;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
};

const variantClass = { primary: "add-button", submit: "submit-button", secondary: "secondary-button" } as const;

/** Базова кнопка застосунку. Вигляд задають наявні класи в globals.css. */
export function Button({ children, variant = "primary", href, type = "button", onClick, disabled }: Props) {
  const className = variantClass[variant];
  if (href) return <Link className={className} href={href}>{children}</Link>;
  return <button className={className} type={type} onClick={onClick} disabled={disabled}>{children}</button>;
}
