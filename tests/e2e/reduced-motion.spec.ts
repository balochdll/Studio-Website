import { expect, test } from "@playwright/test";

test.use({ reducedMotion: "reduce" });

test("with reduced motion the heading is readable at once and nothing is pinned", async ({ page }) => {
  await page.goto("/");
  await page.waitForTimeout(500);
  const h1 = page.locator("h1:visible");
  await expect(h1).toBeVisible();
  expect(await h1.evaluate((el) => getComputedStyle(el).opacity)).toBe("1");
  // No line-splitting wrappers: the text is left alone.
  expect(await h1.evaluate((el) => el.children.length)).toBe(0);
  // The hero is one screen tall, so there is no long pinned runway to scroll through.
  const height = await page.locator("main > section").first().evaluate((el) => el.getBoundingClientRect().height);
  expect(height).toBeLessThanOrEqual(801);
});

test("with reduced motion a link navigates without the wipe", async ({ page }) => {
  await page.goto("/");
  await page.locator("main").getByRole("link", { name: /Law firms/ }).click();
  await expect(page).toHaveURL(/legal-animation/);
  await expect(page.locator("html")).toHaveAttribute("data-transition", "idle");
  await expect(page.locator("h1:visible")).toContainText("Legal animation");
});
