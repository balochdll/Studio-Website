import { expect, test } from "@playwright/test";
import { disciplines } from "../../src/content/disciplines";
import { doors } from "../../src/content/doors";
import { articles } from "../../src/content/journal";
import { redirects } from "../../src/content/redirects";
import { site } from "../../src/content/site";
import { sitePaths } from "../../src/lib/seo";

const paths = sitePaths(doors, disciplines, articles);

test("old WordPress addresses redirect to their new pages", async ({ request }) => {
  for (const r of redirects.filter((x) => !x.source.includes(":"))) {
    const res = await request.get(r.source, { maxRedirects: 0 });
    expect([r.source, res.status()]).toEqual([r.source, r.permanent ? 308 : 307]);
    expect(res.headers().location).toBe(r.destination);
  }
  const author = await request.get("/author/habib-baloch", { maxRedirects: 0 });
  expect(author.status()).toBe(308);
  expect(author.headers().location).toBe("/journal");
  // The old site used trailing slashes; those must arrive too.
  const slashed = await request.get("/services/2d-animation/");
  expect(slashed.url()).toMatch(/\/2d-animation$/);
  expect(slashed.status()).toBe(200);
});

test("every redirect lands on a page that exists", async ({ request }) => {
  for (const destination of new Set(redirects.map((r) => r.destination))) {
    expect([destination, (await request.get(destination)).status()]).toEqual([destination, 200]);
  }
});

test("before launch, search engines are turned away everywhere", async ({ page, request }) => {
  expect(site.launched).toBe(false);
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toMatch(/Disallow: \/\s*$/m);
  expect(robots).not.toContain("Sitemap:");
  for (const path of ["/", "/3d-animation", "/animation-studio-houston"]) {
    await page.goto(path);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  }
});

test("the sitemap lists every page once, with full addresses", async ({ request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  expect(urls.sort()).toEqual(paths.map((p) => `${site.url}${p === "/" ? "" : p}`).sort());
  expect(new Set(urls).size).toBe(urls.length);
});

for (const path of paths) {
  test(`${path} names itself as the canonical address and has sharing data`, async ({ page }) => {
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `${site.url}${path === "/" ? "" : path}`);
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", /.+/);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /opengraph-image/);
    const org = JSON.parse((await page.locator('script[data-schema="organization"]').textContent()) ?? "{}");
    expect(org["@type"]).toBe("Organization");
    expect(org.address.addressLocality).toBe("Houston");
  });
}

test("the sharing image is a real PNG of the right size", async ({ page, request }) => {
  await page.goto("/");
  const url = await page.locator('meta[property="og:image"]').getAttribute("content");
  const res = await request.get(new URL(url ?? "").pathname + new URL(url ?? "").search);
  expect(res.status()).toBe(200);
  expect(res.headers()["content-type"]).toContain("image/png");
  const bytes = await res.body();
  expect(bytes.readUInt32BE(16)).toBe(1200);
  expect(bytes.readUInt32BE(20)).toBe(630);
});

test("the Houston page states the address and publishes it as a local business", async ({ page }) => {
  await page.goto("/animation-studio-houston");
  await expect(page.locator("h1")).toContainText("animation studio in Houston");
  await expect(page.locator("main address")).toContainText("5906 Jessamine St");
  const data = JSON.parse((await page.locator('main script[type="application/ld+json"]').textContent()) ?? "{}");
  expect(data["@type"]).toBe("ProfessionalService");
  expect(data.address.postalCode).toBe("77081");
  expect(data.telephone).toBe(site.phone);
  const text = (await page.locator("main").innerText()).toLowerCase();
  for (const banned of ["award", "trusted by", "leading", "top-rated", "best animation"]) expect(text).not.toContain(banned);
});

test("the summary for AI search tools is published and links only to real pages", async ({ request }) => {
  const res = await request.get("/llms.txt");
  expect(res.status()).toBe(200);
  const text = await res.text();
  const linked = [...text.matchAll(/\(https:\/\/keachstudio\.com(\/[^)]*)\)/g)].map((m) => m[1]);
  expect(linked.length).toBeGreaterThan(8);
  for (const p of linked) expect(paths).toContain(p);
});
