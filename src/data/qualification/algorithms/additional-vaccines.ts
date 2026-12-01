import type { QualificationAlgorithm, VaccineType } from "../types";
import { commonQuestions, commonRules, liveVaccineSafetyQuestions, liveVaccineSafetyRules } from "../shared";

type DraftDefinition = {
  id: string;
  vaccine: string;
  product: string;
  vaccineType: VaccineType;
  summary: string;
  extraQuestion: string;
  extraPurpose: string;
  live?: boolean;
  sources: Array<{ label: string; url: string; sections: string[] }>;
};

function createDraft(definition: DraftDefinition): QualificationAlgorithm {
  const ageId = `${definition.id}-adult-18-plus`;
  const doseId = `${definition.id}-dose-history`;
  const questions = [
    ...commonQuestions.filter((question) => question.id !== "previous-dose"),
    {
      id: ageId,
      evidenceRequirement: "patient_reported_allowed" as const,
      text: "Czy pacjent ukończył 18 lat?",
      purpose: "Moduł przesiewowy przeznaczony do treningu ścieżki dla dorosłych. Zakres wieku i uprawnienia do realizacji szczepienia trzeba potwierdzić według aktualnych przepisów i ChPL.",
    },
    {
      id: `${definition.id}-indication`,
      evidenceRequirement: "patient_reported_allowed" as const,
      text: definition.extraQuestion,
      purpose: definition.extraPurpose,
    },
    {
      id: doseId,
      evidenceRequirement: "documented" as const,
      text: "Czy dostępna jest dokumentacja wcześniejszych dawek tej szczepionki lub szczepień przeciw tej chorobie?",
      purpose: "Ustal nazwę preparatu, daty, liczbę dawek, schemat i odstępy. Brak dokumentacji nie oznacza braku wcześniejszych szczepień.",
    },
    ...(definition.live ? liveVaccineSafetyQuestions : []),
  ];
  return {
    id: definition.id,
    pathway: "routine",
    vaccineType: definition.vaccineType,
    productId: `product-to-be-confirmed-${definition.id}`,
    vaccine: definition.vaccine,
    product: definition.product,
    version: "0.1.0",
    checkedAt: "2026-12-01",
    status: "draft_requires_pharmacist_review",
    indicationSummary: definition.summary,
    questions,
    rules: [
      ...commonRules,
      ...(definition.live ? liveVaccineSafetyRules : []),
      {
        id: `${definition.id}-under-18`,
        when: [{ questionId: ageId, answer: "no" }],
        outcome: "medical_review",
        explanation: "Pacjent nie ukończył 18 lat. Nie stosuj tego treningowego algorytmu dla dorosłych; zweryfikuj właściwą ścieżkę pediatryczną i miejsce realizacji.",
        source: "Aktualne przepisy dotyczące szczepień w aptece; PSO właściwy dla danego roku.",
      },
      {
        id: `${definition.id}-dose-history`,
        when: [{ questionId: doseId, answer: "yes" }],
        outcome: "verify_eligibility",
        explanation: "Przed ustaleniem kolejnej dawki odtwórz pełną historię szczepień i zweryfikuj schemat właściwy dla konkretnego produktu. Nie rozpoczynaj cyklu od początku bez sprawdzenia zaleceń.",
        source: "Aktualna ChPL wybranego produktu, punkt 4.2; aktualne zalecenia krajowe.",
      },
      {
        id: `${definition.id}-indication-review`,
        when: [{ questionId: `${definition.id}-indication`, answer: "yes" }],
        outcome: "proceed_to_full_assessment",
        explanation: "Odpowiedź wskazuje na możliwe wskazanie do szczepienia. Potwierdź dokładne wskazanie, grupę wieku, produkt, schemat i uprawnienia; to nie jest automatyczna zgoda na podanie.",
        source: "Aktualna ChPL wybranego produktu, punkt 4.1; aktualne zalecenia krajowe.",
      },
    ],
    alwaysVerify: [
      "Wybierz konkretny produkt i sprawdź jego aktualną polską ChPL, zwłaszcza punkty 4.1–4.6.",
      "Potwierdź wiek, wskazanie, uprawnienia farmaceuty i miejsce realizacji świadczenia.",
      "Zweryfikuj dokumentację wcześniejszych dawek, odstępy i schemat uzupełniający.",
      "Nie utożsamiaj braku danych z odpowiedzią przeczącą.",
      "Sprawdź możliwość jednoczesnego podania innych szczepionek i wymagane odstępy.",
      "W razie niejasnej historii alergii, ciężkiej reakcji lub immunosupresji zatrzymaj automatyczną ścieżkę i skieruj do oceny.",
      ...(definition.live ? [
        "To szczepionka żywa: osobno zweryfikuj ciążę, niedobory odporności, immunosupresję, preparaty krwi i odstępy od innych szczepionek żywych.",
      ] : []),
    ],
    sources: definition.sources,
    learningPoints: [
      "To wersja robocza do treningu, a nie narzędzie do podejmowania rzeczywistych decyzji klinicznych.",
      "Nie przenoś schematów ani przeciwwskazań pomiędzy różnymi produktami tej samej grupy.",
    ],
  };
}

