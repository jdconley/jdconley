import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("homepage renders core content and metadata", async ({ page }) => {
  await page.goto("/");

  await expect(page).toHaveTitle(/JD Conley/i);
  await expect(page.getByRole("heading", { name: "Hi, I'm JD. I" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "make things" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "that people want." })).toBeVisible();
  await expect(page.getByRole("link", { name: "Big Projects" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Little Projects" })).toHaveAttribute(
    "href",
    "#vibe-projects"
  );
  await expect(page.locator("#vibe-projects .section-heading")).toHaveText("Little projects");

  const canonicalHref = await page.locator("link[rel='canonical']").getAttribute("href");
  expect(canonicalHref).toContain("http");
});

test("critical contact and profile links are present", async ({ page }) => {
  await page.goto("/");

  await expect(page.locator('a[href^="mailto:jd.conley@gmail.com"]')).toBeVisible();
  await expect(page.locator('a[href^="tel:"]')).toHaveCount(0);
  await expect(page.locator('a[href="https://github.com/jdconley"]')).toBeVisible();
  await expect(page.locator('a[href="https://www.linkedin.com/in/jdconley"]')).toBeVisible();
});

test("work with me sends paid work to Meanwhile and sells no consulting of its own", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator('.nav-menu a[href="#work-with-me"]')).toContainText("Work With Me");

  const section = page.locator("#work-with-me");
  await expect(section.getByRole("link", { name: "Start a project" })).toHaveAttribute(
    "href",
    "https://meanwhile.so/contact"
  );
  await expect(section.getByRole("link", { name: "See what Meanwhile builds" })).toHaveAttribute(
    "href",
    "https://meanwhile.so/custom-software"
  );
  await expect(section.getByRole("listitem")).toHaveText([
    "Advising",
    "Board seats",
    "Hanging out on boats",
    "Chatting about interesting things",
  ]);
  await expect(section.getByRole("link", { name: "Contact me" })).toHaveAttribute("href", "#contact");

  for (const path of ["/", "/how-this-is-built.html"]) {
    await page.goto(path);
    expect(await page.locator("body").textContent()).not.toMatch(/hire me|fractional|available to do/i);
  }
});

test("links to A Better Time from Little projects", async ({ page }) => {
  await page.goto("/");
  const project = page.getByRole("link", { name: /A Better Time/ });
  await expect(project).toBeVisible();
  await expect(project).toHaveAttribute("href", "/a-better-time");
  await expect(project).toContainText(
    "A gentler clock that follows the sun · Explore your location’s optimal time."
  );
  await expect(project.getByRole("img", { name: /daylight visualizer/ })).toHaveAttribute(
    "src",
    "/images/a-better-time-card.png"
  );
});

test("Little projects opens with the Conley Chaos apps, newest first", async ({ page }) => {
  await page.goto("/");
  const cards = page.locator("#vibe-projects .projects-link");
  const hrefs = await cards.evaluateAll((links) => links.slice(0, 4).map((link) => link.getAttribute("href")));
  expect(hrefs).toEqual([
    "https://plowdown.conleychaos.com",
    "https://scorebug.live",
    "https://spikejam.com",
    "https://play.conleychaos.com",
  ]);

  // All four are released and open source, so each card says so and none still calls itself a beta.
  for (const index of [0, 1, 2, 3]) {
    await expect(cards.nth(index)).toContainText("on the App Store for iPhone");
    await expect(cards.nth(index)).not.toContainText(/beta|coming soon/i);
    await expect(cards.nth(index).locator(".vibe-link")).toHaveText(["Site", "GitHub"]);
  }
});

test("Pounce links to its site from Little projects", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#pounce")).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Also Building" })).toHaveCount(0);

  const project = page.locator("#vibe-projects").getByRole("link", { name: /Pounce/ });
  await expect(project).toHaveCount(1);
  await expect(project).toHaveAttribute("href", "https://play.conleychaos.com");
  await expect(project).toContainText("Family game night, every night");
  await expect(project).toContainText("on the App Store for iPhone, iPad and Apple TV");

  const img = project.getByRole("img", { name: /cats cheering on a cat tower/ });
  await img.scrollIntoViewIfNeeded();
  await expect
    .poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth))
    .toBe(800);
});


