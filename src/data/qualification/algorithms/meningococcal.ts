import type { QualificationAlgorithm } from "../types";
import { commonQuestions, commonRules } from "../shared";

type MeningococcalProduct = {
  id: string;
  product: string;
  productId: string;
  serogroup: "B" | "ACWY";
  chplUrl: string;
  schedule: string;
  booster: string;
  ageData: string;
  route: string;
  special: string[];
};

function buildMeningococcalAlgorithm(config: MeningococcalProduct): QualificationAlgorithm {
  const p = config.id;
  const q = (suffix: string) => `${p}-${suffix}`;
  return {
    id: p,
    pathway: "routine",
    vaccineType: "inactivated",
    productId: config.productId,
    vaccine: config.serogroup === "B" ? "Meningokoki B (MenB)" : "Meningokoki ACWY",
    product: config.product,
    version: "1.2.0",
    checkedAt: "2026-12-04",
    status: "draft_requires_pharmacist_review",
    indicationSummary: `Produktowa ścieżka przesiewowa ${config.product} dla dorosłych. Wskazanie i potrzeba dawek przypominających zależą od indywidualnego ryzyka, historii szczepień i aktualnych zaleceń. U osób z najwyższym ryzykiem może być wskazane równoległe szczepienie MenB i MenACWY — ten algorytm obejmuje tylko serogrupę ${config.serogroup}. Nie obejmuje profilaktyki antybiotykowej po bliskim kontakcie z przypadkiem inwazyjnej choroby meningokokowej.`,
    questions: [
      ...commonQuestions.filter((question) => question.id !== "previous-dose"),
      {
        id: q("adult-18-plus"),
        evidenceRequirement: "patient_reported_allowed",
        text: "Czy pacjent ukończył 18 lat?",
        purpose: "Apteczna ścieżka APS dotyczy osób dorosłych; ChPL produktu może obejmować młodsze grupy.",
      },
      {
        id: q("indication"),
        evidenceRequirement: "patient_reported_allowed",
        text: "Czy istnieje wskazanie do szczepienia, np. asplenia, niedobór dopełniacza, HIV, niedokrwistość sierpowatokrwinkowa, przewlekła choroba wątroby, praca laboratoryjna z Neisseria, pobyt w skupisku, podróż do regionu endemicznego, sytuacja epidemiczna lub wymaganie administracyjne?",
        purpose: "Ustal konkretny czynnik ryzyka, kraj/region podróży, charakter ekspozycji i aktualne oficjalne zalecenia. W grupach wysokiego ryzyka może być potrzebne równoległe szczepienie MenB i MenACWY.",
      },
      {
        id: q("dose-history"),
        evidenceRequirement: "documented",
        text: `Czy pacjent otrzymał wcześniej szczepionkę przeciw meningokokom ${config.serogroup}?`,
        purpose: `Odtwórz produkt, serogrupę, daty i liczbę dawek. ${config.schedule} Nie zakładaj wymienności różnych preparatów.`,
      },
      {
        id: q("persistent-risk"),
        evidenceRequirement: "documented",
        text: "Czy nadal utrzymuje się czynnik ryzyka, np. asplenia, niedobór dopełniacza, HIV, niedokrwistość sierpowatokrwinkowa, przewlekła choroba wątroby, praca laboratoryjna z Neisseria, pobyt w skupisku, podróż do regionu endemicznego lub sytuacja epidemiczna?",
        purpose: `Utrzymujące się ryzyko może wymagać dawek przypominających. ${config.booster} Potwierdź aktualność wskazania w dokumentacji i według bieżących zaleceń.`,
      },
      {
        id: q("complement-risk"),
        evidenceRequirement: "documented",
        text: "Czy występuje asplenia, niedobór składników dopełniacza (C3, C5–C9, properdyna, czynnik H lub D) albo leczenie inhibitorem końcowego etapu dopełniacza (np. ekulizumab, rawulizumab)?",
        purpose: "To szczególnie wysokie ryzyko inwazyjnej choroby meningokokowej. Szczepienie nie usuwa całego ryzyka; wymagane są specjalistyczne zalecenia, ocena profilaktyki przeciwdrobnoustrojowej i edukacja.",
      },
      {
        id: q("immunosuppression"),
        evidenceRequirement: "patient_reported_allowed",
        text: "Czy pacjent ma niedobór odporności lub otrzymuje leczenie immunosupresyjne?",
        purpose: "Odpowiedź immunologiczna może być osłabiona. Ustal przyczynę, leczenie i termin; nie traktuj immunosupresji automatycznie jako przeciwwskazania do szczepionek inaktywowanych.",
      },
      {
        id: q("pregnancy"),
        evidenceRequirement: "patient_reported_allowed",
        text: "Czy pacjentka jest w ciąży lub karmi piersią?",
        purpose: "Dane w ciąży i laktacji są ograniczone lub wymagają indywidualnej oceny korzyści i ryzyka; szczególnie przy wyraźnym ryzyku ekspozycji decyzję należy ocenić klinicznie.",
      },
      {
        id: q("component-allergy"),
        evidenceRequirement: "documented",
        text: `Czy wystąpiła ciężka nadwrażliwość na składniki ${config.product} lub po wcześniejszej dawce tego produktu?`,
        purpose: "Potwierdzona nadwrażliwość na substancję czynną lub składniki jest przeciwwskazaniem. Ustal dokładny składnik i opis reakcji.",
      },
      {
        id: q("bleeding-risk"),
        evidenceRequirement: "patient_reported_allowed",
        text: "Czy występuje małopłytkowość, zaburzenie krzepnięcia lub leczenie przeciwzakrzepowe?",
        purpose: "Produkt jest podawany domięśniowo. Oceń ryzyko krwawienia i możliwość bezpiecznego podania zgodnie z ChPL.",
      },
      {
        id: q("exposure"),
        evidenceRequirement: "patient_reported_allowed",
        text: "Czy pacjent miał bliski kontakt z osobą z potwierdzoną inwazyjną chorobą meningokokową?",
        purpose: "Bliski kontakt może wymagać pilnej chemioprofilaktyki antybiotykowej i oceny zdrowia publicznego. Sama szczepionka nie zastępuje PEP.",
      },
    ],
    rules: [
      ...commonRules,
      {
        id: q("under-18"),
        when: [{ questionId: q("adult-18-plus"), answer: "no" }],
        outcome: "medical_review",
        explanation: "Zakończ apteczną ścieżkę dla dorosłych i skieruj do właściwej ścieżki szczepień.",
        source: `Katalog szczepień aptecznych dla dorosłych; ChPL ${config.product} 4.1.`,
      },
      {
        id: q("no-indication"),
        when: [{ questionId: q("indication"), answer: "no" }],
        outcome: "verify_eligibility",
        explanation: "Nie potwierdzono wskazania. Zweryfikuj czynniki ryzyka, zalecenia krajowe i cel szczepienia.",
        source: `ChPL ${config.product} 4.1; oficjalne zalecenia dotyczące szczepień meningokokowych.`,
      },
      {
        id: q("dose-history"),
        when: [{ questionId: q("dose-history"), answer: "yes" }],
        outcome: "verify_eligibility",
        explanation: `Zweryfikuj produkt, serogrupę, daty i liczbę dawek. ${config.schedule} Nie zmieniaj preparatu w trakcie cyklu bez sprawdzenia ChPL i oficjalnych zaleceń.`,
        source: `ChPL ${config.product} 4.2.`,
      },
      {
        id: q("persistent-risk"),
        when: [{ questionId: q("persistent-risk"), answer: "yes" }],
        outcome: "verify_eligibility",
        explanation: `Utrzymujące się ryzyko może wymagać dawki przypominającej. ${config.booster} Ustal datę ostatniej dawki i aktualne zalecenia specjalistyczne.`,
        source: `ChPL ${config.product} 4.2 i 4.4.`,
      },
      {
        id: q("complement-risk"),
        when: [{ questionId: q("complement-risk"), answer: "yes" }],
        outcome: "medical_review",
        explanation: "Pacjent należy do grupy bardzo wysokiego ryzyka. Szczepienie nie zapewnia pełnej ochrony przy niedoborze dopełniacza lub leczeniu inhibitorem dopełniacza. Wymagana jest indywidualna opieka specjalistyczna i ocena potrzeby dodatkowej profilaktyki.",
        source: `ChPL ${config.product} 4.4–4.5; oficjalne zalecenia dla grup wysokiego ryzyka.`,
      },
      {
        id: q("immunosuppression"),
        when: [{ questionId: q("immunosuppression"), answer: "yes" }],
        outcome: "medical_review",
        explanation: "Odpowiedź na szczepienie może być osłabiona. Ustal rodzaj niedoboru odporności/leczenia i optymalny termin; nie utożsamiaj automatycznie z przeciwwskazaniem.",
        source: `ChPL ${config.product} 4.4.`,
      },
      {
        id: q("pregnancy"),
        when: [{ questionId: q("pregnancy"), answer: "yes" }],
        outcome: "medical_review",
        explanation: "W ciąży lub podczas karmienia piersią decyzja wymaga indywidualnego bilansu korzyści i ryzyka, szczególnie przy wyraźnym ryzyku zakażenia.",
        source: `ChPL ${config.product} 4.6.`,
      },
      {
        id: q("component-allergy"),
        when: [{ questionId: q("component-allergy"), answer: "yes" }],
        outcome: "do_not_vaccinate",
        explanation: `Potwierdzona ciężka nadwrażliwość na składnik ${config.product} lub reakcja po wcześniejszej dawce jest przeciwwskazaniem. Nie podawaj produktu.`,
        source: `ChPL ${config.product} 4.3.`,
      },
      {
        id: q("bleeding-risk"),
        when: [{ questionId: q("bleeding-risk"), answer: "yes" }],
        outcome: "verify_eligibility",
        explanation: "Przed podaniem domięśniowym zweryfikuj małopłytkowość, zaburzenia krzepnięcia i leczenie przeciwzakrzepowe. Ustal bezpieczną drogę i technikę zgodnie z ChPL.",
        source: `ChPL ${config.product} 4.2–4.4.`,
      },
      {
        id: q("exposure"),
        when: [{ questionId: q("exposure"), answer: "yes" }],
        outcome: "medical_review",
        explanation: "Bliski kontakt z przypadkiem inwazyjnej choroby meningokokowej wymaga pilnej oceny potrzeby chemioprofilaktyki antybiotykowej i nadzoru. Nie opóźniaj profilaktyki w oczekiwaniu na szczepienie.",
        source: "Aktualne zalecenia zdrowia publicznego dotyczące kontaktów z inwazyjną chorobą meningokokową.",
      },
      {
        id: q("proceed"),
        when: [
          { questionId: q("adult-18-plus"), answer: "yes" },
          { questionId: q("indication"), answer: "yes" },
          { questionId: q("dose-history"), answer: "no" },
          { questionId: q("persistent-risk"), answer: "no" },
          { questionId: q("complement-risk"), answer: "no" },
          { questionId: q("immunosuppression"), answer: "no" },
          { questionId: q("pregnancy"), answer: "no" },
          { questionId: q("component-allergy"), answer: "no" },
          { questionId: q("bleeding-risk"), answer: "no" },
          { questionId: q("exposure"), answer: "no" },
          { questionId: "acute-severe-illness", answer: "no" },
          { questionId: "severe-allergy-to-product", answer: "no" },
          { questionId: "uncertain-allergy-history", answer: "no" },
        ],
        outcome: "proceed_to_full_assessment",
        explanation: `Wstępny przesiew nie wykazał opisanych przeszkód. ${config.product}: ${config.schedule} Przejdź do pełnej oceny farmaceutycznej, potwierdź wskazanie, historię szczepień, ChPL i aktualne zalecenia. To nie jest automatyczna zgoda na podanie.`,
        source: `ChPL ${config.product} 4.1–4.6.`,
      },
    ],
    alwaysVerify: [
      `Aktualna ChPL ${config.product}; produkt ${config.productId}; punkty 4.1–4.6 i 6.4–6.6.`,
      `Szczepionka jest skierowana przeciw serogrupie ${config.serogroup}; nie chroni przed wszystkimi serogrupami meningokoków.`,
      config.schedule,
      config.booster,
      ...(config.product === "Trumenba" ? ["Uwaga na rozbieżność: Kalendarz szczepień dorosłych NIZP PZH 2026 w tabeli przewlekłej choroby wątroby drukuje Trumenba 0–1–4, natomiast ChPL i FAQ PZH wymagają co najmniej 4 miesięcy między dawką 2 i 3 (minimalny układ 0–1–5); nie skracaj odstępu poniżej ChPL."] : []),
      config.ageData,
      config.route,
      "Przy niedoborze dopełniacza, asplenii lub leczeniu inhibitorem dopełniacza szczepienie nie usuwa całego ryzyka inwazyjnej choroby meningokokowej.",
      "Nie mieszaj różnych szczepionek MenB w jednym cyklu i nie zakładaj wymienności preparatów bez wyraźnych danych w ChPL.",
      "W razie bliskiego kontaktu z przypadkiem inwazyjnej choroby meningokokowej pilnie oceń potrzebę chemioprofilaktyki — szczepienie nie zastępuje antybiotyku.",
      "W grupach najwyższego ryzyka sprawdź potrzebę szczepienia zarówno MenB, jak i MenACWY; jeśli są podawane podczas jednej wizyty, stosuj oddzielne miejsca wstrzyknięcia i nie mieszaj preparatów w jednej strzykawce.",
      config.serogroup === "B"
        ? "NIZP PZH w Kalendarzu szczepień dorosłych 2026 wskazuje u osób z przewlekłą chorobą wątroby pierwszą dawkę przypominającą MenB po roku od szczepienia podstawowego, a kolejne co 2–3 lata. Dla osób z asplenią/dysfunkcją śledziony oraz innych grup utrzymującego się ryzyka ChPL zaleca rozważenie dawki przypominającej, ale nie określa jednego uniwersalnego odstępu; potwierdź indywidualny plan specjalistyczny. "
        : "NIZP PZH zaleca dawki przypominające MenACWY co 3–5 lat przy utrzymującym się zwiększonym ryzyku. W asplenii/dysfunkcji śledziony Kalendarz 2026 wskazuje 2 dawki podstawowe w odstępie 8 tygodni i booster co 5 lat; w przewlekłej chorobie wątroby — 1 dawkę. ChPL MenQuadfi, Menveo i Nimenrix pozwalają dodatkowo rozważyć booster przy szczególnym ryzyku serogrupy A, gdy od dawki minął około rok; zweryfikuj produkt i pacjenta.",
      "Przechowywanie, przygotowanie, droga podania i zapis numeru serii zgodnie z ChPL.",
    ],
    sources: [
      {
        label: `EMA — ChPL ${config.product}`,
        url: config.chplUrl,
        sections: ["4.1–4.6", "6.4–6.6"],
      },
      {
        label: "NIZP PZH — lista szczepionek i aktualnych ChPL",
        url: "https://szczepienia.pzh.gov.pl/dla-lekarzy/lista-szczepionek-oraz-chpl-do-pobrania-2/",
        sections: ["Meningokoki — MenB / MenACWY"],
      },
      {
        label: "NIZP PZH — Kalendarz szczepień dorosłych, wydanie 3 (2026)",
        url: "https://szczepienia.pzh.gov.pl/wp-content/uploads/2026/01/szczepienia_ochrona-zdrowia_wyd_3_-poprawiony.pdf",
        sections: ["Pacjenci z asplenią lub dysfunkcją śledziony — MenACWY 2 dawki w odstępie 8 tygodni i booster co 5 lat; dawki przypominające MenB wymagają indywidualnego planu specjalistycznego", "Pacjenci z przewlekłą chorobą wątroby — schematy MenB i dawki przypominające"],
      },
      {
        label: "NIZP PZH — MenB: schematy i dawki przypominające",
        url: "https://szczepienia.pzh.gov.pl/szczepionki/meningokoki/?strona=8",
        sections: ["Bexsero", "Trumenba", "dawka przypominająca przy utrzymującym się ryzyku"],
      },
      {
        label: "NIZP PZH — grupy ryzyka i dawki przypominające MenACWY",
        url: "https://szczepienia.pzh.gov.pl/szczepionki/meningokoki/?strona=9",
        sections: ["grupy ryzyka", "MenACWY co 3–5 lat", "MenB przy utrzymującym się ryzyku"],
      },
      {
        label: "NIZP PZH — liczba dawek szczepionek MenACWY",
        url: "https://szczepienia.pzh.gov.pl/faq/ile-dawek-szczepionki-przeciw-meningokokom-grupy-acwy/",
        sections: ["Nimenrix", "MenQuadfi", "Menveo"],
      },
      {
        label: "Medycyna Praktyczna — zapobieganie inwazyjnej chorobie meningokokowej",
        url: "https://www.mp.pl/szczepienia/artykuly/wytyczne/meningokoki-wytyczne/335400,jak-zapobiegac-inwazyjnej-chorobie-meningokokowej-za-pomoca-szczepien",
        sections: ["szczepienia MenB i MenACWY w grupach ryzyka", "dawki przypominające i różnice między zaleceniami polskimi a ACIP"],
      },
    ],
    learningPoints: [
      `${config.product} jest przeznaczony przeciw serogrupie ${config.serogroup}; nie zastępuje szczepień przeciw pozostałym serogrupom.`,
      "Wysokie ryzyko związane z asplenią, niedoborem dopełniacza, HIV lub niedokrwistością sierpowatokrwinkową wymaga specjalistycznego planu ochrony; może być potrzebne szczepienie zarówno MenB, jak i MenACWY.",
      "Dawki przypominające ustalaj według serogrupy, produktu, historii szczepień i aktualnych zaleceń: PZH 2026 wskazuje MenB po roku, następnie co 2–3 lata u osób z przewlekłą chorobą wątroby; w asplenii/dysfunkcji śledziony dawki przypominające MenB należy ustalić według indywidualnych zaleceń specjalistycznych. MenACWY co 3–5 lat przy utrzymującym się ryzyku, a w asplenii po 2 dawkach co 5 lat.",
      "Szczepienie po bliskim kontakcie nie zastępuje pilnej chemioprofilaktyki antybiotykowej.",
    ],
  };
}

