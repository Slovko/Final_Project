import { IconPlus } from "@tabler/icons-react";
import type { Tab } from "@/lib/types";

export function PageHeading({ tab, onAdd }: { tab: Tab; onAdd: () => void }) {
  return <div className="page-heading">
    <div className="page-heading-copy"><h1>{tab === "overview" ? "Сімейний бюджет." : "Операції за місяць."}</h1><p>Плануйте витрати разом, контролюйте бюджет і заощаджуйте на спільні цілі.</p></div>
    <button className="add-button" onClick={onAdd}><IconPlus size={19} />Додати транзакцію</button>
  </div>;
}
