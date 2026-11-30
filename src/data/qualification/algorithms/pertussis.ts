import type { AlgorithmQuestion, AlgorithmRule, QualificationAlgorithm } from "../types";
import { commonQuestions, commonRules } from "../shared";

const pertussisQuestions: AlgorithmQuestion[] = [
  ...commonQuestions.filter((question) => question.id !== "previous-dose"),
  {
    id: "adult-18-plus-pertussis", evidenceRequirement: "patient_reported_allowed" as const,
    text: "Czy pacjent ukończył 18 lat?",
    purpose: "Ten algorytm obejmuje wstępny przesiew dorosłych w aptecznym punkcie szczepień. Dzieci i młodzież wymagają odrębnej ścieżki zgodnej z PSO.",
  },
  {
    id: "pregnancy-pertussis", evidenceRequirement: "patient_reported_allowed" as const,
    text: "Czy pacjentka jest obecnie w ciąży?",
    purpose: "Szczepienie Tdap jest zalecane w każdej ciąży, standardowo po ukończeniu 27.–36. tygodnia. W uzasadnionych przypadkach zagrożenia porodem przedwczesnym lekarz może zdecydować o szczepieniu po 20. tygodniu. W Polsce finansowane szczepienie ciężarnych realizuje POZ, a nie apteka.",
    showWhen: { questionId: "adult-18-plus-pertussis", answer: "yes" },
  },
  {
    id: "pregnancy-week-27-36-pertussis", evidenceRequirement: "patient_reported_allowed" as const,
    text: "Czy pacjentka jest między ukończonym 27. a 36. tygodniem ciąży?",
    purpose: "Standardowe okno zalecanego szczepienia Tdap w każdej ciąży. W Polsce finansowaną ścieżkę realizuje POZ.",
    showWhen: { questionId: "pregnancy-pertussis", answer: "yes" },
  },
  {
    id: "pregnancy-preterm-exception-pertussis", evidenceRequirement: "patient_reported_allowed" as const,
    text: "Czy ciąża jest zagrożona porodem przedwczesnym, a pacjentka ukończyła 20. tydzień?",
    purpose: "Po ukończeniu 20. tygodnia w uzasadnionych przypadkach zagrożenia porodem przedwczesnym lekarz prowadzący ciążę może zdecydować o wcześniejszym podaniu Tdap.",
    showWhen: { questionId: "pregnancy-week-27-36-pertussis", answer: "no" },
  },
  {
    id: "primary-series-complete-pertussis", evidenceRequirement: "patient_reported_allowed" as const,
    text: "Czy pacjent otrzymał w przeszłości co najmniej 3 dawki szczepionki zawierającej składnik krztuścowy (szczepienie podstawowe)?",
    purpose: "Przy pełnym szczepieniu podstawowym u dorosłych zaleca się dawkę przypominającą Tdap co 10 lat. Przy niepełnym lub nieznanym cyklu potrzebne jest odtworzenie historii i uzupełnienie szczepienia, a nie automatyczne potraktowanie wizyty jako zwykłego boostera.",
    showWhen: { questionId: "adult-18-plus-pertussis", answer: "yes" },
  },
  {
    id: "last-dose-over-10y-pertussis", evidenceRequirement: "documented" as const,
    text: "Czy od ostatniej dawki szczepionki przeciw błonicy/tężcowi/krztuścowi minęło co najmniej 10 lat?",
    purpose: "Pytanie dotyczy osób z udokumentowanym szczepieniem podstawowym. Ustal datę i rodzaj ostatniej dawki — Tdap, Td lub innego preparatu — w IKP lub dokumentacji.",
    showWhen: { questionId: "primary-series-complete-pertussis", answer: "yes" },
  },
  {
    id: "contact-infant-pertussis", evidenceRequirement: "patient_reported_allowed" as const,
    text: "Czy pacjent ma bliski kontakt z noworodkiem lub niemowlęciem do ukończenia 12. miesiąca życia?",
    purpose: "Osobom z otoczenia małych dzieci zaleca się Tdap ze względu na ryzyko przeniesienia krztuśca na niemowlę. Sam kontakt nie zastępuje oceny historii dawek i odstępu.",
    showWhen: { questionId: "adult-18-plus-pertussis", answer: "yes" },
  },
  {
    id: "healthcare-worker-pertussis", evidenceRequirement: "patient_reported_allowed" as const,
    text: "Czy pacjent wykonuje zawód medyczny, szczególnie z kontaktem z noworodkami lub niemowlętami?",
    purpose: "PSO 2027 zaleca Tdap personelowi medycznemu; dawka przypominająca jest zalecana co 10 lat.",
    showWhen: { questionId: "adult-18-plus-pertussis", answer: "yes" },
  },
  {
    id: "encephalopathy-after-pertussis", evidenceRequirement: "documented" as const,
    text: "Czy w ciągu 7 dni po wcześniejszej szczepionce zawierającej składnik krztuścowy wystąpiła encefalopatia o nieznanej etiologii?",
    purpose: "To przeciwwskazanie wymienione w ChPL preparatów Tdap. Ustal związek czasowy, dokumentację i dokładny przebieg zdarzenia.",
    showWhen: { questionId: "adult-18-plus-pertussis", answer: "yes" },
  },
  {
    id: "product-confirmed-pertussis", evidenceRequirement: "documented" as const,
    text: "Czy potwierdzono dokładny preparat Tdap, jego serię, termin ważności i warunki przechowywania?",
    purpose: "Adacel i Boostrix są odrębnymi produktami. Sprawdź aktualną ChPL wybranego preparatu; nie traktuj Tdap i Tdap-IPV jako automatycznie zamiennych.",
    showWhen: { questionId: "adult-18-plus-pertussis", answer: "yes" },
  },
];

