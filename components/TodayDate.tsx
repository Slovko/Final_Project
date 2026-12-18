"use client";

import { useSyncExternalStore } from "react";
import { IconCalendar } from "@tabler/icons-react";
import { today } from "@/lib/budget";

const subscribe = () => () => {};

/**
 * Дата з годинника браузера. Layout збирається статично, тож на сервері дата була б датою збірки.
 * Тому сервер і гідратація рендерять порожнє місце (getServerSnapshot → null),
 * а одразу після гідратації React показує сьогоднішню дату браузера.
 */
export function TodayDate() {
  const date = useSyncExternalStore(subscribe, today, () => null);
  return <span className="today-date"><IconCalendar size={18} />{date}</span>;
}
