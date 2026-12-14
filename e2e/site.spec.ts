import { expect, test } from "@playwright/test";

test("homepage uses the publication source, works on mobile, and explains authorization", async ({ page, request }) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  const response = await page.goto("/");
  expect(response?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Prove the checks passed.");
  await expect(page.getByText("Verified npm release: 9.9.9.", { exact: false })).toBeVisible();
  await expect(page.getByRole("link", { name: /Published synthetic article/ })).toHaveAttribute(
    "href", "https://docs.clearproof.world/explainers/published-example",
  );
  await expect(page.getByRole("link", { name: /Future synthetic article/ })).toHaveCount(0);
  await expect(page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Capabilities", exact: true })).toHaveAttribute(
    "href", "#capabilities",
  );
  await expect(page.getByRole("heading", { name: "Platform capabilities" })).toBeVisible();
  await expect(page.getByText(/Pure-TypeScript offline verification/)).toBeVisible();
  await expect(page.getByText(/sandbox --out \.\/sandbox-out/)).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Playground", exact: true })).toHaveAttribute(
    "href", "https://docs.clearproof.world/playground",
  );
  await expect(page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Evaluate", exact: true })).toHaveAttribute(
    "href", "https://docs.clearproof.world/docs/evaluate",
  );
  await expect(page.getByRole("link", { name: "Evaluate a synthetic transfer", exact: true })).toHaveAttribute(
    "href", "https://docs.clearproof.world/docs/evaluate",
  );
  await expect(page.getByRole("link", { name: "Start with the smaller verification example", exact: true })).toHaveAttribute(
    "href", "https://docs.clearproof.world/docs/quickstart#node-only-offline-example",
  );
  await expect(page.getByRole("link", { name: "Plan an evaluation and share feedback", exact: true })).toHaveAttribute(
    "href", "https://docs.clearproof.world/docs/evaluate",
  );
  await page.getByRole("button", { name: "With clearproof", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Checks encoded in the proof" })).toBeVisible();
  await expect(page.getByText(/storage enforces one-time consumption/)).toBeVisible();
  await expect(page.getByText(/Illustrative synthetic transfer/)).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)).toBe(false);
  expect(errors).toEqual([]);
  expect((await request.get("/robots.txt")).status()).toBe(200);
  const ogImage = await request.get("/opengraph-image");
  expect(ogImage.status()).toBe(200);
  expect(ogImage.headers()["content-type"]).toContain("image/png");
  const sitemapXml = await (await request.get("/sitemap.xml")).text();
  expect(sitemapXml).toContain("https://www.clearproof.world");
  expect(sitemapXml).toContain("https://www.clearproof.world/privacy");
  expect(sitemapXml).toContain("https://www.clearproof.world/terms");
  await expect(page.locator("footer").getByRole("link", { name: "Privacy", exact: true })).toHaveAttribute("href", "/privacy");
  await expect(page.locator("footer").getByRole("link", { name: "Terms", exact: true })).toHaveAttribute("href", "/terms");
});

test("privacy policy and terms of use pages render cleanly without errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));

  const privacyRes = await page.goto("/privacy");
  expect(privacyRes?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1, name: "Privacy Policy" })).toBeVisible();
  await expect(page.getByText(/do not sell personal information/i)).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)).toBe(false);

  const termsRes = await page.goto("/terms");
  expect(termsRes?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1, name: "Terms of Use" })).toBeVisible();
  await expect(page.getByText(/AI-assisted development/i)).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)).toBe(false);

  expect(errors).toEqual([]);
});

test("pointer hover and keyboard focus pause autoplay independently", async ({ page }) => {
  await page.goto("/");
  const card = page.locator("[data-sealed]");
  await card.scrollIntoViewIfNeeded();
  const clearproof = page.getByRole("button", { name: "With clearproof", exact: true });
  await clearproof.focus();
  await expect(card).toHaveAttribute("data-playing", "false");
  // A pointer entering and leaving must not resume while focus remains inside.
  await card.hover();
  await expect(card).toHaveAttribute("data-playing", "false");
  await page.mouse.move(1, 1);
  await expect(card).toHaveAttribute("data-playing", "false");
  // Once both are gone, autoplay resumes.
  await clearproof.evaluate((node) => (node as HTMLElement).blur());
  await expect(card).toHaveAttribute("data-playing", "true");
});

test("reduced motion leaves the illustrative transfer under manual control", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.getByRole("button", { name: "Pause the demo" })).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Plain message", exact: true })).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "With clearproof", exact: true }).click();
  await expect(page.getByRole("button", { name: "With clearproof", exact: true })).toHaveAttribute("aria-pressed", "true");
});
