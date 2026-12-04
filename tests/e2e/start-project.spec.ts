import { expect, test } from "@playwright/test";

test("start project chooser links to both subflows", async ({ page }) => {
  await page.goto("/start-a-project");

  await expect(page.getByRole("heading", { level: 1, name: "Start a project" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Book a call" })).toHaveAttribute(
    "href",
    "/start-a-project/book",
  );
  await expect(page.getByRole("link", { name: "Send project details" })).toHaveAttribute(
    "href",
    "/start-a-project/intake",
  );
  await expect(page.getByRole("link", { name: "send a short message" })).toHaveAttribute(
    "href",
    "/contact",
  );
});

test("mock booking flow reaches success state", async ({ page }) => {
  await page.goto("/start-a-project/book");

  await page.getByRole("button", { name: "9:30 AM" }).click();
  await page.getByLabel("Name").fill("Dana");
  await page.getByLabel("Email").fill("dana@example.com");
  await page.getByLabel("Business").fill("Yoji Bistro");
  await page.getByRole("button", { name: "Confirm mock booking" }).click();

  await expect(page.getByRole("heading", { name: "Call booked" })).toBeVisible();
  await expect(
    page.getByText("This is a local placeholder for the real scheduling integration."),
  ).toBeVisible();
});

test("project intake form reaches success state and exposes the follow-up actions", async ({
  page,
}) => {
  await page.goto("/start-a-project/intake");

  await page.getByLabel("Name").fill("Dana");
  await page.getByLabel("Email").fill("dana@example.com");
  await page.getByLabel("Business").fill("Yoji Bistro");
  await page
    .getByLabel("What do you need built?")
    .fill("A better start-project funnel plus internal reporting cleanup.");
  await page.getByRole("button", { name: "Send project details" }).click();

  await expect(page.getByRole("heading", { name: "Details received" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Book a call" })).toHaveAttribute(
    "href",
    "/start-a-project/book",
  );
  await expect(page.getByRole("link", { name: "Explore Pantry" })).toHaveAttribute(
    "href",
    "/pantry",
  );
});

test("the backtest request arrives with its project type and copy in place", async ({ page }) => {
  await page.goto("/start-a-project/intake?interest=pantry-backtest");

  await expect(
    page.getByRole("heading", { level: 1, name: "Request a free forecast backtest" }),
  ).toBeVisible();
  await expect(page.getByLabel("What kind of project is this?")).toHaveValue("pantry-backtest");
  await expect(page.getByLabel("Tell us about your restaurant and POS")).toBeVisible();
  await expect(page.getByRole("button", { name: "Request the backtest" })).toBeVisible();
});

test("the footer backtest link reclassifies an intake form that is already open", async ({
  page,
}) => {
  await page.goto("/start-a-project/intake");
  const projectType = page.getByLabel("What kind of project is this?");
  await expect(projectType).toHaveValue("");
  await page.getByLabel("Name").fill("Dana");
  await page.getByLabel("Email").fill("dana@example.com");
  await page.getByLabel("Business").fill("Yoji Bistro");

  // A query-only navigation: same route, so the form stays mounted.
  await page.getByRole("contentinfo").getByRole("link", { name: "Request a backtest" }).click();
  await expect(page).toHaveURL(/\/start-a-project\/intake\?interest=pantry-backtest$/);
  await expect(
    page.getByRole("heading", { level: 1, name: "Request a free forecast backtest" }),
  ).toBeVisible();

  await expect(projectType).toHaveValue("pantry-backtest");
  await expect(page.getByRole("button", { name: "Request the backtest" })).toBeVisible();
  // What was already typed survives the switch.
  await expect(page.getByLabel("Name")).toHaveValue("Dana");
  await expect(page.getByLabel("Tell us about your restaurant and POS")).toBeVisible();
});

test("an unknown project type falls back to the default", async ({ page }) => {
  await page.goto("/start-a-project/intake?interest=not-a-real-option");
  await expect(
    page.getByRole("heading", { level: 1, name: "Send project details" }),
  ).toBeVisible();
  await expect(page.getByLabel("What kind of project is this?")).toHaveValue("");
});

test("contact form validates, then reaches its success state", async ({ page }) => {
  await page.goto("/contact");

  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByText("Please share your name.")).toBeVisible();
  await expect(page.getByLabel("Name")).toHaveAttribute("aria-invalid", "true");

  await page.getByLabel("Name").fill("Dana");
  await page.getByLabel("Email").fill("dana@example.com");
  await page.getByLabel("Subject").fill("Receiving log");
  await page.getByLabel("Message").fill("We track deliveries on a clipboard today.");
  await page.getByRole("button", { name: "Send message" }).click();

  await expect(page.getByRole("heading", { name: "Message sent" })).toBeVisible();
});

test("api routes reject bot-fast submissions and never 500 without keys", async ({ request }) => {
  const tooFast = await request.post("/api/contact", {
    data: {
      name: "Dana",
      email: "dana@example.com",
      subject: "Hi",
      message: "Hello",
      company_website: "",
      startedAt: Date.now(),
      turnstileToken: null,
    },
  });
  expect(tooFast.status()).toBe(400);

  const honeypot = await request.post("/api/intake", {
    data: {
      name: "Bot",
      email: "bot@example.com",
      business: "Spam",
      projectNeeds: "Buy now",
      company_website: "http://spam.example",
      startedAt: Date.now() - 10_000,
      turnstileToken: null,
    },
  });
  // Honeypot trips return a quiet 200 so bots don't learn what failed.
  expect(honeypot.status()).toBe(200);

  const invalid = await request.post("/api/contact", {
    data: {
      name: "",
      email: "not-an-email",
      subject: "Hi",
      message: "Hello",
      company_website: "",
      startedAt: Date.now() - 10_000,
      turnstileToken: null,
    },
  });
  expect(invalid.status()).toBe(422);
  const body = await invalid.json();
  expect(body.fieldErrors).toMatchObject({ name: expect.any(String), email: expect.any(String) });

  const unconfigured = await request.post("/api/contact", {
    data: {
      name: "Dana",
      email: "dana@example.com",
      subject: "Hi",
      message: "Hello there",
      company_website: "",
      startedAt: Date.now() - 10_000,
      turnstileToken: null,
    },
  });
  // No RESEND_API_KEY in CI → explicit 503 with a mailto fallback, not a crash.
  expect([200, 503]).toContain(unconfigured.status());
});