export const meningococcalBVaccineAlgorithms: QualificationAlgorithm[] = [
  buildMeningococcalAlgorithm({
    id: "meningococcal-b-bexsero-adults",
    product: "Bexsero",
    productId: "bexsero-epar",
    serogroup: "B",
    chplUrl: "https://www.ema.europa.eu/pl/documents/product-information/bexsero-epar-product-information_pl.pdf",
    schedule: "Dla młodzieży od 11 lat i dorosłych: 2 dawki po 0,5 ml; minimalny odstęp między dawkami wynosi 1 miesiąc.",
    booster: "ChPL zaleca rozważenie dawki przypominającej przy ciągłym ryzyku ekspozycji, ale nie określa jednego uniwersalnego odstępu. PZH 2026 wskazuje u osób z przewlekłą chorobą wątroby pierwszą dawkę po roku, a kolejne co 2–3 lata; u osób z asplenią/dysfunkcją śledziony i innych grup utrzymującego się ryzyka ustal indywidualny plan według aktualnych zaleceń specjalistycznych.",
    ageData: "ChPL wskazuje brak dostępnych danych dla dorosłych w wieku powyżej 50 lat.",
    route: "Wyłącznie głębokie podanie domięśniowe; nie podawać dożylnie, podskórnie ani śródskórnie.",
    special: [],
  }),
  buildMeningococcalAlgorithm({
    id: "meningococcal-b-trumenba-adults",
    product: "Trumenba",
    productId: "trumenba-epar",
    serogroup: "B",
    chplUrl: "https://www.ema.europa.eu/pl/documents/product-information/trumenba-epar-product-information_pl.pdf",
    schedule: "Od 10. roku życia: schemat 2-dawkowy 0 i 6 miesięcy albo 3-dawkowy — druga dawka co najmniej 1 miesiąc po pierwszej, trzecia co najmniej 4 miesiące po drugiej (minimalny układ 0–1–5 miesięcy).",
    booster: "ChPL zaleca rozważenie dawki przypominającej przy ciągłym ryzyku po każdym z dopuszczonych schematów, ale nie określa jednego uniwersalnego odstępu. PZH 2026 wskazuje u osób z przewlekłą chorobą wątroby pierwszą dawkę po roku, a kolejne co 2–3 lata; u osób z asplenią/dysfunkcją śledziony i innych grup utrzymującego się ryzyka ustal indywidualny plan według aktualnych zaleceń specjalistycznych.",
    ageData: "Dane są ograniczone dla osób w wieku 40–65 lat; brak danych powyżej 65 lat.",
    route: "Wyłącznie domięśniowo w mięsień naramienny; nie podawać dożylnie, podskórnie ani śródskórnie.",
    special: [],
  }),
];

