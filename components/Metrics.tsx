import { IconCoins, IconDownload, IconTargetArrow, IconWallet } from "@tabler/icons-react";
import { money, percentOf } from "@/lib/budget";

type Props = { monthlyLimit: number; expenses: number; income: number };

export function Metrics({ monthlyLimit, expenses, income }: Props) {
  const remaining = monthlyLimit - expenses;
  const spentPercent = percentOf(expenses, monthlyLimit);
  return <section className="metrics" aria-label="Підсумок за місяць">
    <div className="metric"><span><IconWallet size={22} />Місячний ліміт</span><strong>{money(monthlyLimit)}</strong></div>
    <div className="metric"><span><IconCoins size={22} />Витрачено цього місяця</span><strong>{money(expenses)}</strong><small>{spentPercent}% запланованої суми</small></div>
    <div className="metric metric-highlight"><span><IconTargetArrow size={21} />Залишилось на витрати</span><strong>{money(remaining)}</strong><small>{remaining >= 0 ? "Можна витратити до кінця місяця" : "Ліміт перевищено"}</small></div>
    <div className="metric"><span><IconDownload size={22} />Доходи</span><strong>{money(income)}</strong><small>За цей місяць</small></div>
  </section>;
}
