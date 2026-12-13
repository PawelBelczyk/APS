import { test, expect } from "@playwright/test";

async function chooseScenario(page, patientId) {
  await page.locator(".training-scenario-picker > summary").click();
  await page.locator("#training-patient").selectOption(patientId);
}

async function openCurriculum(page) {
  await page.locator(".training-section-disclosure").first().locator("summary").click();
}

test("farmaceuta przechodzi wizytę od wyboru pacjenta do podsumowania", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /Ucz się\. Ćwicz\. Rozumiej decyzje\./ })).toBeVisible();

  await chooseScenario(page, "patient-001");
  await page.getByRole("button", { name: /Rozpocznij trening/ }).click();

  await expect(page.getByRole("heading", { name: "Porozmawiaj z pacjentem" })).toBeVisible();
  await expect(page.getByRole("progressbar", { name: "Postęp wizyty" })).toBeVisible();

  // Zapisujemy kolejne odpowiedzi pacjenta tak długo, aż aplikacja pokaże
  // podsumowanie wywiadu. Limit chroni test przed nieskończoną pętlą.
  for (let step = 0; step < 30; step += 1) {
    const saveAnswer = page.getByRole("button", { name: /Zapisz odpowiedź|Oznacz jako nieustalone/ });
    if (!(await saveAnswer.isVisible().catch(() => false))) break;
    await saveAnswer.click();
  }

  const continueToDecision = page.getByRole("button", { name: /Przejdź do decyzji/ });
  await expect(continueToDecision).toBeVisible();
  await continueToDecision.click();

  await expect(page.getByRole("heading", { name: "Co robisz dalej?" })).toBeVisible();
  await page.getByRole("button", { name: /Wstrzymaj i uzupełnij dane/ }).click();

  await expect(page.getByText("PODSUMOWANIE WIZYTY")).toBeVisible();
  await expect(page.getByText("WYNIK ĆWICZENIA")).toBeVisible();
  await page.getByRole("button", { name: /Rozpocznij ponownie/ }).click();

  await expect(page.getByRole("heading", { name: /Ucz się\. Ćwicz\. Rozumiej decyzje\./ })).toBeVisible();
  await expect(page.getByText("★ 0 pkt")).toBeVisible();
});

test("wybór pacjenta przed rozpoczęciem aktualizuje kartę przypadku", async ({ page }) => {
  await page.goto("/");
  await chooseScenario(page, "patient-002");
  await expect(page.locator(".training-patient-preview")).toContainText("Marek Zieliński");
  await expect(page.locator(".training-patient-preview")).toContainText("Od wczoraj mam gorączkę");
});


