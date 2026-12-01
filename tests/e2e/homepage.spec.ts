import { expect, test } from "@playwright/test";

test("home leads with the brand, then features Drop Your Pantry", async ({ page }) => {
  await page.goto("/");

  await expect(
    page.getByRole("heading", { level: 1, name: "Software for the work behind the counter." }),
  ).toBeVisible();

  const feature = page.locator("#drop-your-pantry");
  await expect(feature.getByRole("heading", { name: "Order what you’ll actually sell." })).toBeVisible();
  await expect(feature.getByRole("link", { name: "Explore Drop Your Pantry" })).toHaveAttribute("href", "/pantry");
  await expect(feature.getByRole("link", { name: "Get a free forecast backtest" })).toHaveAttribute(
    "href",
    "/pantry/backtest",
  );

  await expect(page.getByRole("heading", { name: "We also build custom software." })).toBeVisible();
  await expect(page.locator("#custom-software").getByTestId("service-card")).toHaveCount(4);
  await expect(page.getByRole("heading", { name: "Small team, short loops, software you own." })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Tell us what’s slowing your team down." })).toBeVisible();
});

test("featured product shows a real screenshot captioned as sample data", async ({ page }) => {
  await page.goto("/");
  const shot = page.locator("#drop-your-pantry").getByTestId("product-screenshot");
  await expect(shot).toHaveCount(1);
  await expect(shot.getByRole("img", { name: /inventory watchlist/ })).toBeVisible();
  await expect(shot).toContainText("Sample data");
  await expect(page.getByTestId("product-preview-surface")).toHaveCount(0);
});

test("product name is consistent across the site", async ({ page }) => {
  for (const path of ["/", "/pantry", "/work"]) {
    await page.goto(path);
    await expect(page.getByText(/Yoji Pantry|Kitchen Inventory|Pantry inventory control/)).toHaveCount(0);
  }
});

test("primary navigation points at the new routes", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Primary" });
  await expect(nav.getByRole("link", { name: "Drop Your Pantry" })).toHaveAttribute("href", "/pantry");
  await expect(nav.getByRole("link", { name: "Work", exact: true })).toHaveAttribute("href", "/work");
  await expect(nav.getByRole("link", { name: "Contact" })).toHaveAttribute("href", "/contact");
  await expect(page.getByRole("link", { name: "Start a project" }).first()).toHaveAttribute("href", "/contact");
});

test("section rail stays out of the content column at 1440 and appears on wide screens", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const rail = page.getByRole("navigation", { name: "Homepage sections" });
  await expect(rail).toBeHidden();

  await page.setViewportSize({ width: 1720, height: 1000 });
  await expect(rail).toBeVisible();
  const railBox = await rail.boundingBox();
  const headingBox = await page.getByRole("heading", { level: 1 }).boundingBox();
  expect(railBox).not.toBeNull();
  expect(headingBox).not.toBeNull();
  if (!railBox || !headingBox) {
    return;
  }
  expect(railBox.x + railBox.width).toBeLessThan(headingBox.x);
  await expect(rail.getByRole("link", { name: /Product/ })).toHaveAttribute("href", "#drop-your-pantry");
});

test("pages do not scroll horizontally on a phone", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const path of ["/", "/pantry", "/work", "/pantry/how-it-works", "/pantry/backtest", "/privacy"]) {
    await page.goto(path);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, path).toBeLessThanOrEqual(0);
  }
});

test("general contact form reaches mocked success state", async ({ page }) => {
  await page.goto("/contact");

  await page.getByLabel("Name").fill("Dana");
  await page.getByLabel("Email").fill("dana@example.com");
  await page.getByLabel("Subject").fill("New workflow request");
  await page.getByLabel("Message").fill("We need help tightening our inventory and reporting flow.");
  await page.getByRole("button", { name: "Send Message" }).click();

  await expect(page.getByText("Sent — check your inbox")).toBeVisible();
  await expect(page.getByRole("button", { name: "Send another message" })).toBeVisible();
  await expect(page.getByText(/Local preview: your message was captured/)).toBeVisible();
});

test("contact page contains the unified form", async ({ page }) => {
  await page.goto("/contact");
  const contactSection = page.getByTestId("contact-section");

  await expect(page.getByRole("heading", { name: "Start the conversation." })).toBeVisible();
  await expect(contactSection.getByRole("link", { name: "hello@yojilabs.com" })).toBeVisible();
  await expect(contactSection.getByText("We typically reply within 1–2 business days.")).toBeVisible();
  await expect(contactSection.getByLabel("Name")).toBeVisible();
  await expect(contactSection.getByLabel("Message")).toBeVisible();
  await expect(contactSection.getByRole("button", { name: "Send Message" })).toBeVisible();
});

test("shared site lockups use the canonical YojiLabs symbol asset", async ({ page }) => {
  const countCanonicalSymbols = () =>
    page.locator("img").evaluateAll((nodes) =>
      nodes.filter((node) => (node.getAttribute("src") ?? "").includes("yojilabs-symbol-canonical")).length,
    );

  await page.goto("/contact");
  // Header and footer lockups.
  await expect.poll(countCanonicalSymbols).toBe(2);
});
