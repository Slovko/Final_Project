"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { IconArrowsExchange, IconChartBar, IconChartPie, IconHome } from "@tabler/icons-react";
import { isMonthKey } from "@/lib/budget";

const screens = [
  { href: "/", label: "Огляд", Icon: IconHome },
  { href: "/transactions", label: "Операції", Icon: IconArrowsExchange },
  { href: "/budgets", label: "Бюджети", Icon: IconChartBar },
] as const;

/** Бічне меню за Screen Map: підсвічує екран з адреси й переносить вибраний місяць між екранами. */
export function NavMenu() {
  const pathname = usePathname();
  const month = useSearchParams().get("month");
  const query = isMonthKey(month) ? "?month=" + month : "";

  return <nav className="side-nav" aria-label="Основна навігація">
    {screens.map(({ href, label, Icon }) => {
      const active = pathname === href;
      return <Link key={href} href={href + query} className={"nav-link" + (active ? " active" : "")} aria-current={active ? "page" : undefined}>
        <Icon size={19} />{label}
      </Link>;
    })}
    <Link href={"/" + query + "#categories"} className="nav-link"><IconChartPie size={19} />Категорії</Link>
  </nav>;
}
