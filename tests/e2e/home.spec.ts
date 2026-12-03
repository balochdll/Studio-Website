import { expect, test } from "@playwright/test";
import { questions } from "../../src/content/questions";
import { team } from "../../src/content/site";

test("the homepage has its sections in the designed order", async ({
  page,
}) => {
  await page.goto("/");
  const headings = await page.locator("main h2").allInnerTexts();
  const flat = headings.map((h) => h.replace(/\s+/g, " ").trim());
  expect(flat).toEqual([
    "Four kinds of client, four ways in",
    "Films we have made",
    "One subject, five ways to make it",
    "Take a pump apart by scrolling",
    "How a project runs",
    "A studio in Houston, working with clients everywhere",
    "Projects start at $5,000",
    "Questions",
    "What do you need animated?",
  ]);
});

test("the team is named and no testimonials or client logos are shown", async ({
  page,
}) => {
  await page.goto("/");
  for (const person of team)
    await expect(page.getByText(person.name, { exact: true })).toBeVisible();
  const text = (await page.locator("main").innerText()).toLowerCase();
  for (const word of [
    "testimonial",
    "trusted by",
    "our clients include",
    "award",
  ])
    expect(text).not.toContain(word);
});

test("questions open, and are published as structured data that matches the page", async ({
  page,
}) => {
  await page.goto("/");
  const first = page.locator("details").first();
  await expect(first.locator("p")).toBeHidden();
  await first.locator("summary").click();
  await expect(first.locator("p")).toBeVisible();
  const data = JSON.parse(
    (await page
      .locator('main script[type="application/ld+json"]:not([data-schema])')
      .textContent()) ?? "{}",
  );
  expect(data["@type"]).toBe("FAQPage");
  expect(data.mainEntity.map((q: { name: string }) => q.name)).toEqual(
    questions.map((q) => q.q),
  );
  expect(data.mainEntity[1].acceptedAnswer.text).toBe(questions[1].a);
});

test("scrolling the disciplines moves through all five", async ({ page }) => {
  await page.goto("/");
  const section = page.locator("section:has(#disciplines-title)");
  const box = await section.boundingBox();
  if (!box) throw new Error("disciplines section not found");
  const current = section.locator('li[data-current="true"] h3');
  const names = [
    "2D animation",
    "Character and cel animation",
    "Motion graphics",
    "3D animation",
    "Product animation",
  ];
  const runway = box.height - 800;
  for (let i = 0; i < names.length; i++) {
    await page.evaluate(
      (y) => window.scrollTo(0, y),
      box.y + runway * ((i + 0.5) / names.length),
    );
    await expect(current).toHaveText(names[i]);
  }
});

test("the closing question opens the brief with the answer filled in", async ({
  page,
}) => {
  await page.goto("/");
  await page
    .locator('main a[href="/start-a-project?who=industrial"]')
    .last()
    .click();
  await expect(page).toHaveURL(/start-a-project\?who=industrial/);
  await expect(page.getByLabel(/Equipment modelled and animated/)).toBeChecked({
    timeout: 8000,
  });
});

test("without WebGL the disciplines are a plain readable list @nowebgl", async ({
  page,
}) => {
  await page.goto("/");
  const section = page.locator("section:has(#disciplines-title)");
  await expect(section.locator(".stage-still")).toBeVisible();
  const bodies = section.locator("ol li p");
  await expect(bodies).toHaveCount(5);
  for (let i = 0; i < 5; i++) await expect(bodies.nth(i)).toBeVisible();
  expect(
    await section.evaluate((el) => el.getBoundingClientRect().height),
  ).toBeLessThanOrEqual(800 * 1.6);
});

test("the process has six steps, each with a drawing and something the client approves", async ({
  page,
}) => {
  await page.goto("/");
  const steps = page.locator("section:has(#process-title):visible [data-step]");
  await expect(steps).toHaveCount(6);
  for (let i = 0; i < 6; i++) {
    await expect(steps.nth(i).locator("svg[data-pv]")).toBeVisible();
    await expect(steps.nth(i).getByText(/^You approve: /)).toBeVisible();
  }
  await expect(steps.nth(3)).toContainText(
    "Modelling, materials and textures, rigging",
  );
});

test("the process drawings animate while on screen", async ({ page }) => {
  await page.goto("/");
  const svg = page.locator(
    "section:has(#process-title):visible svg[data-pv=script]",
  );
  await svg.scrollIntoViewIfNeeded();
  const tick = svg.locator('[data-a="pop"]');
  const scale = () =>
    tick.evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).a);
  await expect.poll(scale, { timeout: 8000 }).toBeLessThan(0.2);
  await expect.poll(scale, { timeout: 8000 }).toBeGreaterThan(0.9);
});

test("the 3D pages explain how a model is built", async ({ page }) => {
  for (const path of ["/3d-animation", "/industrial-3d-animation"]) {
    await page.goto(path);
    const list = page.locator(
      "section:has(#asset-stages-title):visible ol > li",
    );
    await expect(list).toHaveCount(6);
    await expect(list.nth(1)).toContainText("Modelling");
  }
});
