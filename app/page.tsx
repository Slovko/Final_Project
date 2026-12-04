"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import {
  IconArrowsExchange, IconBasket, IconBook, IconBolt, IconBus, IconCalendar, IconCategory, IconChartPie, IconCoins, IconDownload, IconHeart, IconSchool, IconShoppingCart,
  IconChartBar, IconChevronLeft, IconChevronRight, IconDots,
  IconHome, IconLayoutDashboard, IconMusic, IconPlus, IconSearch,
  IconTargetArrow, IconTrash, IconTrendingUp, IconWallet, IconX,
} from "@tabler/icons-react";

type Category = { id: string; name: string; icon: string; color: string; limit: number };
type Transaction = { id: string; title: string; category: string; amount: number; type: "expense" | "income"; date: string };
type Tab = "overview" | "transactions";

const initialCategories: Category[] = [
  { id: "food", name: "Продукти", icon: "basket", color: "blue", limit: 15000 },
  { id: "housing", name: "Житло", icon: "home", color: "yellow", limit: 17000 },
  { id: "utilities", name: "Комунальні", icon: "bolt", color: "blue", limit: 6500 },
  { id: "transport", name: "Транспорт", icon: "bus", color: "yellow", limit: 4500 },
  { id: "health", name: "Здоров’я", icon: "heart", color: "blue", limit: 3000 },
  { id: "kids", name: "Діти й освіта", icon: "school", color: "yellow", limit: 7500 },
  { id: "fun", name: "Дозвілля", icon: "music", color: "blue", limit: 4000 },
];

const iconByName = {
  basket: IconShoppingCart, home: IconHome, bolt: IconBolt, bus: IconBus, heart: IconHeart, school: IconSchool, music: IconMusic, dots: IconDots,
};
const money = (amount: number) => new Intl.NumberFormat("uk-UA", { maximumFractionDigits: 0 }).format(amount) + " ₴";
const today = () => new Date().toISOString().slice(0, 10);
const monthKey = (date: string) => date.slice(0, 7);

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) as T : fallback;
  } catch { return fallback; }
}

