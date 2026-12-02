import { expect, test } from "@playwright/test";
import { hasWork, shownWork } from "../../src/content/work";

test.describe("work, nothing cleared", () => {
  test.skip(hasWork, "films are cleared: the page is live");

  test("no Work page and no links to it", async ({ page }) => {
    const res = await page.goto("/work");
    expect(res?.status()).toBe(404);
    await page.goto("/");
    await expect(page.locator('a[href="/work"]')).toHaveCount(0);
  });
});

test.describe("work", () => {
  test.skip(!hasWork, "no films are cleared");

  test("every cleared film is on the page with its media", async ({ page, request }) => {
    await page.goto("/work");
    await expect(page.locator("[data-work]:visible")).toHaveCount(shownWork.length);
    for (const w of shownWork) {
      for (const file of ["poster.jpg", "preview.mp4", "film.mp4"]) {
        const res = await request.head(`/work/${w.slug}/${file}`);
        expect(res.status(), `${w.slug}/${file}`).toBe(200);
      }
    }
  });

  test("the filter narrows the grid and a film opens in the player with a way to start a project", async ({ page }) => {
    await page.goto("/work");
    await page.locator("button[aria-pressed]:visible", { hasText: "Product animation" }).click();
    const expected = shownWork.filter((w) => w.discipline === "product-animation").length;
    await expect(page.locator("[data-work]:visible")).toHaveCount(expected);
    await page.locator("[data-work]:visible").first().click();
    const player = page.locator("dialog[open]");
    await expect(player.locator("video")).toHaveAttribute("src", /film\.mp4$/);
    await expect(player.getByRole("link", { name: "Start a project" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.locator("dialog[open]")).toHaveCount(0);
  });

  test("a tile plays its loop while hovered", async ({ page }) => {
    await page.goto("/work");
    const tile = page.locator("[data-work]:visible").first();
    await tile.hover();
    await expect.poll(() => tile.locator("video").evaluate((v: HTMLVideoElement) => !v.paused && v.currentTime > 0)).toBe(true);
  });

  test("the homepage shows the film strip, and the old portfolio address lands on Work", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("#work-reel-title:visible")).toBeVisible();
    await page.goto("/portfolio");
    await expect(page).toHaveURL(/\/work$/);
  });

  for (const [w, h] of [[320, 568], [390, 844], [768, 1024], [1280, 563], [1920, 1080]]) {
    test(`the work page does not scroll sideways at ${w}x${h}`, async ({ page }) => {
      await page.setViewportSize({ width: w, height: h });
      await page.goto("/work");
      expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
      await page.goto("/");
      expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
    });
  }
});
