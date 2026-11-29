import type { QualificationAlgorithm } from "../types";
import { commonQuestions, commonRules } from "../shared";

export const hpvAlgorithms: QualificationAlgorithm[] = [
  {
      id: "gardasil-9",
      vaccine: "HPV",
      product: "Gardasil 9",
      version: "0.1.0",
      checkedAt: "2026-11-29",
      status: "draft_requires_pharmacist_review",
      indicationSummary: "Szczepionka rekombinowana, niezawierająca żywego wirusa. ChPL obejmuje czynne uodparnianie od 9. roku życia; schemat zależy od wieku w chwili pierwszej dawki. Kwalifikacja do szczepienia w aptece wymaga osobnego sprawdzenia kryteriów wieku i uprawnień.",
      questions: [
        ...commonQuestions,
        {
          id: "age-under-15-at-first-dose",
          text: "Czy pacjent miał mniej niż 15 lat w dniu pierwszej dawki Gardasil 9?",
          purpose: "Schemat 2- lub 3-dawkowy zależy od wieku w chwili pierwszej dawki. Sprawdź dokładne daty i aktualną ChPL.",
        },
        {
          id: "dose-dates",
          text: "Ile dawek HPV pacjent otrzymał, jakie to były preparaty i w jakich datach?",
          purpose: "Ustal pełną historię dawek. Nie zakładaj, że każda dawka lub produkt może być dowolnie zamieniany.",
        },
        {
          id: "previous-hpv-hypersensitivity",
          text: "Czy po Gardasil 9, Gardasil lub Silgard wystąpiła nadwrażliwość?",
          purpose: "Nadwrażliwość po wcześniejszym podaniu wymienionych preparatów jest przeciwwskazaniem do Gardasil 9.",
        },
        {
          id: "syncope",
          text: "Czy pacjent miał omdlenie po iniekcji lub szczepieniu?",
          purpose: "Zaplanuj bezpieczną pozycję i obserwację; omdlenie nie jest samo w sobie przeciwwskazaniem.",
        },
        {
          id: "pregnancy-hpv",
          text: "Czy pacjentka jest w ciąży?",
          purpose: "Nie zaleca się stosowania Gardasil 9 w ciąży; szczepienie należy odroczyć do zakończenia ciąży zgodnie z ChPL.",
        },
        {
          id: "thrombocytopenia",
          text: "Czy występuje małopłytkowość lub zaburzenie krzepnięcia zwiększające ryzyko krwawienia po podaniu domięśniowym?",
          purpose: "To środek ostrożności związany z drogą domięśniową, a nie automatyczne przeciwwskazanie.",
        },
      ],
      rules: [
        ...commonRules,
        {
          id: "previous-hpv-hypersensitivity",
          when: [{ questionId: "previous-hpv-hypersensitivity", answer: "yes" }],
          outcome: "do_not_vaccinate",
          explanation: "ChPL wskazuje, że osoby z nadwrażliwością po wcześniejszym Gardasil 9 lub Gardasil/Silgard nie powinny otrzymać Gardasil 9.",
          source: "Gardasil 9 ChPL, punkt 4.3",
        },
        {
          id: "pregnancy",
          when: [{ questionId: "pregnancy-hpv", answer: "yes" }],
          outcome: "defer_and_reassess",
          explanation: "Odrocz podanie do zakończenia ciąży; nie jest to wskazanie do rozpoczynania szczepienia w ciąży.",
          source: "Gardasil 9 ChPL, punkt 4.6",
        },
      ],
      alwaysVerify: [
        "Wiek w chwili pierwszej dawki i aktualny schemat dawkowania z punktu 4.2 ChPL.",
        "Daty, nazwy preparatów i kompletność wcześniejszego cyklu.",
        "Aktualna polska ChPL Gardasil 9, punkty 4.1–4.6.",
        "Ciąża, nadwrażliwość po wcześniejszych dawkach i ryzyko krwawienia.",
        "Nie utożsamiaj szczepienia HPV z leczeniem istniejącego zakażenia HPV.",
      ],
      sources: [
        { label: "EMA — Gardasil 9, polska ChPL", url: "https://www.ema.europa.eu/pl/documents/product-information/gardasil-9-epar-product-information_pl.pdf", sections: ["4.1", "4.2", "4.3", "4.4", "4.6"] },
      ],
    }
];
