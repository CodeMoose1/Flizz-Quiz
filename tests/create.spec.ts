import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
    await page.goto("/login")
    await page.getByTestId("username").fill("testuser");
    await page.getByTestId("password").fill("password");
    await page.getByRole("button", { name: "Login" }).click();
    await expect(page).toHaveURL("/")
})

test("skapa ett quiz", async ({ page }) => {
    const quizname = "test_quiz"+Date.now() 

    await page.goto("/user/quizes-of-mine");
    await expect(page).toHaveURL("/user/quizes-of-mine")

    await page.getByTestId("quizname").fill(quizname);
    await page.getByRole("button", { name: "Create Quiz" }).click();
    await expect(page.getByText(quizname)).toBeVisible();
    await page.getByTestId("questionname").fill("q1");
    await page.getByRole("button", {name: "Add Question"}).click()
    await expect(page.getByText("q1")).toBeVisible();
    await page.getByPlaceholder("New alternative").fill("a1");
    await page.getByRole("button", {name: "Add alternative"}).click()
    await expect(page.getByText("a1")).toBeVisible();
    await page.getByRole("button", { name: "Set to correct" }).click();
    await expect(page.getByText("Set to wrong")).toBeVisible();

    // play
    await page.getByRole("link", {name: "Play quiz"}).click();
    await page.getByRole("button", {name: "a1"}).click();
    await page.getByRole("button", {name: "Next"}).click();
    await expect(page.getByText("Quiz completed!")).toBeVisible();
    await expect(page.getByText("Score: 1/1")).toBeVisible();
});