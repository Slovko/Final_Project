import { expect, test, type Page } from "@playwright/test";

// Форма «Додати операцію»: правила з docs/FORMS.md, критерії AC08 і AC09 з docs/ACCEPTANCE_CRITERIA.md.
// Грудень 2026 у демо-даних порожній, тож кожен створений запис видно як рядок у списку.

/** Фіксує «сьогодні» на 15 грудня 2026, відкриває «Операції» за грудень і форму нової операції. */
async function openForm(page: Page) {
  await page.clock.setFixedTime(new Date("2026-12-15T12:00:00"));
  await page.goto("/transactions?month=2026-12");
  await page.waitForFunction(() => window.localStorage.getItem("family-budget-limit") !== null);
  await page.getByRole("button", { name: "Додати транзакцію" }).click();
  await expect(dialog(page)).toBeVisible();
}

const dialog = (page: Page) => page.getByRole("dialog");
const titleInput = (page: Page) => dialog(page).getByLabel("Назва");
const amountInput = (page: Page) => dialog(page).getByLabel("Сума, ₴");
const save = (page: Page) => dialog(page).getByRole("button", { name: "Зберегти операцію" });
const rows = (page: Page) => page.locator(".transactions-page .transaction-line");
const storedCount = (page: Page) => page.evaluate(() => JSON.parse(window.localStorage.getItem("family-budget-transactions") ?? "[]").length);

test.describe("Форма «Додати операцію» (docs/FORMS.md)", () => {
  test("AC08: порожня назва або лише пробіли — запис не створюється, під полем видно помилку", async ({ page }) => {
    await openForm(page);
    const before = await storedCount(page);

    for (const value of ["", "   "]) {
      await titleInput(page).fill(value);
      await amountInput(page).fill("250");
      await save(page).click();

      await expect(dialog(page)).toBeVisible();
      await expect(dialog(page).getByText("Вкажіть назву операції.")).toBeVisible();
      await expect(titleInput(page)).toHaveAttribute("aria-invalid", "true");
      await expect(titleInput(page)).toBeFocused();
      await expect(amountInput(page)).toHaveValue("250");
    }
    expect(await storedCount(page)).toBe(before);

    // Помилка зникає, щойно поле виправлено, і запис зберігається з обрізаною назвою.
    await titleInput(page).fill("  Квіти  ");
    await expect(dialog(page).getByText("Вкажіть назву операції.")).toHaveCount(0);
    await save(page).click();
    await expect(dialog(page)).toHaveCount(0);
    await expect(rows(page)).toHaveCount(1);
    await expect(rows(page).first()).toContainText("Квіти");
  });

  test("AC09: сума 0, від'ємна або текст — запис не створюється, видно помилку суми, інші поля не очищаються", async ({ page }) => {
    await openForm(page);
    const before = await storedCount(page);
    await titleInput(page).fill("Кава");

    const cases = [
      { value: "0", error: "Сума має бути більшою за 0." },
      { value: "-50", error: "Сума має бути більшою за 0." },
      { value: "сто", error: "Сума має бути числом." },
      { value: "", error: "Вкажіть суму." },
    ];
    for (const { value, error } of cases) {
      await amountInput(page).fill(value);
      await save(page).click();

      await expect(dialog(page)).toBeVisible();
      await expect(dialog(page).getByText(error)).toBeVisible();
      await expect(amountInput(page)).toHaveAttribute("aria-invalid", "true");
      await expect(amountInput(page)).toHaveValue(value);
      await expect(titleInput(page)).toHaveValue("Кава");
    }
    expect(await storedCount(page)).toBe(before);
    await expect(rows(page)).toHaveCount(0);
  });
});
