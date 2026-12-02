import { expect, test } from "@playwright/test";
import { hasWork } from "../../src/content/work";

// Films appear only once the studio has cleared them. Until then the page must not exist
// and nothing may link to it.
test.describe("work", () => {
  test.skip(hasWork, "films are cleared: the page is live");

  test("no Work page and no links to it while nothing is cleared", async ({ page }) => {
    const res = await page.goto("/work");
    expect(res?.status()).toBe(404);
    await page.goto("/");
    await expect(page.locator('a[href="/work"]')).toHaveCount(0);
    await expect(page.locator("#work-reel-title")).toHaveCount(0);
    const map = await (await page.request.get("/sitemap.xml")).text();
    expect(map).not.toContain("/work");
  });
});
