import { expect, test, type Page } from "@playwright/test";

const HOME_H1 = "Operations software for small businesses, built by the people you talk to.";
const SESSION_FLAG = "yojilabs:intro-seen";

interface IntroLog {
  states: Array<{ state: string | null; at: number }>;
  animations: Array<{ name: string; endsAt: number; iterations: number }>;
}

/** Records every state the overlay passes through, and its animations as it starts. */
async function recordIntro(page: Page) {
  await page.addInitScript(() => {
    const log: IntroLog = { states: [], animations: [] };
    (window as unknown as { __intro: IntroLog }).__intro = log;

    new MutationObserver((records) => {
      for (const record of records) {
        const target = record.target as HTMLElement;
        if (target.id !== "yojilabs-intro") continue;

        const state = target.getAttribute("data-state");
        log.states.push({ state, at: performance.now() });
        if (state === "play") {
          log.animations = target.getAnimations({ subtree: true }).map((animation) => {
            const timing = animation.effect!.getComputedTiming();

            return {
              name: (animation as CSSAnimation).animationName,
              endsAt: Number(timing.endTime),
              iterations: Number(timing.iterations),
            };
          });
        }
      }
    }).observe(document, { subtree: true, attributes: true, attributeFilter: ["data-state"] });
  });
}

const introLog = (page: Page) =>
  page.evaluate(() => (window as unknown as { __intro: IntroLog }).__intro);

test("the first load of a session plays the brand entrance once and is gone by 1.4s", async ({
  page,
}) => {
  await recordIntro(page);
  await page.goto("/");

  const overlay = page.locator("#yojilabs-intro");
  // The fade hides it a moment before the script marks it done.
  await expect(overlay).toHaveAttribute("data-state", "done");
  await expect(overlay).toBeHidden();
  await expect(overlay).toHaveCSS("pointer-events", "none");
  await expect(page.getByRole("heading", { level: 1, name: HOME_H1 })).toBeVisible();

  const log = await introLog(page);
  const states = log.states.map((entry) => entry.state);
  expect(states[0]).toBe("play");
  expect(states.at(-1)).toBe("done");
  expect(states.filter((state) => state === "play")).toHaveLength(1);

  // Mark, wordmark and the overlay's own fade: each runs once and is over by 1.4s.
  expect(log.animations.map((animation) => animation.name).sort()).toEqual(
    expect.arrayContaining([
      expect.stringContaining("mark-enter"),
      expect.stringContaining("overlay-leave"),
      expect.stringContaining("wordmark-enter"),
    ]),
  );
  // It stays up long enough to register: about a second from start to hidden.
  const shownFor = log.states.at(-1)!.at - log.states[0].at;
  expect(shownFor).toBeGreaterThanOrEqual(1000);

  for (const animation of log.animations) {
    expect(animation.iterations).toBe(1);
    expect(animation.endsAt).toBeLessThanOrEqual(1400);
  }

  expect(await page.evaluate((key) => sessionStorage.getItem(key), SESSION_FLAG)).toBe("1");
});

test("later loads and client-side navigation in the same session skip it", async ({ page }) => {
  await recordIntro(page);
  await page.goto("/");
  await expect(page.locator("#yojilabs-intro")).toBeHidden();
  expect((await introLog(page)).states[0]?.state).toBe("play");

  // A full page load in the same tab.
  await page.goto("/pantry");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await page.waitForTimeout(300);
  expect((await introLog(page)).states).toEqual([]);

  // A client-side route change.
  await page.getByRole("banner").getByRole("link", { name: "YojiLabs", exact: true }).click();
  await expect(page.getByRole("heading", { level: 1, name: HOME_H1 })).toBeVisible();
  await page.waitForTimeout(300);
  expect((await introLog(page)).states).toEqual([]);
  await expect(page.locator("#yojilabs-intro")).toBeHidden();

  await page.reload();
  await page.waitForTimeout(300);
  expect((await introLog(page)).states).toEqual([]);
});

test("the page under the overlay is server-rendered and the overlay starts hidden", async ({
  request,
}) => {
  const html = await (await request.get("/")).text();

  expect(html).toContain(HOME_H1);
  expect(html).toContain('id="yojilabs-intro"');
  expect(html).not.toMatch(/id="yojilabs-intro"[^>]*data-state/);
});

test.describe("with reduced motion", () => {
  test.use({ contextOptions: { reducedMotion: "reduce" } });

  test("the entrance never plays", async ({ page }) => {
    await recordIntro(page);

    for (const route of ["/", "/pantry"]) {
      await page.goto(route);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      await page.waitForTimeout(300);
      expect((await introLog(page)).states).toEqual([]);
      await expect(page.locator("#yojilabs-intro")).toBeHidden();
    }
  });
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("nothing covers the content", async ({ page }) => {
    await page.goto("/");

    await expect(page.locator("#yojilabs-intro")).toBeHidden();
    await expect(page.getByRole("heading", { level: 1, name: HOME_H1 })).toBeVisible();
  });
});
