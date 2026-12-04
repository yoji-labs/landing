import { expect, test } from "@playwright/test";

const DEFINITION =
  "Pantry is forecasting and ordering software for independent restaurants with one to five locations. It reads your POS sales, forecasts what each dish will sell, and drafts supplier orders for a manager to approve.";

test("pantry page renders its copy with one h1", async ({ page }) => {
  await page.goto("/pantry");

  await expect(page.locator("h1")).toHaveCount(1);
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Forecast demand. Approve the order. Get back to service.",
    }),
  ).toBeVisible();
  await expect(page.getByText(DEFINITION)).toBeVisible();

  for (const name of [
    "Forecast demand per menu item",
    "Par levels that follow the forecast",
    "Supplier orders drafted for your review",
    "Weekly food cost and variance, clearly explained",
    "Built for the loop you actually need",
    "Request a free forecast backtest",
  ]) {
    await expect(page.getByRole("heading", { level: 2, name, exact: true })).toBeVisible();
  }
});

test("pantry copy is in the server response, not added by script", async ({ request }) => {
  const html = await (await request.get("/pantry")).text();

  expect(html).toContain("Forecast demand. Approve the order. Get back to service.");
  expect(html).toContain(DEFINITION);
  expect(html).toContain("Supplier orders drafted for your review");
  expect(html).toContain("Roma tomatoes");
});

test("pantry has its own title, description and structured data", async ({ page }) => {
  await page.goto("/pantry");

  await expect(page).toHaveTitle(
    "Pantry by YojiLabs: forecasting and ordering software for independent restaurants",
  );
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", DEFINITION);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/pantry$/);

  const scripts = await page.locator('script[type="application/ld+json"]').allTextContents();
  const entries = scripts.map((json) => JSON.parse(json));
  const types = entries.map((entry) => entry["@type"]);
  expect(types).toEqual(
    expect.arrayContaining(["Organization", "WebSite", "SoftwareApplication", "BreadcrumbList"]),
  );

  const software = entries.find((entry) => entry["@type"] === "SoftwareApplication");
  expect(software.name).toBe("Pantry");
  expect(software.description).toBe(DEFINITION);
  expect(software.publisher["@id"]).toContain("#organization");
});

test("pantry calls to action go to the backtest request and the app", async ({ page }) => {
  await page.goto("/pantry");

  const backtestLinks = page.getByRole("link", { name: "Request a free forecast backtest" });
  await expect(backtestLinks).toHaveCount(2);
  for (const link of await backtestLinks.all()) {
    await expect(link).toHaveAttribute("href", "/start-a-project/intake?interest=pantry-backtest");
  }

  // Header, hero, backtest band and the footer's Pantry column.
  const appLinks = page.getByRole("link", { name: "Open the app" });
  await expect(appLinks).toHaveCount(4);
  for (const link of await appLinks.all()) {
    await expect(link).toHaveAttribute("href", /^https:\/\/pantry\.yojilabs\.com\/?$/);
  }

  await expect(
    page.getByRole("banner").getByRole("link", { name: "Request a backtest" }),
  ).toHaveAttribute("href", "#backtest");
  await expect(
    page.getByRole("banner").getByRole("link", { name: "YojiLabs", exact: true }),
  ).toHaveAttribute("href", "/");
});

test("scroll motion plays once as a block enters the viewport", async ({ page }) => {
  await page.goto("/pantry");

  const sheet = page.locator(".loop-rows .sheet").first();
  const opacity = () => sheet.evaluate((element) => Number(getComputedStyle(element).opacity));
  // Below the fold it waits, effectively invisible, until it is scrolled to.
  expect(await opacity()).toBeLessThan(0.01);

  await sheet.scrollIntoViewIfNeeded();
  await expect(sheet).toHaveCSS("opacity", "1");

  // Once shown it stays shown, however the page is scrolled afterwards.
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(400);
  await expect(sheet).toHaveCSS("opacity", "1");

  const thread = page.locator(".loop-rows .line.is-thread");
  await expect(thread).toHaveCSS("background-color", "rgb(252, 242, 218)");
});

test.describe("with reduced motion", () => {
  test.use({ contextOptions: { reducedMotion: "reduce" } });

  for (const route of ["/", "/pantry"]) {
    test(`${route} shows everything static`, async ({ page }) => {
      await page.goto(route);

      const states = await page.locator("[data-motion]").evaluateAll((elements) =>
        elements.map((element) => {
          const style = getComputedStyle(element);

          return {
            kind: element.getAttribute("data-motion"),
            opacity: style.opacity,
            transform: style.transform,
            background: style.backgroundColor,
          };
        }),
      );

      expect(states.length).toBeGreaterThanOrEqual(3);
      for (const state of states) {
        expect(state.opacity).toBe("1");
        if (state.kind === "rise" || state.kind === "grow") {
          expect(state.transform).toBe("none");
        }
        if (state.kind === "thread") {
          expect(state.background).toBe("rgb(252, 242, 218)");
        }
      }
    });
  }
});
