import { expect, test } from "@playwright/test";
import { disciplines } from "../../src/content/disciplines";
import { doors } from "../../src/content/doors";

for (const d of disciplines) {
  test(`${d.slug} has its own heading, title, description and service data`, async ({
    page,
  }) => {
    const res = await page.goto(`/${d.slug}`);
    expect(res?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page).toHaveTitle(`${d.metaTitle} | Keach Studio`);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      "content",
      d.metaDescription,
    );
    const data = JSON.parse(
      (await page
        .locator('main script[type="application/ld+json"]:not([data-schema])')
        .textContent()) ?? "{}",
    );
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
        const hit = document.elementFromPoint(
          r.left + r.width / 2,
          r.top + r.height / 2,
        );
        return (
          r.bottom <= window.innerHeight && (hit === el || el.contains(hit))
        );
      });
    expect(onTop).toBe(true);
    const text = (await page.locator("main").innerText()).toLowerCase();
    for (const banned of [
      "award",
      "guarantee",
      "trusted by",
      "years of experience",
      "stop-motion services",
    ])
      expect(text).not.toContain(banned);
  });
}

test("every page on the site has a different title and description", () => {
  const titles = [
    ...disciplines.map((d) => d.metaTitle),
    ...doors.map((d) => d.metaTitle),
  ];
  const descriptions = [
    ...disciplines.map((d) => d.metaDescription),
    ...doors.map((d) => d.metaDescription),
  ];
  expect(new Set(titles).size).toBe(titles.length);
  expect(new Set(descriptions).size).toBe(descriptions.length);
  for (const t of titles) expect(t.length).toBeLessThanOrEqual(70);
  for (const d of descriptions) expect(d.length).toBeLessThanOrEqual(180);
});

test("the services page lists all five and each link works", async ({
  page,
}) => {
  await page.goto("/services");
  for (const d of disciplines)
    await expect(page.locator(`main a[href="/${d.slug}"]`)).toHaveCount(1);
  await page.locator('main a[href="/motion-graphics"]').click();
  await expect(page).toHaveURL(/motion-graphics/);
  await expect(page.locator("h1:visible")).toContainText("Motion graphics", {
    timeout: 8000,
  });
});

test("the homepage disciplines link to their pages", async ({ page }) => {
  await page.goto("/");
  for (const d of disciplines)
    await expect(
      page.locator(`section:has(#disciplines-title) a[href="/${d.slug}"]`),
    ).toHaveCount(1);
});

test("with reduced motion a discipline page is fully readable", async ({
  browser,
}) => {
  const ctx = await browser.newContext({ reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.goto("/product-animation");
  await expect(page.locator("h1")).toBeVisible();
  expect(await page.locator("h1").evaluate((el) => el.children.length)).toBe(0);
  await expect(
    page.getByRole("heading", { name: "What it is good for" }),
  ).toBeVisible();
  await expect(
    page.locator("main").getByRole("link", { name: "Start a project" }).first(),
  ).toBeVisible();
  await ctx.close();
});

test("without WebGL a discipline page shows the still artwork and its heading @nowebgl", async ({
  page,
}) => {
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
    for (const d of [...doors, ...disciplines])
      await expect(menu.locator(`a[href="/${d.slug}"]`)).toBeVisible();
    await expect(
      menu.getByRole("link", { name: "Start a project" }),
    ).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
  });

  test("choosing a page goes there and closes the menu", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Menu" }).click();
    await page
      .getByRole("dialog", { name: "Menu" })
      .locator('a[href="/product-animation"]')
      .click();
    await expect(page).toHaveURL(/product-animation/);
    await expect(page.getByRole("dialog", { name: "Menu" })).toBeHidden();
    await expect(page.locator("h1:visible")).toContainText(
      "Product animation",
      { timeout: 8000 },
    );
  });

  test("closing the menu returns focus to its button and lets the page scroll again", async ({
    page,
  }) => {
    await page.goto("/");
    const button = page.getByRole("button", { name: "Menu" });
    const overflow = () =>
      page.evaluate(() => document.documentElement.style.overflow);
    await button.click();
    expect(await overflow()).toBe("hidden");
    await page
      .getByRole("dialog", { name: "Menu" })
      .getByRole("button", { name: "Close" })
      .click();
    await expect(button).toBeFocused();
    await expect.poll(overflow).toBe("");
    // Leaving through a link must release it too.
    await button.click();
    await page
      .getByRole("dialog", { name: "Menu" })
      .locator('a[href="/3d-animation"]')
      .click();
    await expect(page).toHaveURL(/3d-animation/);
    await expect.poll(overflow).toBe("");
  });

  test("with reduced motion the page behind an open menu cannot scroll", async ({
    browser,
  }) => {
    const ctx = await browser.newContext({
      reducedMotion: "reduce",
      viewport: { width: 390, height: 844 },
    });
    const page = await ctx.newPage();
    await page.goto("/");
    await page.getByRole("button", { name: "Menu" }).click();
    expect(
      await page.evaluate(() => document.documentElement.style.overflow),
    ).toBe("hidden");
    await page.keyboard.press("Escape");
    // The dialog reports that it has closed a moment after the key press.
    await expect
      .poll(() => page.evaluate(() => document.documentElement.style.overflow))
      .toBe("");
    await ctx.close();
  });

  for (const width of [320, 360, 375]) {
    test(`the header fits a ${width}px-wide phone with nothing cut off`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 667 });
      await page.goto("/");
      for (const el of [
        page.locator("header a").first(),
        page.getByRole("button", { name: "Menu" }),
        page.locator("header").getByRole("link", { name: "Start a project" }),
      ]) {
        if (!(await el.isVisible())) continue; // hidden at this width
        const box = (await el.boundingBox())!;
        expect(box.x).toBeGreaterThanOrEqual(0);
        expect(box.x + box.width).toBeLessThanOrEqual(width);
      }
      // The menu is always there, and it always offers the brief.
      await expect(page.getByRole("button", { name: "Menu" })).toBeVisible();
    });
  }

  test("the menu button is not shown on wide screens", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/");
    await expect(page.getByRole("button", { name: "Menu" })).toBeHidden();
    await expect(
      page.locator("header").getByRole("link", { name: "Services" }),
    ).toBeVisible();
  });
});

