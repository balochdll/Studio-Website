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

const good = { buyer: "other", need: "A short animated logo sting for our podcast intro.", timeline: "No fixed date", budget: "Not sure yet", name: "Dana Reyes", email: "dana@example.com" };
const from = (ip: string) => ({ "X-Forwarded-For": ip });

test("the endpoint checks briefs itself", async ({ request }) => {
  const bad = await request.post("/api/brief", { data: { buyer: "legal", need: "x" }, headers: from("203.0.113.1") });
  expect(bad.status()).toBe(400);
  expect(Object.keys((await bad.json()).fields)).toContain("firm");

  const broken = await request.post("/api/brief", { data: "{not json", headers: { "Content-Type": "application/json", ...from("203.0.113.1") } });
  expect(broken.status()).toBe(400);

  // No email service is configured in the test environment, so a valid brief gets as far as "not configured".
  expect((await request.post("/api/brief", { data: good, headers: from("203.0.113.1") })).status()).toBe(503);
  // A filled hidden field no longer drops the brief: it goes on to be delivered, marked as suspect.
  expect((await request.post("/api/brief", { data: { ...good, website: "http://spam.example" }, headers: from("203.0.113.1") })).status()).toBe(503);
  expect((await request.post("/api/brief", { data: { ...good, need: "x".repeat(30_000) }, headers: from("203.0.113.1") })).status()).toBe(413);
});

test("the endpoint only accepts JSON from this site's own pages", async ({ request }) => {
  // What a form on another website would send.
  const form = await request.post("/api/brief", { data: JSON.stringify(good), headers: { "Content-Type": "text/plain", ...from("203.0.113.2") } });
  expect(form.status()).toBe(415);
  const foreign = await request.post("/api/brief", { data: good, headers: { Origin: "https://elsewhere.example", ...from("203.0.113.2") } });
  expect(foreign.status()).toBe(403);
});

test("the endpoint accepts this site's own pages when it sits behind a proxy", async ({ request }) => {
  const viaProxy = await request.post("/api/brief", {
    data: good,
    headers: { Origin: "https://preview.example", "X-Forwarded-Host": "preview.example, internal.host", ...from("203.0.113.5") },
  });
  expect(viaProxy.status()).toBe(503); // past the origin check, as far as "not configured"
  const live = await request.post("/api/brief", { data: good, headers: { Origin: "https://keachstudio.com", ...from("203.0.113.5") } });
  expect(live.status()).toBe(503);
});

test("one address cannot flood the inbox", async ({ request }) => {
  const statuses: number[] = [];
  for (let i = 0; i < 7; i++) statuses.push((await request.post("/api/brief", { data: good, headers: from("203.0.113.3") })).status());
  expect(statuses.slice(0, 5)).toEqual([503, 503, 503, 503, 503]);
  expect(statuses.slice(5)).toEqual([429, 429]);
  // Another address is unaffected.
  expect((await request.post("/api/brief", { data: good, headers: from("203.0.113.4") })).status()).toBe(503);
});

async function fillToLastStep(page: Page, need: string) {
  await page.goto("/start-a-project");
  await page.getByLabel(/Something else/).check();
  await cont(page).click();
  await page.getByRole("textbox", { name: "What do you need animated?" }).fill(need);
  await cont(page).click();
  await page.getByLabel("No fixed date").check();
  await page.getByLabel("Not sure yet").check();
  await cont(page).click();
  await page.getByLabel("Your name").fill("Dana Reyes");
  await page.getByLabel("Email").fill("dana@example.com");
}

test("a brief that is sent shows a confirmation, and another can be started", async ({ page }) => {
  let posted: Record<string, unknown> | null = null;
  await page.route("**/api/brief", async (route) => {
    posted = route.request().postDataJSON();
    await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ ok: true }) });
  });
  await fillToLastStep(page, "A short animated logo sting for our podcast intro.");
  await page.getByRole("button", { name: "Send the brief" }).click();
  await expect(page.getByRole("heading", { name: "Brief sent" })).toBeFocused();
  await expect(page.getByText("a reply will come to dana@example.com")).toBeVisible();
  expect(posted).toMatchObject({ buyer: "other", name: "Dana Reyes", email: "dana@example.com", budget: "Not sure yet" });

  await page.getByRole("button", { name: "Send another brief" }).click();
  await expect(page.getByText("Step 1 of 4")).toBeVisible();
  await expect(page.getByLabel(/Something else/)).not.toBeChecked();
});

test("a long brief that fails to send can still be copied in full", async ({ page }) => {
  const need = "Gate valve cutaway. ".repeat(150); // 3,000 characters: too long for an email link
  await fillToLastStep(page, need);
  await page.getByRole("button", { name: "Send the brief" }).click();
  await expect(page.getByRole("heading", { name: "The brief did not send" })).toBeFocused();
  expect(await page.locator("[data-brief-text]").inputValue()).toContain(need.trim());
  const href = (await page.getByRole("link", { name: "Send the brief by email" }).getAttribute("href")) ?? "";
  expect(href.length).toBeLessThan(6000);
  expect(decodeURIComponent(href)).toContain("too long for an email link");
});

test("a failed step moves focus to the field that needs fixing", async ({ page }) => {
  await page.goto("/start-a-project");
  await cont(page).click();
  await expect(page.getByLabel(/A product or process explained/)).toBeFocused();
  await page.getByLabel(/Something else/).check();
  await cont(page).click();
  await cont(page).click();
  await expect(page.getByRole("textbox", { name: "What do you need animated?" })).toBeFocused();
});

test("the form fits a phone screen and works by keyboard", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/start-a-project");
  const widest = await page.evaluate(() => Math.max(...[...document.querySelectorAll("main *")].map((el) => el.getBoundingClientRect().right)));
  expect(widest).toBeLessThanOrEqual(391);
  await page.getByLabel(/Something else/).focus();
  await page.keyboard.press("Space");
  await expect(page.getByLabel(/Something else/)).toBeChecked();
  await page.keyboard.press("Enter");
  await expect(page.getByText("Step 2 of 4")).toBeVisible();
  await expect(form(page)).toBeVisible();
});
