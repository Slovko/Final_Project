import { IconCalendar, IconChevronLeft, IconChevronRight } from "@tabler/icons-react";
import { monthLabel } from "@/lib/budget";

export function MonthSwitch({ month, onShift }: { month: string; onShift: (delta: number) => void }) {
  return <div className="month-switch">
    <button onClick={() => onShift(-1)} aria-label="Попередній місяць"><IconChevronLeft size={17} /></button>
    <strong><IconCalendar size={17} />{monthLabel(month)}</strong>
    <button onClick={() => onShift(1)} aria-label="Наступний місяць"><IconChevronRight size={17} /></button>
  </div>;
}
