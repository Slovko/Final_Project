import { expect, test, type Page } from "@playwright/test";

// Критерії з docs/ACCEPTANCE_CRITERIA.md, розділ 3 «Період, підсумки й історія»:
// AC-3.2 = AC12 «Перейти через межу року», AC-3.3 = AC13 «Показати порожній стан».

const TRANSACTIONS_KEY = "family-budget-transactions";

/** Фіксує «сьогодні» на 15 грудня 2026 і кладе операції користувача в localStorage до завантаження сторінки. */
async function openApp(page: Page, transactions: unknown[] = []) {
  await page.clock.setFixedTime(new Date("2026-12-15T12:00:00"));
  await page.addInitScript(([key, value]) => {
    if (!window.localStorage.getItem(key)) window.localStorage.setItem(key, value);
  }, [TRANSACTIONS_KEY, JSON.stringify(transactions)] as const);
  await page.goto("/");
  // Хук useBudgetData записує ліміт у сховище лише після гідратації — тоді кнопки вже працюють.
  await page.waitForFunction(() => window.localStorage.getItem("family-budget-limit") !== null);
}

const monthSwitch = (page: Page) => page.locator(".month-switch strong");
const rows = (page: Page) => page.locator(".transactions-page .transaction-line");

test.describe("AC-3.2 (AC12): перехід через межу року", () => {
  test.beforeEach(async ({ page }) => {
    await openApp(page, [
      { id: "u-dec", title: "Новорічні подарунки", category: "fun", amount: 2500, type: "expense", date: "2026-12-20" },
      { id: "u-jan", title: "Зимовий табір", category: "kids", amount: 6000, type: "expense", date: "2027-01-10" },
    ]);
    await page.getByRole("link", { name: /^Операції/ }).click();
    await expect(page).toHaveURL(/\/transactions/);
  });

  test("AC-3.2: з грудня 2026 «наступний місяць» відкриває січень 2027 з його записами", async ({ page }) => {
    await expect(monthSwitch(page)).toHaveText("грудень 2026");
    await expect(rows(page)).toHaveCount(1);
    await expect(rows(page)).toContainText("Новорічні подарунки");

    await page.getByRole("button", { name: "Наступний місяць" }).click();

    await expect(monthSwitch(page)).toHaveText("січень 2027");
    await expect(rows(page)).toHaveCount(1);
    await expect(rows(page)).toContainText("Зимовий табір");
    await expect(page.locator(".transactions-page")).not.toContainText("Новорічні подарунки");
  });

  test("AC-3.2: перехід назад із січня 2027 повертає грудень 2026 і його записи", async ({ page }) => {
    await page.getByRole("button", { name: "Наступний місяць" }).click();
    await expect(monthSwitch(page)).toHaveText("січень 2027");

    await page.getByRole("button", { name: "Попередній місяць" }).click();

    await expect(monthSwitch(page)).toHaveText("грудень 2026");
    await expect(rows(page)).toHaveCount(1);
    await expect(rows(page)).toContainText("Новорічні подарунки");
    await expect(page.locator(".transactions-page")).not.toContainText("Зимовий табір");
  });
});

test.describe("AC-3.3 (AC13): порожній стан історії", () => {
  test("AC-3.3: місяць без операцій не показує рядків, пояснює чому і пропонує додати перший запис", async ({ page }) => {
    // Демо-операції всі в листопаді 2026, а грудень 2026 порожній.
    await openApp(page);
    await page.getByRole("link", { name: /^Операції/ }).click();
    await expect(page).toHaveURL(/\/transactions/);
    await expect(monthSwitch(page)).toHaveText("грудень 2026");

    await expect(rows(page)).toHaveCount(0);
    await expect(page.locator(".transactions-page .transaction-head")).toHaveCount(0);
    const empty = page.locator(".transactions-page .empty-list");
    await expect(empty).toBeVisible();
    await expect(empty).toContainText("Поки немає операцій");
    await expect(empty).toContainText("Додай перший дохід або витрату.");
    await expect(page.locator(".transactions-page")).toContainText("0 записів");
  });

  test("AC-3.3: місяць із даними після переходу показує рядки замість порожнього стану", async ({ page }) => {
    await openApp(page);
    await page.getByRole("link", { name: /^Операції/ }).click();
    await expect(page).toHaveURL(/\/transactions/);

    await page.getByRole("button", { name: "Попередній місяць" }).click();

    await expect(monthSwitch(page)).toHaveText("листопад 2026");
    await expect(rows(page)).toHaveCount(10);
    await expect(page.locator(".transactions-page .empty-list")).toHaveCount(0);
  });
});
