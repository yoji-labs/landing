import { expect, test } from "@playwright/test";

test("legacy demo routes redirect to the new IA", async ({ request }) => {
  const demos = await request.get("/demos", { maxRedirects: 0 });
  expect(demos.status()).toBe(308);
  expect(demos.headers().location).toBe("/work");

  const kitchen = await request.get("/demos/kitchen-inventory", { maxRedirects: 0 });
  expect(kitchen.status()).toBe(308);
  expect(kitchen.headers().location).toBe("/pantry");

  const concept = await request.get("/demos/operations-dashboard", { maxRedirects: 0 });
  expect(concept.status()).toBe(308);
  expect(concept.headers().location).toBe("/work");
});

test("work page features Drop Your Pantry and has no concept cards or internal notes", async ({ page }) => {
  await page.goto("/work");
  await expect(page.getByRole("heading", { level: 1, name: "What we’ve built." })).toBeVisible();
  await expect(page.getByRole("link", { name: "Explore Drop Your Pantry" })).toHaveAttribute("href", "/pantry");
  await expect(page.getByText(/Concept|can be connected to this card later|Yoji Pantry|Kitchen Inventory/)).toHaveCount(0);
});

test("each page declares its own canonical URL", async ({ page }) => {
  const canonicalFor = async (path: string) => {
    await page.goto(path);
    return page.locator('link[rel="canonical"]').getAttribute("href");
  };

  const home = await canonicalFor("/");
  const pantry = await canonicalFor("/pantry");
  const work = await canonicalFor("/work");
  const contact = await canonicalFor("/contact");

  expect(pantry).toMatch(/\/pantry$/);
  expect(work).toMatch(/\/work$/);
  expect(contact).toMatch(/\/contact$/);
  expect(new Set([home, pantry, work, contact]).size).toBe(4);
  await expect(page).toHaveTitle(/Contact \| YojiLabs/);
});

test("robots and sitemap are production-aware", async ({ request }) => {
  const robots = await (await request.get("/robots.txt")).text();
  // Local/preview builds must not be indexable.
  expect(robots).toContain("Disallow: /");

  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain("/pantry");
  expect(sitemap).toContain("/work");
  expect(sitemap).not.toContain("/demos");
  // Legal pages stay out until the drafts are reviewed.
  expect(sitemap).not.toContain("/privacy");
  expect(sitemap).not.toContain("/terms");
});

test("structured data is emitted on the home and product pages", async ({ page }) => {
  const typesOn = async (path: string) => {
    await page.goto(path);
    const scripts = await page.locator('script[type="application/ld+json"]').allTextContents();
    return scripts.map((json) => JSON.parse(json)["@type"]);
  };

  expect(await typesOn("/")).toEqual(expect.arrayContaining(["Organization", "WebSite", "ItemList"]));
  expect(await typesOn("/pantry")).toEqual(expect.arrayContaining(["SoftwareApplication"]));
});

test("privacy and terms are dated drafts marked pending review", async ({ page }) => {
  for (const [path, title] of [
    ["/privacy", "Privacy Policy"],
    ["/terms", "Terms of Service"],
  ] as const) {
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1, name: title })).toBeVisible();
    await expect(page.getByTestId("legal-draft-banner")).toContainText("Draft — pending review");
    await expect(page.getByText(/Last updated: November 30, 2026/)).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  }
});
