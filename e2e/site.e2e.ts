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

for (const width of [320, 375, 414]) {
  test(`the drawing labels stay apart, inside the drawing and readable at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await open(page);
    await page.evaluate(() => document.fonts.ready);
    // The side view stays named for screen readers, however its short label is drawn.
    const drawing = page.getByRole("img", { name: /ด้านข้าง/ });
    await expect(drawing).toBeVisible();
    const { labels, problems } = await drawing.evaluate((element) => {
      const svg = element.querySelector("svg")!;
      const edge = svg.getBoundingClientRect();
      const labels = [...element.querySelectorAll("text, .bp-callout span")]
        .map((label) => {
          const size = parseFloat(getComputedStyle(label).fontSize);
          return {
            text: label.textContent,
            box: label.getBoundingClientRect(),
            // SVG text shrinks with the drawing.
            size: label.closest("svg") ? (size * edge.width) / svg.viewBox.baseVal.width : size,
          };
        })
        .filter(({ box }) => box.width > 0);
      const problems: string[] = [];
      labels.forEach(({ text, box, size }, index) => {
        if (size < 12) problems.push(`${text} is ${size}px`);
        if (
          box.left < edge.left - 0.5 ||
          box.right > edge.right + 0.5 ||
          box.top < edge.top - 0.5 ||
          box.bottom > edge.bottom + 0.5
        )
          problems.push(`${text} runs outside`);
        for (const other of labels.slice(index + 1))
          if (
            box.left < other.box.right &&
            other.box.left < box.right &&
            box.top < other.box.bottom &&
            other.box.top < box.bottom
          )
            problems.push(`${text} overlaps ${other.text}`);
      });
      return { labels: labels.map(({ text }) => text), problems };
    });
    expect(labels).toEqual(expect.arrayContaining(["ฐานเดิม", "ต้นแบบ", "ตรวจรับ", "1", "5"]));
    expect(problems).toEqual([]);
  });
}
