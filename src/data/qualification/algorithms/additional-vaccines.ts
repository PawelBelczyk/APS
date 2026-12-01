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


/**
 * Vivotif (Ty21a) is intentionally separate from injectable Typhim Vi.
 * Product-specific rules are based on the Polish SmPC linked below.
 * This remains a pharmacist-review draft, not an autonomous clinical decision.
 */
export const vivotifTyphoidAlgorithm: QualificationAlgorithm = {
  id: "typhoid-vivotif-adults",
  pathway: "routine",
  vaccineType: "live_attenuated",
  productId: "vivotif-38609",
  vaccine: "Dur brzuszny",
  product: "Vivotif — doustna szczepionka żywa Ty21a",
  version: "1.0.0",
  checkedAt: "2026-12-01",
  status: "draft_requires_pharmacist_review",
  indicationSummary: "Doustne czynne uodparnianie przeciw Salmonella Typhi u dorosłych. Vivotif jest odrębnym produktem żywym i nie może być traktowany zamiennie z iniekcyjną szczepionką polisacharydową Vi.",
  questions: [
    ...commonQuestions.filter((question) => question.id !== "previous-dose"),
    { id: "vivotif-adult-18-plus", evidenceRequirement: "patient_reported_allowed", text: "Czy pacjent ukończył 18 lat?", purpose: "Ten moduł dotyczy aptecznej ścieżki dla dorosłych. ChPL obejmuje również dzieci od 5 lat, ale nie rozszerza to zakresu kwalifikacji aptecznej." },
    { id: "vivotif-travel-indication", evidenceRequirement: "patient_reported_allowed", text: "Czy pacjent podróżuje do regionu występowania duru brzusznego lub ma inne wskazanie do szczepienia?", purpose: "Ustal kraj i region, daty pobytu, charakter podróży i aktualne zalecenia medycyny podróży. Szczepienie nie zastępuje higieny żywności i wody." },
    { id: "vivotif-travel-date", evidenceRequirement: "patient_reported_allowed", text: "Czy wyjazd do obszaru endemicznego nastąpi za mniej niż 14 dni?", purpose: "Pełny cykl trzeba ukończyć co najmniej tydzień przed wyjazdem; ochrona rozpoczyna się około 7–10 dni po trzeciej kapsułce. Krótki termin wymaga weryfikacji alternatywnej ścieżki." },
    { id: "vivotif-prior-dose", evidenceRequirement: "documented", text: "Czy pacjent przyjmował wcześniej Vivotif lub inny preparat przeciw durowi brzusznemu?", purpose: "Ustal dokładny produkt, daty wszystkich dawek i ukończenie cyklu. Nie przenoś schematu ani terminu przypominania z iniekcyjnej szczepionki Vi." },
    { id: "vivotif-antibiotics", evidenceRequirement: "patient_reported_allowed", text: "Czy pacjent przyjmuje, niedawno przyjmował lub ma rozpocząć antybiotyk albo sulfonamid o działaniu przeciwbakteryjnym?", purpose: "Ustal nazwę i daty. ChPL wymaga odroczenia podczas leczenia oraz co najmniej 3 dni przed jego rozpoczęciem i po zakończeniu; dla leków długo działających, np. azytromycyny, może być potrzebny dłuższy odstęp." },
    { id: "vivotif-antimalarial", evidenceRequirement: "patient_reported_allowed", text: "Czy pacjent planuje rozpocząć profilaktykę przeciwmalaryczną?", purpose: "Zasadniczo zakończ pełny cykl Vivotif przed profilaktyką malarii i zachowaj co najmniej 3 dni od ostatniej kapsułki do rozpoczęcia profilaktyki; sprawdź konkretny lek." },
    { id: "vivotif-immunosuppression", evidenceRequirement: "patient_reported_allowed", text: "Czy występuje wrodzony lub nabyty niedobór odporności albo leczenie immunosupresyjne lub antymitotyczne?", purpose: "Vivotif jest żywą szczepionką doustną. ChPL wymienia niedobór odporności, w tym związany z leczeniem immunosupresyjnym lub antymitotycznym, jako przeciwwskazanie." },
    { id: "vivotif-pregnancy", evidenceRequirement: "patient_reported_allowed", text: "Czy pacjentka jest w ciąży lub może być w ciąży?", purpose: "ChPL: nie podawać w ciąży, chyba że jest to bezwzględnie konieczne, np. przy zwiększonym ryzyku zakażenia. Wymaga indywidualnej oceny lekarskiej." },
    { id: "vivotif-breastfeeding", evidenceRequirement: "patient_reported_allowed", text: "Czy pacjentka karmi piersią?", purpose: "ChPL: nie podawać w okresie karmienia piersią, chyba że jest to bezwzględnie konieczne. Brak danych klinicznych; wymagana indywidualna ocena." },
    { id: "vivotif-acute-gi", evidenceRequirement: "patient_reported_allowed", text: "Czy obecnie występuje ostra choroba żołądkowo-jelitowa lub gorączka powyżej 38,5°C?", purpose: "ChPL nakazuje odroczyć szczepienie do czasu powrotu do zdrowia." },
    { id: "vivotif-sugar-intolerance", evidenceRequirement: "patient_reported_allowed", text: "Czy rozpoznano dziedziczną nietolerancję galaktozy, wrodzony niedobór laktazy, zespół złego wchłaniania glukozy-galaktozy, nietolerancję fruktozy lub niedobór sacharazy-izomaltazy?", purpose: "Wymienione zaburzenia są przeciwwskazaniem ze względu na zawartość laktozy i sacharozy. Nie utożsamiaj ich automatycznie ze zwykłą nietolerancją laktozy." },
    { id: "vivotif-ingredient-allergy", evidenceRequirement: "documented", text: "Czy wystąpiła nadwrażliwość na Ty21a lub którykolwiek składnik Vivotif, albo reakcja alergiczna po wcześniejszym przyjęciu tego produktu?", purpose: "Zweryfikuj konkretny składnik i opis reakcji. Nadwrażliwość na substancję czynną/składniki oraz reakcja alergiczna po wcześniejszym przyjęciu są przeciwwskazaniami." },
  ],
  rules: [
    ...commonRules,
    { id: "vivotif-under-18", when: [{ questionId: "vivotif-adult-18-plus", answer: "no" }], outcome: "medical_review", explanation: "Pacjent nie ukończył 18 lat. Zakończ apteczną ścieżkę dla dorosłych i skieruj do właściwego punktu/POZ. ChPL Vivotif obejmuje dzieci od 5 lat, ale wymaga to odrębnej ścieżki.", source: "Katalog szczepień aptecznych dla dorosłych; ChPL Vivotif 4.1." },
    { id: "vivotif-immunosuppression", when: [{ questionId: "vivotif-immunosuppression", answer: "yes" }], outcome: "do_not_vaccinate", explanation: "Wrodzony lub nabyty niedobór odporności albo leczenie immunosupresyjne/antymitotyczne stanowi przeciwwskazanie do Vivotif. Nie podawaj; skieruj do lekarza w celu oceny alternatywy.", source: "ChPL Vivotif, punkt 4.3." },
    { id: "vivotif-sugar-intolerance", when: [{ questionId: "vivotif-sugar-intolerance", answer: "yes" }], outcome: "do_not_vaccinate", explanation: "Zgłoszone rozpoznanie znajduje się wśród przeciwwskazań związanych z zawartością laktozy i sacharozy. Nie podawaj Vivotif; zweryfikuj dokumentację i skieruj do lekarza.", source: "ChPL Vivotif, punkt 4.4." },
    { id: "vivotif-ingredient-allergy", when: [{ questionId: "vivotif-ingredient-allergy", answer: "yes" }], outcome: "do_not_vaccinate", explanation: "Nadwrażliwość na substancję czynną/składniki lub reakcja alergiczna po wcześniejszym przyjęciu Vivotif jest przeciwwskazaniem. Nie podawaj produktu.", source: "ChPL Vivotif, punkt 4.3." },
    { id: "vivotif-acute-gi", when: [{ questionId: "vivotif-acute-gi", answer: "yes" }], outcome: "defer_and_reassess", explanation: "Odrocz przyjęcie Vivotif do czasu ustąpienia ostrej choroby gorączkowej lub żołądkowo-jelitowej, a następnie ponownie oceń pacjenta.", source: "ChPL Vivotif, punkt 4.3." },
    { id: "vivotif-pregnancy", when: [{ questionId: "vivotif-pregnancy", answer: "yes" }], outcome: "medical_review", explanation: "Nie prowadź standardowej ścieżki aptecznej. ChPL dopuszcza zastosowanie w ciąży wyłącznie, gdy jest bezwzględnie konieczne; wymagana indywidualna ocena korzyści i ryzyka przez lekarza.", source: "ChPL Vivotif, punkt 4.6." },
    { id: "vivotif-breastfeeding", when: [{ questionId: "vivotif-breastfeeding", answer: "yes" }], outcome: "medical_review", explanation: "Nie prowadź standardowej ścieżki aptecznej. ChPL dopuszcza zastosowanie podczas karmienia piersią wyłącznie, gdy jest bezwzględnie konieczne; wymagana indywidualna ocena.", source: "ChPL Vivotif, punkt 4.6." },
    { id: "vivotif-antibiotics", when: [{ questionId: "vivotif-antibiotics", answer: "yes" }], outcome: "verify_eligibility", explanation: "Nie ustalaj terminu bez sprawdzenia nazwy leku i dat. ChPL wymaga odstępu co najmniej 3 dni przed rozpoczęciem i po zakończeniu antybiotyku/sulfonamidu; dla leków długo działających może być potrzebny dłuższy okres.", source: "ChPL Vivotif, punkt 4.5." },
    { id: "vivotif-antimalarial", when: [{ questionId: "vivotif-antimalarial", answer: "yes" }], outcome: "verify_eligibility", explanation: "Ustal konkretny lek i datę rozpoczęcia. Pełny cykl Vivotif powinien być zakończony przed profilaktyką malarii, z co najmniej 3-dniowym odstępem od ostatniej kapsułki.", source: "ChPL Vivotif, punkt 4.5." },
    { id: "vivotif-prior-dose", when: [{ questionId: "vivotif-prior-dose", answer: "yes" }], outcome: "verify_eligibility", explanation: "Odtwórz udokumentowaną historię Vivotif i innych szczepień przeciw durowi. Dla Vivotif dawkę przypominającą zaleca się po 3 latach i obejmuje ponownie 3 kapsułki w dniach 1, 3 i 5; nie przenoś schematu z Typhim Vi.", source: "ChPL Vivotif, punkt 4.2." },
    { id: "vivotif-short-travel-window", when: [{ questionId: "vivotif-travel-date", answer: "yes" }], outcome: "verify_eligibility", explanation: "Termin jest zbyt krótki, by bezpiecznie zakładać uzyskanie ochrony zgodnie z ChPL. Pełny cykl trzeba ukończyć co najmniej tydzień przed wyjazdem, a ochrona rozpoczyna się około 7–10 dni po trzeciej kapsułce. Zweryfikuj alternatywy w medycynie podróży.", source: "ChPL Vivotif, punkt 4.2." },
    { id: "vivotif-no-indication", when: [{ questionId: "vivotif-travel-indication", answer: "no" }], outcome: "verify_eligibility", explanation: "Nie ustalono wskazania. Nie kieruj do szczepienia bez potwierdzenia ryzyka i aktualnych zaleceń dla podróży.", source: "ChPL Vivotif, punkt 4.1; oficjalne zalecenia medycyny podróży." },
    { id: "vivotif-proceed", when: [{ questionId: "vivotif-adult-18-plus", answer: "yes" }, { questionId: "vivotif-travel-indication", answer: "yes" }, { questionId: "vivotif-travel-date", answer: "no" }, { questionId: "vivotif-prior-dose", answer: "no" }, { questionId: "vivotif-antibiotics", answer: "no" }, { questionId: "vivotif-antimalarial", answer: "no" }, { questionId: "vivotif-immunosuppression", answer: "no" }, { questionId: "vivotif-pregnancy", answer: "no" }, { questionId: "vivotif-breastfeeding", answer: "no" }, { questionId: "vivotif-acute-gi", answer: "no" }, { questionId: "vivotif-sugar-intolerance", answer: "no" }, { questionId: "vivotif-ingredient-allergy", answer: "no" }], outcome: "proceed_to_full_assessment", explanation: "Wstępny przesiew nie wykazał opisanych przeszkód. Przejdź do pełnej oceny farmaceutycznej, sprawdź aktualną ChPL i zalecenia podróżne. Schemat: 1 kapsułka w dniach 1, 3 i 5; na czczo, co najmniej godzinę przed posiłkiem, połknąć bez rozgryzania, popić wodą ≤37°C. To nie jest automatyczna zgoda na podanie.", source: "ChPL Vivotif, punkty 4.1–4.6." },
  ],
  alwaysVerify: [
    "Vivotif jest żywą, doustną szczepionką Ty21a; nie jest zamienny z iniekcyjną szczepionką Vi (np. Typhim Vi).",
    "Apteczna ścieżka w APS dotyczy dorosłych ≥18 lat; ChPL Vivotif obejmuje również dzieci od 5 lat.",
    "Schemat: 1 kapsułka w dniach 1, 3 i 5. Pełny cykl to 3 kapsułki.",
    "Pełny cykl ukończ co najmniej tydzień przed wyjazdem do obszaru endemicznego; ochrona zaczyna się około 7–10 dni po trzeciej kapsułce.",
    "Dawkę przypominającą zaleca się po 3 latach; jest to ponownie pełny cykl 3 kapsułek w dniach 1, 3 i 5.",
    "Przyjmować na czczo, co najmniej godzinę przed posiłkiem; nie żuć; popić zimną/letnią wodą ≤37°C.",
    "Antybiotyki i sulfonamidy: odstęp co najmniej 3 dni przed rozpoczęciem i po zakończeniu; rozważ dłuższy odstęp dla leków długo działających, np. azytromycyny.",
    "Profilaktyka malarii: zakończyć cykl przed jej rozpoczęciem i zachować co najmniej 3 dni od ostatniej kapsułki.",
    "Nie stosować przy niedoborze odporności, leczeniu immunosupresyjnym/antymitotycznym, nadwrażliwości na składniki lub reakcji alergicznej po wcześniejszym Vivotif.",
    "Odroczyć przy ostrej chorobie gorączkowej lub żołądkowo-jelitowej do powrotu do zdrowia.",
    "Ciąża i karmienie piersią: nie stosować, chyba że jest to bezwzględnie konieczne po indywidualnej ocenie korzyści i ryzyka.",
    "Przeciwwskazania metaboliczne obejmują dziedziczną nietolerancję galaktozy, wrodzony niedobór laktazy, zespół złego wchłaniania glukozy-galaktozy, nietolerancję fruktozy i niedobór sacharazy-izomaltazy.",
    "Przechowywanie: 2–8°C, blister w opakowaniu zewnętrznym chroniącym przed światłem; nie stosować uszkodzonych kapsułek/blistra.",
    "Vivotif nie zapewnia pełnej ochrony; pacjent musi przestrzegać zasad higieny żywności i wody. Nie chroni przed S. Paratyphi.",
    "W razie gorączki lub objawów sugerujących dur brzuszny nie prowadź do szczepienia — potrzebna jest pilna ocena lekarska.",
  ],
  sources: [
    { label: "URPL — ChPL Vivotif, produkt 38609", url: "https://rejestry.ezdrowie.gov.pl/api/rpl/medicinal-products/38609/characteristic", sections: ["4.1–4.8", "6.1", "6.3–6.6"] },
    { label: "NIZP PZH — Szczepienia.Info: dur brzuszny", url: "https://szczepienia.pzh.gov.pl/szczepionki/dur-brzuszny/", sections: ["wskazania", "rodzaje szczepionek"] },
  ],
  learningPoints: [
    "Ty21a jest żywą atenuowaną szczepionką doustną; nie przenoś na nią schematów ani przeciwwskazań szczepionki iniekcyjnej Vi.",
    "Trzy kapsułki są konieczne do ukończenia zalecanego cyklu; niepełny cykl nie może być oznaczony jako ukończony.",
    "Szczepienie nie zastępuje bezpiecznej wody, żywności i higieny rąk.",
  ],
};
