import { expect, test, type Page } from "@playwright/test";

// Навігація за Screen Map (docs/Project-Design-Family-Budget.md, розділ 7):
// «Огляд» — /, «Операції» — /transactions, «Бюджети» — /budgets, «Категорії» — блок /#categories, невідома адреса — 404.

/** Фіксує «сьогодні» на 15 грудня 2026, відкриває адресу й чекає, доки екран оживе після гідратації. */
async function open(page: Page, path: string) {
  await page.clock.setFixedTime(new Date("2026-12-15T12:00:00"));
  await page.goto(path);
  await page.waitForFunction(() => window.localStorage.getItem("family-budget-limit") !== null);
}

const menu = (page: Page) => page.getByRole("navigation", { name: "Основна навігація" });
const heading = (page: Page) => page.getByRole("heading", { level: 1 });

test.describe("Screen Map: кожен пункт меню відкриває свій екран", () => {
  test("Огляд, Операції й Бюджети відкривають свої маршрути, активний пункт підсвічено", async ({ page }) => {
    await open(page, "/");
    await expect(heading(page)).toHaveText("Сімейний бюджет.");
    await expect(menu(page).getByRole("link", { name: "Огляд" })).toHaveAttribute("aria-current", "page");

    await menu(page).getByRole("link", { name: "Операції" }).click();
    await expect(page).toHaveURL(/\/transactions$/);
    await expect(heading(page)).toHaveText("Операції за місяць.");
    await expect(menu(page).getByRole("link", { name: "Операції" })).toHaveAttribute("aria-current", "page");
    await expect(menu(page).getByRole("link", { name: "Огляд" })).not.toHaveAttribute("aria-current", "page");

    await menu(page).getByRole("link", { name: "Бюджети" }).click();
    await expect(page).toHaveURL(/\/budgets$/);
    await expect(heading(page)).toHaveText("Бюджети.");
    await expect(menu(page).getByRole("link", { name: "Бюджети" })).toHaveAttribute("aria-current", "page");

    await menu(page).getByRole("link", { name: "Огляд" }).click();
    await expect(page).toHaveURL(/\/$/);
    await expect(heading(page)).toHaveText("Сімейний бюджет.");
  });

  test("Категорії ведуть до блоку категорій на огляді", async ({ page }) => {
    await open(page, "/budgets");
    await menu(page).getByRole("link", { name: "Категорії" }).click();
    await expect(page).toHaveURL(/\/#categories$/);
    await expect(page.locator("#categories")).toBeVisible();
    await expect(page.locator("#categories")).toContainText("Бюджети за категоріями");
  });

  test("вибраний місяць не губиться під час переходу між екранами", async ({ page }) => {
    await open(page, "/");
    await page.getByRole("button", { name: "Попередній місяць" }).click();
    await expect(page.locator(".month-switch strong")).toHaveText("листопад 2026");

    await menu(page).getByRole("link", { name: "Операції" }).click();
    await expect(page).toHaveURL(/\/transactions\?month=2026-11$/);
    await expect(page.locator(".month-switch strong")).toHaveText("листопад 2026");
  });
});

test.describe("Screen Map: невідома адреса", () => {
  test("показує сторінку 404 з поверненням на огляд", async ({ page }) => {
    const response = await page.goto("/takoi-storinky-nemaie");
    expect(response?.status()).toBe(404);
    await expect(heading(page)).toHaveText("Сторінку не знайдено.");
    await expect(menu(page)).toBeVisible();

    await page.getByRole("link", { name: "На огляд" }).click();
    await expect(page).toHaveURL(/\/$/);
    await expect(heading(page)).toHaveText("Сімейний бюджет.");
  });
});
