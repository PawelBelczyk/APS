import type { QualificationAlgorithm } from "../types";
import { commonQuestions, commonRules } from "../shared";

/**
 * Przesiew dla dorosłych w aptecznym punkcie szczepień.
 * Nie zastępuje pełnej kwalifikacji, aktualnej ChPL ani procedur punktu.
 */
const influenzaBaseAlgorithm: QualificationAlgorithm = {
    id: "influenza-adults",pathway: "routine",
      vaccineType: "inactivated",
      productId: "influenza-seasonal-product-family",
    vaccine: "Grypa — dorośli",
    product: "Influvac / Vaxigrip / Efluelda — zależnie od sezonu i wskazań",
    version: "0.3.0",
    checkedAt: "2026-11-29",
    status: "draft_requires_pharmacist_review",
    indicationSummary: "Coroczne szczepienie przeciw grypie jest zalecane wszystkim osobom od ukończenia 6. miesiąca życia, jeśli nie występują przeciwwskazania. Ten algorytm obejmuje wstępny przesiew dorosłych w aptece. W sezonie 2026/2027 w Polsce stosowane są inaktywowane szczepionki podawane we wstrzyknięciu. U osób ≥60 lat preferuje się preparat wysokodawkowy, jeśli jest dostępny i odpowiedni; brak HD-IIV nie powinien niepotrzebnie opóźniać szczepienia preparatem odpowiednim dla wieku.",
    questions: [
      ...commonQuestions.filter((question) => question.id !== "previous-dose"),
      {
        id: "adult-18-plus-flu", evidenceRequirement: "patient_reported_allowed" as const,
        text: "Czy pacjent ukończył 18 lat?",
        purpose: "Ten algorytm dotyczy aptecznej ścieżki dla dorosłych. Dzieci wymagają odrębnej kwalifikacji lekarskiej i weryfikacji dawkowania oraz miejsca realizacji.",
      },
      {
        id: "flu-current-season-dose", evidenceRequirement: "documented" as const,
        text: "Czy pacjent otrzymał już szczepienie przeciw grypie w obecnym sezonie?",
        purpose: "Potwierdź datę i preparat w IKP lub dokumentacji. Nie planuj rutynowo kolejnej dawki w tym samym sezonie bez szczególnego wskazania i potwierdzenia aktualnych zaleceń.",
        showWhen: { questionId: "adult-18-plus-flu", answer: "yes" },
      },
      {
        id: "age-60-plus-flu", evidenceRequirement: "patient_reported_allowed" as const,
        text: "Czy pacjent ma co najmniej 60 lat?",
        purpose: "Efluelda 2026/2027 jest preparatem wysokodawkowym wskazanym od 60. roku życia. Zalecenia eksperckie preferują HD-IIV u osób ≥60 lat, jeśli jest dostępna i odpowiednia.",
        showWhen: { questionId: "adult-18-plus-flu", answer: "yes" },
      },
      {
        id: "pregnancy-flu", evidenceRequirement: "patient_reported_allowed" as const,
        text: "Czy pacjentka jest w ciąży?",
        purpose: "Szczepienie inaktywowaną szczepionką przeciw grypie jest zalecane w każdym trymestrze.",
        showWhen: { questionId: "adult-18-plus-flu", answer: "yes" },
      },
      {
        id: "postpartum-flu", evidenceRequirement: "patient_reported_allowed" as const,
        text: "Czy pacjentka jest w okresie połogu?",
        purpose: "Kobiety w połogu należą do grupy, dla której szczepienie przeciw grypie jest zalecane i szczepionka może być bezpłatna.",
        required: false,
        showWhen: { questionId: "adult-18-plus-flu", answer: "yes" },
      },
      {
        id: "egg-allergy-flu", evidenceRequirement: "patient_reported_allowed" as const,
        text: "Czy pacjent ma alergię na białko jaja kurzego?",
        purpose: "Według zaleceń na sezon 2026/2027 sama alergia na białko jaja, niezależnie od nasilenia, nie jest przeciwwskazaniem do szczepienia inaktywowanymi preparatami. Sprawdź jednak inne składniki i historię reakcji na szczepionkę.",
        showWhen: { questionId: "adult-18-plus-flu", answer: "yes" },
      },
      {
        id: "gbs-after-flu-vaccine", evidenceRequirement: "patient_reported_allowed" as const,
        text: "Czy w ciągu 6 tygodni po wcześniejszym szczepieniu przeciw grypie wystąpił zespół Guillaina–Barrégo (GBS)?",
        purpose: "To środek ostrożności wymagający indywidualnej oceny korzyści i ryzyka. Sam GBS niezwiązany czasowo ze szczepieniem nie jest automatycznie równoważny tej sytuacji.",
        showWhen: { questionId: "adult-18-plus-flu", answer: "yes" },
      },
      {
        id: "immunosuppression-flu", evidenceRequirement: "patient_reported_allowed" as const,
        text: "Czy pacjent ma niedobór odporności, jest po przeszczepieniu lub przyjmuje leczenie immunosupresyjne?",
        purpose: "To nie jest automatyczne przeciwwskazanie do inaktywowanej szczepionki. Odpowiedź może być słabsza; po przeszczepieniu lub przy intensywnej immunosupresji uzgodnij termin z lekarzem prowadzącym.",
        showWhen: { questionId: "adult-18-plus-flu", answer: "yes" },
      },
      {
        id: "chronic-risk-flu", evidenceRequirement: "patient_reported_allowed" as const,
        text: "Czy pacjent choruje przewlekle lub należy do grupy zwiększonego ryzyka ciężkiego przebiegu grypy?",
        purpose: "Dopytaj o choroby układu krążenia i oddechowego, cukrzycę, choroby nerek/wątroby/układu nerwowego, nowotwory i zaburzenia odporności. Choroby przewlekłe zwykle zwiększają korzyść ze szczepienia, a nie stanowią przeciwwskazania.",
        showWhen: { questionId: "adult-18-plus-flu", answer: "yes" },
      },
      {
        id: "recent-other-vaccine-flu", evidenceRequirement: "patient_reported_allowed" as const,
        text: "Czy pacjent otrzymał niedawno inną szczepionkę? Jaką i kiedy?",
        purpose: "Inaktywowaną szczepionkę przeciw grypie można zwykle podać podczas tej samej wizyty z innymi szczepionkami lub w dowolnym odstępie. Sprawdź jednak ChPL wszystkich produktów i możliwość podania w różne miejsca.",
        showWhen: { questionId: "adult-18-plus-flu", answer: "yes" },
      },
      {
        id: "flu-recent-infection", evidenceRequirement: "patient_reported_allowed" as const,
        text: "Czy pacjent chorował na grypę w tym sezonie, a jeśli tak — czy objawy całkowicie ustąpiły?",
        purpose: "Przebycie grypy nie wyklucza automatycznie szczepienia po wyzdrowieniu, ponieważ możliwe jest zakażenie innym szczepem. W trakcie umiarkowanej/ciężkiej ostrej choroby szczepienie należy odroczyć.",
        showWhen: { questionId: "adult-18-plus-flu", answer: "yes" },
      },
      {
        id: "flu-product-confirmed", evidenceRequirement: "documented" as const,
        text: "Czy ustalono konkretny preparat i sezonową wersję oraz sprawdzono aktualną ChPL?",
        purpose: "Potwierdź wiek rejestracyjny, skład, przeciwwskazania, dawkowanie, drogę podania, serię, termin ważności i warunki przechowywania. Nie przenoś informacji między produktami ani sezonami.",
        showWhen: { questionId: "adult-18-plus-flu", answer: "yes" },
      },
    ],
    rules: [
      ...commonRules,
      {
        id: "flu-under-18",
        when: [{ questionId: "adult-18-plus-flu", answer: "no" }],
        outcome: "medical_review",
        explanation: "Pacjent nie ukończył 18 lat. Nie prowadź kwalifikacji według algorytmu aptecznego dla dorosłych; skieruj do lekarza/punktu realizującego szczepienia dzieci. U dzieci w wieku 6 miesięcy–8 lat może być potrzebna druga dawka w tym sezonie, zależnie od historii szczepień.",
        source: "Szczepienia.Info — zasady profilaktyki grypy 2026/2027; aktualna ChPL",
      },
      {
        id: "flu-already-vaccinated-this-season",
        when: [{ questionId: "flu-current-season-dose", answer: "yes" }],
        outcome: "verify_eligibility",
        explanation: "Pacjent zgłasza dawkę przeciw grypie w obecnym sezonie. Zweryfikuj dokumentację; nie planuj rutynowo kolejnej dawki bez szczególnego wskazania i potwierdzenia zaleceń.",
        source: "Szczepienia.Info — zasady profilaktyki grypy 2026/2027",
      },
      {
        id: "flu-pregnancy",
        when: [{ questionId: "pregnancy-flu", answer: "yes" }],
        outcome: "proceed_to_full_assessment",
        explanation: "Szczepienie inaktywowaną szczepionką przeciw grypie jest zalecane w ciąży. PSO 2027 dopuszcza podanie przez cały okres ciąży; przejdź do pełnej oceny i potwierdź konkretny preparat.",
        source: "PSO 2027, część II.C — szczepienia zalecane kobiet w ciąży.",
      },
      {
        id: "flu-postpartum",
        when: [{ questionId: "postpartum-flu", answer: "yes" }],
        outcome: "proceed_to_full_assessment",
        explanation: "Kobiety w połogu należą do grupy, dla której szczepienie przeciw grypie jest zalecane i szczepionka może być bezpłatna. Przejdź do pełnej oceny i potwierdź uprawnienie do refundacji oraz konkretny preparat.",
        source: "NIZP PZH — refundacja szczepionek przeciw grypie 2026/2027.",
      },
      {
        id: "flu-age-60-plus",
        when: [{ questionId: "age-60-plus-flu", answer: "yes" }],
        outcome: "proceed_to_full_assessment",
        explanation: "U osób w wieku co najmniej 60 lat preferuje się szczepionkę wysokodawkową HD-IIV, jeśli jest dostępna i odpowiednia. Jeżeli nie można jej zastosować, nie opóźniaj szczepienia — wybierz inny preparat odpowiedni dla wieku po sprawdzeniu ChPL.",
        source: "Forum Wakcynologów PTN 2026/2027; PSO 2027, część II.B.",
      },
      {
        id: "flu-chronic-risk",
        when: [{ questionId: "chronic-risk-flu", answer: "yes" }],
        outcome: "proceed_to_full_assessment",
        explanation: "Choroba przewlekła lub inny czynnik ryzyka zwiększa korzyść ze szczepienia przeciw grypie. Nie traktuj samej choroby przewlekłej jako przeciwwskazania; oceń stabilność stanu i konkretny preparat.",
        source: "PSO 2027, część II.B — szczepienia zalecane dorosłych.",
      },
      {
        id: "flu-egg-allergy",
        when: [{ questionId: "egg-allergy-flu", answer: "yes" }],
        outcome: "proceed_to_full_assessment",
        explanation: "Sama alergia na białko jaja, niezależnie od stopnia nasilenia, nie jest przeciwwskazaniem do inaktywowanych szczepionek przeciw grypie. Nadal sprawdź ciężkie reakcje na konkretny preparat i jego pozostałe składniki.",
        source: "Szczepienia.Info — zasady profilaktyki grypy 2026/2027.",
      },
      {
        id: "flu-recent-infection-recovered",
        when: [{ questionId: "flu-recent-infection", answer: "yes" }],
        outcome: "proceed_to_full_assessment",
        explanation: "Po ustąpieniu objawów grypy szczepienie nadal jest zalecane, ponieważ zakażenie jednym szczepem nie zapewnia pełnej ochrony przed innymi szczepami. Jeśli utrzymuje się umiarkowana lub ciężka ostra choroba, obowiązuje odroczenie.",
        source: "Szczepienia.Info — zasady profilaktyki grypy 2026/2027.",
      },
      {
        id: "flu-recent-other-vaccine",
        when: [{ questionId: "recent-other-vaccine-flu", answer: "yes" }],
        outcome: "proceed_to_full_assessment",
        explanation: "Inaktywowaną szczepionkę przeciw grypie można zwykle podać podczas tej samej wizyty z innymi szczepionkami lub w dowolnym odstępie. Sprawdź ChPL obu preparatów i zaplanuj różne miejsca wkłucia.",
        source: "Szczepienia.Info — zasady profilaktyki grypy 2026/2027.",
      },
      {
        id: "flu-bleeding-risk",
        when: [{ questionId: "bleeding-risk", answer: "yes" }],
        outcome: "medical_review",
        explanation: "Standardowo podaje się domięśniowo; niektóre produkty dopuszczają także głębokie podanie podskórne. Przy małopłytkowości, zaburzeniach krzepnięcia lub leczeniu przeciwkrzepliwym sprawdź drogę podania w ChPL konkretnego preparatu i oceń ryzyko krwawienia.",
        source: "ChPL konkretnego preparatu, punkt 4.4.",
      },
      {
        id: "flu-gbs-within-six-weeks",
        when: [{ questionId: "gbs-after-flu-vaccine", answer: "yes" }],
        outcome: "medical_review",
        explanation: "GBS w ciągu 6 tygodni po poprzednim szczepieniu przeciw grypie wymaga indywidualnej oceny korzyści i ryzyka oraz konsultacji przed podaniem.",
        source: "Szczepienia.Info — grypa; ChPL konkretnego preparatu, punkt 4.4",
      },
      {
        id: "flu-immunosuppression",
        when: [{ questionId: "immunosuppression-flu", answer: "yes" }],
        outcome: "medical_review",
        explanation: "Inaktywowane szczepionki przeciw grypie nie są z zasady przeciwwskazane w immunosupresji, ale odpowiedź może być osłabiona. Przy przeszczepieniu lub intensywnym leczeniu uzgodnij postępowanie z lekarzem prowadzącym.",
        source: "Szczepienia.Info — grypa; aktualna ChPL konkretnego preparatu",
      },
      {
        id: "flu-product-not-confirmed",
        when: [{ questionId: "flu-product-confirmed", answer: "no" }],
        outcome: "verify_eligibility",
        explanation: "Nie potwierdzono konkretnego produktu i aktualnej dokumentacji. Wstrzymaj decyzję do czasu sprawdzenia ChPL, wieku rejestracyjnego, składu, dawkowania i warunków przechowywania.",
        source: "ChPL Influvac / Vaxigrip / Efluelda — wersja dla danego sezonu",
      },
    ],
    alwaysVerify: [
      "Zakres świadczenia aptecznego: moduł obejmuje dorosłych; sprawdź aktualne przepisy, uprawnienia personelu i procedurę punktu.",
      "Aktualny sezon i skład antygenowy. W sezonie 2026/2027 w Polsce stosowane są inaktywowane szczepionki trójwalentne.",
      "Wiek i wskazanie rejestracyjne konkretnego preparatu. Efluelda 2026/2027 jest wskazana dla osób ≥60 lat.",
      "Refundacja, odpłatność, recepta i dostępność — sprawdzaj w aktualnym wykazie, nie koduj ich jako stałej reguły klinicznej.",
      "Anafilaksja/nadwrażliwość na konkretny preparat lub składnik inny niż samo białko jaja; porównaj skład z dokumentacją alergologiczną.",
      "GBS w ciągu 6 tygodni po poprzednim szczepieniu przeciw grypie — indywidualna ocena korzyści i ryzyka.",
      "Umiarkowana/ciężka ostra choroba lub zaostrzenie choroby przewlekłej może wymagać odroczenia; łagodna infekcja bez istotnego pogorszenia nie musi wykluczać szczepienia.",
      "Immunosupresja i stan po przeszczepieniu nie są automatycznym przeciwwskazaniem; uwzględnij osłabioną odpowiedź i zalecenia lekarza prowadzącego.",
      "Zaburzenia krzepnięcia/leczenie przeciwkrzepliwe: oceń ryzyko krwawienia przy podaniu domięśniowym.",
      "Koadministracja: potwierdź zalecenia i ChPL konkretnych produktów oraz miejsca wkłucia.",
      "Łańcuch chłodniczy 2–8°C, ochrona przed światłem, zakaz zamrażania, seria, termin ważności i wygląd preparatu.",
      "Po podaniu: obserwacja według procedury, gotowość do leczenia anafilaksji, dokumentacja w e-Karcie Szczepień i przekazanie informacji o NOP.",
    ],
    sources: [
      {
        label: "NIZP PZH — zasady profilaktyki grypy 2026/2027",
        url: "https://szczepienia.pzh.gov.pl/podstawowe-zasady-profilaktyki-grypy-za-pomocna-szczepien-w-sezonie-2026-2027/",
        sections: ["zalecenia", "alergia na białko jaja", "koadministracja", "seniorzy", "dzieci"],
      },
      {
        label: "GIS — Program Szczepień Ochronnych 2027",
        url: "https://www.gov.pl/attachment/1ec378a8-e24d-4b17-a3a3-d9f2bba01d60",
        sections: ["II.B — szczepienia zalecane dorosłych", "II.C — szczepienia zalecane kobiet w ciąży"],
      },
      {
        label: "NIZP PZH — organizacja szczepień 2026/2027",
        url: "https://szczepienia.pzh.gov.pl/faq/jak-prowadzone-sa-szczepienia-przeciw-grypie-w-sezonie-2026-2027/",
        sections: ["kwalifikacja", "apteki", "recepta", "sezon szczepień"],
      },
      {
        label: "URPL — ChPL Influvac",
        url: "https://leki.urpl.gov.pl/files/83_Influvac.pdf",
        sections: ["4.1", "4.2", "4.3", "4.4", "4.5", "6.4", "6.6"],
      },
      {
        label: "ChPL Vaxigrip — dokumentacja produktu",
        url: "https://www.gdziepolek.pl/produkty/136797/vaxigrip-iniekcja/charakterystyka-produktu",
        sections: ["4.1", "4.2", "4.3", "4.4", "6.4", "6.6"],
      },
      {
        label: "ChPL Efluelda 2026/2027",
        url: "https://www.chpl.com.pl/informacja-o-produkcie-Efluelda-2026-2027-49983775.html",
        sections: ["4.1", "4.2", "4.3", "4.4", "6.4", "6.6"],
      },
    ],
    learningPoints: [
      "Szczepienie przeciw grypie jest sezonowe i powinno być powtarzane co roku.",
      "Przebycie grypy w tym sezonie nie wyklucza automatycznie szczepienia po wyzdrowieniu.",
      "Alergia na białko jaja sama w sobie nie jest przeciwwskazaniem według zaleceń 2026/2027.",
      "GBS w ciągu 6 tygodni po poprzednim szczepieniu wymaga szczególnej oceny.",
      "Immunosupresja zwykle nie wyklucza inaktywowanej szczepionki, ale może osłabić odpowiedź.",
      "U osób ≥60 lat preferuje się preparat wysokodawkowy, jeśli jest dostępny i odpowiedni.",
      "Wstępny przesiew nie jest ostateczną kwalifikacją ani zgodą na podanie.",
    ],
  };

