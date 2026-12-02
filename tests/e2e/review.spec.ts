import { expect, test, type Page } from "@playwright/test";

const state = (page: Page) => page.locator("html").getAttribute("data-transition");

/** Records every value the transition state takes from now on. */
async function watchStates(page: Page) {
  await page.evaluate(() => {
    const w = window as unknown as { __states: string[] };
    w.__states = [];
    new MutationObserver(() => w.__states.push(document.documentElement.dataset.transition ?? "")).observe(
      document.documentElement,
      { attributes: true, attributeFilter: ["data-transition"] },
    );
  });
}
const seenStates = (page: Page) => page.evaluate(() => (window as unknown as { __states: string[] }).__states);

test("an in-page link scrolls without playing the page wipe", async ({ page }) => {
  await page.goto("/");
  await watchStates(page);
  await page.locator("main").getByRole("link", { name: "See what we make" }).click();
  await expect(page.locator("#what-we-make h2")).toBeInViewport({ timeout: 3000 });
  expect(await seenStates(page)).not.toContain("covering");
  expect(await state(page)).toBe("idle");
});

test("a click while the next page is still loading is not lost", async ({ page }) => {
  await page.goto("/");
  // Hold back the industrial page so the wipe sits fully covered, waiting for it.
  await page.route(/industrial-3d-animation/, async (route) => {
    await new Promise((r) => setTimeout(r, 1500));
    await route.continue();
  });
  const nav = page.locator("header");
  await nav.getByRole("link", { name: "Industrial" }).click();
  await page.waitForTimeout(1100); // cover has finished; route not yet arrived
  await nav.getByRole("link", { name: "Legal" }).click({ force: true });
  await expect(page).toHaveURL(/legal-animation/, { timeout: 3500 });
  await expect(page.locator("html")).toHaveAttribute("data-transition", "idle", { timeout: 3500 });
  await expect(page.locator("h1:visible")).toContainText("Legal animation");
  await expect(page.locator("html")).not.toHaveAttribute("data-transition-rescued", "true");
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce", viewport: { width: 390, height: 844 } });

  test("every pump step description is readable on a phone", async ({ page }) => {
    await page.goto("/industrial-3d-animation");
    const bodies = page.locator("section:has(#machine-title) ol li p");
    await expect(bodies).toHaveCount(3);
    for (let i = 0; i < 3; i++) await expect(bodies.nth(i)).toBeVisible();
    await expect(page.locator('section:has(#machine-title) ol li[data-current="true"]')).toHaveCount(0);
  });

  test("a link never shows the wipe", async ({ page }) => {
    await page.goto("/");
    await watchStates(page);
    await page.locator('#what-we-make a[href="/legal-animation"]').click();
    await expect(page).toHaveURL(/legal-animation/);
    expect(await seenStates(page)).not.toContain("covering");
  });
});

test("without WebGL the pump section shows a still and is not a long empty runway @nowebgl", async ({ page }) => {
  await page.goto("/industrial-3d-animation");
  await expect(page.locator("html")).toHaveAttribute("data-canvas", "off");
  const section = page.locator("section:has(#machine-title)");
  await expect(section.locator("[data-machine-still]")).toBeVisible();
  const height = await section.evaluate((el) => el.getBoundingClientRect().height);
  expect(height).toBeLessThanOrEqual(800 * 1.6);
  await expect(section.getByText("drawn live in your browser")).toBeHidden();
  const bodies = section.locator("ol li p");
  for (let i = 0; i < 3; i++) await expect(bodies.nth(i)).toBeVisible();
});

for (const path of ["/", "/industrial-3d-animation", "/legal-animation", "/agency-partners", "/explainer-videos"]) {
  test(`${path}: nothing sticks out past the edge of a phone screen`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(path);
    await page.waitForTimeout(800);
    const offenders = await page.evaluate(() => {
      const out: string[] = [];
      for (const el of document.querySelectorAll("header *, main *, footer *")) {
        const r = el.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) continue;
        if (el.closest("svg") && el.tagName !== "svg") continue; // animated strokes inside a drawing
        if (el.closest(".work-reel")) continue; // the film strip runs off both edges on purpose; its section clips it
        if (r.right > window.innerWidth + 1 || r.left < -1) out.push(`${el.tagName}.${el.className}`.slice(0, 80));
      }
      return out.slice(0, 5);
    });
    expect(offenders).toEqual([]);
  });
}

test("on a phone the hero text sits on a panel, so the palm's trunk passes behind it", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const panel = page.locator("main .burst-copy").first();
  const background = await panel.evaluate((el) => getComputedStyle(el).backgroundImage);
  expect(background).toContain("linear-gradient");
  // The panel covers the whole headline, so nothing drawn behind it can run through the words.
  const p = (await panel.boundingBox())!;
  const h = (await page.locator("h1").boundingBox())!;
  expect(p.y).toBeLessThanOrEqual(h.y);
  expect(p.y + p.height).toBeGreaterThanOrEqual(h.y + h.height);
  expect(p.width).toBeGreaterThanOrEqual(389);
});
