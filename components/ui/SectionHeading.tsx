import type { ReactNode } from "react";

type Props = {
  title: string;
  /** Короткий підпис біля заголовка: підсумок чи кількість записів. */
  note?: ReactNode;
  /** Дія праворуч: посилання, пошук тощо. */
  children?: ReactNode;
};

/**
 * Заголовок блоку з лінією знизу.
 * Підпис без дії стоїть поруч із заголовком; разом із дією — під заголовком,
 * а дія праворуч (так на це розраховані стилі `.section-heading`).
 */
export function SectionHeading({ title, note, children }: Props) {
  const noteElement = note !== undefined && <span>{note}</span>;
  return <div className="section-heading">
    {children === undefined
      ? <><h2>{title}</h2>{noteElement}</>
      : <>{note === undefined ? <h2>{title}</h2> : <div><h2>{title}</h2>{noteElement}</div>}{children}</>}
  </div>;
}
