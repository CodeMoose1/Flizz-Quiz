import { test, expect } from "@playwright/test";

test("utloggad skickas till login", async ({ page }) => {
  await page.goto("/user");

  await expect(page).toHaveURL("/login");
});

test("registrera och logga in", async ({ page }) => {
  const username = "test-" + Date.now();

  await page.goto("/register");
  await page.getByTestId("username").fill(username);
  await page.getByTestId("password").fill("hemligt123");
  await page.getByRole("button", { name: "Register" }).click();

  await expect(page).toHaveURL("/login");

  // TODO: fyll i samma användarnamn och lösenord på login-sidan
  await page.getByTestId("username").fill(username);
  await page.getByTestId("password").fill("hemligt123");
  // TODO: klicka på login-knappen
  await page.getByRole("button", { name: "Login" }).click();
  await expect(page).toHaveURL("/")
  await page.goto("/user");
  await expect(page).toHaveURL("/user");
  await expect(page.getByText(username)).toBeVisible();
});

test("fel inloggning misslyckas", async ({ page }) => {
  await page.goto("/login");
  await expect(page).toHaveURL("/login");
  await page.getByTestId("username").fill("hittepa");
  await page.getByTestId("password").fill("123");
  await page.getByRole("button", { name: "Login" }).click();
  await expect(page.getByText("fel användarnamn eller lösenord")).toBeVisible();
});