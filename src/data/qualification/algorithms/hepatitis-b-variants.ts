import type { QualificationAlgorithm } from "../types";
import { commonQuestions, commonRules } from "../shared";

type HepatitisBProduct = {
  id: string;
  product: string;
  productId: string;
  dose: string;
  schedule: string;
  accelerated: string;
  pregnancy: string;
  chplUrl: string;
  notes: string[];
  latexRisk?: boolean;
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
    indicationSummary: `Produktowa ścieżka przesiewowa ${config.product} dla dorosłych nieszczepionych lub wymagających uzupełnienia szczepienia przeciw WZW B. Nie obejmuje profilaktyki poekspozycyjnej po kontakcie z HBV.`,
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
        text: "Czy pacjent ma przewlekłą niewydolność nerek, jest dializowany lub ma inne wskazanie do specjalnego schematu wysokiej dawki?",
        purpose: "Pacjenci dializowani mogą wymagać odrębnej szczepionki/dawki, dodatkowych dawek i monitorowania anti-HBs. Nie zakładaj, że standardowa dawka dorosłych wystarczy.",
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
        purpose: `Element zamknięcia fiolki ${config.product} może zawierać lateks i wywoływać reakcje alergiczne. Zweryfikuj konkretną prezentację opakowania.` ,
      }] : []),
      {
        id: q("bleeding-risk"),
        evidenceRequirement: "patient_reported_allowed",
        text: "Czy występuje małopłytkowość, zaburzenie krzepnięcia lub leczenie przeciwzakrzepowe?",
        purpose: "Standardowo podaje się domięśniowo. W wyjątkowych przypadkach ChPL dopuszcza drogę podskórną przy zaburzeniach krzepnięcia/małopłytkowości.",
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
        explanation: `${config.product} może zawierać lateks w elemencie zamknięcia fiolki. Zweryfikuj konkretną prezentację opakowania i charakter reakcji przed podaniem.`,
        source: `ChPL ${config.product}, punkt 4.4 i informacje o opakowaniu.`,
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
    ] as QualificationAlgorithm["rules"],
    alwaysVerify: [
      `Aktualna polska ChPL ${config.product}, produkt ${config.productId}, punkty 4.1–4.6 i 6.4–6.6.`,
      `Dawka dla dorosłych: ${config.dose}.`,
      config.schedule,
      config.accelerated,
      "Standardowy schemat dla immunokompetentnych dorosłych to zwykle 0, 1, 6 miesięcy; nie przenoś schematu przyspieszonego między produktami bez sprawdzenia ChPL.",
      "PSO 2027: u osób z grup ryzyka oznacz anty-HBs nie wcześniej niż 4 tygodnie po ostatniej dawce, najlepiej w 4.–6. tygodniu; u zdrowych osób nie ma rutynowych badań serologicznych ani dawek przypominających.",
      "PSO 2027: przy niedoborze odporności lub cukrzycy, jeśli anty-HBs po cyklu wynosi <10 j.m./l, podaje się 1–3 dodatkowe dawki; jeśli nadal <10, nie wykonuje się dalszych szczepień.",
      "PSO 2027: przy nowotworze leczonym immunosupresyjnie i po przeszczepieniu narządu utrzymuj anty-HBs ≥100 j.m./l, kontroluj co 6 miesięcy i przy spadku poniżej 100 podawaj podwójną dawkę.",
      "PSO 2027: przy zaawansowanej PChN (eGFR <30 ml/min) i dializoterapii kontroluj anty-HBs co 6–12 miesięcy; przy <10 j.m./l dawkę przypominającą dobieraj zgodnie z ChPL i zaleceniem lekarza.",
      "Uwaga na różnicę zaleceń: Przewodnik NIZP PZH, wyd. 3 (2025), opisuje u chorych na PChN powtórzenie całego cyklu, jeśli anty-HBs <10 j.m./l po zakończeniu schematu; PSO 2027 wskazuje dawki przypominające zgodnie z ChPL i zaleceniem lekarza oraz kontrolę co 6–12 miesięcy. Przy takim wyniku nie podejmuj automatycznej decyzji — wymagana jest indywidualna ocena nefrologiczna.",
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
        label: "Dziennik Urzędowy MZ — PSO 2027, część II.B i III.C",
        url: "https://dziennikmz.mz.gov.pl/DUM_MZ/2026/77/akt.pdf",
        sections: ["WZW B — badanie anty-HBs po 4–6 tygodniach", "rewakcynacja w niedoborach odporności, cukrzycy, transplantacji i dializoterapii"],
      },
      {
        label: "NIZP PZH — Przewodnik po szczepieniach dorosłych, wyd. 3 (2025)",
        url: "https://szczepienia.pzh.gov.pl/wp-content/uploads/2026/01/szczepienia_ochrona-zdrowia_wyd_3_-poprawiony.pdf",
        sections: ["WZW B — schematy dla osób z przewlekłą chorobą nerek i dializowanych"],
      },
      {
        label: "NIZP PZH — lista szczepionek i aktualnych ChPL",
        url: "https://szczepienia.pzh.gov.pl/dla-lekarzy/lista-szczepionek-oraz-chpl-do-pobrania-2/",
        sections: ["WZW B — Euvax B 20 µg", "HBVaxPro 10 µg/ml"],
      },
    ],
    learningPoints: [
      "Euvax B 20 µg i HBVaxPro 10 µg/ml mają odrębne ChPL i nie należy automatycznie przenosić szczegółów z Engerix B.",
      "Standardowy schemat 0, 1, 6 miesięcy różni się od przyspieszonego 0, 1, 2, 12 miesięcy.",
      "Dializoterapia i niedobory odporności wymagają kontroli odpowiedzi anti-HBs zgodnie z PSO 2027; cele i częstość kontroli różnią się między grupami.",
    ],
  };
}

