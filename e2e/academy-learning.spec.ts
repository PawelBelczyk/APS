import { test, expect } from "@playwright/test";

test("gra otwiera pojedyncze losowe pytanie z trzema odpowiedziami", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".academy-question-screen")).toBeVisible();
  await expect(page.locator("#academy-case-title")).toBeVisible();
  await expect(page.locator(".academy-question-task")).toBeVisible();
  await expect(page.locator(".academy-game-option")).toHaveCount(3);
  await expect(page.getByRole("button", { name: "Sprawdź odpowiedź" })).toBeDisabled();
});

test("odpowiedź pokazuje informację zwrotną i pozwala przejść do następnego pytania", async ({ page }) => {
  await page.goto("/");
  await page.locator(".academy-game-option").first().click();
  await page.getByRole("button", { name: "Sprawdź odpowiedź" }).click();

  await expect(page.getByRole("status")).toBeVisible();
  await expect(page.getByText("Najważniejsze")).toBeVisible();
  await expect(page.getByText("Pełne wyjaśnienie i źródła")).toBeVisible();

  await page.getByRole("button", { name: /Następne pytanie/ }).click();
  await expect(page.locator(".academy-game-option")).toHaveCount(3);
  await expect(page.getByRole("button", { name: "Sprawdź odpowiedź" })).toBeDisabled();
});

test("ekran gry mieści się na telefonie i ma duże cele dotykowe", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 780 });
  await page.goto("/");

  await expect(page.locator(".academy-question-screen")).toBeVisible();
  const measurements = await page.evaluate(() => ({
    viewportWidth: window.innerWidth,
    documentWidth: document.documentElement.scrollWidth,
    optionHeights: Array.from(document.querySelectorAll(".academy-game-option")).map((element) =>
      Math.round(element.getBoundingClientRect().height),
    ),
    checkHeight: Math.round(document.querySelector(".academy-game-check")?.getBoundingClientRect().height ?? 0),
  }));

  expect(measurements.documentWidth).toBeLessThanOrEqual(measurements.viewportWidth);
  expect(measurements.optionHeights).toHaveLength(3);
  expect(measurements.optionHeights.every((height) => height >= 44)).toBe(true);
  expect(measurements.checkHeight).toBeGreaterThanOrEqual(44);
});

test("odpowiedzi i przebieg nauki zapisują się lokalnie", async ({ page }) => {
  await page.goto("/");
  await page.locator(".academy-game-option").first().click();
  await page.getByRole("button", { name: "Sprawdź odpowiedź" }).click();

  await expect.poll(() =>
    page.evaluate(() => {
      const raw = localStorage.getItem("aps-academy-learning-progress-v1");
      return raw ? JSON.parse(raw).history.length : 0;
    }),
  ).toBe(1);
});
