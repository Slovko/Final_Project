import type { ReactNode } from "react";

type Props = {
  label: string;
  /** id поля всередині — з нього складається id тексту помилки для aria-describedby. */
  htmlFor: string;
  error?: string;
  children: ReactNode;
};

/** id тексту помилки для поля: передавай його в aria-describedby самого поля. */
export const errorIdFor = (fieldId: string) => fieldId + "-error";

/**
 * Підпис із полем і текст помилки під ним (docs/FORMS.md, «Де показуються помилки»).
 * Помилка стоїть поза <label>, щоб не ставати частиною назви поля: з полем її зв'язує aria-describedby.
 */
export function FormField({ label, htmlFor, error, children }: Props) {
  return <>
    <label htmlFor={htmlFor}>{label}{children}</label>
    {error && <span className="field-error" id={errorIdFor(htmlFor)}>{error}</span>}
  </>;
}