const registrySources = [
  { label: "URPL — Rejestr Produktów Leczniczych (wyszukaj aktualną ChPL konkretnego preparatu)", url: "https://rejestry.ezdrowie.gov.pl/rpl/search/public", sections: ["4.1", "4.2", "4.3", "4.4", "4.5", "4.6"] },
  { label: "NIZP PZH — Szczepienia.Info", url: "https://szczepienia.pzh.gov.pl/", sections: ["zalecenia i schematy szczepień"] },
];

export const hepatitisAVaccineAlgorithms: QualificationAlgorithm[] = [
  createDraft({
    id: "hepatitis-a-adults", vaccine: "Wirusowe zapalenie wątroby typu A (WZW A)",
    product: "Szczepionka przeciw WZW A — produkt do wyboru",
    vaccineType: "inactivated",
    summary: "Przesiew przed szczepieniem przeciw WZW A u dorosłych. Wskazanie, liczba dawek, odstęp i możliwość zastosowania preparatu skojarzonego muszą być ustalone dla konkretnego produktu.",
    extraQuestion: "Czy występuje wskazanie do szczepienia przeciw WZW A, np. podróż, ekspozycja lub zwiększone ryzyko zakażenia?",
    extraPurpose: "Ustal rodzaj i termin ekspozycji, cel podróży oraz czynniki ryzyka. W razie kontaktu z osobą zakażoną pilnie zweryfikuj zasady profilaktyki poekspozycyjnej.",
    sources: registrySources,
  }),
];

export const hepatitisBVaccineAlgorithms: QualificationAlgorithm[] = [
  createDraft({
    id: "hepatitis-b-adults", vaccine: "Wirusowe zapalenie wątroby typu B (WZW B)",
    product: "Szczepionka przeciw WZW B — produkt do wyboru",
    vaccineType: "recombinant",
    summary: "Przesiew przed szczepieniem przeciw WZW B. Uwzględnij status HBsAg/anty-HBc/anty-HBs, ryzyko ekspozycji, wcześniejsze dawki i szczególne grupy pacjentów; nie interpretuj wyników serologii bez właściwego kontekstu klinicznego.",
    extraQuestion: "Czy pacjent ma wskazanie do szczepienia przeciw WZW B lub nie ma udokumentowanego pełnego cyklu?",
    extraPurpose: "Ustal wcześniejsze szczepienia, ryzyko zawodowe/seksualne/medyczne, ewentualne wyniki badań i potrzebę pilnej profilaktyki poekspozycyjnej.",
    sources: registrySources,
  }),
];

export const varicellaVaccineAlgorithms: QualificationAlgorithm[] = [
  createDraft({
    id: "varicella-adults", vaccine: "Ospa wietrzna",
    product: "Szczepionka przeciw ospie wietrznej — produkt do wyboru",
    vaccineType: "live_attenuated",
    summary: "Przesiew przed szczepieniem żywą szczepionką przeciw ospie wietrznej. Kluczowe jest ustalenie dowodów odporności, ciąży, immunosupresji i historii preparatów krwi.",
    extraQuestion: "Czy pacjent nie chorował na ospę wietrzną i nie ma udokumentowanego szczepienia ani innego wiarygodnego dowodu odporności?",
    extraPurpose: "Ustal przebycie choroby, liczbę i daty dawek, dokumentację odporności oraz ewentualny kontakt z osobą chorą. Nie zakładaj podatności wyłącznie na podstawie braku pamięci.",
    live: true,
    sources: registrySources,
  }),
];

