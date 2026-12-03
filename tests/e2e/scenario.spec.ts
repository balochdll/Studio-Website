import { expect, test, type Page } from "@playwright/test";

const section = (page: Page) => page.locator("section:has(#scenario-title)");
const readout = async (page: Page) => {
  const dds = await section(page).locator("dl dd").allInnerTexts();
  return dds.map((t) => parseFloat(t));
};

test("the legal page labels its scenario as a demonstration and as invented", async ({ page }) => {
  await page.goto("/legal-animation");
  await expect(section(page).getByText("Studio demonstration")).toBeVisible();
  // The statement has a shorter wording on phones; whichever one applies must be showing.
  await expect(section(page).locator("span:visible", { hasText: "not based on any case" })).toHaveCount(1);
});

test("scrolling plays the scenario: time runs, vehicle A slows, the gap closes", async ({ page }) => {
  await page.goto("/legal-animation");
  const box = await section(page).boundingBox();
  if (!box) throw new Error("scenario section not found");
  const runway = box.height - 800;
  const current = section(page).locator('ol li[data-current="true"] h3');

  await page.evaluate((y) => window.scrollTo(0, y), box.y + 5);
  await expect(current).toHaveText("Approach");
  const [t0, a0, b0, gap0] = await readout(page);
  expect(t0).toBeLessThan(0.2);
  expect(a0).toBe(35);
  expect(b0).toBe(25);

  await page.evaluate((y) => window.scrollTo(0, y), box.y + runway * 0.62);
  await expect(current).toHaveText("Braking");

  await page.evaluate((y) => window.scrollTo(0, y), box.y + runway * 0.95);
  await expect(current).toHaveText("Point of contact");
  const [t1, a1, b1, gap1] = await readout(page);
  expect(t1).toBe(3);
  expect(a1).toBeLessThan(a0);
  expect(a1).toBeGreaterThan(0);
  expect(b1).toBe(25);
  expect(gap1).toBeLessThan(gap0);
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce", viewport: { width: 390, height: 844 } });
  test("every caption is readable and the readout shows the moment of contact", async ({ page }) => {
    await page.goto("/legal-animation");
    const bodies = section(page).locator("ol li p");
    for (let i = 0; i < 3; i++) await expect(bodies.nth(i)).toBeVisible();
    // The readout is filled in as the section nears the screen.
    await section(page).scrollIntoViewIfNeeded();
    await expect.poll(async () => (await readout(page))[0]).toBe(3);
  });
});

test("without WebGL the scenario is a drawing with all its captions @nowebgl", async ({ page }) => {
  await page.goto("/legal-animation");
  await expect(section(page).locator("[data-scenario-still]")).toBeVisible();
  const bodies = section(page).locator("ol li p");
  for (let i = 0; i < 3; i++) await expect(bodies.nth(i)).toBeVisible();
  expect(await section(page).evaluate((el) => el.getBoundingClientRect().height)).toBeLessThanOrEqual(800 * 1.7);
});
