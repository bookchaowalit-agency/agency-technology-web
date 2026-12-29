import { expect, test } from "@playwright/test";

// Plain Playwright on purpose: a 404 is the expected answer here, so the shared fixture (which fails on any 4xx) is not used.

test("an unknown address gets a readable 404 page with a way back home", async ({ page }) => {
  const response = await page.goto("/no-such-page/");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "ไม่พบหน้านี้" })).toBeVisible();
  await page.getByRole("link", { name: "กลับหน้าแรก" }).click();
  await expect(page).toHaveURL(/^https?:\/\/localhost:\d+\/$/);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});

test("an unknown service address also gets the 404 page, not the service page", async ({
  request,
}) => {
  const response = await request.get("/services/not-a-service/");
  expect(response.status()).toBe(404);
  expect(await response.text()).toContain("ไม่พบหน้านี้");
});

test("every page sends the nosniff, referrer and frame headers", async ({ request }) => {
  const headers = (await request.get("/")).headers();
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
  expect(headers["content-security-policy"]).toContain("frame-ancestors 'self'");
});

test("search engines are kept out: robots disallows all, the sitemap lists no pages, every page is noindex", async ({
  page,
  request,
}) => {
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain("Disallow: /");
  expect(robots).not.toMatch(/^Sitemap:/m);
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).not.toContain("<url>");
  await page.goto("/");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
});
