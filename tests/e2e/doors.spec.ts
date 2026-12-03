import { expect, test } from "@playwright/test";
import { doors } from "../../src/content/doors";

test("home links to all four buyer pages", async ({ page }) => {
  await page.goto("/");
  for (const d of doors) {
    await expect(page.locator(`#what-we-make a[href="/${d.slug}"]`)).toHaveCount(1);
  }
});

for (const d of doors) {
  test(`${d.slug} has its own heading, title and action`, async ({ page }) => {
    const res = await page.goto(`/${d.slug}`);
    expect(res?.status()).toBe(200);
    await expect(page.locator("h1:visible")).toHaveCount(1);
    await expect(page).toHaveTitle(`${d.metaTitle} | Keach Studio`);
    await expect(page.locator("main").getByRole("link", { name: "Start a project" }).first()).toBeVisible();
    const text = (await page.locator("main").innerText()).toLowerCase();
    for (const banned of d.mustNotSay) expect(text).not.toContain(banned.toLowerCase());
    expect(text).toContain("projects start at $5,000");
  });
}

test("page titles are unique", () => {
  expect(new Set(doors.map((d) => d.metaTitle)).size).toBe(doors.length);
});

test("an unknown page returns 404", async ({ page }) => {
  const res = await page.goto("/stop-motion");
  expect(res?.status()).toBe(404);
  await expect(page.locator("h1:visible")).toContainText("missing");
});

for (const slug of ["explainer-videos", "agency-partners", "industrial-3d-animation", "legal-animation"]) {
  test(`/${slug} shows the six steps in that buyer's terms`, async ({ page }) => {
    await page.goto(`/${slug}`);
    const steps = page.locator("section:has(#process-title):visible [data-step]");
    await expect(steps).toHaveCount(6);
    for (let i = 0; i < 6; i++) await expect(steps.nth(i).getByText(/^You approve: /)).toBeVisible();
  });
}

test("the legal steps promise nothing about the outcome", async ({ page }) => {
  await page.goto("/legal-animation");
  const text = (await page.locator("section:has(#process-title):visible").innerText()).toLowerCase();
  for (const banned of ["admissible", "win", "verdict", "guarantee", "simulation"]) expect(text).not.toContain(banned);
  expect(text).toContain("source list");
});
