import { expect, test } from "@playwright/test";

const GRIDS = [
  "grid-strokes", "grid-l1-p1", "grid-l1-p2", "grid-l1-p3", "grid-l2-p4", "grid-l2-p5", "grid-l2-p6",
  "grid-l3-p6", "grid-l3-p7", "grid-l4-p10", "grid-l5-p13", "grid-brief", "grid-phrases", "grid-spec",
];

test.describe("/dev/gallery", () => {
  test.use({ viewport: { width: 1100, height: 900 } });

  test("every outline has a text alternative", async ({ page }) => {
    await page.goto("/dev/gallery");
    const svgs = page.locator("svg[role=img]");
    expect(await svgs.count()).toBeGreaterThan(250);
    const missing = await svgs.evaluateAll((els) => els.filter((e) => !e.getAttribute("aria-label")).length);
    expect(missing).toBe(0);
  });

  for (const id of GRIDS) {
    test(`screenshot ${id}`, async ({ page }) => {
      await page.goto("/dev/gallery");
      await expect(page.getByTestId(id)).toHaveScreenshot(`${id}.png`);
    });
  }
});
