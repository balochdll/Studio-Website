import { expect, test } from "@playwright/test";

test.use({ javaScriptEnabled: false });

for (const [path, minimum] of [
  ["/", "An animation studio for things that need explaining"],
  ["/industrial-3d-animation", "Scroll to take a pump apart"],
  ["/legal-animation", "Scroll through a collision"],
] as const) {
  test(`${path} with scripts off: no empty scroll runways, still artwork and all text shown`, async ({ page }) => {
    await page.goto(path);
    await expect(page.getByText(minimum).first()).toBeVisible();
    const runways = await page.locator(".stage-runway, .machine").evaluateAll((els) => els.map((el) => el.getBoundingClientRect().height));
    expect(runways.length).toBeGreaterThan(0);
    for (const h of runways) expect(h).toBeLessThanOrEqual(800 * 1.7);
    const stills = page.locator(".stage-still, .machine-still, .static-burst");
    for (let i = 0; i < (await stills.count()); i++) await expect(stills.nth(i)).toBeVisible();
    const steps = page.locator(".stage-step p, .machine-step p");
    for (let i = 0; i < (await steps.count()); i++) await expect(steps.nth(i)).toBeVisible();
  });
}
