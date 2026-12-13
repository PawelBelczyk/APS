import type { QualificationAlgorithm } from "../types";
import { commonQuestions, commonRules } from "../shared";

type MeningococcalProduct = {
  id: string;
  product: string;
  productId: string;
  serogroup: "B" | "C" | "ACWY";
  sourceLabel?: string;
  indicationSummary?: string;
  indicationQuestion?: string;
  indicationPurpose?: string;
  additionalSources?: QualificationAlgorithm["sources"];
  forceVerifyOnly?: boolean;
  forceVerifyExplanation?: string;
  availabilityQuestion?: string;
  availabilityPurpose?: string;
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
    vaccine: config.serogroup === "B" ? "Meningokoki B (MenB)" : config.serogroup === "C" ? "Meningokoki C (MenC)" : "Meningokoki ACWY",
    product: config.product,
    version: "1.1.0",
    checkedAt: "2026-12-13",
    status: "draft_requires_pharmacist_review",
    indicationSummary: config.indicationSummary ?? `Produktowa ścieżka przesiewowa ${config.product} dla dorosłych. Wskazanie i potrzeba dawek przypominających zależą od indywidualnego ryzyka, historii szczepień i aktualnych zaleceń. Nie obejmuje profilaktyki antybiotykowej po bliskim kontakcie z przypadkiem inwazyjnej choroby meningokokowej.`,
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
        text: config.indicationQuestion ?? "Czy istnieje wskazanie do szczepienia, np. zwiększone ryzyko inwazyjnej choroby meningokokowej, podróż, wymaganie administracyjne lub zalecenie specjalisty?",
        purpose: config.indicationPurpose ?? "Ustal konkretny czynnik ryzyka, kraj/region podróży, charakter ekspozycji i aktualne oficjalne zalecenia. Nie kwalifikuj wyłącznie na podstawie ogólnej chęci szczepienia bez określenia wskazania.",
      },
      ...(config.availabilityQuestion
        ? [{
            id: q("market-availability"),
            evidenceRequirement: "documented" as const,
            text: config.availabilityQuestion,
            purpose: config.availabilityPurpose ?? "Potwierdź aktualną dostępność produktu w polskiej dystrybucji przed dalszą oceną.",
          }]
        : []),
      {
        id: q("dose-history"),
        evidenceRequirement: "documented",
        text: `Czy pacjent otrzymał wcześniej szczepionkę przeciw meningokokom ${config.serogroup}?`,
        purpose: `Odtwórz produkt, serogrupę, daty i liczbę dawek. ${config.schedule} Nie zakładaj wymienności różnych preparatów.`,
      },
      {
        id: q("persistent-risk"),
        evidenceRequirement: "patient_reported_allowed",
        text: "Czy czynnik ryzyka utrzymuje się nadal, np. asplenia, niedobór dopełniacza, leczenie inhibitorem dopełniacza, praca laboratoryjna lub stała ekspozycja?",
        purpose: `Utrzymujące się ryzyko może wymagać dawek przypominających. ${config.booster}`,
      },
      {
        id: q("complement-risk"),
        evidenceRequirement: "documented",
        text: "Czy występuje asplenia, niedobór składników dopełniacza (np. C3/C5) lub leczenie inhibitorem końcowego etapu dopełniacza (np. ekulizumab, rawulizumab)?",
        purpose: "To szczególnie wysokie ryzyko inwazyjnej choroby meningokokowej. Szczepienie nie usuwa całego ryzyka; wymagane są specjalistyczne zalecenia, profilaktyka i edukacja.",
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
      ...(config.availabilityQuestion
        ? [{
            id: q("market-availability-unconfirmed"),
            when: [{ questionId: q("market-availability"), answer: "no" as const }],
            outcome: "verify_eligibility" as const,
            explanation: "Nie potwierdzono aktualnej dostępności produktu w polskiej dystrybucji. Nie traktuj pozwolenia ani ChPL jako dowodu bieżącej dostępności aptecznej.",
            source: "NIZP PZH — lista szczepionek i aktualnych ChPL; aktualna weryfikacja dystrybucji.",
          }]
        : []),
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
          ...(config.availabilityQuestion ? [{ questionId: q("market-availability"), answer: "yes" as const }] : []),
        ],
        outcome: config.forceVerifyOnly ? "verify_eligibility" : "proceed_to_full_assessment",
        explanation: config.forceVerifyOnly
          ? (config.forceVerifyExplanation ?? `${config.product} wymaga odrębnej weryfikacji przed dalszym postępowaniem.`)
          : `Wstępny przesiew nie wykazał opisanych przeszkód. ${config.product}: ${config.schedule} Przejdź do pełnej oceny farmaceutycznej, potwierdź wskazanie, historię szczepień, ChPL i aktualne zalecenia. To nie jest automatyczna zgoda na podanie.`,
        source: `ChPL ${config.product} 4.1–4.6.`,
      },
    ],
    alwaysVerify: [
      `Aktualna ChPL ${config.product}; produkt ${config.productId}; punkty 4.1–4.6 i 6.4–6.6.`,
      `Szczepionka jest skierowana przeciw serogrupie ${config.serogroup}; nie chroni przed wszystkimi serogrupami meningokoków.`,
      config.schedule,
      config.booster,
      config.ageData,
      config.route,
      ...config.special,
      "Przy niedoborze dopełniacza, asplenii lub leczeniu inhibitorem dopełniacza szczepienie nie usuwa całego ryzyka inwazyjnej choroby meningokokowej.",
      "Nie zakładaj wymienności różnych szczepionek meningokokowych w jednym cyklu bez wyraźnych danych w ChPL.",
      "W razie bliskiego kontaktu z przypadkiem inwazyjnej choroby meningokokowej pilnie oceń potrzebę chemioprofilaktyki — szczepienie nie zastępuje antybiotyku.",
      "Przechowywanie, przygotowanie, droga podania i zapis numeru serii zgodnie z ChPL.",
    ],
    sources: [
      {
        label: config.sourceLabel ?? `EMA — ChPL ${config.product}`,
        url: config.chplUrl,
        sections: ["4.1–4.6", "6.4–6.6"],
      },
      {
        label: "NIZP PZH — lista szczepionek i aktualnych ChPL",
        url: "https://szczepienia.pzh.gov.pl/dla-lekarzy/lista-szczepionek-oraz-chpl-do-pobrania-2/",
        sections: ["Meningokoki — MenB / MenC / MenACWY"],
      },
      ...(config.additionalSources ?? []),
    ],
    learningPoints: [
      `${config.product} jest przeznaczony przeciw serogrupie ${config.serogroup}; nie zastępuje szczepień przeciw pozostałym serogrupom.`,
      "Wysokie ryzyko związane z niedoborem dopełniacza lub inhibitorem dopełniacza wymaga specjalistycznego planu ochrony.",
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
    booster: "U osób z ciągłym ryzykiem ekspozycji należy rozważyć dawkę uzupełniającą zgodnie z oficjalnymi zaleceniami; ChPL nie określa rutynowego schematu kolejnych dawek przypominających.",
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
    schedule: "Od 10. roku życia: schemat 2-dawkowy 0 i 6 miesięcy albo 3-dawkowy — druga dawka po co najmniej 1 miesiącu, trzecia co najmniej 4 miesiące po drugiej.",
    booster: "U osób z ciągłym ryzykiem inwazyjnej choroby meningokokowej należy rozważyć dawkę przypominającą po każdym z dopuszczonych schematów.",
    ageData: "Dane są ograniczone dla osób w wieku 40–65 lat; brak danych powyżej 65 lat.",
    route: "Wyłącznie domięśniowo w mięsień naramienny; nie podawać dożylnie, podskórnie ani śródskórnie.",
    special: [],
  }),
];

