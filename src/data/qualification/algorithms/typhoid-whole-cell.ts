import type { QualificationAlgorithm } from "../types";
import { commonQuestions, commonRules } from "../shared";

type WholeCellTyphoidProduct = {
  id: string;
  product: string;
  productId: string;
  chplUrl: string;
  shelfLife: string;
  special: string;
  includesTetanus: boolean;
};

function buildWholeCellTyphoid(config: WholeCellTyphoidProduct): QualificationAlgorithm {
  const p = config.id;
  const q = (suffix: string) => `${p}-${suffix}`;
  return {
    id: p,
    pathway: "routine",
    vaccineType: "inactivated",
    productId: config.productId,
    vaccine: "Dur brzuszny",
    product: config.product,
    version: "1.0.0",
    checkedAt: "2026-12-01",
    status: "draft_requires_pharmacist_review",
    indicationSummary: `Produktowa ścieżka przesiewowa dla pełnokomórkowej inaktywowanej szczepionki ${config.product}. Produkt ma odrębny schemat i ograniczenia wiekowe; nie przenoś danych z Typhim Vi ani Vivotif. Nie obejmuje PEP.`,
    questions: [
      ...commonQuestions.filter((question) => question.id !== "previous-dose"),
      {
        id: q("adult-age-range"),
        evidenceRequirement: "patient_reported_allowed",
        text: "Czy pacjent ma od 18 do 60 lat włącznie?",
        purpose: "ChPL wyklucza stosowanie u dzieci do 5 lat i osób powyżej 60 lat; apteczna ścieżka APS obejmuje wyłącznie dorosłych.",
      },
      {
        id: q("indication"),
        evidenceRequirement: "patient_reported_allowed",
        text: "Czy pacjent należy do grupy ryzyka duru brzusznego, np. podróżuje do obszaru endemicznego lub pracuje w warunkach zwiększonego narażenia?",
        purpose: "Ustal kraj, region, termin i charakter pobytu oraz aktualne zalecenia medycyny podróży.",
      },
      {
        id: q("dose-history"),
        evidenceRequirement: "documented",
        text: "Czy pacjent otrzymał wcześniej dawki szczepionki przeciw durowi brzusznemu?",
        purpose: "Odtwórz produkt i daty. Dla tej pełnokomórkowej szczepionki schemat podstawowy obejmuje 3 dawki 0, 1 i 12 miesięcy, a dawki przypominające co 3–5 lat.",
      },
      {
        id: q("pregnancy-lactation"),
        evidenceRequirement: "patient_reported_allowed",
        text: "Czy pacjentka jest w ciąży lub karmi piersią?",
        purpose: "Ciąża i laktacja są przeciwwskazaniami w ChPL.",
      },
      {
        id: q("chronic-exacerbation"),
        evidenceRequirement: "patient_reported_allowed",
        text: "Czy występuje obecnie zaostrzenie choroby przewlekłej lub ostry stan gorączkowy?",
        purpose: "ChPL zaleca odroczenie w ostrych stanach gorączkowych i podczas zaostrzenia choroby przewlekłej.",
      },
      {
        id: q("immunosuppression"),
        evidenceRequirement: "patient_reported_allowed",
        text: "Czy pacjent ma niedobór odporności lub otrzymuje leczenie immunosupresyjne?",
        purpose: "Odpowiedź może być osłabiona; ChPL zaleca odroczenie do zakończenia terapii i oznaczenie poziomu przeciwciał po szczepieniu.",
      },
      {
        id: q("component-allergy"),
        evidenceRequirement: "documented",
        text: `Czy wystąpiła nadwrażliwość na składniki ${config.product} lub po wcześniejszej dawce?`,
        purpose: "Potwierdzona nadwrażliwość na substancję czynną lub składniki produktu jest przeciwwskazaniem.",
      },
      ...(config.includesTetanus ? [{
        id: q("tetanus-history"),
        evidenceRequirement: "documented" as const,
        text: "Czy pacjent ma udokumentowane wcześniejsze szczepienie przeciw tężcowi?",
        purpose: config.special,
      }] : []),
      {
        id: q("exposure"),
        evidenceRequirement: "patient_reported_allowed",
        text: "Czy powodem wizyty jest kontakt z przypadkiem duru brzusznego lub podejrzenie ostrej infekcji?",
        purpose: "Szczepienie nie leczy duru brzusznego ani nie zastępuje pilnej diagnostyki/PEP po ekspozycji. Skieruj do oceny lekarskiej i epidemiologicznej.",
      },
    ],
    rules: [
      ...commonRules,
      {
        id: q("age-range"),
        when: [{ questionId: q("adult-age-range"), answer: "no" }],
        outcome: "medical_review",
        explanation: "ChPL nie dopuszcza tego produktu u osób powyżej 60 lat ani u dzieci do 5 lat. Zakończ tę ścieżkę i dobierz inną szczepionkę zgodnie z ChPL.",
        source: `ChPL ${config.product} 4.3.`,
      },
      {
        id: q("no-indication"),
        when: [{ questionId: q("indication"), answer: "no" }],
        outcome: "verify_eligibility",
        explanation: "Nie potwierdzono wskazania epidemiologicznego. Zweryfikuj ryzyko podróżne i aktualne zalecenia.",
        source: `ChPL ${config.product} 4.1.`,
      },
      {
        id: q("dose-history"),
        when: [{ questionId: q("dose-history"), answer: "yes" }],
        outcome: "verify_eligibility",
        explanation: "Odtwórz produkt i daty. Pełnokomórkowa szczepionka: 3 dawki 0, 1 i 12 miesięcy, następnie dawki przypominające co 3–5 lat. Nie przenoś schematu na Typhim Vi/Vivotif.",
        source: `ChPL ${config.product} 4.2.`,
      },
      {
        id: q("pregnancy-lactation"),
        when: [{ questionId: q("pregnancy-lactation"), answer: "yes" }],
        outcome: "do_not_vaccinate",
        explanation: "Ciąża i karmienie piersią są przeciwwskazaniami do tej szczepionki pełnokomórkowej. Nie podawaj produktu.",
        source: `ChPL ${config.product} 4.3 i 4.6.`,
      },
      {
        id: q("chronic-exacerbation"),
        when: [{ questionId: q("chronic-exacerbation"), answer: "yes" }],
        outcome: "defer_and_reassess",
        explanation: "Odrocz szczepienie do ustąpienia gorączki lub zaostrzenia choroby przewlekłej.",
        source: `ChPL ${config.product} 4.3.`,
      },
      {
        id: q("immunosuppression"),
        when: [{ questionId: q("immunosuppression"), answer: "yes" }],
        outcome: "medical_review",
        explanation: "Immunosupresja może osłabić odpowiedź. ChPL zaleca odroczenie do zakończenia terapii i oznaczenie przeciwciał po szczepieniu.",
        source: `ChPL ${config.product} 4.4–4.5.`,
      },
      {
        id: q("component-allergy"),
        when: [{ questionId: q("component-allergy"), answer: "yes" }],
        outcome: "do_not_vaccinate",
        explanation: `Potwierdzona nadwrażliwość na składnik ${config.product} jest przeciwwskazaniem. Nie podawaj produktu.`,
        source: `ChPL ${config.product} 4.3.`,
      },
      ...(config.includesTetanus ? [{
        id: q("tetanus-history"),
        when: [{ questionId: q("tetanus-history"), answer: "yes" }],
        outcome: "verify_eligibility" as const,
        explanation: "TyT zawiera toksoid tężcowy. Zweryfikuj daty i kompletność wcześniejszego cyklu Td; nie traktuj produktu automatycznie jako dawki przypominającej bez sprawdzenia PSO.",
        source: "ChPL TyT 4.1–4.2; aktualny PSO.",
      }] : []),
      {
        id: q("exposure"),
        when: [{ questionId: q("exposure"), answer: "yes" }],
        outcome: "medical_review",
        explanation: "Kontakt z przypadkiem duru lub objawy infekcji wymagają pilnej oceny lekarskiej/epidemiologicznej. Szczepienie nie jest leczeniem ani PEP.",
        source: `ChPL ${config.product} 4.1.`,
      },
      {
        id: q("proceed"),
        when: [
          { questionId: q("adult-age-range"), answer: "yes" },
          { questionId: q("indication"), answer: "yes" },
          { questionId: q("dose-history"), answer: "no" },
          { questionId: q("pregnancy-lactation"), answer: "no" },
          { questionId: q("chronic-exacerbation"), answer: "no" },
          { questionId: q("immunosuppression"), answer: "no" },
          { questionId: q("component-allergy"), answer: "no" },
          { questionId: q("exposure"), answer: "no" },
          ...(config.includesTetanus ? [{ questionId: q("tetanus-history"), answer: "no" as const }] : []),
          { questionId: "acute-severe-illness", answer: "no" },
          { questionId: "severe-allergy-to-product", answer: "no" },
          { questionId: "uncertain-allergy-history", answer: "no" },
        ],
        outcome: "proceed_to_full_assessment",
        explanation: `Wstępny przesiew nie wykazał opisanych przeszkód. ${config.product}: 0,5 ml głęboko podskórnie; schemat 0, 1 i 12 miesięcy, dawki przypominające co 3–5 lat. Przejdź do pełnej oceny farmaceutycznej, potwierdź wiek, wskazanie, historię, ChPL i uprawnienia. To nie jest automatyczna zgoda na podanie.`,
        source: `ChPL ${config.product} 4.1–4.6.`,
      },
    ] as QualificationAlgorithm["rules"],
    alwaysVerify: [
      `Aktualna polska ChPL ${config.product}, produkt ${config.productId}, punkty 4.1–4.6 i 6.4–6.6.`,
      "Pełnokomórkowa, inaktywowana szczepionka przeciw durowi brzusznemu; 0,5 ml głęboko podskórnie.",
      "Schemat podstawowy: 3 dawki w miesiącach 0, 1 i 12; dawki przypominające co 3–5 lat.",
      "Przeciwwskazania: wiek powyżej 60 lat, ciąża, laktacja, nadwrażliwość, ostry stan gorączkowy i zaostrzenie choroby przewlekłej.",
      "Immunosupresja może osłabić odpowiedź; ChPL zaleca odroczenie do zakończenia terapii i oznaczenie przeciwciał.",
      "Produkt jest wielodawkową fiolką 20-dawkową. Po pierwszym otwarciu przechowywanie i termin zużycia: " + config.shelfLife,
      "Po szczepieniu obserwacja 30 minut zgodnie z ChPL; zapewnij gotowość do leczenia anafilaksji.",
      "Nie utożsamiaj tych produktów z Typhim Vi (polisacharyd Vi) ani Vivotif (żywa szczepionka doustna).",
      config.special,
    ],
    sources: [
      {
        label: `URPL — ChPL ${config.product}`,
        url: config.chplUrl,
        sections: ["4.1–4.6", "6.3–6.6"],
      },
      {
        label: "NIZP PZH — lista szczepionek i aktualnych ChPL",
        url: "https://szczepienia.pzh.gov.pl/dla-lekarzy/lista-szczepionek-oraz-chpl-do-pobrania-2/",
        sections: ["Dur brzuszny — Ty i TyT"],
      },
    ],
    learningPoints: [
      "Ty/TyT to pełnokomórkowe inaktywowane szczepionki, z innym schematem i profilem przeciwwskazań niż Typhim Vi/Vivotif.",
      "ChPL wyklucza stosowanie u osób powyżej 60 lat, w ciąży i podczas karmienia piersią.",
      "TyT zawiera także toksoid tężcowy, ale nie zastępuje automatycznie standardowego cyklu Td.",
    ],
  };
}

export const typhoidWholeCellAlgorithms: QualificationAlgorithm[] = [
  buildWholeCellTyphoid({
    id: "typhoid-ty-whole-cell-adults",
    product: "Ty — Szczepionka durowa",
    productId: "ty-6507",
    chplUrl: "https://rejestrymedyczne.ezdrowie.gov.pl/api/rpl/medicinal-products/6507/characteristic",
    shelfLife: "maksymalnie 10 dni w lodówce (2–8°C).",
    special: "Nie dotyczy — produkt nie zawiera toksoidu tężcowego.",
    includesTetanus: false,
  }),
  buildWholeCellTyphoid({
    id: "typhoid-tyt-whole-cell-adults",
    product: "TyT — Szczepionka durowo-tężcowa",
    productId: "tyt-19177",
    chplUrl: "https://rejestrymedyczne.ezdrowie.gov.pl/api/rpl/medicinal-products/19177/characteristic",
    shelfLife: "maksymalnie 10 dni w lodówce (2–8°C).",
    special: "TyT zawiera toksoid tężcowy; zalecana osobom bez wykonanego szczepienia przeciw tężcowi, ale nie należy automatycznie uznawać jej za kompletny cykl Td.",
    includesTetanus: true,
  }),
];