type InfluenzaProductConfig = {
  id: string;
  product: string;
  productId: string;
  chplUrl: string;
  notes: string[];
  highDose?: boolean;
};

function buildInfluenzaProductAlgorithm(config: InfluenzaProductConfig): QualificationAlgorithm {
  const productRules = [
        {
          id: `${config.id}-egg-allergy`,
          when: [{ questionId: "egg-allergy-flu", answer: "yes" as const }],
          outcome: "medical_review" as const,
          explanation: `ChPL ${config.product} wymienia nadwrażliwość na pozostałości procesu wytwarzania (w tym białka jaja i inne składniki) jako przeciwwskazanie, natomiast zalecenia ogólne dla szczepień przeciw grypie wymagają indywidualnej interpretacji alergii na jajo. Nie rozstrzygaj automatycznie — zweryfikuj konkretną reakcję, ChPL i aktualne zalecenia.`,
          source: `ChPL ${config.product} 2026/2027, punkt 4.3; NIZP PZH — profilaktyka grypy 2026/2027.`,
        },
        ...(config.highDose ? [
        {
          id: "efluelda-under-60",
          when: [{ questionId: "age-60-plus-flu", answer: "no" as const }],
          outcome: "verify_eligibility" as const,
          explanation: "Efluelda 2026/2027 jest wskazana wyłącznie dla osób dorosłych w wieku 60 lat i starszych. Dla młodszych dorosłych wybierz standardową dawkę odpowiednią do wieku.",
          source: "ChPL Efluelda 2026/2027, punkty 4.1–4.2.",
        },
        {
          id: "efluelda-pregnancy",
          when: [{ questionId: "pregnancy-flu", answer: "yes" as const }],
          outcome: "medical_review" as const,
          explanation: "Dane kliniczne dotyczące szczepionki wysokodawkowej Efluelda w ciąży są ograniczone. Preferuj standardową dawkę inaktywowanej szczepionki przeciw grypie; decyzję o Efluelda pozostaw indywidualnej ocenie klinicznej.",
          source: "ChPL Efluelda 2026/2027, punkt 4.6.",
        },
      ] : []),
      ];
  return {
    ...influenzaBaseAlgorithm,
    id: config.id,
    product: config.product,
    productId: config.productId,
    version: "1.0.0",
    questions: influenzaBaseAlgorithm.questions,
    rules: [...influenzaBaseAlgorithm.rules, ...productRules],
    alwaysVerify: [...influenzaBaseAlgorithm.alwaysVerify, ...config.notes],
    sources: [
      ...influenzaBaseAlgorithm.sources,
      {
        label: "NIZP PZH — sezonowa ChPL 2026/2027",
        url: config.chplUrl,
        sections: ["4.1–4.6", "6.4–6.6"],
      },
    ],
  };
}

