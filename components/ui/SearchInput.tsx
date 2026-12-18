import { IconSearch, IconX } from "@tabler/icons-react";

type Props = {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
};

/** Поле пошуку з іконкою; кнопка очищення з'являється, коли запит не порожній. */
export function SearchInput({ value, onChange, placeholder }: Props) {
  return <label className="search">
    <IconSearch size={17} />
    <input value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} />
    {value && <button onClick={() => onChange("")} aria-label="Очистити пошук"><IconX size={16} /></button>}
  </label>;
}
