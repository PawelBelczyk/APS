import type { QualificationAlgorithm } from "../types";
import { commonQuestions, commonRules } from "../shared";

/**
 * Przesiew dla dorosłych w aptecznym punkcie szczepień.
 * Nie zastępuje pełnej kwalifikacji, aktualnej ChPL ani procedur punktu.
 */
export const influenzaAlgorithms: QualificationAlgorithm[] = [
  {
    id: "influenza-adults",
      pathway: "routine",
      vaccineType: "inactivated",
      productId: "influenza-seasonal-product-family",
    vaccine: "Grypa — dorośli",
    product: "Influvac / Vaxigrip / Efluelda — zależnie od sezonu i wskazań",
    version: "0.2.0",
    checkedAt: "2026-11-29",
    status: "draft_requires_pharmacist_review",
    indicationSummary: "Coroczne szczepienie przeciw grypie jest zalecane wszystkim osobom od ukończenia 6. miesiąca życia, jeśli nie występują przeciwwskazania. Ten algorytm obejmuje wstępny przesiew dorosłych w aptece. W sezonie 2026/2027 w Polsce stosowane są inaktywowane szczepionki podawane we wstrzyknięciu. U osób ≥60 lat preferuje się preparat wysokodawkowy, jeśli jest dostępny i odpowiedni; brak HD-IIV nie powinien niepotrzebnie opóźniać szczepienia preparatem odpowiednim dla wieku.",
    questions: [
      ...commonQuestions.filter((question) => question.id !== "previous-dose"),
      {
        id: "adult-18-plus-flu",
        text: "Czy pacjent ukończył 18 lat?",
        purpose: "Ten algorytm dotyczy aptecznej ścieżki dla dorosłych. Dzieci wymagają odrębnej kwalifikacji lekarskiej i weryfikacji dawkowania oraz miejsca realizacji.",
      },
      {
        id: "flu-current-season-dose",
        text: "Czy pacjent otrzymał już szczepienie przeciw grypie w obecnym sezonie?",
        purpose: "Potwierdź datę i preparat w IKP lub dokumentacji. Nie planuj rutynowo kolejnej dawki w tym samym sezonie bez szczególnego wskazania i potwierdzenia aktualnych zaleceń.",
        showWhen: { questionId: "adult-18-plus-flu", answer: "yes" },
      },
      {
        id: "age-60-plus-flu",
        text: "Czy pacjent ma co najmniej 60 lat?",
        purpose: "Efluelda 2026/2027 jest preparatem wysokodawkowym wskazanym od 60. roku życia. Zalecenia eksperckie preferują HD-IIV u osób ≥60 lat, jeśli jest dostępna i odpowiednia.",
        showWhen: { questionId: "adult-18-plus-flu", answer: "yes" },
      },
      {
        id: "pregnancy-flu",
        text: "Czy pacjentka jest w ciąży lub w okresie połogu?",
        purpose: "Szczepienie inaktywowaną szczepionką przeciw grypie jest zalecane w ciąży. Zweryfikuj wskazanie i aktualną ChPL konkretnego preparatu.",
        showWhen: { questionId: "adult-18-plus-flu", answer: "yes" },
      },
      {
        id: "egg-allergy-flu",
        text: "Czy pacjent ma alergię na białko jaja kurzego?",
        purpose: "Według zaleceń na sezon 2026/2027 sama alergia na białko jaja, niezależnie od nasilenia, nie jest przeciwwskazaniem do szczepienia inaktywowanymi preparatami. Sprawdź jednak inne składniki i historię reakcji na szczepionkę.",
        showWhen: { questionId: "adult-18-plus-flu", answer: "yes" },
      },
      {
        id: "gbs-after-flu-vaccine",
        text: "Czy w ciągu 6 tygodni po wcześniejszym szczepieniu przeciw grypie wystąpił zespół Guillaina–Barrégo (GBS)?",
        purpose: "To środek ostrożności wymagający indywidualnej oceny korzyści i ryzyka. Sam GBS niezwiązany czasowo ze szczepieniem nie jest automatycznie równoważny tej sytuacji.",
        showWhen: { questionId: "adult-18-plus-flu", answer: "yes" },
      },
      {
        id: "immunosuppression-flu",
        text: "Czy pacjent ma niedobór odporności, jest po przeszczepieniu lub przyjmuje leczenie immunosupresyjne?",
        purpose: "To nie jest automatyczne przeciwwskazanie do inaktywowanej szczepionki. Odpowiedź może być słabsza; po przeszczepieniu lub przy intensywnej immunosupresji uzgodnij termin z lekarzem prowadzącym.",
        showWhen: { questionId: "adult-18-plus-flu", answer: "yes" },
      },
      {
        id: "chronic-risk-flu",
        text: "Czy pacjent choruje przewlekle lub należy do grupy zwiększonego ryzyka ciężkiego przebiegu grypy?",
        purpose: "Dopytaj o choroby układu krążenia i oddechowego, cukrzycę, choroby nerek/wątroby/układu nerwowego, nowotwory i zaburzenia odporności. Choroby przewlekłe zwykle zwiększają korzyść ze szczepienia, a nie stanowią przeciwwskazania.",
        showWhen: { questionId: "adult-18-plus-flu", answer: "yes" },
      },
      {
        id: "recent-other-vaccine-flu",
        text: "Czy pacjent otrzymał niedawno inną szczepionkę? Jaką i kiedy?",
        purpose: "Inaktywowaną szczepionkę przeciw grypie można zwykle podać podczas tej samej wizyty z innymi szczepionkami lub w dowolnym odstępie. Sprawdź jednak ChPL wszystkich produktów i możliwość podania w różne miejsca.",
        showWhen: { questionId: "adult-18-plus-flu", answer: "yes" },
      },
      {
        id: "flu-recent-infection",
        text: "Czy pacjent chorował na grypę w tym sezonie, a jeśli tak — czy objawy całkowicie ustąpiły?",
        purpose: "Przebycie grypy nie wyklucza automatycznie szczepienia po wyzdrowieniu, ponieważ możliwe jest zakażenie innym szczepem. W trakcie umiarkowanej/ciężkiej ostrej choroby szczepienie należy odroczyć.",
        showWhen: { questionId: "adult-18-plus-flu", answer: "yes" },
      },
      {
        id: "flu-product-confirmed",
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
  },
];
