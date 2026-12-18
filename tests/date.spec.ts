import { expect, test, type Page } from "@playwright/test";

// «Сьогодні» — за місцевим часом користувача, а не за UTC.
// У Києві (UTC+2) о 00:30 за UTC ще попередня доба; застосунок має показувати вже нову дату.
test.use({ timezoneId: "Europe/Kyiv" });

async function openAt(page: Page, localTime: string, path: string) {
  await page.clock.setFixedTime(new Date(localTime));
  await page.goto(path);
  await page.waitForFunction(() => window.localStorage.getItem("family-budget-limit") !== null);
}

test.describe("Сьогоднішня дата за місцевим часом", () => {
  test("о 00:30 за Києвом верхня панель і нова операція мають уже нову дату", async ({ page }) => {
    await openAt(page, "2026-12-19T00:30:00+02:00", "/transactions?month=2026-12");
    await expect(page.locator(".today-date")).toHaveText("2026-12-19");

    await page.getByRole("button", { name: "Додати транзакцію" }).click();
    await expect(page.getByRole("dialog").getByLabel("Дата")).toHaveValue("2026-12-19");
  });

  test("о 00:30 першого грудня за Києвом типовий місяць — уже грудень", async ({ page }) => {
    await openAt(page, "2026-12-01T00:30:00+02:00", "/");
    await expect(page.locator(".month-switch strong")).toHaveText("грудень 2026");
  });
});
