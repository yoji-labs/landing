import { expect, test } from "@playwright/test";

test("robots and sitemap are production-aware", async ({ request }) => {
  const robots = await (await request.get("/robots.txt")).text();
  // Local/preview builds must not be indexable.
  expect(robots).toContain("Disallow: /");

  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain("/pantry");
  expect(sitemap).toContain("/start-a-project");
  expect(sitemap).toContain("/contact");
  expect(sitemap).not.toContain("/demos");
  expect(sitemap).not.toContain("/privacy");
  expect(sitemap).not.toContain("/terms");
});

test("retired demo routes redirect to the Pantry page", async ({ request }) => {
  for (const path of ["/demos", "/demos/kitchen-inventory"]) {
    const response = await request.get(path, { maxRedirects: 0 });
    expect(response.status()).toBe(308);
    expect(response.headers().location).toBe("/pantry");
  }
});

test("organization data describes the studio and its product", async ({ page }) => {
  await page.goto("/");
  const scripts = await page.locator('script[type="application/ld+json"]').allTextContents();
  const entries = scripts.map((json) => JSON.parse(json));
  expect(entries.map((entry) => entry["@type"])).toEqual(
    expect.arrayContaining(["Organization", "WebSite"]),
  );

  const organization = entries.find((entry) => entry["@type"] === "Organization");
  expect(organization.name).toBe("YojiLabs");
  expect(organization.description).toContain("small software studio");
  expect(organization.description).toContain("Pantry");
  expect(organization.brand.name).toBe("Pantry by YojiLabs");
});

test("llms.txt describes the studio and Pantry", async ({ request }) => {
  const text = await (await request.get("/llms.txt")).text();
  expect(text).toContain("YojiLabs is a small software studio");
  expect(text).toContain("https://yojilabs.com/pantry");
  expect(text).not.toContain("/demos");
});

test("the social card renders", async ({ request }) => {
  const response = await request.get("/opengraph-image");
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("image/png");
});

test("privacy and terms placeholder routes render", async ({ page }) => {
  await page.goto("/privacy");
  await expect(
    page.getByRole("heading", { level: 1, name: "Privacy details are being finalized." }),
  ).toBeVisible();

  await page.goto("/terms");
  await expect(
    page.getByRole("heading", { level: 1, name: "Terms are being prepared." }),
  ).toBeVisible();
});

test("footer links reach contact and the legal pages", async ({ page }) => {
  await page.goto("/");
  const footer = page.getByRole("contentinfo");
  await expect(footer.getByRole("link", { name: "Contact" })).toHaveAttribute("href", "/contact");
  await expect(footer.getByRole("link", { name: "Privacy" })).toHaveAttribute("href", "/privacy");
  await expect(footer.getByRole("link", { name: "Terms" })).toHaveAttribute("href", "/terms");
});
