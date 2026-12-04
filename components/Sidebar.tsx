import { IconArrowsExchange, IconChartBar, IconChartPie, IconHome, IconSchool } from "@tabler/icons-react";
import type { Tab } from "@/lib/types";

type Props = {
  tab: Tab;
  transactionCount: number;
  onTabChange: (tab: Tab) => void;
  onOpenBudget: () => void;
};

export function Sidebar({ tab, transactionCount, onTabChange, onOpenBudget }: Props) {
  return <aside className="sidebar">
    <a className="brand" href="#" onClick={() => onTabChange("overview")}><span className="brand-mark">a</span><span><strong>бюджет родини</strong><small>сімейні фінанси</small></span></a>
    <nav className="side-nav" aria-label="Основна навігація">
      <button className={"nav-link " + (tab === "overview" ? "active" : "")} onClick={() => onTabChange("overview")}><IconHome size={19} />Огляд</button>
      <button className={"nav-link " + (tab === "transactions" ? "active" : "")} onClick={() => onTabChange("transactions")}><IconArrowsExchange size={19} />Операції<span className="nav-count">{transactionCount}</span></button>
      <button className="nav-link" onClick={onOpenBudget}><IconChartBar size={19} />Бюджети</button>
      <button className="nav-link" onClick={() => onTabChange("overview")}><IconChartPie size={19} />Категорії</button>
    </nav>
    <div className="sidebar-note"><span className="note-icon"><IconSchool size={34} stroke={1.8} /></span><strong>Мапа сімейних фінансів</strong><p>Плануйте витрати разом, контролюйте бюджет і відкладайте на спільні цілі.</p></div>
    <div className="privacy-note"><i /> Дані залишаються лише<br />у цьому браузері</div>
  </aside>;
}
