import { test, expect } from "@playwright/test";

test("strona startowa przedstawia moduły, zakres edukacji i źródła", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1, name: "Ucz się szczepień krok po kroku." })).toBeVisible();
  await expect(page.locator(".academy-safety")).toContainText("Materiał edukacyjny");
  await expect(page.getByRole("heading", { name: "Moduły nauki" })).toBeVisible();
  await expect(page.getByRole("button", { name: /Szczepienia w aptece — zakres 2026/ })).toBeVisible();
  await page.getByText("Oficjalne źródła i dokumenty").click();
  await expect(page.getByRole("link", { name: /NFZ — wykaz szczepień/ })).toBeVisible();
  await expect(page.getByRole("link", { name: /Rejestr Produktów Leczniczych/ })).toBeVisible();
});

test("farmaceuta przechodzi lekcje, sprawdza wiedzę i zapisuje postęp", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /Szczepienia w aptece — zakres 2026/ }).click();

  await expect(page.getByRole("heading", { name: "Co obejmuje katalog apteczny w 2026 roku" })).toBeVisible();
  await page.getByRole("button", { name: /Następna lekcja/ }).click();
  await expect(page.getByRole("heading", { name: "Usługa farmaceuty a koszt preparatu" })).toBeVisible();
  await page.getByRole("button", { name: /Następna lekcja/ }).click();
  await expect(page.getByRole("heading", { name: "Weryfikuj aktualny wykaz" })).toBeVisible();

  await page.getByRole("radio").nth(1).check();
  await page.getByRole("button", { name: "Sprawdź odpowiedź" }).click();
  await expect(page.getByText("Dobra odpowiedź.")).toBeVisible();
  await expect(page.getByText(/finansowanie usługi farmaceuty od odpłatności/)).toBeVisible();
  await page.getByRole("button", { name: "Oznacz lekcję jako ukończoną" }).click();
  await expect(page.getByRole("button", { name: "Lekcja ukończona ✓" })).toBeDisabled();

  await page.getByRole("button", { name: "Wróć do modułów" }).click();
  await expect(page.getByRole("button", { name: /1\/3 ukończone/ })).toBeVisible();
  await page.reload();
  await expect(page.getByRole("button", { name: /1\/3 ukończone/ })).toBeVisible();
});

test("sekcja przypadków udostępnia scenariusze i wyjaśnienia edukacyjne", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /Przejdź do ćwiczeń/ }).click();
  await expect(page.getByRole("heading", { name: "Ćwicz właściwe postępowanie" })).toBeVisible();
  await expect(page.getByText("Brak wpisu w dokumentacji", { exact: true })).toBeVisible();
  await expect(page.getByText(/Pacjent deklaruje, że kilka lat temu otrzymał szczepienie/)).toBeVisible();
  await expect(page.getByRole("button", { name: "Sprawdź odpowiedź" })).toBeDisabled();
});

test("nawigacja klawiaturą i układ mobilny pozostają dostępne", async ({ page }) => {
  await page.goto("/");
  const skipLink = page.getByRole("link", { name: "Przejdź do głównej treści" });
  await page.keyboard.press("Tab");
  await expect(skipLink).toBeFocused();
  await expect(skipLink).toBeVisible();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#main-content$/);

  await page.setViewportSize({ width: 375, height: 812 });
  await expect(page.getByRole("heading", { level: 1, name: "Ucz się szczepień krok po kroku." })).toBeVisible();
  const hasHorizontalOverflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  expect(hasHorizontalOverflow).toBe(false);
});
