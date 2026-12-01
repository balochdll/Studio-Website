import { expect, test } from "@playwright/test";
import { PUMP_PARTS } from "../../src/lib/explode";

test("the industrial page labels its demonstration and lists parts as text", async ({ page }) => {
  await page.goto("/industrial-3d-animation");
  await expect(page.getByText("Studio demonstration")).toBeVisible();
  for (const part of PUMP_PARTS) await expect(page.getByText(part.label, { exact: true })).toHaveCount(1);
});

test("scrolling the demonstration moves through its steps", async ({ page }) => {
  await page.goto("/industrial-3d-animation");
  const current = page.locator('ol li[data-current="true"] h3');
  const section = page.locator("section", { has: page.locator("#machine-title") });
  const box = await section.boundingBox();
  if (!box) throw new Error("demonstration section not found");
  await page.evaluate((y) => window.scrollTo(0, y), box.y + 10);
  await expect(current).toHaveText("Assembled");
  await page.evaluate((y) => window.scrollTo(0, y), box.y + box.height * 0.35);
  await expect(current).toHaveText("Taken apart along the shaft");
  await page.evaluate((y) => window.scrollTo(0, y), box.y + box.height - 820);
  await expect(current).toHaveText("Casing cut open");
});

for (const path of ["/", "/industrial-3d-animation", "/legal-animation"]) {
  test(`${path} has no sideways scroll on a phone`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(path);
    await page.waitForTimeout(600);
    const [scrollWidth, innerWidth] = await page.evaluate(() => [document.documentElement.scrollWidth, window.innerWidth]);
    expect(scrollWidth).toBeLessThanOrEqual(innerWidth);
  });
}
