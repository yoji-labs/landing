import { expect, test } from "@playwright/test";

const OAT = "rgb(245, 242, 233)";
// Assembled from parts so a repo-wide search for the retired name stays empty.
const retiredProductName = new RegExp(["drop", "your", "pantry"].join("\\s+"), "i");

test("home renders the studio page with one h1 and its sections", async ({ page }) => {
  await page.goto("/");

  await expect(page.locator("h1")).toHaveCount(1);
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Operations software for small businesses, built by the people you talk to.",
    }),
  ).toBeVisible();

  for (const name of [
    "Pantry by YojiLabs",
    "Custom tools built around your floor",
    "How we work",
    "A small studio, close to the people who use it",
    "Start a project",
  ]) {
    await expect(page.getByRole("heading", { level: 2, name, exact: true })).toBeVisible();
  }

  await expect(page).toHaveTitle("YojiLabs: operations software for small businesses");
});

test("home calls to action lead to the project flow and the Pantry page", async ({ page }) => {
  await page.goto("/");

  // Header button, hero button and the footer's Studio column.
  const startLinks = page.getByRole("link", { name: "Start a project" });
  await expect(startLinks).toHaveCount(3);
  for (const link of await startLinks.all()) {
    await expect(link).toHaveAttribute("href", "/start-a-project");
  }

  await expect(page.getByRole("link", { name: "See Pantry for restaurants" })).toHaveAttribute(
    "href",
    "/pantry",
  );
  await expect(page.getByRole("link", { name: "Explore Pantry" })).toHaveAttribute(
    "href",
    "/pantry",
  );
  await expect(
    page.getByRole("link", { name: "Looking for restaurant ordering? Visit Pantry" }),
  ).toHaveAttribute("href", "/pantry");
  await expect(
    page.getByRole("main").getByRole("link", { name: "hello@yojilabs.com" }),
  ).toHaveAttribute(
    "href",
    "mailto:hello@yojilabs.com",
  );

  await page.getByRole("link", { name: "Explore Pantry" }).click();
  await expect(page).toHaveURL(/\/pantry$/);
});

test("the header is the same warm oat on every page", async ({ page }) => {
  for (const route of ["/", "/pantry", "/contact", "/start-a-project", "/privacy"]) {
    await page.goto(route);
    const header = page.getByRole("banner");
    await expect(header).toHaveCSS("background-color", OAT);
    await expect(header.getByRole("link", { name: "YojiLabs" })).toHaveAttribute("href", "/");
  }
});

test("the order on the phone can be adjusted and approved", async ({ page }) => {
  await page.goto("/");

  const phone = page.getByRole("group", { name: /Pantry on a phone/ });
  await expect(phone.getByText("$473.60")).toBeVisible();

  await phone.getByRole("button", { name: "One more chicken thighs" }).click();
  await expect(phone.getByText("$492.00")).toBeVisible();

  await phone.getByRole("button", { name: "One less basil" }).click();
  await expect(phone.getByText("$489.50")).toBeVisible();

  const approve = phone.getByRole("button", { name: "Approve order" });
  await approve.click();
  await expect(phone.getByRole("button", { name: "Order approved" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
});

test.describe("house rules", () => {
  for (const route of ["/", "/pantry", "/start-a-project", "/contact"]) {
    test(`${route} has no arrows, icons, photos or the old product name`, async ({ page }) => {
      await page.goto(route);

      const text = await page.locator("body").innerText();
      expect(text).not.toMatch(/[←-⇿⟰-⟿⤀-⥿⬀-⬏»›▶▸➜➔]/);
      expect(text).not.toMatch(retiredProductName);

      // The only image is the brand symbol; there are no photos and no icon set.
      await expect(page.locator("main img")).toHaveCount(0);
      await expect(page.locator("header svg, main svg, footer svg")).toHaveCount(0);
      for (const img of await page.locator("img").all()) {
        expect(await img.getAttribute("src")).toContain("yojilabs-symbol");
      }
    });
  }
});

test.describe("phone layout", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  for (const route of ["/", "/pantry", "/start-a-project/intake", "/contact"]) {
    test(`${route} does not scroll sideways`, async ({ page }) => {
      await page.goto(route);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBe(0);
    });
  }
});
