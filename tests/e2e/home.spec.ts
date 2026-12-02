import { expect, test } from "@playwright/test";
import { questions } from "../../src/content/questions";
import { team } from "../../src/content/site";

test("the homepage has its sections in the designed order", async ({ page }) => {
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

test("the team is named and no testimonials or client logos are shown", async ({ page }) => {
  await page.goto("/");
  for (const person of team) await expect(page.getByText(person.name, { exact: true })).toBeVisible();
  const text = (await page.locator("main").innerText()).toLowerCase();
  for (const word of ["testimonial", "trusted by", "our clients include", "award"]) expect(text).not.toContain(word);
});

test("questions open, and are published as structured data that matches the page", async ({ page }) => {
  await page.goto("/");
  const first = page.locator("details").first();
  await expect(first.locator("p")).toBeHidden();
  await first.locator("summary").click();
  await expect(first.locator("p")).toBeVisible();
  const data = JSON.parse((await page.locator('main script[type="application/ld+json"]').textContent()) ?? "{}");
  expect(data["@type"]).toBe("FAQPage");
  expect(data.mainEntity.map((q: { name: string }) => q.name)).toEqual(questions.map((q) => q.q));
  expect(data.mainEntity[1].acceptedAnswer.text).toBe(questions[1].a);
});

test("scrolling the disciplines moves through all five", async ({ page }) => {
  await page.goto("/");
  const section = page.locator("section:has(#disciplines-title)");
  const box = await section.boundingBox();
  if (!box) throw new Error("disciplines section not found");
  const current = section.locator('li[data-current="true"] h3');
  const names = ["2D animation", "Character and cel animation", "Motion graphics", "3D animation", "Product animation"];
  const runway = box.height - 800;
  for (let i = 0; i < names.length; i++) {
    await page.evaluate((y) => window.scrollTo(0, y), box.y + runway * ((i + 0.5) / names.length));
    await expect(current).toHaveText(names[i]);
  }
});

test("the closing question opens the brief with the answer filled in", async ({ page }) => {
  await page.goto("/");
  await page.locator('main a[href="/start-a-project?who=industrial"]').last().click();
  await expect(page).toHaveURL(/start-a-project\?who=industrial/);
  await expect(page.getByLabel(/Equipment modelled and animated/)).toBeChecked({ timeout: 8000 });
});

test("without WebGL the disciplines are a plain readable list @nowebgl", async ({ page }) => {
  await page.goto("/");
  const section = page.locator("section:has(#disciplines-title)");
  await expect(section.locator(".stage-still")).toBeVisible();
  const bodies = section.locator("ol li p");
  await expect(bodies).toHaveCount(5);
  for (let i = 0; i < 5; i++) await expect(bodies.nth(i)).toBeVisible();
  expect(await section.evaluate((el) => el.getBoundingClientRect().height)).toBeLessThanOrEqual(800 * 1.6);
});