const pertussisRules: AlgorithmRule[] = [
  ...commonRules,
  {
    id: "pertussis-under-18",
    when: [{ questionId: "adult-18-plus-pertussis", answer: "no" }],
    outcome: "medical_review",
    explanation: "Pacjent nie ukończył 18 lat. Nie stosuj aptecznego algorytmu dla dorosłych; skieruj do POZ w celu realizacji szczepień zgodnie z kalendarzem i historią dawek.",
    source: "PSO 2027, część I.A — szczepienia obowiązkowe dzieci i młodzieży",
  },
  {
    id: "pertussis-pregnancy",
    when: [
      { questionId: "pregnancy-pertussis", answer: "yes" },
      { questionId: "pregnancy-week-27-36-pertussis", answer: "yes" },
    ],
    outcome: "medical_review",
    explanation: "Pacjentka jest w standardowym oknie 27.–36. tygodnia. Tdap jest zalecana w każdej ciąży. Skieruj pacjentkę do POZ, gdzie realizowana jest finansowana ścieżka szczepienia ciężarnych; ciąża nie jest przeciwwskazaniem do szczepionki Tdap.",
    source: "PSO 2027, część II.C — szczepienia zalecane kobiet w ciąży",
  },
  {
    id: "pertussis-pregnancy-preterm-exception",
    when: [
      { questionId: "pregnancy-pertussis", answer: "yes" },
      { questionId: "pregnancy-week-27-36-pertussis", answer: "no" },
      { questionId: "pregnancy-preterm-exception-pertussis", answer: "yes" },
    ],
    outcome: "medical_review",
    explanation: "Pacjentka ukończyła 20. tydzień ciąży, a ciąża jest zagrożona porodem przedwczesnym. Lekarz prowadzący ciążę może zdecydować o wcześniejszym podaniu Tdap. Skieruj pacjentkę do POZ/lekarza prowadzącego; nie traktuj ciąży jako przeciwwskazania.",
    source: "PSO 2027, część II.C — szczepienia zalecane kobiet w ciąży",
  },
  {
    id: "pertussis-pregnancy-outside-window",
    when: [
      { questionId: "pregnancy-pertussis", answer: "yes" },
      { questionId: "pregnancy-week-27-36-pertussis", answer: "no" },
      { questionId: "pregnancy-preterm-exception-pertussis", answer: "no" },
    ],
    outcome: "defer_and_reassess",
    explanation: "Pacjentka nie jest jeszcze w standardowym oknie 27.–36. tygodnia i nie zgłasza przesłanki do wcześniejszego szczepienia po 20. tygodniu. Zaplanuj ponowny kontakt w odpowiednim terminie; wątpliwości dotyczące przebiegu ciąży skonsultuj z lekarzem. To odroczenie wynikające z terminu, a nie przeciwwskazanie do Tdap.",
    source: "PSO 2027, część II.C — szczepienia zalecane kobiet w ciąży",
  },
  {
    id: "pertussis-primary-incomplete",
    when: [{ questionId: "primary-series-complete-pertussis", answer: "no" }],
    outcome: "medical_review",
    explanation: "Pacjent nie ma potwierdzonego pełnego szczepienia podstawowego. Według zaleceń PZH należy rozważyć uzupełnienie cyklu 3 dawek w schemacie 0, 1, 6–12 miesięcy (pierwsza dawka Tdap, kolejne zwykle Td). Nie traktuj pojedynczego boostera jako kompletnego szczepienia podstawowego; dobór i realizację schematu potwierdź według aktualnej ChPL i PSO.",
    source: "Szczepienia.Info — szczepienie przeciw krztuścowi u dorosłych; ChPL konkretnego produktu, punkt 4.2",
  },
  {
    id: "pertussis-primary-unknown",
    when: [{ questionId: "primary-series-complete-pertussis", answer: "unknown" }],
    outcome: "verify_eligibility",
    explanation: "Nie ustalono, czy pacjent otrzymał co najmniej 3 dawki szczepionki ze składnikiem krztuścowym. Spróbuj odtworzyć historię w IKP, dokumentacji POZ lub u poprzedniego świadczeniodawcy. Nie zakładaj pełnego cyklu na podstawie samego wieku.",
    source: "Szczepienia.Info — szczepienie przeciw krztuścowi u dorosłych",
  },
  {
    id: "pertussis-booster-not-due",
    when: [{ questionId: "primary-series-complete-pertussis", answer: "yes" }, { questionId: "last-dose-over-10y-pertussis", answer: "no" }],
    outcome: "verify_eligibility",
    explanation: "Od ostatniej dawki nie minęło 10 lat. Standardowy odstęp przypominający Tdap u dorosłych wynosi 10 lat. Zweryfikuj dokładną datę, rodzaj poprzedniej dawki i ewentualne szczególne wskazania; nie planuj automatycznie kolejnej dawki.",
    source: "PSO 2027, część II.B — szczepienia zalecane dorosłych",
  },
  {
    id: "pertussis-booster-date-unknown",
    when: [{ questionId: "primary-series-complete-pertussis", answer: "yes" }, { questionId: "last-dose-over-10y-pertussis", answer: "unknown" }],
    outcome: "verify_eligibility",
    explanation: "Nie ustalono daty ostatniej dawki. Przed decyzją odtwórz dokumentację i potwierdź odstęp; nie utożsamiaj braku pamięci z brakiem szczepienia.",
    source: "PSO 2027, część II.B; ChPL wybranego preparatu, punkt 4.2",
  },
  {
    id: "pertussis-booster-due",
    when: [{ questionId: "primary-series-complete-pertussis", answer: "yes" }, { questionId: "last-dose-over-10y-pertussis", answer: "yes" }],
    outcome: "proceed_to_full_assessment",
    explanation: "Historia wskazuje na pełne szczepienie podstawowe i upłynięcie co najmniej 10 lat od ostatniej dawki. Można przejść do pełnej oceny Tdap, potwierdzić wskazanie, preparat, przeciwwskazania, uprawnienia, zgodę i dokumentację. To nie jest automatyczna zgoda na podanie.",
    source: "PSO 2027, część II.B — szczepienie przypominające co 10 lat",
  },
  {
    id: "pertussis-encephalopathy",
    when: [{ questionId: "encephalopathy-after-pertussis", answer: "yes" }],
    outcome: "do_not_vaccinate",
    explanation: "Encefalopatia o nieznanej etiologii w ciągu 7 dni po poprzedniej szczepionce zawierającej antygeny krztuśca jest przeciwwskazaniem w ChPL. Nie podawaj preparatu Tdap w standardowej ścieżce; skieruj do oceny lekarskiej i weryfikacji dokumentacji.",
    source: "Adacel ChPL, punkt 4.3; Boostrix ChPL, punkt 4.3",
  },
  {
    id: "pertussis-bleeding-risk",
    when: [{ questionId: "bleeding-risk", answer: "yes" }],
    outcome: "medical_review",
    explanation: "Tdap podaje się domięśniowo. Przy małopłytkowości, zaburzeniach krzepnięcia lub leczeniu przeciwkrzepliwym oceń ryzyko krwawienia i zastosuj środki ostrożności właściwe dla konkretnego produktu.",
    source: "ChPL wybranego produktu, punkt 4.4",
  },
  {
    id: "pertussis-product-not-confirmed",
    when: [{ questionId: "product-confirmed-pertussis", answer: "no" }],
    outcome: "verify_eligibility",
    explanation: "Nie potwierdzono produktu i warunków jego użycia. Wstrzymaj podanie do czasu sprawdzenia nazwy, dawki 0,5 ml, serii, terminu ważności, łańcucha chłodniczego i aktualnej ChPL.",
    source: "Adacel ChPL, punkty 4.2 i 6.4; Boostrix ChPL, punkty 4.2 i 6.4",
  },
];

