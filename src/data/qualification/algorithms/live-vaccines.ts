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
      version: "0.2.0",
      checkedAt: "2026-11-29",
      status: "draft_requires_pharmacist_review",
      indicationSummary: "Żywa, atenuowana szczepionka MMR. Wywiad musi szczególnie uwzględniać ciążę, ciężką immunosupresję, ciężką reakcję na składniki oraz podanie immunoglobulin lub preparatów krwi. Zakres kwalifikacji w aptece i wiek pacjenta trzeba potwierdzić niezależnie od wskazania rejestracyjnego.",
      questions: [
        ...commonQuestions,
        ...liveVaccineSafetyQuestions,
        {
          id: "adult-18-plus-mmr",
          text: "Czy pacjent ukończył 18 lat?",
          purpose: "Ten moduł dotyczy wstępnego przesiewu dorosłych w aptece. Dzieci i młodzież wymagają odrębnej ścieżki szczepień.",
        },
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
          id: "mmr-under-18",
          when: [{ questionId: "adult-18-plus-mmr", answer: "no" }],
          outcome: "medical_review",
          explanation: "Pacjent nie ukończył 18 lat. Nie prowadź kwalifikacji według aptecznej ścieżki dla dorosłych; skieruj do POZ i odrębnej ścieżki pediatrycznej.",
          source: "PSO 2027, część I.A i III.L; aktualne zasady realizacji szczepień w aptece.",
        },
        {
          id: "priorix-neomycin-allergy",
          when: [{ questionId: "neomycin", answer: "yes" }],
          outcome: "do_not_vaccinate",
          explanation: "Potwierdzona nadwrażliwość na neomycynę jest przeciwwskazaniem do Priorix. Kontaktowe zapalenie skóry po neomycynie nie jest tym samym i samo w sobie nie stanowi przeciwwskazania — zweryfikuj rodzaj reakcji.",
          source: "Polska ChPL Priorix, punkt 4.3.",
        },
        {
          id: "priorix-egg-allergy-review",
          when: [{ questionId: "egg-allergy", answer: "yes" }],
          outcome: "medical_review",
          explanation: "Alergia na białko jaja wymaga ustalenia charakteru reakcji i sprawdzenia aktualnego punktu 4.4 ChPL. Nie traktuj każdej alergii na jajo jako automatycznego przeciwwskazania.",
          source: "Polska ChPL Priorix, punkt 4.4.",
        },
        {
          id: "priorix-recent-live-vaccine",
          when: [{ questionId: "recent-live-vaccine", answer: "yes" }],
          outcome: "verify_eligibility",
          explanation: "Ustal nazwę i datę ostatniej szczepionki żywej. Jeśli nie podano jej tego samego dnia, sprawdź wymagany odstęp — dla różnych żywych szczepionek podawanych w iniekcji zwykle co najmniej 4 tygodnie.",
          source: "Polska ChPL Priorix, punkt 4.5; Szczepienia.Info — ogólne zasady stosowania szczepionek.",
        },
        {
          id: "priorix-bleeding-risk",
          when: [{ questionId: "bleeding-risk", answer: "yes" }],
          outcome: "medical_review",
          explanation: "Przy małopłytkowości lub zaburzeniach krzepnięcia ChPL zaleca podanie podskórne. Ustal rozpoznanie, leczenie i właściwą drogę podania; nie traktuj tego automatycznie jako przeciwwskazania.",
          source: "Polska ChPL Priorix, punkt 4.2 i 4.4.",
        },
        {
          id: "priorix-previous-dose",
          when: [{ questionId: "previous-dose", answer: "yes" }],
          outcome: "verify_eligibility",
          explanation: "Pacjent otrzymał wcześniej szczepionkę MMR. Ustal liczbę i daty dawek oraz dokumentację odporności; nie zakładaj, że jedna wcześniejsza dawka oznacza pełny schemat.",
          source: "PSO 2027, część III.L; Priorix ChPL, punkt 4.2.",
        },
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
        { label: "URPL — polska Charakterystyka Produktu Leczniczego Priorix", url: "https://rejestrymedyczne.ezdrowie.gov.pl/api/rpl/medicinal-products/22425/characteristic", sections: ["4.3", "4.4", "4.5", "4.6", "6.6"] },
      ],
    }
];
