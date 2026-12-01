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
