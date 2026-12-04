import type { QualificationAlgorithm } from "../types";
import { commonQuestions, commonRules } from "../shared";

type HepatitisBProduct = {
  id: string;
  product: string;
  productId: string;
  indicationSummary?: string;
  renalQuestionText?: string;
  renalQuestionPurpose?: string;
  dose: string;
  schedule: string;
  accelerated: string;
  pregnancy: string;
  chplUrl: string;
  notes: string[];
  latexRisk?: boolean;
  excludeRuleIds?: string[];
  extraQuestions?: QualificationAlgorithm["questions"];
  extraRules?: QualificationAlgorithm["rules"];
  extraSources?: QualificationAlgorithm["sources"];
};

function buildHepatitisBVariant(config: HepatitisBProduct): QualificationAlgorithm {
  const p = config.id;
  const q = (suffix: string) => `${p}-${suffix}`;
  return {
    id: p,
    pathway: "routine",
    vaccineType: "inactivated",
    productId: config.productId,
    vaccine: "WZW B",
    product: config.product,
    version: "1.1.0",
    checkedAt: "2026-12-04",
    status: "draft_requires_pharmacist_review",
    indicationSummary: config.indicationSummary ?? `Produktowa ścieżka przesiewowa ${config.product} dla dorosłych nieszczepionych lub wymagających uzupełnienia szczepienia przeciw WZW B. Nie obejmuje profilaktyki poekspozycyjnej po kontakcie z HBV.`,
    questions: [
      ...commonQuestions.filter((question) => question.id !== "previous-dose"),
      {
        id: q("adult-18-plus"),
        evidenceRequirement: "patient_reported_allowed",
        text: "Czy pacjent ukończył 18 lat?",
        purpose: "Apteczna ścieżka APS dotyczy dorosłych; sprawdź, czy dawka i postać produktu odpowiadają wiekowi.",
      },
      {
        id: q("indication"),
        evidenceRequirement: "patient_reported_allowed",
        text: "Czy istnieje wskazanie do szczepienia przeciw WZW B, np. brak szczepienia, ryzyko zawodowe, medyczne, podróżne lub inny czynnik ryzyka?",
        purpose: "Ustal ryzyko zakażenia, status HBsAg/anti-HBc/anti-HBs jeśli dostępny oraz czy szczepienie jest profilaktyką, a nie leczeniem zakażenia.",
      },
      {
        id: q("dose-history"),
        evidenceRequirement: "documented",
        text: "Czy pacjent otrzymał wcześniej dawki szczepionki przeciw WZW B?",
        purpose: `Odtwórz wszystkie produkty, dawki i daty. ${config.schedule} Nie rozpoczynaj cyklu od nowa bez weryfikacji.`,
      },
      {
        id: q("serology"),
        evidenceRequirement: "documented",
        text: "Czy dostępne są wyniki HBsAg, anti-HBc lub anti-HBs?",
        purpose: "Wyniki mogą wskazywać na aktualne/przebyte zakażenie lub odpowiedź poszczepienną. U osób dializowanych i z zaburzeniami odporności monitoruj anti-HBs; ochronny poziom wynosi co najmniej 10 mIU/ml.",
      },
      {
        id: q("renal-dialysis"),
        evidenceRequirement: "documented",
        text: config.renalQuestionText ?? "Czy pacjent ma przewlekłą niewydolność nerek, jest dializowany lub ma inne wskazanie do specjalnego schematu wysokiej dawki?",
        purpose: config.renalQuestionPurpose ?? "Pacjenci dializowani mogą wymagać odrębnej szczepionki/dawki, dodatkowych dawek i monitorowania anti-HBs. Nie zakładaj, że standardowa dawka dorosłych wystarczy.",
      },
      {
        id: q("immunosuppression"),
        evidenceRequirement: "patient_reported_allowed",
        text: "Czy pacjent ma niedobór odporności lub otrzymuje leczenie immunosupresyjne?",
        purpose: "Odpowiedź może być osłabiona; może być potrzebne oznaczenie anti-HBs i dawki dodatkowe.",
      },
      {
        id: q("pregnancy"),
        evidenceRequirement: "patient_reported_allowed",
        text: "Czy pacjentka jest w ciąży?",
        purpose: config.pregnancy,
      },
      {
        id: q("exposure"),
        evidenceRequirement: "patient_reported_allowed",
        text: "Czy pacjent miał niedawny kontakt z krwią lub płynami ustrojowymi potencjalnie zakaźnymi HBV, zakłucie lub kontakt seksualny wysokiego ryzyka?",
        purpose: "Może być konieczne pilne podanie HBIg i szczepionki w różne miejsca, badania serologiczne i dalsze postępowanie PEP. Przerwij rutynową ścieżkę.",
      },
      {
        id: q("component-allergy"),
        evidenceRequirement: "documented",
        text: `Czy wystąpiła nadwrażliwość na składniki ${config.product} lub po wcześniejszej dawce szczepionki przeciw WZW B?`,
        purpose: "Potwierdzona nadwrażliwość na substancję czynną lub składniki produktu jest przeciwwskazaniem.",
      },
      ...(config.latexRisk ? [{
        id: q("latex-allergy"),
        evidenceRequirement: "patient_reported_allowed" as const,
        text: "Czy występuje nadwrażliwość na lateks lub naturalną gumę?",
        purpose: "Element zamknięcia fiolki HBVaxPro 40 może zawierać lateks i wywoływać reakcje alergiczne.",
      }] : []),
      {
        id: q("bleeding-risk"),
        evidenceRequirement: "patient_reported_allowed",
        text: "Czy występuje małopłytkowość, zaburzenie krzepnięcia lub leczenie przeciwzakrzepowe?",
        purpose: "Standardowo podaje się domięśniowo. W wyjątkowych przypadkach ChPL dopuszcza drogę podskórną przy zaburzeniach krzepnięcia/małopłytkowości.",
      },
      ...(config.extraQuestions ?? []),
    ],
    rules: [
      ...[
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
        explanation: "Nie potwierdzono wskazania. Zweryfikuj czynniki ryzyka, dokumentację i ewentualne dowody wcześniejszego zakażenia lub odporności.",
        source: `ChPL ${config.product} 4.1; oficjalne zalecenia szczepień WZW B.`,
      },
      {
        id: q("dose-history"),
        when: [{ questionId: q("dose-history"), answer: "yes" }],
        outcome: "verify_eligibility",
        explanation: `Zweryfikuj daty, dawki i produkt. ${config.schedule} Nie rozpoczynaj cyklu od początku bez sprawdzenia aktualnej ChPL i oficjalnych zaleceń.`,
        source: `ChPL ${config.product} 4.2.`,
      },
      {
        id: q("serology"),
        when: [{ questionId: q("serology"), answer: "yes" }],
        outcome: "verify_eligibility",
        explanation: "Zinterpretuj HBsAg, anti-HBc i anti-HBs w kontekście historii szczepień. Dodatni HBsAg lub anti-HBc może wymagać diagnostyki, a nie kolejnej dawki szczepionki.",
        source: `ChPL ${config.product} 4.1–4.2; oficjalne zalecenia diagnostyczne HBV.`,
      },
      {
        id: q("renal-dialysis"),
        when: [{ questionId: q("renal-dialysis"), answer: "yes" }],
        outcome: "medical_review",
        explanation: "Dializoterapia lub zaawansowana niewydolność nerek może wymagać odrębnego schematu, innej dawki lub monitorowania anti-HBs. Nie podawaj automatycznie standardowej dawki.",
        source: `ChPL ${config.product} 4.2 i 4.4; zalecenia dla pacjentów dializowanych.`,
      },
      {
        id: q("immunosuppression"),
        when: [{ questionId: q("immunosuppression"), answer: "yes" }],
        outcome: "medical_review",
        explanation: "Odpowiedź na szczepienie może być osłabiona; ustal potrzebę oznaczania anti-HBs i dawek dodatkowych.",
        source: `ChPL ${config.product} 4.2 i 4.4.`,
      },
      {
        id: q("pregnancy"),
        when: [{ questionId: q("pregnancy"), answer: "yes" }],
        outcome: "medical_review",
        explanation: `Ciąża: ${config.pregnancy} Potwierdź wyraźne wskazanie i indywidualny bilans korzyści/ryzyka.`,
        source: `ChPL ${config.product} 4.6.`,
      },
      {
        id: q("exposure"),
        when: [{ questionId: q("exposure"), answer: "yes" }],
        outcome: "medical_review",
        explanation: "Niedawna ekspozycja na HBV wymaga pilnej oceny PEP, badań i ewentualnego HBIg razem ze szczepionką w różne miejsca. Nie prowadź PEP w tym algorytmie.",
        source: `ChPL ${config.product} 4.2; aktualne zalecenia PEP HBV.`,
      },
      {
        id: q("component-allergy"),
        when: [{ questionId: q("component-allergy"), answer: "yes" }],
        outcome: "do_not_vaccinate",
        explanation: `Potwierdzona nadwrażliwość na składnik ${config.product} jest przeciwwskazaniem. Nie podawaj produktu.`,
        source: `ChPL ${config.product} 4.3.`,
      },
      ...(config.latexRisk ? [{
        id: q("latex-allergy"),
        when: [{ questionId: q("latex-allergy"), answer: "yes" }],
        outcome: "medical_review" as const,
        explanation: "HBVaxPro 40 może zawierać lateks w elemencie zamknięcia fiolki. Zweryfikuj konkretną prezentację opakowania i charakter reakcji przed podaniem.",
        source: "ChPL HBVaxPro 40 4.4 i informacje o opakowaniu.",
      }] : []),
      {
        id: q("bleeding-risk"),
        when: [{ questionId: q("bleeding-risk"), answer: "yes" }],
        outcome: "verify_eligibility",
        explanation: "Zweryfikuj zaburzenie krzepnięcia i drogę podania. W wyjątkowych sytuacjach ChPL dopuszcza drogę podskórną; standardowo podaje się domięśniowo.",
        source: `ChPL ${config.product} 4.2–4.4.`,
      },
      {
        id: q("proceed"),
        when: [
          { questionId: q("adult-18-plus"), answer: "yes" },
          { questionId: q("indication"), answer: "yes" },
          { questionId: q("dose-history"), answer: "no" },
          { questionId: q("serology"), answer: "no" },
          { questionId: q("renal-dialysis"), answer: "no" },
          { questionId: q("immunosuppression"), answer: "no" },
          { questionId: q("pregnancy"), answer: "no" },
          { questionId: q("exposure"), answer: "no" },
          { questionId: q("component-allergy"), answer: "no" },
          { questionId: q("bleeding-risk"), answer: "no" },
          ...(config.latexRisk ? [{ questionId: q("latex-allergy"), answer: "no" }] : []),
          { questionId: "acute-severe-illness", answer: "no" },
          { questionId: "severe-allergy-to-product", answer: "no" },
          { questionId: "uncertain-allergy-history", answer: "no" },
        ],
        outcome: "proceed_to_full_assessment",
        explanation: `Wstępny przesiew nie wykazał opisanych przeszkód. ${config.product}: ${config.dose}; ${config.schedule} Przejdź do pełnej oceny, potwierdź historię, wskazanie, serologię, ChPL i uprawnienia. To nie jest automatyczna zgoda na podanie.`,
        source: `ChPL ${config.product} 4.1–4.6.`,
      },
      ].filter((rule) => !config.excludeRuleIds?.includes(rule.id)),
      ...(config.extraRules ?? []),
    ] as QualificationAlgorithm["rules"],
    alwaysVerify: [
      `Aktualna polska ChPL ${config.product}, produkt ${config.productId}, punkty 4.1–4.6 i 6.4–6.6.`,
      `Dawka dla dorosłych: ${config.dose}.`,
      config.schedule,
      config.accelerated,
      "Standardowy schemat dla immunokompetentnych dorosłych to zwykle 0, 1, 6 miesięcy; nie przenoś schematu przyspieszonego między produktami bez sprawdzenia ChPL.",
      "U pacjentów dializowanych lub z zaburzeniami odporności może być potrzebne oznaczanie anti-HBs, dodatkowe dawki i cel ≥10 mIU/ml.",
      "HBsAg dodatni lub anti-HBc dodatni może wskazywać na zakażenie/przebyte zakażenie i wymaga interpretacji diagnostycznej, a nie automatycznego szczepienia.",
      "Świeża ekspozycja na HBV może wymagać pilnego HBIg i szczepionki w różne miejsca — PEP jest poza zakresem tego algorytmu.",
      "Droga podania i przechowywanie zgodnie z ChPL; zapis nazwy i numeru serii oraz gotowość do leczenia anafilaksji.",
      ...config.notes,
    ],
    sources: [
      {
        label: `URPL/EMA — ChPL ${config.product}`,
        url: config.chplUrl,
        sections: ["4.1–4.6", "6.4–6.6"],
      },
      {
        label: "NIZP PZH — lista szczepionek i aktualnych ChPL",
        url: "https://szczepienia.pzh.gov.pl/dla-lekarzy/lista-szczepionek-oraz-chpl-do-pobrania-2/",
        sections: ["WZW B — Euvax B 20 µg", "HBVaxPro 10 µg/ml"],
      },
      {
        label: "Polska Grupa Ekspertów HBV — zalecenia 2026",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13559702/",
        sections: ["szczepienia dorosłych z zaawansowaną PChN", "monitorowanie anti-HBs i dawki przypominające"],
      },
      ...(config.extraSources ?? []),
    ],
    learningPoints: [
      "Euvax B 20 µg i HBVaxPro 10 µg/ml mają odrębne ChPL i nie należy automatycznie przenosić szczegółów z Engerix B.",
      "Standardowy schemat 0, 1, 6 miesięcy różni się od przyspieszonego 0, 1, 2, 12 miesięcy.",
      "Dializoterapia i niedobory odporności wymagają kontroli odpowiedzi anti-HBs.",
    ],
  };
}

