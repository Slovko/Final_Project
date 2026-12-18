import { IconPlus } from "@tabler/icons-react";
import { Button } from "./ui/Button";

type Props = {
  title: string;
  /** Одне речення про призначення екрана. */
  description?: string;
  /** Якщо передано — показується кнопка «Додати транзакцію». */
  onAdd?: () => void;
};

export function PageHeading({ title, description = "Плануйте витрати разом, контролюйте бюджет і заощаджуйте на спільні цілі.", onAdd }: Props) {
  return <div className="page-heading">
    <div className="page-heading-copy"><h1>{title}</h1><p>{description}</p></div>
    {onAdd && <Button onClick={onAdd}><IconPlus size={19} />Додати транзакцію</Button>}
  </div>;
}
