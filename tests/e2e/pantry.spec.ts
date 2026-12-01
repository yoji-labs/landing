import { expect, test } from "@playwright/test";

test("pantry page tells the story in order and leads with the backtest offer", async ({ page }) => {
  await page.goto("/pantry");

  await expect(page.getByRole("heading", { level: 1, name: "Order what you’ll actually sell." })).toBeVisible();
  await expect(page.getByRole("link", { name: "Get a free forecast backtest" }).first()).toHaveAttribute(
    "href",
    "/pantry/backtest",
  );
  await expect(page.getByTestId("pantry-ticket")).toContainText("Illustrative");

  const headings = await page.getByRole("heading", { level: 2 }).allTextContents();
  const order = [
    "Ordering on gut feel costs you twice.",
    "From sales history to a sent order, in four steps.",
    "Pilot targets, measured on your own numbers.",
    "What’s in the product.",
    "Works with the tools you already have.",
    "Free forecast backtest on your own POS history.",
    "Frequently asked.",
  ];
  const positions = order.map((title) => headings.indexOf(title));
  expect(positions.every((position) => position >= 0)).toBe(true);
  expect([...positions].sort((a, b) => a - b)).toEqual(positions);
});

test("outcome numbers are labelled as targets, and placeholders are visibly TODO", async ({ page }) => {
  await page.goto("/pantry");
  const outcomes = page.getByTestId("pantry-outcome");
  await expect(outcomes).toHaveCount(3);
  for (const outcome of await outcomes.all()) {
    await expect(outcome).toContainText("Pilot target");
  }
  await expect(page.getByText(/not results from existing customers/)).toBeVisible();
  await expect(page.getByTestId("testimonial-slot")).toContainText("TODO");
});

test("integrations do not claim direct distributor ordering", async ({ page }) => {
  await page.goto("/pantry");
  await expect(page.getByText(/Sysco|US Foods/)).toHaveCount(0);
  await expect(page.getByText("Not supported")).toBeVisible();
  await expect(page.getByText("In progress")).toBeVisible();
});

test("FAQ answers expand", async ({ page }) => {
  await page.goto("/pantry");
  const question = page.getByText("Which POS systems do you work with?");
  await question.click();
  await expect(page.getByText(/A direct Square connection is in development/)).toBeVisible();
});

test("how it works page walks through all four steps", async ({ page }) => {
  await page.goto("/pantry/how-it-works");
  await expect(page.getByRole("heading", { level: 1, name: "From sales history to a sent order." })).toBeVisible();
  for (const step of ["Forecast", "Par", "Suggested order", "Cost and variance"]) {
    await expect(page.getByRole("heading", { level: 2, name: new RegExp(`^${step}`) })).toBeVisible();
  }
});

test("backtest request form submits with the pilot interest", async ({ page }) => {
  await page.goto("/pantry/backtest");
  await expect(page.getByLabel("What kind of project is this?")).toHaveCount(0);

  await page.getByLabel("Name", { exact: true }).fill("Dana");
  await page.getByLabel("Email").fill("dana@example.com");
  await page.getByLabel("Restaurant name and number of locations").fill("Yoji Bistro, 2 locations");
  await page
    .getByLabel("Which POS do you use, and how much sales history can you export?")
    .fill("Toast, about 14 months of item-level sales.");
  await page.getByRole("button", { name: "Request my backtest" }).click();

  await expect(page.getByText("Backtest request received")).toBeVisible();
});

test("each product step shows a real screenshot that loads", async ({ page }) => {
  await page.goto("/pantry");
  const shots = page.locator("#how-it-works").getByTestId("product-screenshot");
  await expect(shots).toHaveCount(4);
  for (const shot of await shots.all()) {
    await expect(shot).toContainText("Sample data");
    const img = shot.getByRole("img");
    await img.scrollIntoViewIfNeeded();
    await expect.poll(() => img.evaluate((node) => (node as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  }
});