const learningPoints = [
  "Krztusiec jest zakażeniem Bordetella pertussis. Przebycie choroby ani szczepienie w dzieciństwie nie zapewniają odporności na całe życie.",
  "Szczepionki dla dorosłych to preparaty skojarzone Tdap: bezkomórkowy składnik krztuśca ze zmniejszoną zawartością antygenów oraz składniki przeciw błonicy i tężcowi.",
  "PSO 2027 zaleca dorosłym jedną dawkę przypominającą Tdap co 10 lat. Szczególne znaczenie ma personel medyczny i osoby z otoczenia niemowląt.",
  "W każdej ciąży zaleca się Tdap po ukończeniu 27.–36. tygodnia; przy zagrożeniu porodem przedwczesnym lekarz może rozważyć dawkę po 20. tygodniu. W Polsce finansowana ścieżka ciężarnych prowadzi przez POZ, nie aptekę.",
  "Przy nieznanym lub niepełnym szczepieniu podstawowym PZH opisuje uzupełnienie 3 dawek w schemacie 0, 1, 6–12 miesięcy; nie zakładaj, że pojedynczy booster uzupełnia cały cykl.",
  "Adacel i Boostrix są odrębnymi produktami Tdap. Sprawdź ich aktualne ChPL, wskazania, przeciwwskazania, skład i warunki przechowywania.",
  "Encefalopatia o nieznanej etiologii w ciągu 7 dni po wcześniejszej szczepionce z komponentem krztuścowym jest przeciwwskazaniem wymienionym w ChPL.",
  "Adacel: GBS w ciągu 6 tygodni po toksoidzie tężcowym, postępujące choroby neurologiczne i poważne reakcje po podobnej szczepionce wymagają oceny zgodnej z pkt 4.4 ChPL. Boostrix: wymienione w jego pkt 4.4 reakcje po składniku krztuścowym wymagają indywidualnego rozważenia kolejnej dawki; nie są automatycznym przeciwwskazaniem.",
];