for (const slug of [
  "2d-animation",
  "3d-animation",
  "motion-graphics",
  "character-and-cel-animation",
  "product-animation",
]) {
  test(`/${slug} shows the six steps in that service's own terms, with the approvals in line`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`/${slug}`);
    const steps = page.locator(
      "section:has(#process-title):visible [data-step]",
    );
    await expect(steps).toHaveCount(6);
    await expect(steps.locator("dl")).toHaveCount(0); // no other styles' notes on a service page
    const tops = await steps
      .locator("> p:last-child")
      .evaluateAll((els) =>
        els.map((el) => Math.round(el.getBoundingClientRect().top)),
      );
    expect(new Set(tops.slice(0, 3)).size).toBe(1);
    expect(new Set(tops.slice(3)).size).toBe(1);
  });
}

test("the footer palm has its trunk", async ({ page }) => {
  await page.goto("/");
  const palm = page.locator("footer:visible svg").first();
  await expect(palm.locator('path[fill="currentColor"]')).toHaveCount(1);
});

test("the services page shows two films and a drawing for every service", async ({
  page,
}) => {
  await page.goto("/services");
  for (const d of disciplines) {
    const band = page.locator(`[data-band="${d.slug}"]:visible`);
    await expect(band.locator("[data-work]")).toHaveCount(2);
    await expect(band.locator("svg[data-pv]")).toBeVisible();
  }
  const band = page.locator('[data-band="2d-animation"]:visible');
  await band.scrollIntoViewIfNeeded();
  await expect
    .poll(() =>
      band
        .locator("video")
        .first()
        .evaluate((v: HTMLVideoElement) => !v.paused),
    )
    .toBe(true);
  await band.locator("[data-work]").first().click();
  await expect(page.locator("dialog[open] video")).toHaveAttribute(
    "src",
    /film\.mp4$/,
  );
});

test("a service page leads with its films, playing, and brings its sections up into view", async ({
  page,
}) => {
  await page.goto("/3d-animation");
  const headings = await page
    .locator("main:visible h2:visible")
    .allTextContents();
  expect(headings.slice(0, 2)).toEqual(["In brief", expect.stringContaining("we have made")]);
  await expect(page.locator("main:visible section:has(#in-brief-title) p.lede")).toContainText("Keach Studio");
  const films = page.locator("main:visible section[data-rise-group]:has([data-work])").first();
  await films.scrollIntoViewIfNeeded();
  await expect
    .poll(() =>
      films
        .locator("video")
        .first()
        .evaluate((v: HTMLVideoElement) => !v.paused),
    )
    .toBe(true);
  const card = page.locator("main:visible li[data-rise]").first();
  await card.scrollIntoViewIfNeeded();
  await expect
    .poll(() => card.evaluate((el) => getComputedStyle(el).opacity))
    .toBe("1");
  await expect(card).toContainText("01");
});

for (const d of disciplines) {
  test(`/${d.slug} has a drawing beside its summary and one on each "good for" card`, async ({ page }) => {
    await page.goto(`/${d.slug}`);
    await expect(page.locator("main:visible section:has(#in-brief-title) svg[data-loop]")).toHaveCount(1);
    const cards = page.locator("main:visible li[data-rise]:has(h3)");
    await expect(cards.locator("svg[data-loop]")).toHaveCount(d.goodFor.length);
    // Every drawing named in the content exists.
    for (const g of d.goodFor) await expect(page.locator(`main:visible svg[data-loop="${g.art}"]`)).toHaveCount(1);
  });
}

test("the 2D or 3D article is illustrated: a comparison drawing and one per section", async ({ page }) => {
  await page.goto("/journal/2d-or-3d-animation");
  await expect(page.locator('main:visible svg[data-loop="compare-2d-3d"]')).toBeVisible();
  await expect(page.locator("main:visible article section svg[data-loop]")).toHaveCount(5);
});

test("every Questions section carries the same drawing", async ({ page }) => {
  for (const path of ["/", "/2d-animation", "/explainer-videos", "/animation-studio-houston"]) {
    await page.goto(path);
    await expect(page.locator('main:visible svg[data-loop="questions"]')).toHaveCount(1);
  }
});
