import { test, expect } from "@playwright/test";

test("Akademia zapewnia nawigację klawiaturą i główny punkt treści", async ({ page }) => {
  await page.goto("/");

  const main = page.locator("main#main-content");
  await expect(main).toBeVisible();
  await expect(main.getByRole("heading", { level: 1 })).toHaveText("Ucz się. Ćwicz. Rozumiej decyzje.");

  const skipLink = page.getByRole("link", { name: "Przejdź do głównej treści" });
  await page.keyboard.press("Tab");
  await expect(skipLink).toBeFocused();
  await expect(skipLink).toBeVisible();

  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#main-content$/);

  const knowledgeButton = page.getByRole("button", { name: "Otwórz bazę wiedzy" });
  await expect(knowledgeButton).toBeVisible();
  await knowledgeButton.focus();
  await expect(knowledgeButton).toBeFocused();
});