export const tetanusDiphtheriaVaccineAlgorithms: QualificationAlgorithm[] = [
  createDraft({
    id: "td-adult-booster", vaccine: "Błonica i tężec (Td)",
    product: "Szczepionka Td — produkt do wyboru",
    vaccineType: "inactivated",
    summary: "Rutynowe szczepienie przypominające przeciw błonicy i tężcowi u dorosłych. Nie zastępuje indywidualnego postępowania po zranieniu ani schematu uzupełniającego przy nieznanej historii szczepień.",
    extraQuestion: "Czy zbliża się termin dawki przypominającej przeciw błonicy i tężcowi lub istnieje wskazanie do uzupełnienia szczepień?",
    extraPurpose: "Ustal datę ostatniej dawki, pełność szczepienia podstawowego, rodzaj poprzedniego preparatu oraz czy sytuacja dotyczy rutynowej profilaktyki, czy ekspozycji/zranienia.",
    sources: registrySources,
  }),
];

export const typhoidVaccineAlgorithms: QualificationAlgorithm[] = [
  createDraft({
    id: "typhoid-adults", vaccine: "Dur brzuszny",
    product: "Szczepionka przeciw durowi brzusznemu — produkt i postać do potwierdzenia",
    vaccineType: "inactivated",
    summary: "Przesiew przed szczepieniem przeciw durowi brzusznemu, przede wszystkim w kontekście podróży. Ten moduł obejmuje wyłącznie ścieżkę preparatu iniekcyjnego; doustna szczepionka żywa wymaga osobnego algorytmu i nie może być traktowana zamiennie.",
    extraQuestion: "Czy pacjent planuje podróż lub ma inne wskazanie do profilaktyki duru brzusznego?",
    extraPurpose: "Ustal kraj, region, termin wyjazdu, charakter podróży i czas pozostały do ekspozycji. Skieruj do poradni medycyny podróży, jeśli zakres profilaktyki wykracza poza ten moduł.",
    sources: registrySources,
  }),
];

export const yellowFeverVaccineAlgorithms: QualificationAlgorithm[] = [
  createDraft({
    id: "yellow-fever-adults", vaccine: "Żółta gorączka",
    product: "Szczepionka przeciw żółtej gorączce — produkt do potwierdzenia",
    vaccineType: "live_attenuated",
    summary: "Przesiew przed szczepieniem żywą szczepionką przeciw żółtej gorączce. Szczepienie wymaga oceny ryzyka podróży, przeciwwskazań do szczepionki żywej oraz zasad wydawania Międzynarodowego Świadectwa Szczepienia. Nie każda apteczna ścieżka realizacji obejmuje certyfikację.",
    extraQuestion: "Czy pacjent podróżuje do obszaru, w którym szczepienie przeciw żółtej gorączce jest zalecane lub wymagane?",
    extraPurpose: "Ustal dokładny plan podróży, kraje tranzytowe, wymagania wjazdowe i termin wyjazdu. Potwierdź, czy punkt realizacji ma uprawnienia do wykonania szczepienia i wydania certyfikatu.",
    live: true,
    sources: [
      ...registrySources,
      { label: "WHO — International Travel and Health", url: "https://www.who.int/health-topics/yellow-fever", sections: ["country requirements", "contraindications and precautions"] },
    ],
  }),
];

