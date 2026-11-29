import type { QualificationAlgorithm } from "../types";
import { commonQuestions, commonRules, liveVaccineSafetyQuestions, liveVaccineSafetyRules } from "../shared";

export const liveVaccinesAlgorithms: QualificationAlgorithm[] = [
  {
      id: "priorix-mmr",
      pathway: "routine",
      vaccineType: "live_attenuated",
      productId: "priorix",
      vaccine: "Odra, świnka, różyczka (MMR)",
      product: "Priorix",
      version: "0.1.0",
      checkedAt: "2026-11-29",
      status: "draft_requires_pharmacist_review",
      indicationSummary: "Żywa, atenuowana szczepionka MMR. Wywiad musi szczególnie uwzględniać ciążę, ciężką immunosupresję, ciężką reakcję na składniki oraz podanie immunoglobulin lub preparatów krwi. Zakres kwalifikacji w aptece i wiek pacjenta trzeba potwierdzić niezależnie od wskazania rejestracyjnego.",
      questions: [
        ...commonQuestions,
        ...liveVaccineSafetyQuestions,
        {
          id: "pregnancy-plans",
          text: "Czy pacjentka planuje ciążę w najbliższym miesiącu?",
          purpose: "Po szczepieniu MMR należy unikać zajścia w ciążę przez okres wskazany w aktualnej ChPL (dla Priorix 1 miesiąc).",
        },
        {
          id: "neomycin",
          text: "Czy wystąpiła ciężka reakcja nadwrażliwości na neomycynę lub składniki Priorix?",
          purpose: "Kontaktowe zapalenie skóry po neomycynie nie jest tym samym co ciężka reakcja nadwrażliwości; ustal dokładny charakter reakcji.",
        },
        {
          id: "egg-allergy",
          text: "Czy występuje alergia na białko jaja? Jak przebiegała reakcja?",
          purpose: "Nie kwalifikuj automatycznie jako przeciwwskazania. Sprawdź aktualne ostrzeżenia ChPL i historię ciężkich reakcji.",
        },
      ],
      rules: [
        ...commonRules,
        ...liveVaccineSafetyRules,
        {
          id: "pregnancy-plans",
          when: [{ questionId: "pregnancy-plans", answer: "yes" }],
          outcome: "medical_review",
          explanation: "Omów zalecany okres unikania ciąży po szczepieniu. Dla Priorix ChPL wskazuje miesiąc; potwierdź aktualną polską wersję dokumentu.",
          source: "Priorix SmPC/ChPL, punkty 4.3 i 4.6",
        },
        {
          id: "priorix-previous-dose",
          when: [{ questionId: "previous-dose", answer: "yes" }],
          outcome: "verify_eligibility",
          explanation: "Pacjent otrzymał wcześniej szczepionkę MMR. Ustal liczbę i daty dawek oraz dokumentację odporności; nie zakładaj, że jedna wcześniejsza dawka oznacza pełny schemat.",
          source: "PSO 2027, część III.L — szczepienia przeciw odrze, śwince i różyczce; Priorix ChPL, punkt 4.2.",
        },
      ],
      alwaysVerify: [
        "Żywy charakter szczepionki — nie przenoś zasad ze szczepionek inaktywowanych.",
        "Aktualna polska ChPL Priorix, punkty 4.3–4.6 i 6.6.",
        "Rodzaj i termin podania immunoglobulin/preparatów krwi.",
        "Dokładna charakterystyka immunosupresji, w tym lek, dawka i czas zakończenia terapii.",
        "Wiek, wskazanie, uprawnienia do szczepienia i zgoda zgodnie z aktualnymi przepisami.",
      ],
      sources: [
        { label: "Priorix — Charakterystyka Produktu Leczniczego (SmPC)", url: "https://www.medicines.org.uk/emc/product/1159/smpc", sections: ["4.3", "4.4", "4.5", "4.6", "6.6"] },
      ],
    }
];
