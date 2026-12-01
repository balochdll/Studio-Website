import { expect, test } from "@playwright/test";
import { disciplines } from "../../src/content/disciplines";
import { doors } from "../../src/content/doors";

for (const d of disciplines) {
  test(`${d.slug} has its own heading, title, description and service data`, async ({ page }) => {
    const res = await page.goto(`/${d.slug}`);
    expect(res?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page).toHaveTitle(`${d.metaTitle} | Keach Studio`);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", d.metaDescription);
    const data = JSON.parse((await page.locator('main script[type="application/ld+json"]').textContent()) ?? "{}");
    expect(data["@type"]).toBe("Service");
    expect(data.name).toBe(d.name);
    expect(data.provider.name).toBe("Keach Studio");
    // The hero's button is on the first screen with nothing, the canvas included, on top of it.
    const onTop = await page
      .locator("main")
      .getByRole("link", { name: "Start a project" })
      .first()
      .evaluate((el) => {
        const r = el.getBoundingClientRect();
        const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
        return r.bottom <= window.innerHeight && (hit === el || el.contains(hit));
      });
    expect(onTop).toBe(true);
    const text = (await page.locator("main").innerText()).toLowerCase();
    for (const banned of ["award", "guarantee", "trusted by", "years of experience", "stop-motion services"]) expect(text).not.toContain(banned);
  });
}

test("every page on the site has a different title and description", () => {
  const titles = [...disciplines.map((d) => d.metaTitle), ...doors.map((d) => d.metaTitle)];
  const descriptions = [...disciplines.map((d) => d.metaDescription), ...doors.map((d) => d.metaDescription)];
  expect(new Set(titles).size).toBe(titles.length);
  expect(new Set(descriptions).size).toBe(descriptions.length);
  for (const t of titles) expect(t.length).toBeLessThanOrEqual(70);
  for (const d of descriptions) expect(d.length).toBeLessThanOrEqual(180);
});

test("the services page lists all five and each link works", async ({ page }) => {
  await page.goto("/services");
  for (const d of disciplines) await expect(page.locator(`main a[href="/${d.slug}"]`)).toHaveCount(1);
  await page.locator('main a[href="/motion-graphics"]').click();
  await expect(page).toHaveURL(/motion-graphics/);
  await expect(page.locator("h1:visible")).toContainText("Motion graphics", { timeout: 8000 });
});

test("the homepage disciplines link to their pages", async ({ page }) => {
  await page.goto("/");
  for (const d of disciplines) await expect(page.locator(`section:has(#disciplines-title) a[href="/${d.slug}"]`)).toHaveCount(1);
});

test("without WebGL a discipline page shows the still artwork and its heading @nowebgl", async ({ page }) => {
  await page.goto("/3d-animation");
  await expect(page.locator(".static-burst")).toBeVisible();
  await expect(page.locator("h1")).toBeVisible();
});

test.describe("phone menu", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("opens, lists every page, and closes with Escape", async ({ page }) => {
    await page.goto("/");
    const menu = page.getByRole("dialog", { name: "Menu" });
    await expect(menu).toBeHidden();
    await page.getByRole("button", { name: "Menu" }).click();
    await expect(menu).toBeVisible();
    for (const d of [...doors, ...disciplines]) await expect(menu.locator(`a[href="/${d.slug}"]`)).toBeVisible();
    await expect(menu.getByRole("link", { name: "Start a project" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
  });

  test("choosing a page goes there and closes the menu", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Menu" }).click();
    await page.getByRole("dialog", { name: "Menu" }).locator('a[href="/product-animation"]').click();
    await expect(page).toHaveURL(/product-animation/);
    await expect(page.getByRole("dialog", { name: "Menu" })).toBeHidden();
    await expect(page.locator("h1:visible")).toContainText("Product animation", { timeout: 8000 });
  });

  test("the menu button is not shown on wide screens", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/");
    await expect(page.getByRole("button", { name: "Menu" })).toBeHidden();
    await expect(page.locator("header").getByRole("link", { name: "Services" })).toBeVisible();
  });
});
