import { test, expect } from "@playwright/test";

test("farmaceuta przechodzi wizytę od wyboru pacjenta do podsumowania", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /Przećwicz wizytę/ })).toBeVisible();

  await page.locator("#training-patient").selectOption("patient-001");
  await page.getByRole("button", { name: /Rozpocznij trening/ }).click();

  await expect(page.getByRole("heading", { name: "Porozmawiaj z pacjentem" })).toBeVisible();
  await expect(page.getByRole("progressbar", { name: "Postęp wizyty" })).toBeVisible();

  // Zapisujemy kolejne odpowiedzi pacjenta tak długo, aż aplikacja pokaże
  // podsumowanie wywiadu. Limit chroni test przed nieskończoną pętlą.
  for (let step = 0; step < 30; step += 1) {
    const saveAnswer = page.getByRole("button", { name: "Zapisz odpowiedź pacjenta" });
    if (!(await saveAnswer.isVisible().catch(() => false))) break;
    await saveAnswer.click();
  }

  const continueToDecision = page.getByRole("button", { name: /Przejdź do decyzji/ });
  await expect(continueToDecision).toBeVisible();
  await continueToDecision.click();

  await expect(page.getByRole("heading", { name: "Jaki będzie następny krok?" })).toBeVisible();
  await page.getByRole("button", { name: /Wstrzymuję dalsze czynności/ }).click();

  await expect(page.getByText("PODSUMOWANIE WIZYTY")).toBeVisible();
  await expect(page.getByText("WYNIK ĆWICZENIA")).toBeVisible();
  await page.getByRole("button", { name: /Rozpocznij ponownie/ }).click();

  await expect(page.getByRole("heading", { name: /Przećwicz wizytę/ })).toBeVisible();
  await expect(page.getByText("★ 0 pkt")).toBeVisible();
});

test("wybór pacjenta przed rozpoczęciem aktualizuje kartę przypadku", async ({ page }) => {
  await page.goto("/");
  await page.locator("#training-patient").selectOption("patient-002");
  await expect(page.locator(".training-patient-preview")).toContainText("patient-002".replace("patient-", ""));
  await expect(page.locator(".training-patient-preview")).toContainText("Szczepienie przeciw grypie");
});