export const polioVaccineAlgorithms: QualificationAlgorithm[] = [
  createDraft({
    id: "polio-ipv-adults", vaccine: "Poliomyelitis (IPV)",
    product: "Inaktywowana szczepionka przeciw poliomyelitis — produkt do potwierdzenia",
    vaccineType: "inactivated",
    summary: "Przesiew przed szczepieniem IPV u dorosłych, w szczególności przed podróżą lub przy niepełnej dokumentacji szczepień. Nie łącz tej ścieżki z Tdap-IPV — produkt skojarzony ma odrębne wskazania i ChPL.",
    extraQuestion: "Czy pacjent ma wskazanie do dawki przypominającej IPV, np. z powodu podróży, ekspozycji lub niepełnego szczepienia?",
    extraPurpose: "Ustal historię szczepienia podstawowego, ostatnią dawkę, cel i termin podróży oraz aktualne zalecenia dla kraju docelowego.",
    sources: [
      ...registrySources,
      { label: "WHO — Poliomyelitis", url: "https://www.who.int/health-topics/poliomyelitis", sections: ["travel vaccination recommendations"] },
    ],
  }),
];

export const meningococcalBVaccineAlgorithms: QualificationAlgorithm[] = [
  createDraft({
    id: "meningococcal-b-adults", vaccine: "Meningokoki grupy B (MenB)",
    product: "Szczepionka MenB — produkt do potwierdzenia",
    vaccineType: "recombinant",
    summary: "Przesiew przed szczepieniem przeciw meningokokom grupy B. Wskazania zależą od wieku, czynników ryzyka, sytuacji epidemiologicznej i konkretnego produktu; schematy MenB nie są zamienne między preparatami.",
    extraQuestion: "Czy pacjent należy do grupy, której zaleca się szczepienie MenB, lub ma inne wskazanie epidemiologiczne/indywidualne?",
    extraPurpose: "Ustal asplenię, niedobory dopełniacza, leczenie inhibitorami dopełniacza, ekspozycję zawodową, ognisko epidemiczne i planowane podróże. Zweryfikuj wskazanie oraz schemat dla konkretnego preparatu.",
    sources: registrySources,
  }),
];

export const meningococcalACWYVaccineAlgorithms: QualificationAlgorithm[] = [
  createDraft({
    id: "meningococcal-acwy-adults", vaccine: "Meningokoki grup A, C, W, Y (MenACWY)",
    product: "Szczepionka MenACWY — produkt do potwierdzenia",
    vaccineType: "conjugate",
    summary: "Przesiew przed szczepieniem skoniugowaną szczepionką MenACWY. Ustal wskazanie, wcześniejsze dawki, rodzaj preparatu i ewentualne dawki przypominające; nie utożsamiaj MenACWY z MenB.",
    extraQuestion: "Czy pacjent ma wskazanie do szczepienia MenACWY, np. z powodu czynników ryzyka, podróży lub wymagań epidemiologicznych?",
    extraPurpose: "Ustal asplenię, niedobory dopełniacza, leczenie inhibitorami dopełniacza, ekspozycję, podróż i wymagania wjazdowe. Potwierdź konkretny serogrupowy zakres preparatu.",
    sources: [
      ...registrySources,
      { label: "WHO — Meningococcal disease", url: "https://www.who.int/news-room/fact-sheets/detail/meningitis", sections: ["meningococcal disease prevention"] },
    ],
  }),
];

export const tdapIpvVaccineAlgorithms: QualificationAlgorithm[] = [
  createDraft({
    id: "tdap-ipv-adults", vaccine: "Błonica, tężec, krztusiec i poliomyelitis (Tdap-IPV)",
    product: "Szczepionka skojarzona Tdap-IPV — produkt do potwierdzenia",
    vaccineType: "mixed",
    summary: "Odrębna ścieżka dla preparatu skojarzonego Tdap-IPV. Nie utożsamiaj jej z samym Tdap, Td ani monowalentnym IPV. Wskazanie i schemat zależą od konkretnego produktu oraz wcześniejszych dawek wszystkich składników.",
    extraQuestion: "Czy pacjent ma wskazanie do dawki przypominającej lub uzupełniającej preparatem Tdap-IPV, np. z powodu niepełnego szczepienia albo podróży?",
    extraPurpose: "Ustal osobno historię szczepień przeciw błonicy, tężcowi, krztuścowi i polio; sprawdź daty, preparaty, dawki i cel szczepienia. Nie składaj schematu z antygenów bez weryfikacji ChPL.",
    sources: registrySources,
  }),
];
