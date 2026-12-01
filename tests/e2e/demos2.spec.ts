import { expect, test } from "@playwright/test";

test.describe("cel loop", () => {
  for (const path of ["/agency-partners", "/character-and-cel-animation"]) {
    test(`${path} shows the loop, labelled, and it plays and pauses`, async ({ page }) => {
      await page.goto(path);
      const section = page.locator('section[data-demo="cel"]:visible');
      await expect(section.getByText("Studio demonstration")).toBeVisible();
      await expect(section.getByText("drawn by code, not by hand")).toBeVisible();
      await section.scrollIntoViewIfNeeded();
      const frame = section.locator("[data-cel-frame]");
      const seen = new Set<string>();
      for (let i = 0; i < 12; i++) {
        seen.add((await frame.textContent()) ?? "");
        await page.waitForTimeout(70);
      }
      expect(seen.size).toBeGreaterThan(3); // it is moving

      await section.getByRole("button", { name: "Pause" }).click();
      const held = await frame.textContent();
      await page.waitForTimeout(400);
      expect(await frame.textContent()).toBe(held);
      await expect(section.getByRole("button", { name: "Play" })).toBeVisible();

      // The ground line is really drawn, not hidden by its filter.
      const ground = await section.locator("svg path").first().boundingBox();
      expect(ground && ground.width).toBeGreaterThan(100);
      expect(ground && ground.height).toBeGreaterThan(0);
      await expect(section.locator("svg ellipse")).toHaveCount(12);
      await section.getByRole("button", { name: "Hide the other drawings" }).click();
      await expect(section.locator("svg ellipse")).toHaveCount(1);
    });
  }

  test("arriving from another page with the loop does not leave two filters with one name", async ({ page }) => {
    await page.goto("/agency-partners");
    await page.locator("footer").locator('a[href="/character-and-cel-animation"]').click();
    await expect(page).toHaveURL(/character-and-cel-animation/);
    await expect(page.locator("h1:visible")).toContainText("cel animation", { timeout: 8000 });
    // The previous page is still in the document, hidden. Its filter must not share an id with this one.
    const ids = await page.evaluate(() => [...document.querySelectorAll("filter")].map((f) => f.id));
    expect(ids.length).toBeGreaterThanOrEqual(1);
    expect(new Set(ids).size).toBe(ids.length);
    const visible = page.locator('section[data-demo="cel"]:visible');
    const used = await visible.locator("[data-cel-ball]").evaluate((el) => el.parentElement?.getAttribute("filter"));
    const own = await visible.locator("filter").getAttribute("id");
    expect(used).toBe(`url(#${own})`);
  });

  test("with reduced motion it starts paused and can be played", async ({ browser }) => {
    const ctx = await browser.newContext({ reducedMotion: "reduce" });
    const page = await ctx.newPage();
    await page.goto("/character-and-cel-animation");
    const section = page.locator('section[data-demo="cel"]:visible');
    const frame = section.locator("[data-cel-frame]");
    await expect(section.getByRole("button", { name: "Play" })).toBeVisible();
    const held = await frame.textContent();
    await page.waitForTimeout(400);
    expect(await frame.textContent()).toBe(held);
    await section.getByRole("button", { name: "Play" }).click();
    await expect.poll(async () => frame.textContent(), { timeout: 3000 }).not.toBe(held);
    await ctx.close();
  });
});

/** Every message sits inside the calendar: the end state, not the scattered start. */
async function expectFinishedPicture(section: import("@playwright/test").Locator) {
  const grid = (await section.locator("[data-grid] rect").first().boundingBox())!;
  for (let i = 0; i < 6; i++) {
    const m = (await section.locator(`[data-message="${i}"]`).boundingBox())!;
    expect([i, m.x >= grid.x - 1 && m.x + m.width <= grid.x + grid.width + 1 && m.y >= grid.y - 1 && m.y + m.height <= grid.y + grid.height + 1]).toEqual([i, true]);
  }
}

test.describe("explainer sequence", () => {
  test("scrolling moves the messages into the calendar and steps through the lines", async ({ page }) => {
    await page.goto("/explainer-videos");
    const section = page.locator('section[data-demo="explainer"]:visible');
    await expect(section.getByText("Studio demonstration")).toBeVisible();
    await expect(section.getByText("is made up")).toBeVisible();
    const box = await section.boundingBox();
    if (!box) throw new Error("explainer section not found");
    const runway = box.height - 800;
    const current = section.locator('ol li[data-current="true"]');
    const first = section.locator('[data-message="0"]');
    const where = async () => (await first.boundingBox())!;

    await page.evaluate((y) => window.scrollTo(0, y), box.y + 5);
    await expect(current).toContainText("pile of messages");
    await page.waitForTimeout(500);
    const start = await where();

    await page.evaluate((y) => window.scrollTo(0, y), box.y + runway * 0.6);
    await expect(current).toContainText("one calendar");

    await page.evaluate((y) => window.scrollTo(0, y), box.y + runway * 0.97);
    await expect(current).toContainText("meeting is booked");
    await page.waitForTimeout(500);
    const end = await where();
    expect(Math.hypot(end.x - start.x, end.y - start.y - 0)).toBeGreaterThan(20);
  });

  test("with reduced motion the finished picture and every line are shown", async ({ browser }) => {
    const ctx = await browser.newContext({ reducedMotion: "reduce", viewport: { width: 390, height: 844 } });
    const page = await ctx.newPage();
    await page.goto("/explainer-videos");
    const section = page.locator('section[data-demo="explainer"]:visible');
    for (let i = 0; i < 3; i++) await expect(section.locator("ol li").nth(i)).toHaveCSS("opacity", "1");
    expect(await section.evaluate((el) => el.getBoundingClientRect().height)).toBeLessThanOrEqual(844 * 1.6);
    await expectFinishedPicture(section);
    await ctx.close();
  });

  test("with scripts off it is one ordinary section showing the finished picture", async ({ browser }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false });
    const page = await ctx.newPage();
    await page.goto("/explainer-videos");
    const section = page.locator('section[data-demo="explainer"]');
    for (let i = 0; i < 3; i++) await expect(section.locator("ol li").nth(i)).toHaveCSS("opacity", "1");
    expect(await section.evaluate((el) => el.getBoundingClientRect().height)).toBeLessThanOrEqual(800 * 1.6);
    await expectFinishedPicture(section);
    await ctx.close();
  });

  test("on a short phone the picture and the current line are both on screen while it plays", async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: 375, height: 667 } });
    const page = await ctx.newPage();
    await page.goto("/explainer-videos");
    const section = page.locator('section[data-demo="explainer"]');
    const box = await section.boundingBox();
    if (!box) throw new Error("explainer section not found");
    await page.evaluate((y) => window.scrollTo(0, y), box.y + (box.height - 667) * 0.5);
    await page.waitForTimeout(800);
    await expect(section.locator("svg")).toBeInViewport({ ratio: 0.9 });
    await expect(section.locator('ol li[data-current="true"]')).toBeInViewport({ ratio: 0.9 });
    await ctx.close();
  });
});
