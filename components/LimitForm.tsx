import { FormEvent, useState } from "react";

export function LimitForm({ currentLimit, onSubmit }: { currentLimit: number; onSubmit: (limit: number | null) => void }) {
  const [limitInput, setLimitInput] = useState(String(currentLimit));

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = Number(limitInput);
    onSubmit(Number.isFinite(value) && value > 0 ? value : null);
  }

  return <>
    <span className="modal-kicker">Твоя ціль</span>
    <h2 id="dialog-title">Місячний ліміт</h2>
    <p className="modal-help">Встанови суму, у межах якої хочеш спланувати витрати.</p>
    <form className="modal-form" onSubmit={handleSubmit}>
      <label>Ліміт на місяць, ₴<input autoFocus type="number" min="1" step="100" value={limitInput} onChange={(event) => setLimitInput(event.target.value)} /></label>
      <button className="submit-button" type="submit">Зберегти ліміт</button>
    </form>
  </>;
}
