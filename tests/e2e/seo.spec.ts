import { expect, test } from "@playwright/test";
import { disciplines } from "../../src/content/disciplines";
import { doors } from "../../src/content/doors";
import { articles } from "../../src/content/journal";
import { redirects } from "../../src/content/redirects";
import { site } from "../../src/content/site";
import { sitePaths } from "../../src/lib/seo";
import { hasWork } from "../../src/content/work";

const paths = [
  ...sitePaths(doors, disciplines, articles),
  ...(hasWork ? ["/work"] : []),
];

test("old WordPress addresses redirect to their new pages", async ({
  request,
}) => {
  for (const r of redirects.filter((x) => !x.source.includes(":"))) {
    const res = await request.get(r.source, { maxRedirects: 0 });
    expect([r.source, res.status()]).toEqual([
      r.source,
      r.permanent ? 308 : 307,
    ]);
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
    expect([destination, (await request.get(destination)).status()]).toEqual([
      destination,
      200,
    ]);
  }
});

test("before launch, crawlers may look but every response says not to index", async ({
  request,
}) => {
  expect(site.launched).toBe(false);
  const robots = await (await request.get("/robots.txt")).text();
  // Crawlers must be able to fetch pages, or they never see the "noindex" instruction.
  expect(robots).not.toMatch(/Disallow: \/\s*$/m);
  expect(robots).not.toContain("Sitemap:");
  for (const path of [
    ...paths,
    "/opengraph-image",
    "/llms.txt",
    "/not-a-page",
  ]) {
    const res = await request.get(path);
    expect([path, res.headers()["x-robots-tag"]]).toEqual([
      path,
      "noindex, nofollow",
    ]);
  }
});

test("no two pages share a title or a description, and none is too long for a search result", async ({
  page,
}) => {
  test.setTimeout(120_000);
  const titles = new Map<string, string>();
  const descriptions = new Map<string, string>();
  for (const path of paths) {
    await page.goto(path);
    const title = await page.title();
    const description =
      (await page
        .locator('meta[name="description"]')
        .getAttribute("content")) ?? "";
    expect([path, titles.get(title)]).toEqual([path, undefined]);
    titles.set(title, path);
    if (path !== "/") {
      expect([path, descriptions.get(description)]).toEqual([path, undefined]);
      descriptions.set(description, path);
    }
    expect([path, title.length <= 75]).toEqual([path, true]);
    expect([
      path,
      description.length >= 50 && description.length <= 180,
    ]).toEqual([path, true]);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      "content",
      /noindex/,
    );
  }
});

test("a missing page does not claim to be the homepage", async ({ page }) => {
  await page.goto("/not-a-page");
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
});

test("the sitemap lists every page once, with full addresses", async ({
  request,
}) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  expect(urls.sort()).toEqual(
    paths.map((p) => `${site.url}${p === "/" ? "" : p}`).sort(),
  );
  expect(new Set(urls).size).toBe(urls.length);
});

for (const path of paths) {
  test(`${path} names itself as the canonical address and has sharing data`, async ({
    page,
  }) => {
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      `${site.url}${path === "/" ? "" : path}`,
    );
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
      "content",
      /.+/,
    );
    await expect(page.locator('meta[property="og:site_name"]')).toHaveAttribute(
      "content",
      "Keach Studio",
    );
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      "content",
      /opengraph-image/,
    );
    const org = JSON.parse(
      (await page
        .locator('script[data-schema="organization"]')
        .textContent()) ?? "{}",
    );
    expect(org["@type"]).toContain("Organization");
    expect(org.address.addressLocality).toBe("Houston");
  });
}

test("the sharing image is a real PNG of the right size", async ({
  page,
  request,
}) => {
  await page.goto("/");
  const url = await page
    .locator('meta[property="og:image"]')
    .getAttribute("content");
  const res = await request.get(
    new URL(url ?? "").pathname + new URL(url ?? "").search,
  );
  expect(res.status()).toBe(200);
  expect(res.headers()["content-type"]).toContain("image/png");
  const bytes = await res.body();
  expect(bytes.readUInt32BE(16)).toBe(1200);
  expect(bytes.readUInt32BE(20)).toBe(630);
});

test("the Houston page states the address and publishes it as a local business", async ({
  page,
}) => {
  await page.goto("/animation-studio-houston");
  await expect(page.locator("h1")).toContainText("animation studio in Houston");
  await expect(page.locator("main address")).toContainText("5906 Jessamine St");
  const data = JSON.parse(
    (await page.locator('script[data-schema="organization"]').textContent()) ??
      "{}",
  );
  expect(data["@type"]).toContain("ProfessionalService");
  expect(data.address.postalCode).toBe("77081");
  expect(data.telephone).toBe("+18664786664");
  const text = (await page.locator("main").innerText()).toLowerCase();
  for (const banned of [
    "award",
    "trusted by",
    "leading",
    "top-rated",
    "best animation",
  ])
    expect(text).not.toContain(banned);
});

test("the summary for AI search tools is published and links only to real pages", async ({
  request,
}) => {
  const res = await request.get("/llms.txt");
  expect(res.status()).toBe(200);
  const text = await res.text();
  const linked = [
    ...text.matchAll(/\(https:\/\/keachstudio\.com(\/[^)]*)\)/g),
  ].map((m) => m[1]);
  expect(linked.length).toBeGreaterThan(8);
  for (const p of linked) expect(paths).toContain(p);
});

test("pages publish their breadcrumb trail, and the Work page its films", async ({
  page,
}) => {
  await page.goto("/3d-animation");
  const graph = JSON.parse(
    (await page.locator('main script[data-schema="page"]').textContent()) ??
      "{}",
  )["@graph"];
  const trail = graph.find(
    (n: { "@type": string }) => n["@type"] === "BreadcrumbList",
  );
  expect(
    trail.itemListElement.map((i: { name: string }) => i.name).slice(0, 2),
  ).toEqual(["Home", "Services"]);
  expect(
    graph.filter((n: { "@type": string }) => n["@type"] === "VideoObject")
      .length,
  ).toBeGreaterThan(0);
  await page.goto("/work");
  const films = JSON.parse(
    (await page.locator('main script[data-schema="page"]').textContent()) ??
      "{}",
  )["@graph"].filter((n: { "@type": string }) => n["@type"] === "VideoObject");
  expect(films.length).toBe(
    await page.locator("main:visible [data-work]").count(),
  );
  for (const key of [
    "name",
    "description",
    "thumbnailUrl",
    "contentUrl",
    "uploadDate",
    "duration",
  ])
    expect(films[0][key]).toBeTruthy();
  await page.goto("/");
  await expect(page.locator('link[rel="icon"]').first()).toHaveAttribute(
    "href",
    /icon/,
  );
});

test("Book a call opens the studio's booking calendar in a new tab", async ({ page }) => {
  await page.goto("/2d-animation");
  const link = page.locator("main:visible").getByRole("link", { name: "Book a call" }).first();
  await expect(link).toHaveAttribute("href", site.bookingUrl);
  await expect(link).toHaveAttribute("target", "_blank");
  await page.goto("/start-a-project");
  await expect(page.locator("main:visible").getByRole("link", { name: "Book a 30-minute call" })).toHaveAttribute("href", site.bookingUrl);
});