export const hepatitisBVariantAlgorithms: QualificationAlgorithm[] = [
  buildHepatitisBVariant({
    id: "hepatitis-b-euvax-b-20-adults",
    product: "Euvax B 20 µg",
    productId: "euvax-b-20-3071",
    extraSources: [
      {
        label: "NIZP PZH — Kalendarz szczepień dorosłych 2026, strona 33",
        url: "https://szczepienia.pzh.gov.pl/wp-content/uploads/2026/01/szczepienia_ochrona-zdrowie_wyd_3_-poprawiony.pdf#page=33",
        sections: ["Euvax B 0–1–2–12 w zaawansowanej PChN", "anti-HBs <10 mIU/ml po cyklu i powtórzenie całego cyklu"],
      },
    ],
    dose: "20 µg w 1 ml",
    schedule: "0, 1 i 6 miesięcy",
    accelerated: "Schemat przyspieszony: 0, 1, 2 i 12 miesięcy; dawka czwarta po 12 miesiącach od pierwszej.",
    pregnancy: "może być stosowany tylko przy wyraźnym wskazaniu, gdy korzyść dla matki przeważa nad możliwym ryzykiem dla płodu.",
    chplUrl: "https://rejestrymedyczne.ezdrowie.gov.pl/api/rpl/medicinal-products/3071/characteristic",
    notes: [
      "Euvax B 20 µg jest produktem dla dorosłych/młodzieży od 16 lat; nie myl go z Euvax B 10 µg/0,5 ml przeznaczonym dla dzieci.",
      "ChPL wskazuje pozostałości tiomersalu w produkcie końcowym; uwzględnij wywiad nadwrażliwości.",
      "Euvax B może dokończyć cykl rozpoczęty Engerix B 10 µg w schemacie 0, 1, 6 miesięcy — sprawdź dokumentację.",
      "U pacjentów z zaawansowaną PChN lub dializowanych polskie zalecenia opisują schemat czterech dawek 0, 1, 2 i 12 miesięcy. Oznacz anti-HBs 1–2 miesiące po ostatniej dawce. Jeśli po pełnym cyklu poziom wynosi <10 mIU/ml, Kalendarz szczepień dorosłych NIZP PZH 2026 zaleca powtórzenie całego cyklu po ocenie klinicznej.",
      "W dializoterapii monitoruj anti-HBs co 6–12 miesięcy i rozważ dawkę przypominającą, gdy poziom spadnie poniżej 10 mIU/ml. Nie traktuj tego jako automatycznej zgody na podanie — w tej grupie użyj indywidualnej oceny.",
    ],
  }),
  buildHepatitisBVariant({
    id: "hepatitis-b-hbvaxpro-10-adults",
    product: "HBVaxPro 10 µg/ml",
    productId: "hbvaxpro-eu-1-01-183-013",
    dose: "10 µg w 1 ml",
    schedule: "0, 1 i 6 miesięcy",
    accelerated: "Schemat przyspieszony: 0, 1, 2 i 12 miesięcy; czwarta dawka po 12 miesiącach od pierwszej.",
    pregnancy: "należy zachować ostrożność przy przepisywaniu szczepionki kobietom w ciąży; karmienie piersią nie jest przeciwwskazaniem.",
    chplUrl: "https://www.ema.europa.eu/pl/documents/product-information/hbvaxpro-epar-product-information_pl.pdf",
    notes: [
      "HBVaxPro 10 µg/ml jest dawką dla dorosłych i młodzieży od 16 lat; nie myl go z HBVaxPro 5 µg/0,5 ml przeznaczonym dla dzieci.",
      "HBVaxPro może dokończyć cykl rozpoczęty inną szczepionką przeciw WZW B.",
      "ChPL wskazuje, że u osób z zaburzoną odpornością należy rozważyć dodatkową dawkę, jeśli anti-HBs jest poniżej 10 IU/l.",
    ],
  }),
  buildHepatitisBVariant({
    id: "hepatitis-b-hbvaxpro-40-renal-adults",
    product: "HBVaxPro 40 µg/ml",
    indicationSummary: "Wyłącznie dorośli pacjenci przed dializą i dializowani. Schemat HBVaxPro 40 µg/ml 0, 1 i 6 miesięcy jest odrębny od standardowego HBVaxPro 10 µg/ml.",
    renalQuestionText: "Czy pacjent jest w okresie przed dializą z zaawansowaną niewydolnością nerek lub jest dializowany?",
    renalQuestionPurpose: "HBVaxPro 40 µg/ml jest wskazany dla dorosłych przed dializą i dializowanych. Potwierdź dokumentację nefrologiczną, eGFR/status dializoterapii i plan monitorowania anty-HBs.",
    excludeRuleIds: [
      "hepatitis-b-hbvaxpro-40-renal-adults-renal-dialysis",
      "hepatitis-b-hbvaxpro-40-renal-adults-proceed",
    ],
    extraQuestions: [
      {
        id: "hepatitis-b-hbvaxpro-40-renal-adults-renal-plan",
        evidenceRequirement: "documented",
        text: "Czy wskazanie do HBVaxPro 40 µg oraz plan monitorowania anty-HBs są udokumentowane?",
        purpose: "Potwierdź, że pacjent jest w okresie przed dializą lub dializowany, a plan obejmuje schemat 0, 1 i 6 miesięcy oraz kontrolę anti-HBs.",
        showWhen: {
          questionId: "hepatitis-b-hbvaxpro-40-renal-adults-renal-dialysis",
          answer: "yes",
        },
      },
    ],
    extraRules: [
      {
        id: "hepatitis-b-hbvaxpro-40-renal-adults-not-indicated",
        when: [{ questionId: "hepatitis-b-hbvaxpro-40-renal-adults-renal-dialysis", answer: "no" }],
        outcome: "verify_eligibility",
        explanation: "HBVaxPro 40 µg/ml jest przeznaczony dla dorosłych przed dializą i dializowanych. Nie używaj go jako standardowej szczepionki dla pozostałych dorosłych.",
        source: "ChPL HBVaxPro 40 µg/ml, punkty 4.1–4.2.",
      },
      {
        id: "hepatitis-b-hbvaxpro-40-renal-adults-renal-plan-missing",
        when: [
          { questionId: "hepatitis-b-hbvaxpro-40-renal-adults-renal-dialysis", answer: "yes" },
          { questionId: "hepatitis-b-hbvaxpro-40-renal-adults-renal-plan", answer: "no" },
        ],
        outcome: "medical_review",
        explanation: "Nie potwierdzono dokumentacji wskazania i planu monitorowania odpowiedzi anti-HBs. Ustal je z lekarzem prowadzącym przed rozpoczęciem cyklu.",
        source: "ChPL HBVaxPro 40 µg/ml, punkty 4.2 i 4.4.",
      },
      {
        id: "hepatitis-b-hbvaxpro-40-renal-adults-proceed",
        when: [
          { questionId: "hepatitis-b-hbvaxpro-40-renal-adults-adult-18-plus", answer: "yes" },
          { questionId: "hepatitis-b-hbvaxpro-40-renal-adults-indication", answer: "yes" },
          { questionId: "hepatitis-b-hbvaxpro-40-renal-adults-dose-history", answer: "no" },
          { questionId: "hepatitis-b-hbvaxpro-40-renal-adults-serology", answer: "no" },
          { questionId: "hepatitis-b-hbvaxpro-40-renal-adults-renal-dialysis", answer: "yes" },
          { questionId: "hepatitis-b-hbvaxpro-40-renal-adults-renal-plan", answer: "yes" },
          { questionId: "hepatitis-b-hbvaxpro-40-renal-adults-immunosuppression", answer: "no" },
          { questionId: "hepatitis-b-hbvaxpro-40-renal-adults-pregnancy", answer: "no" },
          { questionId: "hepatitis-b-hbvaxpro-40-renal-adults-exposure", answer: "no" },
          { questionId: "hepatitis-b-hbvaxpro-40-renal-adults-component-allergy", answer: "no" },
          { questionId: "hepatitis-b-hbvaxpro-40-renal-adults-latex-allergy", answer: "no" },
          { questionId: "hepatitis-b-hbvaxpro-40-renal-adults-bleeding-risk", answer: "no" },
          { questionId: "acute-severe-illness", answer: "no" },
          { questionId: "severe-allergy-to-product", answer: "no" },
          { questionId: "uncertain-allergy-history", answer: "no" },
        ],
        outcome: "proceed_to_full_assessment",
        explanation: "Wstępny przesiew nie wykazał opisanych przeszkód. Dla dorosłych przed dializą i dializowanych ChPL HBVaxPro 40 µg/ml przewiduje trzy dawki 40 µg w miesiącach 0, 1 i 6. Przejdź do pełnej oceny, potwierdź dokumentację, historię, aktualne anti-HBs, ChPL i plan monitorowania; to nie jest automatyczna zgoda na podanie.",
        source: "ChPL HBVaxPro 40 µg/ml, punkty 4.1–4.6.",
      },
    ],
    productId: "hbvaxpro-eu-1-01-183-015",
    latexRisk: true,
    dose: "40 µg w 1 ml",
    schedule: "0, 1 i 6 miesięcy; produkt wskazany dla dorosłych pacjentów przed dializą i dializowanych",
    accelerated: "Nie opisano odrębnego schematu przyspieszonego. Schemat 0, 1 i 6 miesięcy jest schematem podstawowym dla dorosłych przed dializą i dializowanych.",
    pregnancy: "należy zachować ostrożność podczas przepisywania kobietom w ciąży lub karmiącym piersią.",
    chplUrl: "https://www.ema.europa.eu/pl/documents/product-information/hbvaxpro-epar-product-information_pl.pdf",
    notes: [
      "HBVaxPro 40 µg/ml jest wskazany wyłącznie dla dorosłych pacjentów przed dializą i dializowanych; nie używaj go jako standardowej dawki dla zdrowych dorosłych.",
      "Schemat podstawowy: 3 dawki 1 ml w miesiącach 0, 1 i 6.",
      "Należy rozważyć dawkę przypominającą u pacjentów, u których anti-HBs jest poniżej 10 j.m./l; regularnie monitoruj odpowiedź zgodnie z zaleceniami dla dializowanych.",
      "Fiolka zawiera lateks w elementach zamknięcia; uwzględnij ryzyko reakcji u osób z nadwrażliwością na lateks.",
    ],
  }),
];