for (const card of [
  {
    name: /Plowdown/,
    href: "https://plowdown.conleychaos.com",
    text: "Clear the snow, bury your rivals",
    img: /Plowdown art/,
  },
  {
    name: /Scorebug Live/,
    href: "https://scorebug.live",
    text: "Stream volleyball with the score on screen",
    img: /Scorebug Live scoreboard/,
  },
  {
    name: /Spike Jam/,
    href: "https://spikejam.com",
    text: "Hit the ball so hard the floor breaks",
    img: /Spike Jam art/,
  },
  {
    name: /Good First Token/,
    href: "https://goodfirsttoken.org",
    text: "Spend your spare AI tokens on open source",
    img: /Good First Token homepage/,
  },
]) {
  test(`links to ${card.name.source} from Little projects`, async ({ page }) => {
    await page.goto("/");
    const project = page.locator("#vibe-projects").getByRole("link", { name: card.name });
    await expect(project).toHaveAttribute("href", card.href);
    await expect(project).toContainText(card.text);
    const img = project.getByRole("img", { name: card.img });
    await img.scrollIntoViewIfNeeded();
    await expect
      .poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth))
      .toBe(800);
  });
}

test("A Better Time static metadata uses its approved share fallback", async ({ page }) => {
  test.skip(process.env.E2E_SERVER === "wrangler", "Wrangler personalizes share metadata");
  await page.goto("/a-better-time.html");
  const fallback = "https://jdconley.com/images/a-better-time-share-fallback.png";
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", fallback);
  await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute("content", fallback);
});

test("Wrangler injects the deterministic Turnstile test site key", async ({ page }) => {
  test.skip(process.env.E2E_SERVER !== "wrangler", "Worker runtime only");
  await page.goto("/a-better-time");
  await expect(page.locator('meta[name="turnstile-site-key"]')).toHaveAttribute(
    "content",
    "1x00000000000000000000AA"
  );
});

test("404 page renders expected message", async ({ page }) => {
  await page.goto("/404.html");

  await expect(page.getByRole("heading", { name: "Page Not Found" })).toBeVisible();
  await expect(page.getByText("doesn't exist or has been moved")).toBeVisible();
});

for (const width of [390, 1440]) {
  test(`home page passes WCAG AA and keeps its heading order at ${width} wide`, async ({ page }) => {
    // Hold the carousel still, so a slide can't be scanned halfway through a fade.
    await page.route("/", async (route) => {
      const response = await route.fetch();
      const html = await response.text();
      await route.fulfill({ response, body: html.replace('data-autoplay="true"', 'data-autoplay="false"') });
    });
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    // The section in view is at full strength and its neighbors are dimmed. Let that settle.
    const dimmed = () => page.locator("#follow").evaluate((el) => Number(getComputedStyle(el).opacity));
    await expect.poll(dimmed).toBeCloseTo(0.85, 2);
    await expect.poll(() => page.locator(".based-in").evaluate((el) => Number(getComputedStyle(el).opacity))).toBe(1);

    const violations = async () => {
      const options = {
        runOnly: { type: "tag" as const, values: ["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"] },
        rules: { "heading-order": { enabled: true }, region: { enabled: true } },
      };
      const results = await new AxeBuilder({ page }).options(options).analyze();
      return results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(", ")}`);
    };
    expect(await violations()).toEqual([]);

    if (width < 992) {
      await page.locator(".navbar-button").click();
      const close = page.locator(".menu.close");
      await expect(close).toBeVisible();
      await page.waitForTimeout(600); // the menu slides in
      expect(await violations()).toEqual([]);
    }
  });
}
