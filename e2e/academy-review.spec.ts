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

async function openCaseExercises(page) {
  await page.locator(".training-section-disclosure").nth(1).locator("summary").click();
}

test("Akademia zapisuje konkretne błędy i wykorzystuje je w adaptacyjnej powtórce", async ({ page }) => {
  await page.addInitScript(() => {
    window.localStorage.setItem("aps.learning-case-progress.v1", JSON.stringify({
      version: 1,
      cases: {
        "missing-vaccination-record": {
          attempts: 1,
          correct: 0,
          lastAttemptAt: "2026-12-12T12:00:00.000Z",
        },
      },
    }));
    window.localStorage.setItem("aps.learning-mastery.v1", JSON.stringify({
      version: 1,
      cases: {
        "missing-vaccination-record": {
          attempts: 1,
          correct: 0,
          consecutiveCorrect: 0,
          wrongOptions: { "0": 1 },
          lastAttemptAt: "2026-12-10T12:00:00.000Z",
          nextReviewAt: "2026-12-11T12:00:00.000Z",
          intervalDays: 1,
        },
      },
    }));
  });

  await page.goto("/");
  await openCaseExercises(page);
  const academy = page.locator(".academy-case-learning");
  await expect(academy.getByText("Powtórz trudne (1)")).toBeVisible();
  await expect(academy.getByText("Obszary do utrwalenia")).toBeVisible();
  await academy.getByRole("button", { name: "Powtórz trudne (1)" }).click();

  await expect(academy.getByText("Tryb powtórki:", { exact: false })).toBeVisible();
  await expect(academy.getByText(/Brak wpisu w dokumentacji/)).toBeVisible();
  await expect(academy.getByText(/Pacjent na pewno nie był szczepiony/)).toBeVisible();

  await completePatientInterview(academy);
  await academy.getByRole("radio").nth(2).check();
  await academy.getByRole("button", { name: "Sprawdź odpowiedź" }).click();
  await expect(academy.getByText("Dobrze — wybrano właściwy krok.")).toBeVisible();

  const saved = await page.evaluate(() => JSON.parse(window.localStorage.getItem("aps.learning-mastery.v1") || "{}"));
  const attempt = saved.cases["missing-vaccination-record"];
  expect(attempt.attempts).toBe(2);
  expect(attempt.correct).toBe(1);
  expect(attempt.wrongOptions["0"]).toBe(1);
  expect(attempt.consecutiveCorrect).toBe(1);
  await expect(academy.getByText(/Wcześniejsze błędne wybory/)).toBeVisible();

  await page.reload();
  await openCaseExercises(page);
  await expect(academy.getByText("Powtórz trudne (1)")).toBeVisible();
  await academy.getByRole("button", { name: "Powtórz trudne (1)" }).click();
  await expect(academy.getByText("Tryb powtórki:", { exact: false })).toBeVisible();
});