export const meningococcalACWYVaccineAlgorithms: QualificationAlgorithm[] = [
  buildMeningococcalAlgorithm({
    id: "meningococcal-acwy-menquadfi-adults",
    product: "MenQuadfi",
    productId: "menquadfi-epar",
    serogroup: "ACWY",
    chplUrl: "https://www.ema.europa.eu/pl/documents/product-information/menquadfi-epar-product-information_pl.pdf",
    schedule: "Osoby w wieku 12 miesięcy i starsze: jedna dawka 0,5 ml domięśniowo. U osób wcześniej zaszczepionych szczepionką przeciw tym samym serogrupom można podać pojedynczą dawkę przypominającą; przy ryzyku MenA i dawce sprzed ponad roku można rozważyć booster.",
    booster: "ChPL MenQuadfi dopuszcza pojedynczą dawkę przypominającą u osób od 12. miesiąca życia wcześniej szczepionych przeciw tym samym serogrupom; przy ryzyku serogrupy A i dawce sprzed ponad roku można rozważyć booster.",
    ageData: "ChPL obejmuje osoby od 6. tygodnia życia; apteczna ścieżka APS dotyczy dorosłych ≥18 lat.",
    route: "Wyłącznie domięśniowo; nie podawać podskórnie, dożylnie ani śródskórnie.",
    special: [],
  }),
  buildMeningococcalAlgorithm({
    id: "meningococcal-acwy-menveo-adults",
    product: "Menveo",
    productId: "menveo-epar",
    serogroup: "ACWY",
    chplUrl: "https://www.ema.europa.eu/pl/documents/product-information/menveo-epar-product-information_pl.pdf",
    schedule: "Dorośli: jedna dawka 0,5 ml domięśniowo; szczepienie podstawowe należy ukończyć miesiąc przed ryzykiem ekspozycji. Dawki przypominające zależą od zaleceń krajowych.",
    booster: "ChPL pozwala na dawkę przypominającą po wcześniejszym szczepieniu Menveo, inną skoniugowaną lub nieskoniugowaną szczepionką meningokokową; konieczność i czas określają zalecenia krajowe. Przy szczególnym ryzyku serogrupy A i dawce sprzed około roku można rozważyć booster; PZH wskazuje 3–5 lat dla utrzymującego się zwiększonego ryzyka.",
    ageData: "Dane są ograniczone w wieku 56–65 lat; brak danych powyżej 65 lat.",
    route: "Po rekonstytucji jedna dawka 0,5 ml domięśniowo w mięsień naramienny; produkt wymaga rekonstytucji dwóch składników.",
    special: [],
  }),
  buildMeningococcalAlgorithm({
    id: "meningococcal-acwy-nimenrix-adults",
    product: "Nimenrix",
    productId: "nimenrix-epar",
    serogroup: "ACWY",
    chplUrl: "https://www.ema.europa.eu/pl/documents/product-information/nimenrix-epar-product-information_pl.pdf",
    schedule: "Dorośli: jedna dawka 0,5 ml domięśniowo. Dodatkowe dawki i dawki przypominające zależą od wcześniejszych szczepień, serogrup i utrzymującego się ryzyka; nie ustalaj ich automatycznie.",
    booster: "U dorosłych ChPL dopuszcza dawkę przypominającą po wcześniejszym szczepieniu skoniugowaną lub polisacharydową szczepionką meningokokową. Przy szczególnym ryzyku serogrupy A i dawce sprzed około roku można rozważyć booster; PZH wskazuje 3–5 lat dla utrzymującego się zwiększonego ryzyka.",
    ageData: "ChPL obejmuje osoby od 6 tygodni; apteczna ścieżka APS ograniczona do dorosłych ≥18 lat.",
    route: "Wyłącznie domięśniowo; nie podawać dożylnie, podskórnie ani śródskórnie. Produkt wymaga rekonstytucji zgodnie z ChPL.",
    special: [],
  }),
];
