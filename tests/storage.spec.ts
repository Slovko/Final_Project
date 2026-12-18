import { expect, test, type Page } from "@playwright/test";

// Задача T02 «Додати шар localStorage». Критерії з docs/ACCEPTANCE_CRITERIA.md:
// AC16 «Відновити дані з браузера», AC17 «Обробити помилку читання або запису сховища».

const KEYS = {
  transactions: "family-budget-transactions",
  limit: "family-budget-limit",
};

/** Фіксує «сьогодні» на 15 грудня 2026 і кладе сирі рядки в localStorage до першого завантаження. */
async function openWithStorage(page: Page, raw: Record<string, string> = {}) {
  await page.clock.setFixedTime(new Date("2026-12-15T12:00:00"));
  await page.addInitScript((entries) => {
    if (sessionStorage.getItem("seeded")) return;
    for (const [key, value] of Object.entries(entries)) localStorage.setItem(key, value);
    sessionStorage.setItem("seeded", "1");
  }, raw);
  await page.goto("/");
  await page.waitForFunction((key) => localStorage.getItem(key) !== null, KEYS.limit);
}

/**
 * Збирає неперехоплені помилки сторінки. Hydration mismatch не рахуємо: це відомий окремий дефект
 * Topbar (дата на сервері ≠ зафіксованій у браузері даті), він не стосується сховища.
 */
function collectPageErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (error) => {
    if (!error.message.startsWith("Hydration failed")) errors.push(error.message);
  });
  return errors;
}

const rows = (page: Page) => page.locator(".transactions-page .transaction-line");
const limitMetric = (page: Page) => page.locator(".metric").filter({ hasText: "Місячний ліміт" });

test.describe("AC16: відновлення даних із браузера", () => {
  test("AC16: додана витрата лишається після перезавантаження сторінки", async ({ page }) => {
    await openWithStorage(page);

    await page.getByRole("button", { name: "Додати транзакцію" }).click();
    await page.getByLabel("Назва").fill("Квитки в театр");
    await page.getByLabel("Сума, ₴").fill("780");
    await page.getByLabel("Категорія").selectOption("fun");
    await page.getByRole("button", { name: "Зберегти операцію" }).click();

    await page.reload();
    await page.waitForFunction((key) => localStorage.getItem(key) !== null, KEYS.limit);
    await page.getByRole("link", { name: /^Операції/ }).click();
    await expect(page).toHaveURL(/\/transactions/);

    await expect(rows(page)).toHaveCount(1);
    await expect(rows(page)).toContainText("Квитки в театр");
    await expect(rows(page)).toContainText("Дозвілля");
  });
});

test.describe("AC17: пошкоджені дані та помилки сховища", () => {
  test("AC17: зіпсований JSON ліміту не ламає сторінку, ліміт повертається до типового", async ({ page }) => {
    const errors = collectPageErrors(page);
    await openWithStorage(page, { [KEYS.limit]: "{не json" });

    await expect(limitMetric(page)).toContainText(/60\s000\s₴/);
    expect(errors).toEqual([]);
  });

  test("AC17: від'ємний ліміт у сховищі не приймається", async ({ page }) => {
    await openWithStorage(page, { [KEYS.limit]: "-5" });

    await expect(limitMetric(page)).toContainText(/60\s000\s₴/);
  });

  test("AC17: некоректна операція відкидається, а коректні записи лишаються", async ({ page }) => {
    const errors = collectPageErrors(page);
    await openWithStorage(page, {
      [KEYS.transactions]: JSON.stringify([
        { id: "u-ok", title: "Перевірка T02", category: "food", amount: 500, type: "expense", date: "2026-12-05" },
        { id: "u-cat", title: "Невідома категорія", category: "cars", amount: 900, type: "expense", date: "2026-12-06" },
        { id: "u-neg", title: "Від'ємна сума", category: "food", amount: -10, type: "expense", date: "2026-12-07" },
        { id: "u-date", title: "Неіснуюча дата", category: "food", amount: 100, type: "expense", date: "2026-02-30" },
        "не об'єкт",
      ]),
    });
    await page.getByRole("link", { name: /^Операції/ }).click();
    await expect(page).toHaveURL(/\/transactions/);

    await expect(rows(page)).toHaveCount(1);
    await expect(rows(page)).toContainText("Перевірка T02");
    const stored = await page.evaluate((key) => localStorage.getItem(key) ?? "", KEYS.transactions);
    expect(stored).toContain("u-ok");
    expect(errors).toEqual([]);
  });

  test("AC17: помилка запису в сховище не валить сторінку", async ({ page }) => {
    const errors = collectPageErrors(page);
    await page.addInitScript((key) => {
      const original = Storage.prototype.setItem;
      Storage.prototype.setItem = function (name: string, value: string) {
        if (name === key) throw new DOMException("Сховище переповнене", "QuotaExceededError");
        return original.call(this, name, value);
      };
    }, KEYS.transactions);
    await openWithStorage(page);

    await page.getByRole("button", { name: "Додати транзакцію" }).click();
    await page.getByLabel("Назва").fill("Без місця в сховищі");
    await page.getByLabel("Сума, ₴").fill("150");
    await page.getByRole("button", { name: "Зберегти операцію" }).click();

    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    expect(errors).toEqual([]);
  });
});
