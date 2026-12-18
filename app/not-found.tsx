import { IconHome } from "@tabler/icons-react";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return <section className="not-found">
    <span className="modal-kicker">Помилка 404</span>
    <h1>Сторінку не знайдено.</h1>
    <p>Такої адреси в застосунку немає. Перевірте посилання або поверніться до огляду бюджету.</p>
    <Button href="/"><IconHome size={19} />На огляд</Button>
  </section>;
}
