import { expect, test, type Page } from "@playwright/test";

// The featured projects, first and in this order, each with its own promo video.
const featured = [
  { id: "antopic", title: "Antopic" },
  { id: "sona", title: "Sona" },
  { id: "grasshopper", title: "grasshopper" },
  { id: "magic-envelope", title: "Magic Envelope" },
  { id: "quickeys", title: "Quickeys" },
];
const ids = featured.map((project) => project.id);

const promo = (page: Page) => page.locator("video[data-promo]");

// Locally, `next start` resizes every screenshot on first request, one after another, and those
// requests hold the browser's connections long enough to starve the video. On Vercel they come
// from the CDN, so only local runs skip them.
test.beforeEach(async ({ page }) => {
  if (process.env.E2E_BASE_URL) return;
  await page.route("**/_next/image**", (route) => route.fulfill({ status: 204 }));
});

test("the five featured projects come first, in order", async ({ page }) => {
  await page.goto("/projects");
  const order = await page.locator("[data-flip]").evaluateAll((cells) => cells.map((cell) => cell.getAttribute("data-flip")));
  expect(order.slice(0, ids.length)).toEqual(ids);

  await page.goto("/contact");
  const work = await page
    .locator('a[href^="/projects/"]')
    .evaluateAll((links) => [...new Set(links.map((link) => link.getAttribute("href")))]);
  expect(work.slice(0, ids.length)).toEqual(ids.map((id) => `/projects/${id}`));
});

test("no promo video is requested until a project opens", async ({ page }) => {
  const requested: string[] = [];
  page.on("request", (request) => {
    if (request.url().includes("/videos/")) requested.push(request.url());
  });
  await page.goto("/");
  await page.goto("/projects");
  await expect(page.locator('[data-flip="antopic"]')).toBeVisible();
  await page.waitForTimeout(2_000);
  await expect(promo(page)).toHaveCount(0);
  expect(requested).toEqual([]);
});

for (const project of featured) {
  test(`${project.title}: opening it plays its muted, looping promo`, async ({ page }) => {
    await page.goto("/projects");
    await page.locator(`[data-flip="${project.id}"] a[href="/projects/${project.id}"]`).click();
    await expect(page).toHaveURL(new RegExp(`/projects/${project.id}$`));

    const video = promo(page);
    await expect(video).toHaveCount(1);
    await expect(video).toBeVisible();
    await expect(video).toHaveAttribute("poster", `/videos/${project.id}/poster.webp`);
    await expect(video).toHaveAttribute("playsinline", "");
    await expect(video).toHaveAttribute("preload", "none");

    // Loads, plays and moves forward
    await expect.poll(() => video.evaluate((el: HTMLVideoElement) => el.readyState), { timeout: 20_000 }).toBeGreaterThanOrEqual(2);
    const state = await video.evaluate((el: HTMLVideoElement) => ({
      muted: el.muted,
      loop: el.loop,
      duration: el.duration,
      src: el.currentSrc,
    }));
    expect(state.muted).toBe(true);
    expect(state.loop).toBe(true);
    expect(state.duration).toBeGreaterThan(5);
    expect(state.duration).toBeLessThan(30);
    expect(state.src).toMatch(new RegExp(`/videos/${project.id}/promo\\.(webm|mp4)$`));

    const t0 = await video.evaluate((el: HTMLVideoElement) => el.currentTime);
    await expect
      .poll(() => video.evaluate((el: HTMLVideoElement, start) => !el.paused && el.currentTime > start + 0.5, t0), { timeout: 10_000 })
      .toBe(true);

    // Loops: from just before the end it wraps back to the start and keeps playing
    await video.evaluate((el: HTMLVideoElement) => {
      el.currentTime = el.duration - 0.4;
    });
    await expect
      .poll(() => video.evaluate((el: HTMLVideoElement) => !el.paused && el.currentTime < 1.5), { timeout: 10_000 })
      .toBe(true);
  });
}

test("a project URL opens with its promo playing", async ({ page }) => {
  await page.goto(`/projects/${ids[0]}`);
  const video = promo(page);
  await expect
    .poll(() => video.evaluate((el: HTMLVideoElement) => !el.paused && el.currentTime > 0.3), { timeout: 15_000 })
    .toBe(true);
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("shows the poster instead of the video", async ({ page }) => {
    await page.goto("/projects");
    await page.locator(`[data-flip="${ids[1]}"] a[href="/projects/${ids[1]}"]`).click();
    const poster = page.locator("img[data-promo-poster]");
    await expect(poster).toBeVisible();
    await expect(poster).toHaveAttribute("src", `/videos/${ids[1]}/poster.webp`);
    await expect(poster).toHaveJSProperty("complete", true);
    expect(await poster.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
    await expect(promo(page)).toHaveCount(0);
  });
});