const buildAlgorithm = (
  id: string,
  productId: string,
  product: string,
  productUrl: string,
  productLabel: string,
): QualificationAlgorithm => ({
  id,
  pathway: "routine",
  vaccineType: "inactivated",
  productId,
  vaccine: "Błonica, tężec i krztusiec — dorośli",
  product,
  version: "0.1.0",
  checkedAt: "2026-11-29",
  status: "draft_requires_pharmacist_review",
  indicationSummary: "Wstępny przesiew dorosłych do przypominającego szczepienia Tdap. W PSO 2027 zaleca się jedną dawkę przypominającą co 10 lat; przy niepełnym lub nieznanym szczepieniu podstawowym należy odtworzyć historię i zaplanować uzupełnienie cyklu. Algorytm nie obejmuje dzieci, szczepień ciężarnych w ścieżce aptecznej ani profilaktyki po zranieniu.",
  questions: productId === "boostrix"
    ? [
        ...pertussisQuestions,
        {
          id: "boostrix-prior-pertussis-reaction",
          evidenceRequirement: "patient_reported_allowed" as const,
          text: "Czy po wcześniejszej szczepionce zawierającej składnik krztuścowy wystąpiła gorączka ≥40°C w ciągu 48 godzin, zapaść/epizod hipotoniczno-hiporeaktywny, nieustanny płacz ≥3 godzin w ciągu 48 godzin lub drgawki w ciągu 3 dni?",
          purpose: "ChPL Boostrix, punkt 4.4: po którymkolwiek z tych zdarzeń należy dokładnie rozważyć podanie kolejnej dawki szczepionki z komponentą krztuścową. To ostrzeżenie wymagające indywidualnej oceny korzyści i ryzyka, a nie automatyczne przeciwwskazanie.",
          showWhen: { questionId: "adult-18-plus-pertussis", answer: "yes" },
        },
        {
          id: "boostrix-prior-thrombocytopenia-neuro-complication",
          evidenceRequirement: "documented" as const,
          text: "Czy po wcześniejszym szczepieniu przeciw błonicy lub tężcowi wystąpiła udokumentowana przejściowa małopłytkowość albo powikłanie neurologiczne?",
          purpose: "ChPL Boostrix, punkt 4.3, wymienia przejściową trombocytopenię lub powikłania neurologiczne po wcześniejszych szczepieniach przeciw błonicy i/lub tężcowi jako przeciwwskazanie do Boostrix. Nie utożsamiaj tego pytania z samą małopłytkowością obecną obecnie ani z dowolnym objawem po szczepieniu — wymagane jest ustalenie zdarzenia po poprzednim szczepieniu i jego dokumentacji.",
          showWhen: { questionId: "adult-18-plus-pertussis", answer: "yes" },
        },
      ]
    : [
        ...pertussisQuestions,
        {
          id: "gbs-after-tetanus-toxoid",
          evidenceRequirement: "patient_reported_allowed" as const,
          text: "Czy w ciągu 6 tygodni po wcześniejszej szczepionce zawierającej toksoid tężcowy rozpoznano zespół Guillaina-Barrégo?",
          purpose: "Adacel ChPL, punkt 4.4: decyzję o podaniu kolejnej szczepionki zawierającej toksoid tężcowy należy oprzeć na dokładnym rozważeniu potencjalnych korzyści i ryzyka.",
          showWhen: { questionId: "adult-18-plus-pertussis", answer: "yes" },
        },
        {
          id: "progressive-neuro-disease-pertussis",
          evidenceRequirement: "patient_reported_allowed" as const,
          text: "Czy występuje postępująca choroba neurologiczna, niekontrolowana padaczka lub postępująca encefalopatia?",
          purpose: "Adacel ChPL, punkt 4.4: nie należy podawać szczepionki do czasu określenia odpowiedniego leczenia i ustabilizowania choroby.",
          showWhen: { questionId: "adult-18-plus-pertussis", answer: "yes" },
        },
        {
          id: "adacel-latex-sensitivity",
          evidenceRequirement: "patient_reported_allowed" as const,
          text: "Czy u pacjenta występuje nadwrażliwość na lateks lub naturalną gumę?",
          purpose: "Adacel ChPL, punkt 4.4: miękka nasadka końcówki ampułko-strzykawki 1,5 ml zawiera pochodną naturalnej gumy lateksowej, która może wywołać reakcję u osób wrażliwych. Zweryfikuj konkretny rodzaj opakowania i nie traktuj samego wywiadu jako automatycznego przeciwwskazania bez oceny ekspozycji.",
          showWhen: { questionId: "adult-18-plus-pertussis", answer: "yes" },
        },
        {
          id: "adacel-prior-serious-reaction",
          evidenceRequirement: "patient_reported_allowed" as const,
          text: "Czy w ciągu 48 godzin po wcześniejszej szczepionce o podobnych składnikach wystąpiło poważne lub ciężkie działanie niepożądane?",
          purpose: "Adacel ChPL, punkt 4.4: decyzję o podaniu należy w takiej sytuacji ostrożnie rozważyć. Nie jest to automatyczne przeciwwskazanie; ustal rodzaj zdarzenia, jego ciężkość i dokumentację.",
          showWhen: { questionId: "adult-18-plus-pertussis", answer: "yes" },
        },
      ],
  rules: productId === "boostrix"
    ? [
        ...pertussisRules.map((rule) => {
          if (rule.id === "pertussis-encephalopathy") {
            return {
              ...rule,
              explanation: "Encefalopatia o nieznanej etiologii w ciągu 7 dni po szczepionce zawierającej antygeny krztuśca wyklucza podanie Boostrix. ChPL wskazuje jednak, że należy zrezygnować ze szczepień przeciw krztuścowi, a kontynuować cykl szczepień przeciw błonicy i tężcowi preparatem bez składnika krztuścowego. Skieruj do lekarza w celu doboru odpowiedniego preparatu Td i weryfikacji historii.",
              source: "Boostrix ChPL, punkt 4.3.",
            };
          }
          if (rule.id === "pertussis-bleeding-risk") {
            return {
              ...rule,
              explanation: "Przy małopłytkowości lub zaburzeniach krzepnięcia Boostrix można podać podskórnie tylko wtedy, gdy jest to zgodne z oficjalnymi zaleceniami. Po iniekcji zastosuj zdecydowany ucisk bez rozcierania przez co najmniej 2 minuty. Nigdy nie podawaj donaczyniowo.",
              source: "Boostrix ChPL, punkt 4.4.",
            };
          }
          return rule;
        }),
        {
          id: "boostrix-prior-thrombocytopenia-neuro-complication",
          when: [{ questionId: "boostrix-prior-thrombocytopenia-neuro-complication", answer: "yes" }],
          outcome: "do_not_vaccinate",
          explanation: "Po wcześniejszym szczepieniu przeciw błonicy i/lub tężcowi wystąpiła udokumentowana przejściowa małopłytkowość lub powikłanie neurologiczne. ChPL Boostrix wymienia takie zdarzenie jako przeciwwskazanie do tego produktu. Nie podawaj Boostrix; skieruj do oceny lekarskiej i ustalenia alternatywnej ścieżki szczepienia.",
          source: "Boostrix ChPL, punkt 4.3.",
        },
        {
          id: "boostrix-prior-pertussis-reaction",
          when: [{ questionId: "boostrix-prior-pertussis-reaction", answer: "yes" }],
          outcome: "medical_review",
          explanation: "Po wcześniejszej szczepionce z komponentą krztuścową wystąpiło zdarzenie wymienione w punkcie 4.4 ChPL Boostrix (gorączka ≥40°C w ciągu 48 godzin, epizod hipotoniczno-hiporeaktywny, nieustanny płacz ≥3 godzin w ciągu 48 godzin lub drgawki w ciągu 3 dni). Przed kolejną dawką Tdap wymagana jest indywidualna ocena korzyści i ryzyka; nie traktuj tego jako automatycznego przeciwwskazania.",
          source: "Boostrix ChPL, punkt 4.4.",
        },
      ]
    : [
        ...pertussisRules.map((rule) => {
          if (rule.id === "pertussis-encephalopathy") {
            return {
              ...rule,
              explanation: "Encefalopatia o nieznanej etiologii w ciągu 7 dni po poprzednim podaniu szczepionki zawierającej antygeny krztuśca jest przeciwwskazaniem do Adacel. Nie podawaj tego produktu; skieruj do oceny lekarskiej i weryfikacji możliwości dalszego szczepienia preparatem bez składnika krztuścowego.",
              source: "Adacel ChPL, punkt 4.3.",
            };
          }
          if (rule.id === "pertussis-bleeding-risk") {
            return {
              ...rule,
              explanation: "Przy leczeniu przeciwzakrzepowym lub zaburzeniach krzepnięcia zachowaj ostrożność przy podaniu domięśniowym. ChPL Adacel dopuszcza rozważenie głębokiego podania podskórnego, mimo ryzyka nasilonych reakcji miejscowych. Nie podawaj dożylnie ani śródskórnie.",
              source: "Adacel ChPL, punkt 4.4.",
            };
          }
          return rule;
        }),
        {
          id: "adacel-gbs-after-tetanus",
          when: [{ questionId: "gbs-after-tetanus-toxoid", answer: "yes" }],
          outcome: "medical_review",
          explanation: "Zespół Guillaina-Barrégo w ciągu 6 tygodni po szczepionce zawierającej toksoid tężcowy wymaga dokładnego rozważenia potencjalnych korzyści i ryzyka przed podaniem Adacel lub innej szczepionki zawierającej toksoid tężcowy.",
          source: "Adacel ChPL, punkt 4.4.",
        },
        {
          id: "adacel-progressive-neurological",
          when: [{ questionId: "progressive-neuro-disease-pertussis", answer: "yes" }],
          outcome: "medical_review",
          explanation: "Postępująca choroba neurologiczna, niekontrolowana padaczka lub postępująca encefalopatia: zgodnie z ChPL Adacel nie należy podawać szczepionki do czasu określenia leczenia i ustabilizowania choroby.",
          source: "Adacel ChPL, punkt 4.4.",
        },
        {
          id: "adacel-latex-sensitivity",
          when: [{ questionId: "adacel-latex-sensitivity", answer: "yes" }],
          outcome: "medical_review",
          explanation: "Zgłoszona nadwrażliwość na lateks wymaga sprawdzenia konkretnego opakowania Adacel. ChPL wskazuje, że miękka nasadka końcówki ampułko-strzykawki 1,5 ml zawiera pochodną naturalnej gumy lateksowej. Nie podawaj preparatu z takim elementem bez oceny ryzyka i potwierdzenia bezpiecznego rozwiązania.",
          source: "Adacel ChPL, punkt 4.4.",
        },
        {
          id: "adacel-prior-serious-reaction",
          when: [{ questionId: "adacel-prior-serious-reaction", answer: "yes" }],
          outcome: "medical_review",
          explanation: "Poważne lub ciężkie działanie niepożądane w ciągu 48 godzin po szczepionce o podobnych składnikach wymaga ostrożnego rozważenia podania Adacel. Ustal charakter i ciężkość zdarzenia; nie traktuj go jako automatycznego przeciwwskazania.",
          source: "Adacel ChPL, punkt 4.4.",
        },
      ],
  alwaysVerify: [
    "Wiek i zakres świadczenia: ten algorytm obejmuje osoby pełnoletnie. Dzieci i młodzież kieruj do POZ.",
    "Historia szczepień: potwierdź co najmniej 3 dawki w szczepieniu podstawowym oraz datę i rodzaj ostatniej dawki. Przy nieznanej historii nie zakładaj pełnego cyklu.",
    "Standardowa dawka przypominająca Tdap u dorosłych: 1 dawka co 10 lat zgodnie z PSO 2027.",
    "Niepełny lub nieznany cykl: PZH opisuje 3 dawki w schemacie 0, 1, 6–12 miesięcy (pierwsza Tdap, kolejne zwykle Td). Nie ustalaj samodzielnie całego schematu bez weryfikacji ChPL i PSO.",
    "Ciąża: Tdap zalecana w każdej ciąży po ukończeniu 27.–36. tygodnia; w zagrożeniu porodem przedwczesnym lekarz może rozważyć podanie po 20. tygodniu. Finansowane szczepienie ciężarnych jest realizowane w POZ, z wyłączeniem aptek.",
    "Kontakt z noworodkiem/niemowlęciem i praca w ochronie zdrowia zwiększają znaczenie szczepienia, ale nie znoszą konieczności sprawdzenia odstępu i historii dawek.",
    "Adacel: 0,5 ml domięśniowo, preparat przypominający; ChPL wskazuje, że nie należy stosować go w szczepieniu podstawowym. Boostrix: 0,5 ml domięśniowo, preparat przypominający. Sprawdź aktualną ChPL wybranego produktu.",
    "Nie przenoś automatycznie danych z Tdap na Tdap-IPV (np. Boostrix Polio) — to odrębny produkt z dodatkowym antygenem polio i odrębną ChPL.",
    "Przeciwwskazania: nadwrażliwość na składniki/pozostałości procesu produkcji oraz encefalopatia o nieznanej etiologii w ciągu 7 dni po szczepionce z komponentem krztuścowym.",
    "Ostra ciężka choroba z gorączką: odrocz. Łagodna infekcja bez istotnego pogorszenia nie jest automatycznym przeciwwskazaniem.",
    "GBS w ciągu 6 tygodni po toksoidzie tężcowym wymaga indywidualnej oceny dla Adacel. Postępujące/niestabilne choroby neurologiczne wymagają oceny zgodnie z ChPL wybranego produktu.",
    "Adacel: przy leczeniu przeciwzakrzepowym lub zaburzeniach krzepnięcia można rozważyć głębokie podanie podskórne; nie podawać dożylnie ani śródskórnie. Boostrix: podskórnie tylko zgodnie z oficjalnymi zaleceniami, po podaniu ucisk bez rozcierania przez co najmniej 2 minuty; nigdy donaczyniowo.",
    "Szczepionki Tdap są inaktywowane; immunosupresja może zmniejszać odpowiedź, ale nie jest automatycznym przeciwwskazaniem.",
    "Zweryfikuj zgodę, serię, termin ważności, łańcuch chłodniczy, przygotowanie, obserwację po szczepieniu i dokumentację w e-Karcie Szczepień.",
    "Ten algorytm dotyczy rutynowego szczepienia przypominającego. Zranienie, rana zabrudzona lub ryzyko tężca wymagają osobnego algorytmu poekspozycyjnego.",
  ],
  sources: [
    {
      label: "GIS / Ministerstwo Zdrowia — Program Szczepień Ochronnych 2027",
      url: "https://www.gov.pl/attachment/1ec378a8-e24d-4b17-a3a3-d9f2bba01d60",
      sections: ["II.B — szczepienia zalecane dorosłych", "II.C — szczepienia zalecane kobiet w ciąży", "II.D — personel medyczny", "III.E — zasady szczepień przeciw błonicy, tężcowi i krztuścowi"],
    },
    {
      label: "NIZP PZH — szczepienie przeciw krztuścowi u dorosłych i schemat",
      url: "https://szczepienia.pzh.gov.pl/faq/jaka-szczepionke-przeciw-krztuscowi-mozna-podac-osobie-doroslej-i-w-jakim-schemacie/",
      sections: ["rodzaje preparatów Tdap", "dawka przypominająca co 10 lat", "uzupełnienie szczepienia podstawowego", "ciąża"],
    },
    {
      label: "NIZP PZH — krztusiec",
      url: "https://szczepienia.pzh.gov.pl/szczepionki/krztusiec/",
      sections: ["rodzaje szczepionek", "schemat szczepienia", "odporność po przechorowaniu i szczepieniu"],
    },
    {
      label: productLabel,
      url: productUrl,
      sections: ["4.1", "4.2", "4.3", "4.4", "4.6", "6.4", "6.6"],
    },
  ],
  learningPoints,
});

export const pertussisAlgorithms: QualificationAlgorithm[] = [
  buildAlgorithm(
    "tdap-adacel-adults",
    "adacel",
    "Adacel (Tdap) — dawka przypominająca dla dorosłych",
    "https://www.sanofi.com/assets/countries/poland/docs/products/szczepionki/ADACEL_ChPL_-WS-1745-_11.2025.pdf",
    "Adacel — ChPL producenta, wersja 11.2025",
  ),
  buildAlgorithm(
    "tdap-boostrix-adults",
    "boostrix",
    "Boostrix (Tdap) — dawka przypominająca dla dorosłych",
    "https://rejestrymedyczne.ezdrowie.gov.pl/api/rpl/medicinal-products/21134/characteristic",
    "Boostrix — Rejestr Produktów Leczniczych",
  ),
];