async function completeAlgorithmInterview(page, beforeDecision) {
  for (let step = 0; step < 35; step += 1) {
    const saveAnswer = page.getByRole("button", { name: /Zapisz odpowiedź|Oznacz jako nieustalone/ });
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
  await chooseScenario(page, scenario.patientId);
  await page.getByRole("button", { name: /Rozpocznij trening/ }).click();
  await expect(page.getByRole("heading", { name: "Porozmawiaj z pacjentem" })).toBeVisible();
  await completeAlgorithmInterview(page, async () => {
    if (scenario.expectedFindingGroup) {
      await expect(page.getByRole("heading", { name: scenario.expectedFindingGroup })).toBeVisible();
      await expect(page.locator(".qualification-findings")).toContainText("Źródło:");
    }
    if (scenario.expectUnknownSummary) {
      await expect(page.getByText("Odpowiedzi „Nie wiem” — informacja nie została potwierdzona")).toBeVisible();
      await expect(page.getByText("Brak odpowiedzi — wymagane przed zakończeniem wywiadu")).toHaveCount(0);
    }
  });
  await expect(page.locator(".algorithm-decision-summary strong").first()).toHaveText(scenario.assessment);
  await page.getByRole("button", { name: scenario.decision }).click();
  await expect(page.locator(".visit-summary-strip")).toContainText("Prawidłowy");
}

test.describe("regresja klinicznych ścieżek szkoleniowych", () => {
  const scenarios = [
    {
      name: "ostra choroba z gorączką — odroczenie",
      patientId: "patient-002",
      assessment: "Odroczyć i ponownie ocenić",
      decision: /Wstrzymaj i uzupełnij dane/,
    },
    {
      name: "ciężka reakcja po wcześniejszym szczepieniu — konsultacja",
      patientId: "patient-004",
      expectedFindingGroup: "Wymagana konsultacja medyczna",
      assessment: "Wymagana konsultacja medyczna",
      decision: /Skonsultuj przypadek/,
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
    {
      name: "HPV — niepełna dokumentacja cyklu wymaga weryfikacji",
      patientId: "patient-020",
      assessment: "Wymagana dodatkowa weryfikacja",
      decision: /Wstrzymuję dalsze czynności/,
    },
    {
      name: "KZM — brak danych o wcześniejszych dawkach",
      patientId: "patient-017",
      assessment: "Wymagana dodatkowa weryfikacja",
      decision: /Wstrzymuję dalsze czynności/,
    },
    {
      name: "Priorix — planowanie ciąży po szczepieniu żywym",
      patientId: "patient-022",
      assessment: "Odroczyć i ponownie ocenić",
      decision: /Wstrzymuję dalsze czynności/,
    },
    {
      name: "RSV — Abrysvo, pacjentka w grupie wskazań",
      patientId: "patient-056",
      assessment: "Można przejść do pełnej oceny",
      decision: /Kontynuuj pełną kwalifikację/,
    },
    {
      name: "RSV — Arexvy, pacjent w grupie wskazań",
      patientId: "patient-025",
      assessment: "Można przejść do pełnej oceny",
      decision: /Kontynuuję kwalifikację do szczepienia/,
    },
    {
      name: "półpasiec — Shingrix, pacjent spełnia przesiewowe kryteria",
      patientId: "patient-021",
      assessment: "Można przejść do pełnej oceny",
      decision: /Kontynuuję kwalifikację do szczepienia/,
    },
    {
      name: "Varivax — niepewna historia ospy i szczepień",
      patientId: "patient-026",
      assessment: "Wymagana dodatkowa weryfikacja",
      decision: /Wstrzymuję dalsze czynności/,
    },
    {
      name: "Stamaril — zgłaszana alergia na jajo bez dokumentacji wymaga weryfikacji",
      patientId: "patient-031",
      assessment: "Wymagana dodatkowa weryfikacja",
      decision: /Wstrzymuję dalsze czynności/,
    },
    {
      name: "Avaxim — nieustalona historia dawek WZW A",
      patientId: "patient-024",
      assessment: "Wymagana dodatkowa weryfikacja",
      decision: /Wstrzymuję dalsze czynności/,
    },
    {
      name: "HBVaxPro — brak dokumentacji dawek i serologii WZW B",
      patientId: "patient-060",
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
  await chooseScenario(page, "patient-022");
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
    await expect(page.locator(".qualification-findings")).toContainText("neomycynę");
  });
  await expect(page.locator(".algorithm-decision-summary strong").first()).toHaveText(
    "Przeciwwskazanie — nie podawać",
  );
  await page.getByRole("button", { name: /Skonsultuj przypadek/ }).click();
  await expect(page.locator(".visit-summary-strip")).toContainText("Prawidłowy");
});


test("profil pacjentki zapisuje laktację i datowany produkt krwiopochodny bez udawania dokumentacji", async ({ page }) => {
  await page.goto("/");
  await page.locator("#training-patient").selectOption("patient-022");
  await page.getByRole("button", { name: /Rozpocznij trening/ }).click();

  await page.locator(".interview-tools-disclosure > summary").click();
  await page.locator(".patient-fact-capture > summary").click();

  await page.getByLabel("Co chcesz zapisać?").selectOption("breastfeeding");
  await page.getByLabel("Czy pacjentka karmi piersią?").selectOption("yes");
  await page.getByLabel("Czy u karmionego dziecka występuje potwierdzony lub podejrzewany niedobór odporności?").selectOption("yes");
  await page.getByLabel("Źródło informacji o stanie dziecka").selectOption("patient_reported");
  await page.getByRole("button", { name: "Zapisz w profilu pacjenta" }).click();
  await expect(page.locator(".patient-record-panel")).toContainText("Karmienie piersią: tak");
  await expect(page.locator(".patient-record-panel")).toContainText("Stan odporności karmionego dziecka: niedobór zgłoszony / potwierdzony");
  await expect(page.locator(".patient-record-panel")).toContainText("Deklaracja pacjentki");

  await page.getByLabel("Co chcesz zapisać?").selectOption("blood-product");
  await page.getByLabel("Rodzaj produktu").selectOption("immunoglobulin");
  await page.getByLabel("Nazwa preparatu (jeśli znana)").fill("Privigen");
  await page.getByLabel("Dawka / objętość (jeśli znana)").fill("400 mg/kg");
  await page.getByLabel("Droga podania").selectOption("intravenous");
  await page.getByLabel("Data podania").fill("2026-10-01");
  await page.getByLabel("Dokładność daty").selectOption("exact");
  await page.getByRole("button", { name: "Zapisz w profilu pacjenta" }).click();

  await expect(page.locator(".patient-record-panel")).toContainText("Privigen");
  await expect(page.locator(".patient-record-panel")).toContainText("2026-10-01");
  await expect(page.locator(".patient-record-panel")).toContainText("400 mg/kg");
  await expect(page.locator(".patient-record-panel")).toContainText("dożylna");
  await expect(page.locator(".patient-record-panel")).toContainText("Deklaracja pacjenta — do potwierdzenia");

  await page.getByLabel("Źródło informacji").selectOption("documented");
  await page.getByLabel("Nazwa preparatu (jeśli znana)").fill("Octagam");
  await page.getByLabel("Data podania").fill("2026-09-15");
  await page.getByRole("button", { name: "Zapisz w profilu pacjenta" }).click();
  await expect(page.locator(".patient-record-panel")).toContainText("Octagam");
  await expect(page.locator(".patient-record-panel")).toContainText("Wpis udokumentowany");

  await page.getByLabel("Co chcesz zapisać?").selectOption("blood-product-history-status");
  await page.getByLabel("Czy historia produktów krwiopochodnych została sprawdzona?").selectOption("complete");
  await page.getByRole("button", { name: "Zapisz w profilu pacjenta" }).click();
  await expect(page.locator(".patient-record-panel")).toContainText("Kompletność historii produktów krwiopochodnych: sprawdzona.");
});

test("powtórka uruchamia dokładnie tego pacjenta, którego wskazano na liście", async ({ page }) => {
  await page.addInitScript(() => {
    window.localStorage.setItem("aps.learning-progress.v1", JSON.stringify({
      version: 1,
      scenarios: {
        "patient-002": {
          attempts: 2,
          correctDecisions: 0,
          totalScore: 0,
          totalMistakes: 2,
          bestScore: 0,
          lastCompletedAt: "2026-12-12T10:00:00.000Z",
        },
      },
    }));
  });

  await page.goto("/");
  const reviewCard = page.locator(".training-review-card");
  await expect(reviewCard).toBeVisible();
  await expect(reviewCard).toContainText("Marek Zieliński");
  await reviewCard.getByRole("button", { name: /Powtórz/ }).click();

  await expect(page.getByRole("heading", { name: "Porozmawiaj z pacjentem" })).toBeVisible();
  await expect(page.locator(".game-patient-strip")).toContainText("Marek Zieliński");
});


test("quiz Academy zapisuje wynik i odtwarza go po ponownym otwarciu aplikacji", async ({ page }) => {
  await page.goto("/");

  await openCurriculum(page);
  const module = page.locator(".training-curriculum-item").first();
  await module.getByText("Otwórz moduł").click();
  await module.getByRole("radio").nth(1).check();
  await module.getByRole("button", { name: /Sprawdź odpowiedź/ }).click();

  await expect(module.getByText("Dobra odpowiedź.")).toBeVisible();
  await page.waitForFunction(() => {
    const serialized = window.localStorage.getItem("aps.learning-track-progress.v1");
    if (!serialized) return false;
    return JSON.parse(serialized).tracks?.["patient-interview"]?.attempts === 1;
  });

  const savedProgress = await page.evaluate(() => {
    return JSON.parse(window.localStorage.getItem("aps.learning-track-progress.v1") ?? "{}");
  });
  expect(savedProgress.tracks["patient-interview"].correctAnswers).toBe(1);

  await page.reload();
  await expect(
    page.locator(".training-curriculum-item").first().getByText("Quiz: 1 / 1 poprawnych"),
  ).toBeVisible();
});


test("postęp przeczytanych lekcji zapisuje się lokalnie i odtwarza po ponownym wejściu", async ({ page }) => {
  await page.goto("/");
  await openCurriculum(page);
  const firstModule = page.locator(".training-curriculum-details").first();
  await firstModule.locator("summary").click();

  const firstLesson = page.locator(".training-lesson").first();
  const markRead = firstLesson.getByRole("button", { name: "Oznacz jako przeczytaną" });
  await markRead.click();
  await expect(firstLesson.getByRole("button", { name: /Przeczytana/ })).toHaveAttribute("aria-pressed", "true");

  await page.reload();
  await expect(page.locator(".training-track-overview")).toContainText("Lekcje: 1 /");
  await openCurriculum(page);
  await page.locator(".training-curriculum-details").first().locator("summary").click();
  await expect(page.locator(".training-lesson").first().getByRole("button", { name: /Przeczytana/ })).toHaveAttribute("aria-pressed", "true");
});


test("ostrzeżenie o fikcyjnych danych i edukacyjnym przeznaczeniu jest stale widoczne", async ({ page }) => {
  await page.goto("/");
  const notice = page.getByRole("note", { name: "Ważna informacja o bezpieczeństwie" });
  await expect(notice).toContainText("Wyłącznie trening na fikcyjnych przypadkach.");
  await expect(notice).toContainText("Nie wpisuj danych rzeczywistych pacjentów.");
  await expect(notice).toContainText("nie służą do kwalifikacji ani podejmowania decyzji klinicznych");

  await page.locator("#training-patient").selectOption("patient-001");
  await page.getByRole("button", { name: /Rozpocznij trening/ }).click();
  await expect(notice).toBeVisible();
});
