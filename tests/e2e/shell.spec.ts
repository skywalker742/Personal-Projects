import { expect, test } from "@playwright/test";

test("app shell renders nav and theme toggle", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("navigation", { name: "Main" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Playground" }).first()).toBeVisible();
  const toggle = page.getByRole("button", { name: /Theme/ });
  await toggle.click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await toggle.click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});
