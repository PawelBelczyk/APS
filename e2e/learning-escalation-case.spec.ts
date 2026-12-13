import { test, expect } from "@playwright/test";

async function completePatientInterview(academy) {
  const questions = academy.locator(".learning-interview-questions button");
  let remaining = await questions.count();
  let asked = 0;
  while (remaining > 0 && asked < 20) {
    await questions.first().click();
    asked += 1;
    remaining = await questions.count();
  }
  await expect(academy.getByRole("button", { name: "Zakończ rozmowę i podejmij decyzję" })).toBeEnabled();
  await academy.getByRole("button", { name: "Zakończ rozmowę i podejmij decyzję" }).click();
  await expect(academy.locator('[aria-label="Przebieg rozmowy"]')).toBeVisible();
}

test("case-based learning teaches escalation after a reported severe prior reaction", async ({ page }) => {
  await page.goto("/");
  await page.locator(".training-section-disclosure").nth(1).locator("summary").click();

  const academy = page.locator(".academy-case-learning");
  for (let index = 0; index < 4; index += 1) {
    await academy.getByRole("button", { name: "Następny →" }).click();
  }

  await expect(academy.getByText("Ciężka reakcja po wcześniejszym szczepieniu")).toBeVisible();
  await completePatientInterview(academy);
  await academy.getByRole("radio").nth(2).check();
  await academy.getByRole("button", { name: "Sprawdź odpowiedź" }).click();

  await expect(academy.getByText("Dobrze — wybrano właściwy krok.")).toBeVisible();
  await expect(academy.getByText("Jak postąpić w praktyce?")).toBeVisible();
  await expect(academy.getByText(/skieruj do konsultacji lekarskiej/)).toBeVisible();
  await expect(academy.getByText(/nie diagnozuje anafilaksji/)).toBeVisible();
});

test("case-based learning explains the correct answer after an incorrect choice", async ({ page }) => {
  await page.goto("/");
  await page.locator(".training-section-disclosure").nth(1).locator("summary").click();

  const academy = page.locator(".academy-case-learning");
  await completePatientInterview(academy);
  await academy.getByRole("radio").nth(0).check();
  await academy.getByRole("button", { name: "Sprawdź odpowiedź" }).click();

  await expect(academy.getByText("Właściwy krok:")).toBeVisible();
  await expect(academy.getByText("Brak wpisu w dostępnych dokumentach nie dowodzi, że zdarzenie nie miało miejsca.")).toBeVisible();
  await expect(academy.getByText("Co oznacza Twoja odpowiedź?")).toBeVisible();
  await expect(academy.getByText("Jak postąpić w praktyce?")).toBeVisible();
});
