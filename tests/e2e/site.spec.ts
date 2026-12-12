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

test("privacy and terms routes name the legal entity", async ({ page }) => {
  await page.goto("/privacy");
  await expect(page.getByRole("heading", { level: 1, name: "Privacy policy" })).toBeVisible();
  await expect(page.getByText("Yoji Labs LLC, a North Carolina limited liability company")).toBeVisible();

  await page.goto("/terms");
  await expect(page.getByRole("heading", { level: 1, name: "Terms of use" })).toBeVisible();
  await expect(page.getByText("North Carolina law governs these terms")).toBeVisible();
});

const footerColumns = {
  Studio: [
    ["Work", "/#work"],
    ["About", "/#about"],
    ["Start a project", "/start-a-project"],
  ],
  Pantry: [
    ["Overview", "/pantry"],
    ["Request a backtest", "/start-a-project/intake?interest=pantry-backtest"],
    ["Open the app", "https://pantry.yojilabs.com"],
  ],
  Contact: [["hello@yojilabs.com", "mailto:hello@yojilabs.com"]],
} as const;

for (const route of ["/", "/pantry", "/contact"]) {
  test(`footer on ${route} has the lockup, three columns and the legal row`, async ({ page }) => {
    await page.goto(route);
    const footer = page.getByRole("contentinfo");

    await expect(footer.locator(".brand-wordmark")).toHaveText("YOJI LABS");
    await expect(footer.getByText("Operations software for small businesses.")).toBeVisible();

    await expect(footer.getByRole("heading")).toHaveText(Object.keys(footerColumns));
    for (const links of Object.values(footerColumns)) {
      for (const [name, href] of links) {
        await expect(footer.getByRole("link", { name, exact: true })).toHaveAttribute("href", href);
      }
    }

    await expect(footer.getByText("\u00a9 2026 YojiLabs")).toBeVisible();
    await expect(footer.getByRole("link", { name: "Privacy" })).toHaveAttribute("href", "/privacy");
    await expect(footer.getByRole("link", { name: "Terms" })).toHaveAttribute("href", "/terms");
    // Nine links and no more: the old Services column is gone.
    await expect(footer.getByRole("link")).toHaveCount(9);
    await expect(footer.getByText("Services")).toHaveCount(0);
  });
}

test.describe("footer on a phone", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("columns stack in one line down the page", async ({ page }) => {
    await page.goto("/");
    const boxes = await page
      .getByRole("contentinfo")
      .getByRole("heading")
      .evaluateAll((headings) => headings.map((heading) => heading.getBoundingClientRect()));

    expect(boxes).toHaveLength(3);
    expect(new Set(boxes.map((box) => Math.round(box.left))).size).toBe(1);
    expect(boxes[0].top).toBeLessThan(boxes[1].top);
    expect(boxes[1].top).toBeLessThan(boxes[2].top);
  });
});

test("the wordmark is set in Satoshi, uppercase and widely tracked", async ({ page }) => {
  await page.goto("/");
  const wordmark = page.getByRole("banner").locator(".brand-wordmark");

  await expect(wordmark).toHaveText("YOJI LABS");
  await expect(wordmark).toHaveCSS("text-transform", "uppercase");
  await expect(wordmark).toHaveCSS("font-family", /^satoshi/i);
  const tracking = await wordmark.evaluate(
    (element) =>
      parseFloat(getComputedStyle(element).letterSpacing) /
      parseFloat(getComputedStyle(element).fontSize),
  );
  expect(tracking).toBeCloseTo(0.42, 2);
  expect(await page.evaluate(() => document.fonts.check('500 18px "satoshi"'))).toBe(true);

  await page.goto("/pantry");
  const product = page.getByRole("banner").locator(".brand-product");
  await expect(product).toHaveText("Pantry");
  await expect(product).toHaveCSS("font-family", /instrument/i);
});
