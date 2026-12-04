import { IconCalendar } from "@tabler/icons-react";
import { today } from "@/lib/budget";

export function Topbar() {
  return <header className="topbar">
    <div className="topbar-title"><img src="/money-map-title.png" alt="THE MONEY MAP" /></div>
    <div className="top-actions"><span className="today-date"><IconCalendar size={18} />{today()}</span><span className="avatar">Я</span></div>
  </header>;
}
