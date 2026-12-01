import { expect, test } from "@playwright/test";

test("home loads with one heading, the primary action and no errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(String(e)));

  const res = await page.goto("/");
  expect(res?.status()).toBe(200);
  await expect(page.locator("h1:visible")).toHaveCount(1);
  await expect(page.locator("h1:visible")).toContainText("animation studio");
  await expect(page.getByRole("link", { name: "Start a project" }).first()).toBeVisible();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  await page.waitForTimeout(1500);
  expect(errors).toEqual([]);
});

test("the canvas starts and the hero fits the first screen", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-canvas", "on");
  await expect(page.locator("canvas")).toHaveCount(1);
  for (const name of ["Start a project", "See what we make"]) {
    const link = page.locator("main").getByRole("link", { name }).first();
    const box = await link.boundingBox();
    expect(box && box.y + box.height).toBeLessThanOrEqual(800);
    // Nothing, the canvas included, may sit on top of the hero's buttons.
    await link.click({ trial: true, timeout: 3000 });
  }
});

test("without WebGL the page still works and shows static artwork @nowebgl", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-canvas", "off");
  await expect(page.locator("h1:visible")).toBeVisible();
  await expect(page.locator("main").getByRole("link", { name: "Start a project" }).first()).toBeVisible();
  await expect(page.locator(".static-burst")).toBeVisible();
  await expect(page.locator("canvas")).toHaveCount(0);
});