function demoTransactions(): Transaction[] {
  return [
    { id: "d1", title: "Супермаркет", category: "food", amount: 2950, type: "expense", date: "2026-11-22" },
    { id: "d2", title: "Комунальні послуги", category: "utilities", amount: 3200, type: "expense", date: "2026-11-21" },
    { id: "d3", title: "Оренда житла", category: "housing", amount: 14500, type: "expense", date: "2026-11-20" },
    { id: "d4", title: "Заробітна плата", category: "housing", amount: 45000, type: "income", date: "2026-11-19" },
    { id: "d5", title: "Аптека", category: "health", amount: 850, type: "expense", date: "2026-11-18" },
    { id: "d6", title: "Закупи на тиждень", category: "food", amount: 5250, type: "expense", date: "2026-11-15" },
    { id: "d7", title: "Пальне", category: "transport", amount: 1200, type: "expense", date: "2026-11-12" },
    { id: "d8", title: "Шкільні потреби", category: "kids", amount: 3800, type: "expense", date: "2026-11-10" },
    { id: "d9", title: "Проїзд містом", category: "transport", amount: 900, type: "expense", date: "2026-11-07" },
    { id: "d10", title: "Сімейна прогулянка", category: "fun", amount: 1450, type: "expense", date: "2026-11-04" },
  ];
}
export default function Home() {
  const [categories, setCategories] = useState<Category[]>(initialCategories);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [monthlyLimit, setMonthlyLimit] = useState(60000);
  const [month, setMonth] = useState(monthKey(today()));
  const [tab, setTab] = useState<Tab>("overview");
  const [modal, setModal] = useState<"transaction" | "budget" | null>(null);
  const [ready, setReady] = useState(false);
  const [type, setType] = useState<"expense" | "income">("expense");
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("food");
  const [date, setDate] = useState(today());
  const [limitInput, setLimitInput] = useState("60000");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const storedCategories = readStorage<Category[] | null>("family-budget-categories", null);
    setCategories(storedCategories ? initialCategories.map((base) => {
      const stored = storedCategories.find((item) => item.id === base.id);
      return stored ? { ...base, limit: stored.limit } : base;
    }) : initialCategories);
    const storedTransactions = readStorage<Transaction[] | null>("family-budget-transactions", null);
    const userTransactions = storedTransactions ? storedTransactions.filter((item) => !item.id.startsWith("d")) : [];
    setTransactions([...demoTransactions(), ...userTransactions]);
    setMonthlyLimit(readStorage("family-budget-limit", 60000));
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem("family-budget-categories", JSON.stringify(categories));
    localStorage.setItem("family-budget-transactions", JSON.stringify(transactions));
    localStorage.setItem("family-budget-limit", JSON.stringify(monthlyLimit));
  }, [categories, transactions, monthlyLimit, ready]);

  const monthTransactions = useMemo(() => transactions.filter((item) => monthKey(item.date) === month), [transactions, month]);
  const expenses = monthTransactions.filter((item) => item.type === "expense").reduce((sum, item) => sum + item.amount, 0);
  const income = monthTransactions.filter((item) => item.type === "income").reduce((sum, item) => sum + item.amount, 0);
  const remaining = monthlyLimit - expenses;
  const spentPercent = Math.min(100, Math.round(expenses / Math.max(1, monthlyLimit) * 100));
  const monthLabel = new Intl.DateTimeFormat("uk-UA", { month: "long" }).format(new Date(month + "-02")) + " " + month.slice(0, 4);
  const visibleTransactions = [...monthTransactions]
    .filter((item) => item.title.toLocaleLowerCase("uk").includes(search.toLocaleLowerCase("uk")))
    .sort((a, b) => b.date.localeCompare(a.date));

  function shiftMonth(delta: number) {
    const next = new Date(month + "-02T12:00:00");
    next.setMonth(next.getMonth() + delta);
    setMonth(monthKey(next.toISOString().slice(0, 10)));
  }

  function addTransaction(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = Number(amount);
    if (!title.trim() || !Number.isFinite(value) || value <= 0) return;
    setTransactions((items) => [...items, { id: crypto.randomUUID(), title: title.trim(), category, amount: value, type, date }]);
    setTitle(""); setAmount(""); setModal(null);
  }

  function saveLimit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = Number(limitInput);
    if (Number.isFinite(value) && value > 0) setMonthlyLimit(value);
    setModal(null);
  }

  const categoryTotals = categories.map((item) => ({
    ...item,
    spent: monthTransactions.filter((tx) => tx.type === "expense" && tx.category === item.id).reduce((sum, tx) => sum + tx.amount, 0),
  }));

  return <main className="app-shell">
    <aside className="sidebar">
      <a className="brand" href="#" onClick={() => setTab("overview")}><span className="brand-mark">a</span><span><strong>бюджет родини</strong><small>сімейні фінанси</small></span></a>
      <nav className="side-nav" aria-label="Основна навігація">
        <button className={"nav-link " + (tab === "overview" ? "active" : "")} onClick={() => setTab("overview")}><IconHome size={19} />Огляд</button>
        <button className={"nav-link " + (tab === "transactions" ? "active" : "")} onClick={() => setTab("transactions")}><IconArrowsExchange size={19} />Операції<span className="nav-count">{monthTransactions.length}</span></button>
        <button className="nav-link" onClick={() => setModal("budget")}><IconChartBar size={19} />Бюджети</button>
        <button className="nav-link" onClick={() => setTab("overview")}><IconChartPie size={19} />Категорії</button>      </nav>
      <div className="sidebar-note"><span className="note-icon"><IconSchool size={34} stroke={1.8} /></span><strong>Мапа сімейних фінансів</strong><p>Плануйте витрати разом, контролюйте бюджет і відкладайте на спільні цілі.</p></div>
      <div className="privacy-note"><i /> Дані залишаються лише<br />у цьому браузері</div>
    </aside>

    <section className="main-column">
      <header className="topbar"><div className="topbar-title"><img src="/money-map-title.png" alt="THE MONEY MAP" /></div><div className="top-actions"><span className="today-date"><IconCalendar size={18} />{today()}</span><span className="avatar">Я</span></div></header>
      <div className="page-heading">
        <div className="page-heading-copy"><h1>{tab === "overview" ? "Сімейний бюджет." : "Операції за місяць."}</h1><p>Плануйте витрати разом, контролюйте бюджет і заощаджуйте на спільні цілі.</p></div>
        <button className="add-button" onClick={() => { setType("expense"); setDate(today()); setModal("transaction"); }}><IconPlus size={19} />Додати транзакцію</button>
      </div>

      <div className="month-switch"><button onClick={() => shiftMonth(-1)} aria-label="Попередній місяць"><IconChevronLeft size={17} /></button><strong><IconCalendar size={17} />{monthLabel}</strong><button onClick={() => shiftMonth(1)} aria-label="Наступний місяць"><IconChevronRight size={17} /></button></div>

      {tab === "overview" ? <>
        <section className="metrics" aria-label="Підсумок за місяць">
          <div className="metric"><span><IconWallet size={22} />Місячний ліміт</span><strong>{money(monthlyLimit)}</strong></div>
          <div className="metric"><span><IconCoins size={22} />Витрачено цього місяця</span><strong>{money(expenses)}</strong><small>{spentPercent}% запланованої суми</small></div>
          <div className="metric metric-highlight"><span><IconTargetArrow size={21} />Залишилось на витрати</span><strong>{money(remaining)}</strong><small>{remaining >= 0 ? "Можна витратити до кінця місяця" : "Ліміт перевищено"}</small></div>
          <div className="metric"><span><IconDownload size={22} />Доходи</span><strong>{money(income)}</strong><small>За цей місяць</small></div>
        </section>

        

        <section className="dashboard-grid">
          <article className="category-panel"><div className="section-heading"><h2>Бюджети за категоріями</h2><span>Всього: {money(expenses)}</span></div>
            <div className="category-list">{categoryTotals.filter((item) => item.spent > 0).map((item) => {
              const percent = Math.min(100, Math.round(item.spent / Math.max(1, item.limit) * 100));
              const CategoryIcon = iconByName[item.icon as keyof typeof iconByName] || IconDots;
              return <div className="category-row" key={item.id}><span className={"category-icon " + item.color}><CategoryIcon size={18} stroke={1.8} /></span><strong>{item.name}</strong><div className="category-track"><span className={percent > 100 ? "over" : ""} style={{ width: percent + "%" }} /></div><span className="category-amount">{money(item.spent)} <i>/</i> {money(item.limit)}</span><span className="category-percent">{percent}%</span></div>;
            })}</div>
          </article>
          <article className="recent-panel"><div className="section-heading"><h2>Останні операції</h2><button className="view-all" onClick={() => setTab("transactions")}>Усі операції <IconChevronRight size={16} /></button></div>
            <TransactionList items={visibleTransactions.slice(0, 5)} categories={categories} />
          </article>
        </section>
      </> : <section className="transactions-page"><div className="section-heading"><div><h2>Операції за місяць</h2><span>{visibleTransactions.length} записів</span></div><label className="search"><IconSearch size={17} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Пошук операції" />{search && <button onClick={() => setSearch("")} aria-label="Очистити пошук"><IconX size={16} /></button>}</label></div><TransactionList items={visibleTransactions} categories={categories} /></section>}

      
    </section>

    {modal && <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setModal(null); }}><section className="modal" role="dialog" aria-modal="true" aria-labelledby="dialog-title"><button className="modal-close" onClick={() => setModal(null)} aria-label="Закрити"><IconX size={18} /></button>
      {modal === "transaction" ? <><span className="modal-kicker">Новий запис</span><h2 id="dialog-title">Додати операцію</h2><div className="type-switch"><button className={type === "expense" ? "chosen" : ""} onClick={() => setType("expense")}>Витрата</button><button className={type === "income" ? "chosen" : ""} onClick={() => setType("income")}>Дохід</button></div><form className="modal-form" onSubmit={addTransaction}><label>Назва<input required autoFocus value={title} onChange={(event) => setTitle(event.target.value)} placeholder={type === "expense" ? "Наприклад, обід" : "Наприклад, стипендія"} /></label><label>Сума, ₴<input required type="number" min="1" step="1" value={amount} onChange={(event) => setAmount(event.target.value)} placeholder="0" /></label><label>Категорія<select value={category} onChange={(event) => setCategory(event.target.value)}>{categories.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label><label>Дата<input type="date" value={date} onChange={(event) => setDate(event.target.value)} /></label><button className="submit-button" type="submit">Зберегти операцію</button></form></> : <><span className="modal-kicker">Твоя ціль</span><h2 id="dialog-title">Місячний ліміт</h2><p className="modal-help">Встанови суму, у межах якої хочеш спланувати витрати.</p><form className="modal-form" onSubmit={(event) => { event.preventDefault(); const value = Number(limitInput); if (Number.isFinite(value) && value > 0) setMonthlyLimit(value); setModal(null); }}><label>Ліміт на місяць, ₴<input autoFocus type="number" min="1" step="100" value={limitInput} onChange={(event) => setLimitInput(event.target.value)} /></label><button className="submit-button" type="submit">Зберегти ліміт</button></form></>}
    </section></div>}
  </main>;
}

function TransactionList({ items, categories }: { items: Transaction[]; categories: Category[] }) {
  if (!items.length) return <div className="empty-list"><strong>Поки немає операцій</strong><span>Додай перший дохід або витрату.</span></div>;
  return <div className="transaction-table">
    <div className="transaction-head"><span>Дата</span><span>Категорія</span><span>Опис</span><span>Сума</span></div>
    {items.map((item) => {
      const cat = categories.find((category) => category.id === item.category);
      const CategoryIcon = item.type === "income" ? IconDownload : iconByName[cat?.icon as keyof typeof iconByName] || IconDots;
      const dateLabel = item.date;
      return <div className="transaction-line" key={item.id}>
        <span className="transaction-date">{dateLabel}</span>
        <span className={"transaction-category " + (item.type === "income" ? "income" : "")}><CategoryIcon size={15} />{item.type === "income" ? "Доходи" : cat?.name || "Інше"}</span>
        <span className="transaction-description">{item.title}</span>
        <strong className={"transaction-amount " + item.type}>{item.type === "income" ? "+" : "−"}{money(item.amount)}</strong>
      </div>;
    })}
  </div>;
}



