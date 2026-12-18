import { test, expect } from "@playwright/test";

test("utloggad skickas till login", async ({ page }) => {
  await page.goto("/todos");

  await expect(page).toHaveURL("/login");
});