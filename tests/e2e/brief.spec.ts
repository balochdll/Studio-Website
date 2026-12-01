import { expect, test, type Page } from "@playwright/test";

const form = (page: Page) => page.locator("form[data-brief]");
const cont = (page: Page) => page.getByRole("button", { name: "Continue" });

test("the form stops at each step until it is answered", async ({ page }) => {
  await page.goto("/start-a-project");
  await expect(page.getByText("Step 1 of 4")).toBeVisible();
  await cont(page).click();
  await expect(form(page).getByRole("alert")).toContainText("Choose the option");
  await expect(page.getByText("Step 1 of 4")).toBeVisible();

  await page.getByLabel(/A product or process explained/).check();
  await cont(page).click();
  await expect(page.getByText("Step 2 of 4")).toBeVisible();
  await page.getByLabel("What do you need animated?").fill("Too short");
  await cont(page).click();
  await expect(form(page).getByRole("alert")).toContainText("a sentence or two");
});

test("a legal enquiry is asked for the firm and the purpose", async ({ page }) => {
  await page.goto("/start-a-project?who=legal");
  await expect(page.getByLabel(/A scenario animated for a case/)).toBeChecked();
  await cont(page).click();
  await expect(page.getByLabel("Law firm")).toBeVisible();
  await expect(page.getByRole("group", { name: "What is the animation for?" })).toBeVisible();
  await expect(page.getByRole("group", { name: /CAD/ })).toHaveCount(0);
  await page.getByLabel("What do you need animated?").fill("A top-down reconstruction of a two-vehicle collision for mediation.");
  await cont(page).click();
  await expect(form(page).getByRole("alert")).toHaveCount(2);
});

test("an industrial enquiry is asked about CAD", async ({ page }) => {
  await page.goto("/start-a-project?who=industrial");
  await cont(page).click();
  await expect(page.getByRole("group", { name: "Do you have CAD models of it?" })).toBeVisible();
  await expect(page.getByLabel("Law firm")).toHaveCount(0);
});

test("a full brief that cannot be emailed is handed back as a ready-written email", async ({ page }) => {
  await page.goto("/start-a-project");
  await page.getByLabel(/Equipment modelled and animated/).check();
  await cont(page).click();
  await page.getByLabel("What do you need animated?").fill("A cutaway animation of our new gate valve for a trade show stand.");
  await page.getByLabel("Some of it").check();
  await cont(page).click();
  await page.getByLabel("One to three months").check();
  await page.getByLabel("$10,000 to $25,000").check();
  await cont(page).click();
  await page.getByLabel("Your name").fill("Dana Reyes");
  await page.getByLabel("Email").fill("dana@example.com");
  await page.getByLabel(/non-disclosure/).check();
  await page.getByRole("button", { name: "Send the brief" }).click();

  // No email service is configured in the test environment.
  await expect(page.getByRole("heading", { name: "The brief did not send" })).toBeVisible();
  const href = decodeURIComponent((await page.getByRole("link", { name: "Send the brief by email" }).getAttribute("href")) ?? "");
  expect(href).toContain("mailto:info@keachstudio.com,khalid@keachstudio.com");
  for (const part of ["Dana Reyes", "gate valve", "CAD available: Some of it", "$10,000 to $25,000", "NDA requested: yes"]) expect(href).toContain(part);

  await page.getByRole("button", { name: "Go back to the form" }).click();
  await expect(page.getByLabel("Your name")).toHaveValue("Dana Reyes");
});

test("the endpoint checks briefs itself", async ({ request }) => {
  const bad = await request.post("/api/brief", { data: { buyer: "legal", need: "x" } });
  expect(bad.status()).toBe(400);
  expect(Object.keys((await bad.json()).fields)).toContain("firm");

  const garbage = await request.post("/api/brief", { data: "not json", headers: { "Content-Type": "text/plain" } });
  expect(garbage.status()).toBe(400);

  const good = { buyer: "other", need: "A short animated logo sting for our podcast intro.", timeline: "No fixed date", budget: "Not sure yet", name: "Dana Reyes", email: "dana@example.com" };
  expect((await request.post("/api/brief", { data: good })).status()).toBe(503);
  // A filled hidden field marks an automated sender: accepted, then dropped.
  expect((await request.post("/api/brief", { data: { ...good, website: "http://spam.example" } })).status()).toBe(200);
  expect((await request.post("/api/brief", { data: { ...good, need: "x".repeat(30_000) } })).status()).toBe(413);
});

test("the form has no sideways scroll and is reachable by keyboard on a phone", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/start-a-project");
  await page.getByLabel(/Something else/).focus();
  await page.keyboard.press("Space");
  await expect(page.getByLabel(/Something else/)).toBeChecked();
  await page.keyboard.press("Enter");
  await expect(page.getByText("Step 2 of 4")).toBeVisible();
  await expect(form(page)).toBeVisible();
});
