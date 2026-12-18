"use client";

import { IconCalendar } from "@tabler/icons-react";
import { today } from "@/lib/budget";

/**
 * Дата з годинника браузера. Layout збирається статично, тож на сервері вона була б датою збірки;
 * suppressHydrationWarning прибирає попередження, коли серверна й браузерна дати різні.
 */
export function TodayDate() {
  return <span className="today-date" suppressHydrationWarning><IconCalendar size={18} />{today()}</span>;
}
