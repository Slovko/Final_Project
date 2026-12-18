import { TodayDate } from "./TodayDate";

export function Topbar() {
  return <header className="topbar">
    <div className="topbar-title"><img src="/money-map-title.png" alt="THE MONEY MAP" /></div>
    <div className="top-actions"><TodayDate /><span className="avatar">Я</span></div>
  </header>;
}
