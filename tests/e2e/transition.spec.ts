import { expect, test } from "@playwright/test";

const html = (page: import("@playwright/test").Page) => page.locator("html");

// The wipe has a 4-second rescue timer for pages that never arrive. A healthy
// transition must finish without it, however slow the test machine is.
test.afterEach(async ({ page }) => {
  await expect(html(page)).not.toHaveAttribute("data-transition-rescued", "true");
});

test("a door link wipes to the new page and clears", async ({ page }) => {
  await page.goto("/");
  await page.locator("header").getByRole("link", { name: "Industrial" }).click();
  await expect(html(page)).toHaveAttribute("data-transition", "covering");
  await expect(page.locator("h1:visible")).toContainText("3D animation", { timeout: 8000 });
  await expect(html(page)).toHaveAttribute("data-transition", "idle", { timeout: 8000 });
  await expect(page).toHaveURL(/industrial-3d-animation/);
});

test("a second click during the wipe wins and the overlay is not left behind", async ({ page }) => {
  await page.goto("/");
  const nav = page.locator("header");
  await nav.getByRole("link", { name: "Industrial" }).click();
  await page.waitForTimeout(100);
  await nav.getByRole("link", { name: "Legal" }).click();
  await expect(page).toHaveURL(/legal-animation/, { timeout: 8000 });
  await expect(html(page)).toHaveAttribute("data-transition", "idle", { timeout: 8000 });
  await expect(page.locator("h1:visible")).toContainText("Legal animation");
});

test("browser back returns to a fully shown homepage", async ({ page }) => {
  await page.goto("/");
  await page.locator("header").getByRole("link", { name: "Agencies" }).click();
  await expect(page).toHaveURL(/agency-partners/);
  await expect(html(page)).toHaveAttribute("data-transition", "idle", { timeout: 8000 });
  await page.goBack();
  await expect(page).toHaveURL(/\/$/);
  expect(await page.evaluate(() => window.scrollY)).toBeLessThan(50);
  await expect(page.locator("h1:visible")).toContainText("animation studio");
  await expect(html(page)).toHaveAttribute("data-transition", "idle");
});

test("the wipe panels actually cover the screen before the page changes", async ({ page }) => {
  await page.goto("/");
  const last = page.locator("[data-wipe] > div").last();
  const top = () => last.evaluate((el) => el.getBoundingClientRect().top);
  expect(await top()).toBeGreaterThanOrEqual(800); // parked below the screen
  await page.locator("header").getByRole("link", { name: "Explainers" }).click();
  await expect.poll(top, { timeout: 3000, intervals: [50] }).toBeLessThanOrEqual(0);
  await expect(html(page)).toHaveAttribute("data-transition", "idle", { timeout: 8000 });
  expect(await top()).toBeGreaterThanOrEqual(800); // parked again afterwards
});