export const hepatitisBVariantAlgorithms: QualificationAlgorithm[] = [
  buildHepatitisBVariant({
    id: "hepatitis-b-euvax-b-20-adults",
    product: "Euvax B 20 µg",
    productId: "euvax-b-20-3071",
    dose: "20 µg w 1 ml",
    schedule: "0, 1 i 6 miesięcy",
    accelerated: "Schemat przyspieszony: 0, 1, 2 i 12 miesięcy; dawka czwarta po 12 miesiącach od pierwszej.",
    pregnancy: "może być stosowany tylko przy wyraźnym wskazaniu, gdy korzyść dla matki przeważa nad możliwym ryzykiem dla płodu.",
    chplUrl: "https://rejestrymedyczne.ezdrowie.gov.pl/api/rpl/medicinal-products/3071/characteristic",
    notes: [
      "Euvax B 20 µg jest produktem dla dorosłych/młodzieży od 16 lat; nie myl go z Euvax B 10 µg/0,5 ml przeznaczonym dla dzieci.",
      "ChPL wskazuje pozostałości tiomersalu w produkcie końcowym; uwzględnij wywiad nadwrażliwości.",
      "Nie przenoś na Euvax B 20 µg informacji o zamienności dotyczącej Euvax B 10 µg. Przy rozpoczęciu cyklu innym produktem lub niepełnej historii wymagaj indywidualnej weryfikacji; nie zakładaj automatycznej zamienności.",
      "U pacjentów z zaawansowaną PChN/dializowanych kalendarz szczepień dorosłych NIZP PZH opisuje czterodawkowy schemat Euvax B 20 µg: 0, 1, 2 i 12 miesięcy. Potwierdź dokładny produkt, ChPL i plan monitorowania anty-HBs.",
    ],
  }),
  buildHepatitisBVariant({
    id: "hepatitis-b-hbvaxpro-10-adults",
    product: "HBVaxPro 10 µg/ml",
    productId: "hbvaxpro-eu-1-01-183-013",
    latexRisk: true,
    dose: "10 µg w 1 ml",
    schedule: "0, 1 i 6 miesięcy",
    accelerated: "Schemat przyspieszony: 0, 1, 2 i 12 miesięcy; czwarta dawka po 12 miesiącach od pierwszej.",
    pregnancy: "należy zachować ostrożność przy przepisywaniu szczepionki kobietom w ciąży; karmienie piersią nie jest przeciwwskazaniem.",
    chplUrl: "https://www.ema.europa.eu/pl/documents/product-information/hbvaxpro-epar-product-information_pl.pdf",
    notes: [
      "HBVaxPro 10 µg/ml jest dawką dla dorosłych i młodzieży od 16 lat; nie myl go z HBVaxPro 5 µg/0,5 ml przeznaczonym dla dzieci.",
      "HBVaxPro 10 µg/ml może służyć do dokończenia cyklu lub jako dawka przypominająca po szczepieniu inną szczepionką przeciw WZW B; sprawdź wcześniejsze dawki i odstępy.",
      "Fiolka może zawierać lateks w elemencie zamknięcia; uwzględnij wywiad nadwrażliwości i konkretną prezentację opakowania.",
      "ChPL wskazuje, że u osób z zaburzoną odpornością należy rozważyć dodatkową dawkę, jeśli anti-HBs jest poniżej 10 IU/l.",
    ],
  }),
  buildHepatitisBVariant({
    id: "hepatitis-b-hbvaxpro-40-renal-adults",
    product: "HBVaxPro 40 µg/ml",
    productId: "hbvaxpro-eu-1-01-183-015",
    latexRisk: true,
    dose: "40 µg w 1 ml",
    schedule: "0, 1 i 6 miesięcy; produkt wskazany dla dorosłych pacjentów przed dializą i dializowanych",
    accelerated: "Dla pacjentów przed dializą i dializowanych ChPL opisuje schemat 0, 1 i 6 miesięcy. Nie przenoś schematów standardowego HBVaxPro 10 µg.",
    pregnancy: "należy zachować ostrożność podczas przepisywania kobietom w ciąży lub karmiącym piersią.",
    chplUrl: "https://www.ema.europa.eu/pl/documents/product-information/hbvaxpro-epar-product-information_pl.pdf",
    notes: [
      "HBVaxPro 40 µg/ml jest wskazany wyłącznie dla dorosłych pacjentów przed dializą i dializowanych; nie używaj go jako standardowej dawki dla zdrowych dorosłych.",
      "Schemat podstawowy: 3 dawki 1 ml w miesiącach 0, 1 i 6.",
      "Należy rozważyć dawkę przypominającą u pacjentów, u których anti-HBs jest poniżej 10 j.m./l; regularnie monitoruj odpowiedź zgodnie z zaleceniami dla dializowanych.",
      "HBVaxPro 40 µg/ml może służyć do dokończenia cyklu lub jako dawka przypominająca po szczepieniu inną szczepionką przeciw WZW B; sprawdź wcześniejsze dawki i odstępy.",
      "Fiolka zawiera lateks w elementach zamknięcia; uwzględnij ryzyko reakcji u osób z nadwrażliwością na lateks.",
    ],
  }),
];