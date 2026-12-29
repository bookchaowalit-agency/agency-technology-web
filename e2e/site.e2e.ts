import { expect, open, ready, test } from "./fixtures";
import type { Page } from "@playwright/test";

const service = "ai-automation-workflow-sprint";

// Keyboard only: presses Tab until the link has focus, never focuses it from code.
async function tabTo(page: Page, name: string, limit = 40) {
  const target = page.getByRole("link", { name });
  for (let press = 0; press < limit; press++) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press("Tab");
  }
  throw new Error(`Tab did not reach the link "${name}" in ${limit} presses`);
}

test("the home page reads in order: the offer, its numbered scope, then the readiness note", async ({
  page,
}) => {
  await open(page);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  const scope = page.getByRole("table", { name: "ขอบเขตตั้งต้น" });
  await expect(scope).toBeVisible();
  const numbers = await scope.locator("tbody tr td:first-child").allInnerTexts();
  expect(numbers.length).toBeGreaterThan(0);
  expect(numbers).toEqual(numbers.map((_, index) => String(index + 1)));
  await expect(page.getByRole("heading", { name: "สถานะที่พูดได้ตรง ๆ" })).toBeVisible();
});

test("the main menu jumps to the scope and to the readiness note", async ({ page }) => {
  await open(page);
  const menu = page.getByRole("navigation", { name: "เมนูหลัก" });
  await menu.getByRole("link", { name: "ขอบเขต" }).click();
  await expect(page).toHaveURL(/#offer$/);
  await expect(page.getByRole("table", { name: "ขอบเขตตั้งต้น" })).toBeInViewport();
  await menu.getByRole("link", { name: "ความพร้อม" }).click();
  await expect(page).toHaveURL(/#readiness$/);
  await expect(page.getByRole("heading", { name: "สถานะที่พูดได้ตรง ๆ" })).toBeInViewport();
});

test("nothing on the home page collects data: no form, and the intake link goes to the CRM form", async ({
  page,
}) => {
  await open(page);
  await expect(page.locator("form, input, textarea, select")).toHaveCount(0);
  await expect(page.getByRole("link", { name: "ส่งโจทย์ระบบและ AI" })).toHaveAttribute(
    "href",
    "https://crm.bookchaowalit.com/inquiry/technology",
  );
  await expect(page.getByRole("link", { name: "Site feedback" })).toHaveAttribute(
    "href",
    /^mailto:/,
  );
});

test("the service page opens from the home page, carries its structured data and goes back home", async ({
  page,
}) => {
  await open(page);
  await page.getByRole("link", { name: "ดู service page" }).click();
  await expect(page).toHaveURL(new RegExp(`/services/${service}/?$`));
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await ready(page);
  await expect(page.getByRole("link", { name: "Service" })).toBeVisible();
  const data = JSON.parse(
    (await page.locator('script[type="application/ld+json"]').textContent()) ?? "[]",
  );
  expect(data[0]["@type"]).toBe("Service");
  expect(data[1]["@type"]).toBe("BreadcrumbList");
  await page.getByRole("link", { name: "กลับไปดู showcase" }).click();
  await expect(page).toHaveURL(/^https?:\/\/localhost:\d+\/$/);
});

test("the services list opens the one service page", async ({ page }) => {
  await open(page, "/services/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await page.getByRole("main").getByRole("link").first().click();
  await expect(page).toHaveURL(new RegExp(`/services/${service}/?$`));
});

test("keyboard only: Tab reaches the service link and Enter opens it", async ({ page }) => {
  await open(page);
  await tabTo(page, "ดู service page");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(new RegExp(`/services/${service}/?$`));
});
