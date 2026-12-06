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
  await expect(page.locator(".training-patient-preview")).toContainText("Marek Zieliński");
  await expect(page.locator(".training-patient-preview")).toContainText("Od wczoraj mam gorączkę");
});


async function completeAlgorithmInterview(page, beforeDecision) {
  for (let step = 0; step < 35; step += 1) {
    const saveAnswer = page.getByRole("button", { name: "Zapisz odpowiedź pacjenta" });
    if (!(await saveAnswer.isVisible().catch(() => false))) break;
    await saveAnswer.click();
  }
  const continueToDecision = page.getByRole("button", { name: /Przejdź do decyzji/ });
  await expect(continueToDecision).toBeVisible();
  if (beforeDecision) await beforeDecision();
  await continueToDecision.click();
  await expect(page.getByRole("heading", { name: "Jaki będzie następny krok?" })).toBeVisible();
}

async function runScenario(page, scenario) {
  await page.goto("/");
  await page.locator("#training-patient").selectOption(scenario.patientId);
  await page.getByRole("button", { name: /Rozpocznij trening/ }).click();
  await expect(page.getByRole("heading", { name: "Porozmawiaj z pacjentem" })).toBeVisible();
  await completeAlgorithmInterview(page, async () => {
    if (scenario.expectedFindingGroup) {
      await expect(page.getByRole("heading", { name: scenario.expectedFindingGroup })).toBeVisible();
    }
    if (scenario.expectUnknownSummary) {
      await expect(page.getByText("Odpowiedzi „Nie wiem” — informacja nie została potwierdzona")).toBeVisible();
      await expect(page.getByText("Brak odpowiedzi — wymagane przed zakończeniem wywiadu")).toHaveCount(0);
    }
  });
  await expect(page.locator(".algorithm-decision-summary strong").first()).toHaveText(scenario.assessment);
  await page.getByRole("button", { name: scenario.decision }).click();
  if (scenario.expectUnknownSummary) {
    await expect(page.locator(".algorithm-decision-findings")).toContainText("Odpowiedzi „Nie wiem”");
  }
  await expect(page.locator(".visit-summary-strip")).toContainText("Prawidłowy");
}

test.describe("regresja klinicznych ścieżek szkoleniowych", () => {
  const scenarios = [
    {
      name: "ostra choroba z gorączką — odroczenie",
      patientId: "patient-002",
      assessment: "Odroczyć i ponownie ocenić",
      decision: /Wstrzymuję dalsze czynności/,
    },
    {
      name: "ciężka reakcja po wcześniejszym szczepieniu — konsultacja",
      patientId: "patient-004",
      expectedFindingGroup: "Wymagana konsultacja medyczna",
      assessment: "Wymagana konsultacja medyczna",
      decision: /Kieruję na konsultację/,
    },
    {
      name: "zbyt krótki odstęp po PCV13 — odroczenie",
      patientId: "patient-053",
      assessment: "Odroczyć i ponownie ocenić",
      decision: /Wstrzymuję dalsze czynności/,
    },
    {
      name: "stan po przeszczepieniu komórek krwiotwórczych — konsultacja",
      patientId: "patient-055",
      assessment: "Wymagana konsultacja medyczna",
      decision: /Kieruję na konsultację/,
    },
    {
      name: "brak wystarczających danych — dodatkowa weryfikacja",
      patientId: "patient-001",
      assessment: "Wymagana dodatkowa weryfikacja",
      decision: /Wstrzymuję dalsze czynności/,
    },
  ];

  for (const scenario of scenarios) {
    test(scenario.name, async ({ page }) => {
      await runScenario(page, scenario);
    });
  }
});

test("udokumentowana w wywiadzie ciężka reakcja na neomycynę blokuje ścieżkę Priorix", async ({ page }) => {
  await page.goto("/");
  await page.locator("#training-patient").selectOption("patient-022");
  await page.getByRole("button", { name: /Rozpocznij trening/ }).click();

  await page.locator(".interview-tools-disclosure > summary").click();
  await page.locator(".patient-fact-capture > summary").click();
  await page.getByLabel("Co chcesz zapisać?").selectOption("allergy");
  await page.getByLabel("Na co pacjent jest uczulony?").fill("Neomycyna");
  await page.getByLabel("Jaka była reakcja?").fill("Anafilaksja");
  await page.getByRole("button", { name: "Zapisz w profilu pacjenta" }).click();
  await expect(page.getByRole("status")).toContainText("Zapisano");

  await completeAlgorithmInterview(page, async () => {
    await expect(page.getByRole("heading", { name: "Przeciwwskazania — nie podawać" })).toBeVisible();
  });
  await expect(page.locator(".algorithm-decision-summary strong").first()).toHaveText(
    "Przeciwwskazanie — nie podawać",
  );
  await page.getByRole("button", { name: /Kieruję na konsultację/ }).click();
  await expect(page.locator(".algorithm-decision-findings")).toContainText("neomycynę");
  await expect(page.locator(".visit-summary-strip")).toContainText("Prawidłowy");
});