export const meningococcalCVaccineAlgorithms: QualificationAlgorithm[] = [
  buildMeningococcalAlgorithm({
    id: "meningococcal-c-neisvac-c-adults",
    product: "NeisVac-C — poza katalogiem NFZ 2026",
    productId: "neisvac-c-21699",
    serogroup: "C",
    chplUrl: "https://rejestrymedyczne.ezdrowie.gov.pl/api/rpl/medicinal-products/21699/characteristic",
    sourceLabel: "URPL — ChPL NeisVac-C, produkt 21699",
    forceVerifyOnly: true,
    forceVerifyExplanation: "NeisVac-C jest poza katalogiem NFZ 2026 dla szczepień realizowanych w aptekach. Nie przechodź do standardowej ścieżki świadczenia; potwierdź odrębną podstawę realizacji, dostępność produktu i aktualne zalecenia.",
    indicationSummary: "Produktowa ścieżka edukacyjna dla dorosłych dotycząca szczepienia wyłącznie przeciw serogrupie C. Jest to ścieżka edukacyjna poza katalogiem NFZ 2026. NeisVac-C nie znajduje się w wykazie szczepień realizowanych w aptekach i finansowanych w całości lub części przez NFZ na 2026 r., który obejmuje meningokoki typu B i ACWY. Nie traktuj tej ścieżki jako świadczenia refundowanego ani produktu w podstawowym katalogu APS. Nie jest to szczepionka MenACWY ani MenB; nie wybieraj jej jako zamiennika produktu wymaganego do ochrony przed innymi serogrupami lub przed podróżą. Wskazanie musi być potwierdzone dla serogrupy C.",
    indicationQuestion: "Czy istnieje konkretne wskazanie do szczepienia przeciw serogrupie C (np. indywidualne zalecenie specjalisty lub sytuacja epidemiologiczna)?",
    indicationPurpose: "Potwierdź, że wskazanie dotyczy serogrupy C i że istnieje odrębna podstawa do realizacji szczepienia poza katalogiem NFZ 2026. NeisVac-C nie zapewnia ochrony przed A, W, Y ani B; nie wybieraj go wyłącznie z powodu podróży, jeśli zalecana jest szczepionka MenACWY.",
    schedule: "U młodzieży i dorosłych: jedna dawka 0,5 ml domięśniowo.",
    booster: "ChPL nie określa potrzeby dawek przypominających u osób, które miały co najmniej 12 miesięcy w chwili pierwszej dawki. Przy utrzymującym się ryzyku decyzję oprzyj na aktualnych oficjalnych zaleceniach i konsultacji specjalistycznej; nie planuj automatycznie kolejnej dawki.",
    ageData: "ChPL wskazuje brak danych dotyczących stosowania u dorosłych w wieku 65 lat i starszych.",
    route: "Wyłącznie domięśniowo; nie podawać podskórnie ani dożylnie. Nie mieszać z innymi szczepionkami w jednej strzykawce; przy koadministracji użyć różnych miejsc.",
    special: [
      "NeisVac-C zapewnia ochronę wyłącznie przed Neisseria meningitidis serogrupy C; nie chroni przed serogrupami A, B, W ani Y.",
      "NeisVac-C nie zastępuje rutynowego szczepienia przeciw tężcowi, mimo że polisacharyd jest skoniugowany z toksoidem tężcowym.",
      "ChPL wskazuje brak danych dla osób ≥65 lat oraz nieustaloną potrzebę dawek przypominających od 12. miesiąca życia.",
    ],
    additionalSources: [{
      label: "NFZ — wykaz szczepień realizowanych w aptekach 2026",
      url: "https://www.nfz.gov.pl/aktualnosci/aktualnosci-centrali/szczepienia-w-aptece-2026-pelna-lista-szczepien-dla-doroslych-finansowanych-przez-nfz,8892.html",
      sections: ["Meningokoki typu B i ACWY; brak monowalentnego MenC w katalogu 2026"],
    }],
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
    product: "Menveo — dostępność do potwierdzenia",
    availabilityQuestion: "Czy potwierdzono aktualną dostępność Menveo w polskiej dystrybucji?",
    availabilityPurpose: "Karta szczepionki przeciw meningokokom NIZP PZH oznacza Menveo jako aktualnie niedostępne, mimo że lista ChPL zawiera dokumentację. Potwierdź bieżące dostawy u hurtowni i rzeczywistą dostępność w aptece; nie wystarcza samo pozwolenie ani link do ChPL.",
    productId: "menveo-epar",
    serogroup: "ACWY",
    chplUrl: "https://www.ema.europa.eu/pl/documents/product-information/menveo-epar-product-information_pl.pdf",
    schedule: "Dorośli: jedna dawka 0,5 ml domięśniowo; szczepienie podstawowe należy ukończyć miesiąc przed ryzykiem ekspozycji. Dawki przypominające zależą od zaleceń krajowych.",
    booster: "ChPL pozwala na dawkę przypominającą po wcześniejszym szczepieniu Menveo, inną skoniugowaną lub nieskoniugowaną szczepionką meningokokową; konieczność i czas określają zalecenia krajowe.",
    ageData: "Dane są ograniczone w wieku 56–65 lat; brak danych powyżej 65 lat.",
    route: "Po rekonstytucji 0,5 ml domięśniowo w mięsień naramienny; produkt wymaga połączenia proszku z roztworem.",
    special: [
      "Menveo ma dwie prezentacje wymagające rekonstytucji: proszek w fiolce z roztworem w fiolce oraz proszek w fiolce z roztworem w ampułko-strzykawce. W prezentacji PFS strzykawka zawiera składnik roztworowy, nie gotową szczepionkę; dodaj go do fiolki z proszkiem i postępuj zgodnie z pkt 6.6. Nie podawaj zawartości PFS bezpośrednio; sprawdź dokładne opakowanie.",
      "NIZP PZH w karcie szczepionki przeciw meningokokom oznacza Menveo jako aktualnie niedostępne, mimo że odrębna lista ChPL nadal zawiera link do dokumentacji. Nie traktuj produktu jako dostępnego bez potwierdzenia bieżącej dystrybucji."
    ],
    additionalSources: [{
      label: "NIZP PZH — karta meningokoków, status dostępności Menveo",
      url: "https://szczepienia.pzh.gov.pl/szczepionki/meningokoki/?strona=7",
      sections: ["Menveo — aktualnie niedostępna"],
    }],
  }),
  buildMeningococcalAlgorithm({
    id: "meningococcal-acwy-nimenrix-adults",
    product: "Nimenrix",
    productId: "nimenrix-epar",
    serogroup: "ACWY",
    chplUrl: "https://www.ema.europa.eu/pl/documents/product-information/nimenrix-epar-product-information_pl.pdf",
    schedule: "Dorośli: jedna dawka 0,5 ml domięśniowo. Dodatkowe dawki i dawki przypominające zależą od wcześniejszych szczepień, serogrup i utrzymującego się ryzyka; nie ustalaj ich automatycznie.",
    booster: "U dorosłych ChPL wymaga indywidualnej oceny po wcześniejszych szczepieniach meningokokowych; dodatkowa dawka może być potrzebna przy określonych grupach ryzyka i historii szczepień.",
    ageData: "ChPL obejmuje osoby od 6 tygodni; apteczna ścieżka APS ograniczona do dorosłych ≥18 lat.",
    route: "Wyłącznie domięśniowo; nie podawać dożylnie, podskórnie ani śródskórnie. Produkt wymaga rekonstytucji zgodnie z ChPL.",
    special: [
      "Nimenrix jest dostępny jako proszek w fiolce z rozpuszczalnikiem w fiolce lub w ampułko-strzykawce. W prezentacji PFS strzykawka zawiera rozpuszczalnik, nie gotową szczepionkę: całą zawartość należy dodać do fiolki z proszkiem i zrekonstytuować zgodnie z pkt 6.6. Nie podawaj zawartości PFS bezpośrednio; sprawdź dokładne opakowanie.",
    ],
  }),
];
