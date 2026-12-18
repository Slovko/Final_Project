import { expect, test, type Page } from "@playwright/test";

// Пошук в історії операцій (T11): docs/ACCEPTANCE_CRITERIA.md, AC14.
// Демо-дані (lib/data.ts) — 10 операцій у листопаді 2026, грудень порожній.

/** Фіксує «сьогодні» на 15 грудня 2026, відкриває адресу й чекає, доки екран оживе після гідратації. */
async function open(page: Page, path: string) {
  await page.clock.setFixedTime(new Date("2026-12-15T12:00:00"));
  await page.goto(path);
  await page.waitForFunction(() => window.localStorage.getItem("family-budget-limit") !== null);
}

const rows = (page: Page) => page.locator(".transactions-page .transaction-line");
const search = (page: Page) => page.getByPlaceholder("Пошук операції");

test.describe("AC14: пошук без збігів", () => {
  test("AC14: пошук знаходить опис без урахування регістру", async ({ page }) => {
    await open(page, "/transactions?month=2026-11");
    await expect(rows(page)).toHaveCount(10);

    await search(page).fill("  АПТЕ ");
    await expect(rows(page)).toHaveCount(1);
    await expect(rows(page).first()).toContainText("Аптека");
  });

  test("AC14: текст без збігів показує «Нічого не знайдено», скидання повертає повний список місяця", async ({ page }) => {
    await open(page, "/transactions?month=2026-11");
    await search(page).fill("абракадабра");

    await expect(rows(page)).toHaveCount(0);
    await expect(page.getByText("Нічого не знайдено")).toBeVisible();
    await expect(page.getByText("Поки немає операцій")).toHaveCount(0);

    await page.getByRole("button", { name: "Скинути пошук" }).click();
    await expect(search(page)).toHaveValue("");
    await expect(rows(page)).toHaveCount(10);
    await expect(page.getByText("Нічого не знайдено")).toHaveCount(0);
  });

  test("AC14: у порожньому місяці лишається стан «Поки немає операцій», а не «Нічого не знайдено»", async ({ page }) => {
    await open(page, "/transactions?month=2026-12");
    await search(page).fill("абракадабра");

    await expect(page.getByText("Поки немає операцій")).toBeVisible();
    await expect(page.getByText("Нічого не знайдено")).toHaveCount(0);
    await expect(page.getByRole("button", { name: "Скинути пошук" })).toHaveCount(0);
  });
});
