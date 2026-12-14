import { expect, test } from "@playwright/test";

async function ready(page: import("@playwright/test").Page) {
  // wait for hydration + dictionary: the sample text renders first
  await expect(page.getByTestId("notebook").locator("svg[role=img]").first()).toBeVisible({ timeout: 30_000 });
}

test.describe("/playground", () => {
  test("renders outlines live and links strokes to letters", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(String(e)));
    await page.goto("/playground");
    await ready(page);
    const box = page.getByLabel("Text to write in shorthand");
    await box.fill("safe home");
    const notebook = page.getByTestId("notebook");
    await expect(notebook.locator('svg[aria-label*="safe"]')).toBeVisible({ timeout: 30_000 });
    await expect(notebook.locator('svg[aria-label*="home"]')).toHaveAttribute("aria-label", /h-o-m/);

    // hover a stroke button in the breakdown → the outline highlights that stroke
    await page.getByRole("button", { name: "f", exact: true }).hover();
    await expect(notebook.locator('path[data-form="f"]')).toHaveAttribute("stroke", "var(--highlight)");
    expect(errors).toEqual([]);
  });

  test("play animates strokes", async ({ page }) => {
    await page.goto("/playground");
    await ready(page);
    await page.getByLabel("Text to write in shorthand").fill("see");
    await expect(page.getByTestId("notebook").locator("svg[role=img]")).toHaveCount(1, { timeout: 30_000 });
    await page.getByRole("button", { name: /Play/ }).click();
    const anim = await page.getByTestId("notebook").locator("path[data-form]").first().evaluate((p) => getComputedStyle(p).animationName);
    expect(anim).toBe("gregg-draw");
  });

  test("lesson limit flags material not learned yet", async ({ page }) => {
    await page.goto("/playground");
    await ready(page);
    await page.getByLabel("Text to write in shorthand").fill("pay the cake");
    await expect(page.getByTestId("notebook").locator("svg[role=img]")).toHaveCount(3, { timeout: 30_000 });
    await page.getByRole("combobox").selectOption("1");
    await expect(page.getByText(/words? uses? material not learned yet/)).toBeVisible();
  });

  test("no horizontal scroll at 375px", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    await page.goto("/playground");
    await ready(page);
    await expect(page.getByTestId("notebook").locator("svg[role=img]").first()).toBeVisible({ timeout: 30_000 });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });
});
