import { expect, test } from "@playwright/test";
import { articles } from "../../src/content/journal";

test("the journal lists every article and each opens", async ({ page }) => {
  await page.goto("/journal");
  for (const a of articles)
    await expect(page.locator(`main a[href="/journal/${a.slug}"]`)).toHaveCount(
      1,
    );
  await page.locator(`main a[href="/journal/${articles[0].slug}"]`).click();
  await expect(page.locator("h1:visible")).toHaveText(articles[0].title, {
    timeout: 8000,
  });
});

for (const a of articles) {
  test(`article "${a.slug}" has one heading, a date, article data and working links`, async ({
    page,
    request,
  }) => {
    const res = await page.goto(`/journal/${a.slug}`);
    expect(res?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveText(a.title);
    await expect(page.locator("time")).toHaveAttribute("datetime", a.published);
    const data = JSON.parse(
      (await page
        .locator('main script[type="application/ld+json"]:not([data-schema])')
        .textContent()) ?? "{}",
    );
    expect(data["@type"]).toBe("Article");
    expect(data.headline).toBe(a.title);
    expect(data.datePublished).toBe(a.published);
    expect(data.mainEntityOfPage).toBe(
      `https://keachstudio.com/journal/${a.slug}`,
    );
    await expect(page.locator('meta[property="og:type"]')).toHaveAttribute(
      "content",
      "article",
    );
    for (const r of a.related)
      expect([r.href, (await request.get(r.href)).status()]).toEqual([
        r.href,
        200,
      ]);
    const text = (await page.locator("main").innerText()).toLowerCase();
    for (const banned of [
      "guarantee",
      "court-admissible",
      "win your case",
      "award",
      "trusted by",
      "% of",
    ])
      expect(text).not.toContain(banned);
  });
}

test("an unknown article address is a real 404", async ({ request }) => {
  expect((await request.get("/journal/not-an-article")).status()).toBe(404);
});
