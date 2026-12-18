import { useSearchParams } from "next/navigation";
import { isMonthKey, monthKey, today } from "@/lib/budget";

/**
 * Вибраний місяць живе в адресі (`?month=YYYY-MM`), тому не губиться під час переходу між екранами.
 * Без параметра — поточний місяць.
 */
export function useMonth() {
  const param = useSearchParams().get("month");
  const month = isMonthKey(param) ? param : monthKey(today());

  function setMonth(next: string) {
    const params = new URLSearchParams(window.location.search);
    params.set("month", next);
    // Next.js синхронізує useSearchParams з history.replaceState без запиту до сервера.
    window.history.replaceState(null, "", "?" + params.toString() + window.location.hash);
  }

  return [month, setMonth] as const;
}