export const influenzaAlgorithms: QualificationAlgorithm[] = [
  influenzaBaseAlgorithm,
  buildInfluenzaProductAlgorithm({
    id: "influenza-influvac-adults",
    product: "Influvac 2026/2027",
    productId: "influvac-2026-2027",
    chplUrl: "https://szczepienia.pzh.gov.pl/wp-content/uploads/2026/08/Influvac-2026-2027.pdf",
    notes: [
      "Influvac 2026/2027: 15 µg HA każdego szczepu w dawce 0,5 ml; dorośli otrzymują jedną dawkę 0,5 ml.",
      "Podanie domięśniowo lub głęboko podskórnie; preferowane miejsce IM u dorosłych to mięsień naramienny.",
      "ChPL 2026/2027 wymienia możliwe pozostałości jaj, formaldehydu, bromku cetylotrimetyloamoniowego, polisorbatu 80 i gentamycyny — sprawdź alergie na konkretne składniki.",
      "Influvac może być stosowany w ciąży, jeżeli jest to klinicznie uzasadnione; uwzględnij ograniczone dane i aktualne zalecenia.",
    ],
  }),
  buildInfluenzaProductAlgorithm({
    id: "influenza-vaxigrip-adults",
    product: "Vaxigrip 2026/2027",
    productId: "vaxigrip-2026-2027",
    chplUrl: "https://szczepienia.pzh.gov.pl/wp-content/uploads/2026/08/Vaxigrip-2026-2027.pdf",
    notes: [
      "Vaxigrip 2026/2027: 15 µg HA każdego szczepu w dawce 0,5 ml; dorośli otrzymują jedną dawkę 0,5 ml.",
      "Podanie domięśniowo lub podskórnie; preferowane miejsce IM u dorosłych to mięsień naramienny.",
      "ChPL 2026/2027 wymienia możliwe pozostałości jaj, neomycyny, formaldehydu i octoxynolu-9 — sprawdź alergie na konkretne składniki.",
      "ChPL Vaxigrip dopuszcza stosowanie w ciąży; standardowa dawka może być podana w każdym trymestrze zgodnie z zaleceniami.",
    ],
  }),
  buildInfluenzaProductAlgorithm({
    id: "influenza-fluarix-tetra-adults",
    product: "Fluarix Tetra — produkt sezonowy, aktualna wersja do potwierdzenia",
    productId: "fluarix-tetra-40227",
    chplUrl: "https://rejestrymedyczne.ezdrowie.gov.pl/api/rpl/medicinal-products/40227/characteristic",
    notes: [
      "Fluarix Tetra jest czterowalentną inaktywowaną szczepionką typu split virion; ChPL URPL obejmuje dorosłych i dzieci od ukończenia 6. miesiąca życia.",
      "U dorosłych schemat ChPL: jedna dawka 0,5 ml domięśniowo. Nie przenoś pediatrycznego schematu dwóch dawek na dorosłych.",
      "Rejestracja produktu i istnienie ChPL nie potwierdzają dostępności handlowej ani dostępności w konkretnej aptece. Przed użyciem potwierdź, że opakowanie jest dopuszczone do obrotu i odpowiada bieżącemu sezonowi 2026/2027.",
      "Nie używaj archiwalnej wersji składu szczepów z sezonu 2025/2026 do opisu ani kwalifikacji preparatu sezonu 2026/2027. Odczytaj skład z opakowania i aktualnej dokumentacji produktu.",
      "Sprawdź w ChPL pozostałości procesu wytwarzania, w tym białka jaja kurzego, formaldehyd i gentamycynę, oraz indywidualnie oceń zgłoszoną nadwrażliwość.",
    ],
  }),
  buildInfluenzaProductAlgorithm({
    id: "influenza-efluelda-adults",
    product: "Efluelda 2026/2027",
    productId: "efluelda-2026-2027",
    chplUrl: "https://szczepienia.pzh.gov.pl/wp-content/uploads/2026/08/Efluelda-2026-2027.pdf",
    highDose: true,
    notes: [
      "Efluelda 2026/2027: 60 µg HA każdego z trzech szczepów w dawce 0,5 ml; wskazana wyłącznie dla osób dorosłych ≥60 lat.",
      "Jedna dawka 0,5 ml; preferowane podanie domięśniowe, dopuszczone także podskórne.",
      "ChPL Efluelda 2026/2027 wymienia nadwrażliwość na pozostałości jaja/białka kurze lub formaldehyd jako przeciwwskazanie; przy zgłoszonej alergii wymagana indywidualna ocena.",
      "Dane dotyczące stosowania wysokodawkowej Efluelda w ciąży są ograniczone; nie przenoś zaleceń standardowej dawki na Efluelda.",
    ],
  }),
];
