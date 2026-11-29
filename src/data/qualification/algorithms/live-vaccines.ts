import type { QualificationAlgorithm } from "../types";
import { commonQuestions, commonRules } from "../shared";

export const liveVaccinesAlgorithms: QualificationAlgorithm[] = [
  {
      id: "priorix-mmr",
      vaccine: "Odra, świnka, różyczka (MMR)",
      product: "Priorix",
      version: "0.1.0",
      checkedAt: "2026-11-29",
      status: "draft_requires_pharmacist_review",
      indicationSummary: "Żywa, atenuowana szczepionka MMR. Wywiad musi szczególnie uwzględniać ciążę, ciężką immunosupresję, ciężką reakcję na składniki oraz podanie immunoglobulin lub preparatów krwi. Zakres kwalifikacji w aptece i wiek pacjenta trzeba potwierdzić niezależnie od wskazania rejestracyjnego.",
      questions: [
        ...commonQuestions,
        {
          id: "pregnancy",
          text: "Czy pacjentka jest w ciąży lub może być w ciąży?",
          purpose: "Ciąża jest przeciwwskazaniem do szczepionki żywej MMR. W razie niepewności nie podawaj szczepionki i wyjaśnij sytuację.",
        },
        {
          id: "pregnancy-plans",
          text: "Czy pacjentka planuje ciążę w najbliższym miesiącu?",
          purpose: "Po szczepieniu MMR należy unikać zajścia w ciążę przez okres wskazany w aktualnej ChPL (dla Priorix 1 miesiąc).",
        },
        {
          id: "severe-immunodeficiency",
          text: "Czy występuje ciężki pierwotny lub wtórny niedobór odporności albo aktualne leczenie immunosupresyjne?",
          purpose: "Żywe szczepionki mogą być przeciwwskazane przy ciężkiej immunosupresji. Ustal dokładne rozpoznanie, lek, dawkę i czas terapii.",
        },
        {
          id: "blood-products",
          text: "Czy w ostatnim czasie podano krew, preparaty krwi lub immunoglobuliny?",
          purpose: "Przeciwciała biernie nabyte mogą zaburzać odpowiedź na żywą szczepionkę. Ustal produkt i datę; odstęp zależy od preparatu i ChPL.",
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
        {
          id: "recent-live-vaccine",
          text: "Czy w ostatnim czasie podano inną szczepionkę żywą? Jaki preparat i kiedy?",
          purpose: "Sprawdź wymagane odstępy między szczepionkami żywymi oraz możliwość podania tego samego dnia zgodnie z ChPL.",
        },
      ],
      rules: [
        ...commonRules,
        {
          id: "pregnancy",
          when: [{ questionId: "pregnancy", answer: "yes" }],
          outcome: "do_not_vaccinate",
          explanation: "Nie podawaj Priorix w ciąży — ciąża jest przeciwwskazaniem dla tej żywej szczepionki.",
          source: "Priorix SmPC/ChPL, punkt 4.3",
        },
        {
          id: "severe-immunodeficiency",
          when: [{ questionId: "severe-immunodeficiency", answer: "yes" }],
          outcome: "do_not_vaccinate",
          explanation: "Ciężki niedobór odporności lub aktualne leczenie immunosupresyjne może stanowić przeciwwskazanie do żywej szczepionki. Nie podawaj bez jednoznacznego wyjaśnienia stanu i weryfikacji ChPL.",
          source: "Priorix SmPC/ChPL, punkt 4.3",
        },
        {
          id: "blood-products",
          when: [{ questionId: "blood-products", answer: "yes" }],
          outcome: "medical_review",
          explanation: "Ustal rodzaj preparatu krwi/immunoglobuliny i datę podania. Nie wyliczaj odstępu z pamięci — zastosuj aktualną tabelę z ChPL.",
          source: "Priorix SmPC/ChPL, punkty 4.5 i 4.4",
        },
        {
          id: "pregnancy-plans",
          when: [{ questionId: "pregnancy-plans", answer: "yes" }],
          outcome: "medical_review",
          explanation: "Omów zalecany okres unikania ciąży po szczepieniu. Dla Priorix ChPL wskazuje miesiąc; potwierdź aktualną polską wersję dokumentu.",
          source: "Priorix SmPC/ChPL, punkty 4.3 i 4.6",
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
