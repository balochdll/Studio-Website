import { expect, test, type Page } from "@playwright/test";

/**
 * Pinned sections have one screen to fit in. At each window size, every piece of text in a
 * section that is pinned must be on screen and clear of the header; a section whose content
 * cannot fit must have un-pinned itself instead. Found the hard way: a laptop with display
 * scaling has a window about 1280 by 560.
 */
const SIZES: [number, number, string][] = [
  [360, 800, "common Android phone"],
  [390, 844, "common iPhone"],
  [844, 390, "phone held sideways"],
  [820, 1180, "tablet"],
  [1280, 563, "laptop with display scaling"],
  [1440, 900, "desktop"],
];

const STAGES: [string, string, string][] = [
  ["/", "main > section:first-child", "hero"],
  ["/", "section:has(#disciplines-title)", "disciplines"],
  ["/industrial-3d-animation", 'section[data-demo="machine"]', "pump"],
  ["/legal-animation", 'section[data-demo="scenario"]', "collision"],
  ["/explainer-videos", 'section[data-demo="explainer"]', "explainer"],
];

/** Faults in one section at the current scroll position: text off screen or under the header pills. */
function faults(page: Page, selector: string) {
  return page.evaluate((sel) => {
    const sec = document.querySelector<HTMLElement>(sel);
    if (!sec) return ["section not found"];
    const stage = sec.querySelector(":scope > .sticky");
    const pinned =
      sec.getBoundingClientRect().height > innerHeight * 1.2 &&
      !!stage &&
      getComputedStyle(stage).position === "sticky" &&
      sec.dataset.unpinned !== "true" &&
      // The explainer marks itself as running instead.
      (sec.dataset.demo !== "explainer" || sec.dataset.animated === "true");
    if (!pinned) return [];
    const pills = [...document.querySelectorAll("header > a, header > nav")].map((e) => e.getBoundingClientRect());
    const out: string[] = [];
    for (const el of sec.querySelectorAll<HTMLElement>("h1,h2,h3,p,li,dt,dd,a.btn,button,svg")) {
      const s = getComputedStyle(el);
      if (s.display === "none" || s.visibility === "hidden" || Number(s.opacity) === 0) continue;
      if (el.closest(".stage-still,.machine-still,.static-burst")) continue;
      const q = el.getBoundingClientRect();
      if (q.width < 2 || q.height < 2) continue;
      const name = `${el.tagName.toLowerCase()} "${(el.textContent ?? "").trim().slice(0, 24)}"`;
      if (q.bottom > innerHeight + 2) out.push(`${name} runs ${Math.round(q.bottom - innerHeight)}px off the bottom`);
      if (q.top < -2) out.push(`${name} runs ${Math.round(-q.top)}px off the top`);
      if (el.matches("h1,h2,h3,p,dt,dd,a.btn")) {
        const range = document.createRange();
        range.selectNodeContents(el);
        const under = [...range.getClientRects()].some((t) =>
          pills.some((k) => t.width > 2 && t.left < k.right - 2 && t.right > k.left + 2 && t.top < k.bottom - 4 && t.bottom > k.top + 4),
        );
        if (under) out.push(`${name} is under the header`);
      }
    }
    return [...new Set(out)];
  }, selector);
}

for (const [width, height, label] of SIZES) {
  test(`pinned sections fit a ${width}x${height} window (${label})`, async ({ page }) => {
    test.setTimeout(120_000);
    await page.setViewportSize({ width, height });
    const found: string[] = [];
    for (const [path, selector, name] of STAGES) {
      await page.goto(path);
      await page.waitForTimeout(900);
      const box = await page.locator(selector).first().boundingBox();
      if (!box) {
        found.push(`${name}: section not found`);
        continue;
      }
      for (const at of [0.05, 0.5, 0.95]) {
        await page.evaluate((y) => window.scrollTo(0, y), box.y + Math.max(0, box.height - height) * at);
        await page.waitForTimeout(600);
        for (const f of await faults(page, selector)) found.push(`${name} at ${at}: ${f}`);
      }
    }
    expect(found).toEqual([]);
  });
}

test("on a short laptop window the homepage headline is clear of the header and its buttons are on screen", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 563 });
  await page.goto("/");
  await page.waitForTimeout(800);
  const logo = (await page.locator("header > a").boundingBox())!;
  const h1 = (await page.locator("h1").boundingBox())!;
  expect(h1.y).toBeGreaterThanOrEqual(logo.y + logo.height);
  for (const name of ["Start a project", "See what we make"]) {
    const b = (await page.locator("main").getByRole("link", { name }).first().boundingBox())!;
    expect(b.y + b.height).toBeLessThanOrEqual(563);
  }
});

test("a section that cannot fit one screen un-pins itself and shows all of its text", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto("/legal-animation");
  const section = page.locator('section[data-demo="scenario"]');
  await expect(section).toHaveAttribute("data-unpinned", "true");
  await section.scrollIntoViewIfNeeded();
  const bodies = section.locator("ol li p");
  for (let i = 0; i < 3; i++) await expect(bodies.nth(i)).toBeVisible();
  // Held on the point of contact, so the readout is meaningful without scrolling through it.
  await expect.poll(async () => parseFloat(await section.locator("dl dd").first().innerText())).toBe(3);
});

test("resizing the window re-checks the fit", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/industrial-3d-animation");
  const section = page.locator('section[data-demo="machine"]');
  await expect(section).not.toHaveAttribute("data-unpinned", "true");
  await page.setViewportSize({ width: 1440, height: 300 });
  await expect(section).toHaveAttribute("data-unpinned", "true");
  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(section).not.toHaveAttribute("data-unpinned", "true");
});

const MUST_PLAY: [number, number, string[]][] = [
  [390, 844, ["hero", "disciplines", "pump", "collision", "explainer"]],
  [1280, 563, ["hero", "disciplines", "pump", "collision", "explainer"]],
  [1440, 900, ["hero", "disciplines", "pump", "collision", "explainer"]],
  [1920, 1080, ["hero", "disciplines", "pump", "collision", "explainer"]],
];

for (const [width, height, names] of MUST_PLAY) {
  test(`at ${width}x${height} the scroll-driven sections really play, they do not fall back to stills`, async ({ page }) => {
    test.setTimeout(90_000);
    await page.setViewportSize({ width, height });
    for (const [path, selector, name] of STAGES.filter((s) => names.includes(s[2]))) {
      await page.goto(path);
      const section = page.locator(selector).first();
      await page.waitForTimeout(900);
      if (name === "explainer") await expect(section, name).toHaveAttribute("data-animated", "true");
      else await expect(section, name).not.toHaveAttribute("data-unpinned", "true");
      // A real scroll runway, several screens long.
      expect((await section.boundingBox())!.height, name).toBeGreaterThan(height * 1.8);
    }
  });
}
