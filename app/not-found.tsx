import Link from "next/link";
import { IconHome } from "@tabler/icons-react";

export default function NotFound() {
  return <section className="not-found">
    <span className="modal-kicker">Помилка 404</span>
    <h1>Сторінку не знайдено.</h1>
    <p>Такої адреси в застосунку немає. Перевірте посилання або поверніться до огляду бюджету.</p>
    <Link className="add-button" href="/"><IconHome size={19} />На огляд</Link>
  </section>;
}
