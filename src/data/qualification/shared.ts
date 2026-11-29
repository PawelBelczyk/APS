import type { AlgorithmQuestion, AlgorithmRule } from "./types";

const commonQuestions: AlgorithmQuestion[] = [
  {
    id: "acute-severe-illness",
    text: "Czy występuje obecnie ostra choroba z gorączką lub istotnym pogorszeniem stanu ogólnego?",
    purpose: "Ostra choroba z gorączką może wymagać odroczenia; łagodna infekcja bez istotnych objawów nie jest automatycznie powodem odroczenia.",
  },
  {
    id: "severe-allergy-to-product",
    text: "Czy po wcześniejszej dawce tego preparatu lub jego składniku wystąpiła ciężka reakcja nadwrażliwości?",
    purpose: "Ustal nazwę preparatu, składnik, objawy, czas wystąpienia, leczenie i dokumentację.",
  },
  {
    id: "uncertain-allergy-history",
    text: "Czy występuje niejasna historia ciężkiej alergii lub anafilaksji, której związku z preparatem nie ustalono?",
    purpose: "Wymaga doprecyzowania i oceny składu konkretnego produktu; nie utożsamiaj każdej alergii z przeciwwskazaniem.",
  },
  {
    id: "bleeding-risk",
    text: "Czy występuje małopłytkowość, zaburzenie krzepnięcia lub leczenie przeciwkrzepliwe?",
    purpose: "Znaczenie zależy od drogi podania, konkretnego produktu i ryzyka krwawienia; nie jest to automatycznie przeciwwskazanie.",
  },
  {
    id: "previous-dose",
    text: "Czy pacjent otrzymał wcześniej dawkę tej szczepionki lub szczepionkę przeciw tej samej chorobie? Jeśli tak, kiedy i jaki preparat?",
    purpose: "Sprawdź dokumentację, odstępy, liczbę dawek i możliwość kontynuacji schematu.",
  },
];

const commonRules: AlgorithmRule[] = [
  {
    id: "acute-febrile-illness",
    when: [{ questionId: "acute-severe-illness", answer: "yes" }],
    outcome: "defer_and_reassess",
    explanation: "Odrocz ocenę do czasu poprawy stanu i ponownie przeprowadź kwalifikację. Jeśli objawy są ciężkie lub niepokojące, pacjent wymaga oceny medycznej.",
    source: "ChPL konkretnego produktu, punkt 4.4",
  },
  {
    id: "known-severe-product-hypersensitivity",
    when: [{ questionId: "severe-allergy-to-product", answer: "yes" }],
    outcome: "do_not_vaccinate",
    explanation: "Nie podawaj kolejnej dawki bez rozstrzygnięcia. Potwierdzona nadwrażliwość na substancję czynną lub składnik wymieniony w ChPL jest przeciwwskazaniem.",
    source: "ChPL konkretnego produktu, punkt 4.3",
  },
  {
    id: "unclear-severe-allergy",
    when: [{ questionId: "uncertain-allergy-history", answer: "yes" }],
    outcome: "medical_review",
    explanation: "Wyjaśnij rodzaj reakcji, podejrzany alergen i związek czasowy. Nie podejmuj decyzji na podstawie samego określenia „alergia”.",
    source: "ChPL konkretnego produktu, punkty 4.3–4.4",
  },
];

export { commonQuestions, commonRules };
