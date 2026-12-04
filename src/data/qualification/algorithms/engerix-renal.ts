import type { QualificationAlgorithm } from "../types";
import { hepatitisBVaccineAlgorithms } from "./additional-vaccines";

const base = hepatitisBVaccineAlgorithms.find((algorithm) => algorithm.id === "hepatitis-b-adults");
if (!base) throw new Error("Missing Engerix B adult base algorithm");

const renalDialysisQuestion = base.questions.find((question) => question.id === "engerix-renal-dialysis");
if (!renalDialysisQuestion) throw new Error("Missing Engerix B renal/dialysis question");

export const engerixB20RenalAlgorithm: QualificationAlgorithm = {
  ...base,
  id: "hepatitis-b-engerix-b-20-renal-adults",
  product: "Engerix B 20 µg — podwójna dawka w PChN/dializie",
  version: "1.0.0",
  checkedAt: "2026-12-04",
  indicationSummary:
    "Produktowa ścieżka Engerix B 20 µg dla dorosłych z zaawansowaną przewlekłą chorobą nerek (w tym w okresie przed dializą i dializowanych). ChPL przewiduje cztery podwójne dawki 2 × 20 µg w schemacie 0, 1, 2 i 6 miesięcy. Nie jest to standardowy schemat dla pozostałych dorosłych ani profilaktyka poekspozycyjna.",
  questions: [
    ...base.questions.filter(
      (question) => question.id !== "engerix-schedule" && question.id !== "engerix-renal-dialysis",
    ),
    {
      ...renalDialysisQuestion,
      evidenceRequirement: "documented",
      text: "Czy pacjent ma zaawansowaną przewlekłą chorobę nerek (eGFR <30 ml/min/1,73 m²), jest w okresie przed dializą lub jest dializowany?",
      purpose:
        "Ta ścieżka dotyczy wyłącznie zaawansowanej PChN. ChPL Engerix B dla osób od 16 lat z niewydolnością nerek/dializowanych przewiduje cztery podwójne dawki 2 × 20 µg w miesiącach 0, 1, 2 i 6.",
    },
    {
      id: "engerix-renal-plan",
      evidenceRequirement: "documented",
      text: "Czy wskazanie do podwójnego schematu i plan monitorowania anty-HBs są udokumentowane?",
      purpose:
        "Przed rozpoczęciem potwierdź wskazanie, schemat 0–1–2–6 miesięcy oraz plan oznaczenia anty-HBs 1–2 miesiące po ostatniej dawce i dalszego monitorowania w PChN/dializie.",
      showWhen: { questionId: "engerix-renal-dialysis", answer: "yes" },
    },
  ],
  rules: [
    ...base.rules.filter(
      (rule) => !["engerix-renal-dialysis", "engerix-accelerated", "engerix-proceed"].includes(rule.id),
    ),
    {
      id: "engerix-renal-not-indicated",
      when: [{ questionId: "engerix-renal-dialysis", answer: "no" }],
      outcome: "verify_eligibility",
      explanation:
        "Nie potwierdzono wskazania do podwójnego schematu Engerix B w zaawansowanej PChN. Nie stosuj tej ścieżki jako alternatywy dla standardowego schematu 0, 1 i 6 miesięcy.",
      source: "ChPL Engerix B 20 µg, punkt 4.2; polskie zalecenia dla pacjentów z zaawansowaną PChN.",
    },
    {
      id: "engerix-renal-plan-missing",
      when: [
        { questionId: "engerix-renal-dialysis", answer: "yes" },
        { questionId: "engerix-renal-plan", answer: "no" },
      ],
      outcome: "medical_review",
      explanation:
        "Nie udokumentowano planu podwójnego schematu i monitorowania anty-HBs. Ustal plan z lekarzem prowadzącym przed rozpoczęciem szczepienia.",
      source: "ChPL Engerix B 20 µg, punkt 4.2; polskie zalecenia dla pacjentów z zaawansowaną PChN.",
    },
    {
      id: "engerix-renal-proceed",
      when: [
        { questionId: "engerix-adult-18-plus", answer: "yes" },
        { questionId: "engerix-indication", answer: "yes" },
        { questionId: "engerix-dose-history", answer: "no" },
        { questionId: "engerix-serology", answer: "no" },
        { questionId: "engerix-renal-dialysis", answer: "yes" },
        { questionId: "engerix-renal-plan", answer: "yes" },
        { questionId: "engerix-immunocompromise", answer: "no" },
        { questionId: "engerix-chronic-liver", answer: "no" },
        { questionId: "engerix-pregnancy", answer: "no" },
        { questionId: "engerix-exposure", answer: "no" },
        { questionId: "engerix-component-allergy", answer: "no" },
        { questionId: "acute-severe-illness", answer: "no" },
        { questionId: "severe-allergy-to-product", answer: "no" },
        { questionId: "uncertain-allergy-history", answer: "no" },
        { questionId: "bleeding-risk", answer: "no" },
      ],
      outcome: "proceed_to_full_assessment",
      explanation:
        "Wstępny przesiew nie wykazał opisanych przeszkód. Dla dorosłych z zaawansowaną PChN ChPL Engerix B przewiduje cztery podwójne dawki 2 × 20 µg w miesiącach 0, 1, 2 i 6. Przejdź do pełnej oceny farmaceutycznej, potwierdź dokumentację, schemat, serologię, aktualną ChPL i uprawnienia. To nie jest automatyczna zgoda na podanie.",
      source: "ChPL Engerix B 20 µg, punkt 4.2; polskie zalecenia dla pacjentów z zaawansowaną PChN.",
    },
  ],
  alwaysVerify: [
    "To odrębna ścieżka dla dorosłych z zaawansowaną PChN (eGFR <30 ml/min/1,73 m²), w tym przed dializą i w dializoterapii.",
    "Schemat podstawowy: cztery podwójne dawki — 2 × 20 µg (łącznie 40 µg na wizytę) w miesiącach 0, 1, 2 i 6. Nie stosuj tu standardowego schematu 0, 1, 6 ani schematu przyspieszonego 0, 1, 2, 12.",
    "Oznacz anty-HBs 1–2 miesiące po zakończeniu całego cyklu. Poziom <10 mIU/ml oznacza niewystarczającą odpowiedź; polskie zalecenia dla PChN przewidują powtórzenie pełnego cyklu po ocenie lekarskiej.",
    "U pacjentów dializowanych regularnie monitoruj anty-HBs, zwykle co 6–12 miesięcy; dawkę przypominającą rozważaj zgodnie z zaleceniami, gdy poziom spadnie poniżej 10 mIU/ml.",
    "Jeśli pacjent otrzymał wcześniej dawki dowolnej szczepionki HBV, odtwórz produkt, dawkę i daty. Nie rozpoczynaj cyklu od nowa automatycznie.",
    "Świeża ekspozycja na HBV może wymagać pilnej oceny HBIg i szczepienia w różne miejsca — PEP jest poza zakresem tego algorytmu.",
    "Przed użyciem sprawdź aktualną polską ChPL Engerix B 20 µg, punkty 4.1–4.6, oraz lokalne zalecenia nefrologiczne.",
  ],
  sources: [
    ...base.sources,
    {
      label: "URPL — ChPL Engerix B 20 µg, produkt 19604",
      url: "https://rejestry.ezdrowie.gov.pl/api/rpl/medicinal-products/19604/characteristic",
      sections: ["4.1–4.6", "schemat dla niewydolności nerek i hemodializy"],
    },
    {
      label: "Polska Grupa Ekspertów HBV — zalecenia 2026",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13559702/",
      sections: ["monitorowanie anty-HBs", "szczepienie osób z zaawansowaną niewydolnością nerek"],
    },
    {
      label: "NIZP PZH — Kalendarz szczepień dorosłych 2026, strona 33",
      url: "https://szczepienia.pzh.gov.pl/wp-content/uploads/2026/01/szczepienia_ochrona-zdrowie_wyd_3_-poprawiony.pdf#page=33",
      sections: ["Engerix B 2 × 20 µg w schemacie 0–1–2–6", "powtórzenie całego cyklu przy anti-HBs <10 mIU/ml", "monitorowanie co 6–12 miesięcy"],
    },
    {
      label: "Medycyna Praktyczna — szczepienie pacjentów z przewlekłą chorobą nerek",
      url: "https://www.mp.pl/szczepienia/ekspert/wzw_typu_b_ekspert/wzwb-schemat/307699,jak-kontynuowac-szczepienie-przeciwko-wzw-typu-b-u-pacjenta-z-przewlekla-choroba-nerek",
      sections: ["podwójna dawka Engerix B", "schemat 0, 1, 2, 6 miesięcy", "monitorowanie anty-HBs"],
    },
  ],
  learningPoints: [
    "Podwójna dawka Engerix B 2 × 20 µg w schemacie 0–1–2–6 miesięcy jest odrębną ścieżką dla zaawansowanej PChN, a nie zwykłym przyspieszeniem cyklu.",
    "W PChN skuteczność szczepienia należy ocenić badaniem anty-HBs 1–2 miesiące po ostatniej dawce.",
    "Nie przenoś schematu Engerix B 0–1–2–6 na Euvax B, HBVaxPro 40 ani Fendrix.",
  ],
};
