import { expect, test } from "@playwright/test";

test.describe("cel loop", () => {
  for (const path of ["/agency-partners", "/character-and-cel-animation"]) {
    test(`${path} shows the loop, labelled, and it plays and pauses`, async ({ page }) => {
      await page.goto(path);
      const section = page.locator("section:has(#cel-title)");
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

  test("with reduced motion it starts paused and can be played", async ({ browser }) => {
    const ctx = await browser.newContext({ reducedMotion: "reduce" });
    const page = await ctx.newPage();
    await page.goto("/character-and-cel-animation");
    const section = page.locator("section:has(#cel-title)");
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

test.describe("explainer sequence", () => {
  test("scrolling moves the messages into the calendar and steps through the lines", async ({ page }) => {
    await page.goto("/explainer-videos");
    const section = page.locator("section:has(#explainer-title)");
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
    const section = page.locator("section:has(#explainer-title)");
    for (let i = 0; i < 3; i++) await expect(section.locator("ol li").nth(i)).toHaveCSS("opacity", "1");
    expect(await section.evaluate((el) => el.getBoundingClientRect().height)).toBeLessThanOrEqual(844 * 1.6);
    await expect(section.locator("[data-tick]")).toHaveAttribute("stroke-dashoffset", "0");
    await ctx.close();
  });
});
