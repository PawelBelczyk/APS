/**
 * Edukacyjne algorytmy kwalifikacji — wersja robocza.
 *
 * WAŻNE:
 * - To nie jest system podejmujący decyzje kliniczne ani substytut kwalifikacji.
 * - Reguły odzwierciedlają wybrane informacje z ChPL/EMA, ale przed użyciem
 *   w scenariuszu trzeba sprawdzić aktualną polską ChPL konkretnego opakowania,
 *   aktualne zalecenia krajowe i zakres świadczeń w aptece.
 * - Wynik "proceed_to_full_assessment" oznacza wyłącznie brak wykrytej
 *   przeszkody w tym uproszczonym zestawie pytań — NIE zgodę na podanie.
 * - Brak danych, odpowiedź "unknown" lub niezgodność źródeł blokuje automatyczne
 *   przejście dalej.
 *
 * Źródła sprawdzone przy opracowaniu (29.11.2026):
 * Shingrix: https://www.ema.europa.eu/en/medicines/human/EPAR/shingrix
 * Priorix: https://www.medicines.org.uk/emc/product/1159/smpc
 * Gardasil 9: https://www.ema.europa.eu/pl/documents/product-information/gardasil-9-epar-product-information_pl.pdf
 * Abrysvo: https://www.ema.europa.eu/pl/documents/product-information/abrysvo-epar-product-information_pl.pdf
 * Arexvy: https://www.ema.europa.eu/pl/medicines/human/EPAR/arexvy
 */

export type ScreeningAnswer = "yes" | "no" | "unknown";

export type AlgorithmOutcome =
  | "do_not_vaccinate"
  | "defer_and_reassess"
  | "medical_review"
  | "verify_eligibility"
  | "proceed_to_full_assessment";

export type AlgorithmQuestion = {
  id: string;
  text: string;
  purpose: string;
  required?: boolean;
  showWhen?: { questionId: string; answer: ScreeningAnswer };
};

export type AlgorithmRule = {
  id: string;
  when: Array<{ questionId: string; answer: ScreeningAnswer }>;
  outcome: AlgorithmOutcome;
  explanation: string;
  source: string;
};

export type QualificationAlgorithm = {
  id: string;
  vaccine: string;
  product: string;
  version: string;
  checkedAt: string;
  status: "draft_requires_pharmacist_review";
  indicationSummary: string;
  questions: AlgorithmQuestion[];
  rules: AlgorithmRule[];
  alwaysVerify: string[];
  sources: Array<{ label: string; url: string; sections: string[] }>;
  learningPoints?: string[];
};

const commonQuestions: AlgorithmQuestion[] = [
  {
    id: "acute-severe-illness",
    text: "Czy występuje obecnie ostra choroba z gorączką lub istotnym pogorszeniem stanu ogólnego?",
    purpose: "Ostra choroba z gorączką może wymagać odroczenia; łagodna infekcja bez istotnych objawów nie jest automatycznie powodem odroczenia.",
  },
  {
    id: "severe-allergy-to-product",
    text: "Czy po wcześniejszej dawce tego preparatu lub jego składniku wystąpiła ciężka reakcja nadwrażliwości?",
    purpose: "Ustal nazwę preparatu, składnik, objawy, czas wystąpienia, leczenie i dokumentację.",
  },
  {
    id: "uncertain-allergy-history",
    text: "Czy występuje niejasna historia ciężkiej alergii lub anafilaksji, której związku z preparatem nie ustalono?",
    purpose: "Wymaga doprecyzowania i oceny składu konkretnego produktu; nie utożsamiaj każdej alergii z przeciwwskazaniem.",
  },
  {
    id: "bleeding-risk",
    text: "Czy występuje małopłytkowość, zaburzenie krzepnięcia lub leczenie przeciwkrzepliwe?",
    purpose: "Znaczenie zależy od drogi podania, konkretnego produktu i ryzyka krwawienia; nie jest to automatycznie przeciwwskazanie.",
  },
  {
    id: "previous-dose",
    text: "Czy pacjent otrzymał wcześniej dawkę tej szczepionki lub szczepionkę przeciw tej samej chorobie? Jeśli tak, kiedy i jaki preparat?",
    purpose: "Sprawdź dokumentację, odstępy, liczbę dawek i możliwość kontynuacji schematu.",
  },
];

const commonRules: AlgorithmRule[] = [
  {
    id: "acute-febrile-illness",
    when: [{ questionId: "acute-severe-illness", answer: "yes" }],
    outcome: "defer_and_reassess",
    explanation: "Odrocz ocenę do czasu poprawy stanu i ponownie przeprowadź kwalifikację. Jeśli objawy są ciężkie lub niepokojące, pacjent wymaga oceny medycznej.",
    source: "ChPL konkretnego produktu, punkt 4.4",
  },
  {
    id: "known-severe-product-hypersensitivity",
    when: [{ questionId: "severe-allergy-to-product", answer: "yes" }],
    outcome: "do_not_vaccinate",
    explanation: "Nie podawaj kolejnej dawki bez rozstrzygnięcia. Potwierdzona nadwrażliwość na substancję czynną lub składnik wymieniony w ChPL jest przeciwwskazaniem.",
    source: "ChPL konkretnego produktu, punkt 4.3",
  },
  {
    id: "unclear-severe-allergy",
    when: [{ questionId: "uncertain-allergy-history", answer: "yes" }],
    outcome: "medical_review",
    explanation: "Wyjaśnij rodzaj reakcji, podejrzany alergen i związek czasowy. Nie podejmuj decyzji na podstawie samego określenia „alergia”.",
    source: "ChPL konkretnego produktu, punkty 4.3–4.4",
  },
];

export const qualificationAlgorithms: QualificationAlgorithm[] = [
  {
    id: "shingrix",
    vaccine: "Półpasiec",
    product: "Shingrix",
    version: "0.1.0",
    checkedAt: "2026-11-29",
    status: "draft_requires_pharmacist_review",
    indicationSummary: "Szczepionka rekombinowana, z adiuwantem. EMA opisuje stosowanie u dorosłych od 50 lat oraz od 18 lat u osób ze zwiększonym ryzykiem półpaśca. Schemat obejmuje dwie dawki; odstęp standardowy wynosi 2 miesiące, a w określonych sytuacjach druga dawka może być podana wcześniej lub później zgodnie z ChPL.",
    questions: [
      ...commonQuestions,
      {
        id: "age-50-plus",
        text: "Czy pacjent ma co najmniej 50 lat?",
        purpose: "To jedna z grup objętych wskazaniem rejestracyjnym. Osobno potwierdź krajowe kryteria realizacji i finansowania.",
      },
      {
        id: "age-18-49",
        text: "Jeśli pacjent nie ma 50 lat: czy ma co najmniej 18 lat?",
        purpose: "Wiek 18–49 lat wymaga dodatkowego potwierdzenia zwiększonego ryzyka półpaśca.",
        showWhen: { questionId: "age-50-plus", answer: "no" },
      },
      {
        id: "increased-zoster-risk",
        text: "Jeśli pacjent ma 18–49 lat: czy istnieje udokumentowane zwiększone ryzyko półpaśca związane z chorobą lub leczeniem?",
        purpose: "Ustal konkretne rozpoznanie, terapię i dokumentację; samo ogólne stwierdzenie „obniżona odporność” nie wystarcza.",
        showWhen: { questionId: "age-18-49", answer: "yes" },
      },
      {
        id: "active-zoster",
        text: "Czy pacjent ma obecnie aktywny półpasiec lub objawy sugerujące aktywny epizod?",
        purpose: "Aktywna choroba wymaga odrębnej oceny i odroczenia szczepienia do czasu ustąpienia ostrego epizodu zgodnie z ChPL i zaleceniami.",
      },
      {
        id: "past-zoster",
        text: "Czy pacjent przebył półpasiec? Jeśli tak, kiedy zakończył się epizod i czy występują nadal objawy?",
        purpose: "Przebycie półpaśca samo w sobie nie wyklucza szczepienia; ustal czas od epizodu i aktualny stan.",
      },
      {
        id: "immunosuppression",
        text: "Czy pacjent ma niedobór odporności lub przyjmuje leczenie immunosupresyjne?",
        purpose: "Shingrix jest szczepionką niezawierającą żywego wirusa. Immunosupresja może wpływać na wskazanie i odpowiedź immunologiczną; ustal rodzaj leczenia i termin.",
      },
      {
        id: "shingrix-dose-history",
        text: "Czy pacjent przyjął pierwszą dawkę Shingrix? Podaj datę i numer dawki.",
        purpose: "Sprawdź odstęp i kontynuację cyklu; nie rozpoczynaj schematu od początku bez sprawdzenia aktualnej ChPL.",
      },
    ],
    rules: [
      ...commonRules,
      {
        id: "active-zoster",
        when: [{ questionId: "active-zoster", answer: "yes" }],
        outcome: "defer_and_reassess",
        explanation: "Nie kwalifikuj do szczepienia w trakcie aktywnego epizodu półpaśca. Ustal ustąpienie ostrej fazy i odpowiedni termin według aktualnej ChPL/zaleceń.",
        source: "Shingrix ChPL, punkt 4.4; wymaga potwierdzenia aktualnego brzmienia polskiej ChPL",
      },
      {
        id: "young-adult-no-risk-data",
        when: [{ questionId: "age-50-plus", answer: "no" }, { questionId: "age-18-49", answer: "yes" }, { questionId: "increased-zoster-risk", answer: "no" }],
        outcome: "verify_eligibility",
        explanation: "Dla osoby poniżej 50 lat nie wykazano w wywiadzie warunku zwiększonego ryzyka wymaganego przez wskazanie rejestracyjne. Zweryfikuj wiek, wskazanie i aktualne krajowe kryteria.",
        source: "EMA Shingrix EPAR — wskazanie",
      },
      {
        id: "shingrix-under-18",
        when: [{ questionId: "age-50-plus", answer: "no" }, { questionId: "age-18-49", answer: "no" }],
        outcome: "verify_eligibility",
        explanation: "Pacjent nie spełnia minimalnego wieku wskazania rejestracyjnego. Zweryfikuj wiek i nie kontynuuj kwalifikacji do podania tego produktu.",
        source: "EMA Shingrix EPAR — wskazanie od 18 lat w grupie zwiększonego ryzyka",
      },
    ],
    alwaysVerify: [
      "Aktualna polska ChPL Shingrix, w szczególności punkty 4.1–4.4, 4.5 i 6.6.",
      "Wskazanie i ewentualne kryteria refundacji/finansowania w dniu wizyty.",
      "Daty obu dawek, wcześniejsze preparaty i dokumentacja szczepień.",
      "Przygotowanie dwóch składników preparatu zgodnie z punktem 6.6 ChPL.",
      "Nie utożsamiaj immunosupresji z przeciwwskazaniem do szczepionki rekombinowanej.",
    ],
    sources: [
      { label: "EMA — Shingrix EPAR i aktualna dokumentacja produktu", url: "https://www.ema.europa.eu/en/medicines/human/EPAR/shingrix", sections: ["4.1", "4.2", "4.3", "4.4", "6.6"] },
    ],
  },
  {
    id: "priorix-mmr",
    vaccine: "Odra, świnka, różyczka (MMR)",
    product: "Priorix",
    version: "0.1.0",
    checkedAt: "2026-11-29",
    status: "draft_requires_pharmacist_review",
    indicationSummary: "Żywa, atenuowana szczepionka MMR. Wywiad musi szczególnie uwzględniać ciążę, ciężką immunosupresję, ciężką reakcję na składniki oraz podanie immunoglobulin lub preparatów krwi. Zakres kwalifikacji w aptece i wiek pacjenta trzeba potwierdzić niezależnie od wskazania rejestracyjnego.",
    questions: [
      ...commonQuestions,
      {
        id: "pregnancy",
        text: "Czy pacjentka jest w ciąży lub może być w ciąży?",
        purpose: "Ciąża jest przeciwwskazaniem do szczepionki żywej MMR. W razie niepewności nie podawaj szczepionki i wyjaśnij sytuację.",
      },
      {
        id: "pregnancy-plans",
        text: "Czy pacjentka planuje ciążę w najbliższym miesiącu?",
        purpose: "Po szczepieniu MMR należy unikać zajścia w ciążę przez okres wskazany w aktualnej ChPL (dla Priorix 1 miesiąc).",
      },
      {
        id: "severe-immunodeficiency",
        text: "Czy występuje ciężki pierwotny lub wtórny niedobór odporności albo aktualne leczenie immunosupresyjne?",
        purpose: "Żywe szczepionki mogą być przeciwwskazane przy ciężkiej immunosupresji. Ustal dokładne rozpoznanie, lek, dawkę i czas terapii.",
      },
      {
        id: "blood-products",
        text: "Czy w ostatnim czasie podano krew, preparaty krwi lub immunoglobuliny?",
        purpose: "Przeciwciała biernie nabyte mogą zaburzać odpowiedź na żywą szczepionkę. Ustal produkt i datę; odstęp zależy od preparatu i ChPL.",
      },
      {
        id: "neomycin",
        text: "Czy wystąpiła ciężka reakcja nadwrażliwości na neomycynę lub składniki Priorix?",
        purpose: "Kontaktowe zapalenie skóry po neomycynie nie jest tym samym co ciężka reakcja nadwrażliwości; ustal dokładny charakter reakcji.",
      },
      {
        id: "egg-allergy",
        text: "Czy występuje alergia na białko jaja? Jak przebiegała reakcja?",
        purpose: "Nie kwalifikuj automatycznie jako przeciwwskazania. Sprawdź aktualne ostrzeżenia ChPL i historię ciężkich reakcji.",
      },
      {
        id: "recent-live-vaccine",
        text: "Czy w ostatnim czasie podano inną szczepionkę żywą? Jaki preparat i kiedy?",
        purpose: "Sprawdź wymagane odstępy między szczepionkami żywymi oraz możliwość podania tego samego dnia zgodnie z ChPL.",
      },
    ],
    rules: [
      ...commonRules,
      {
        id: "pregnancy",
        when: [{ questionId: "pregnancy", answer: "yes" }],
        outcome: "do_not_vaccinate",
        explanation: "Nie podawaj Priorix w ciąży — ciąża jest przeciwwskazaniem dla tej żywej szczepionki.",
        source: "Priorix SmPC/ChPL, punkt 4.3",
      },
      {
        id: "severe-immunodeficiency",
        when: [{ questionId: "severe-immunodeficiency", answer: "yes" }],
        outcome: "do_not_vaccinate",
        explanation: "Ciężki niedobór odporności lub aktualne leczenie immunosupresyjne może stanowić przeciwwskazanie do żywej szczepionki. Nie podawaj bez jednoznacznego wyjaśnienia stanu i weryfikacji ChPL.",
        source: "Priorix SmPC/ChPL, punkt 4.3",
      },
      {
        id: "blood-products",
        when: [{ questionId: "blood-products", answer: "yes" }],
        outcome: "medical_review",
        explanation: "Ustal rodzaj preparatu krwi/immunoglobuliny i datę podania. Nie wyliczaj odstępu z pamięci — zastosuj aktualną tabelę z ChPL.",
        source: "Priorix SmPC/ChPL, punkty 4.5 i 4.4",
      },
      {
        id: "pregnancy-plans",
        when: [{ questionId: "pregnancy-plans", answer: "yes" }],
        outcome: "medical_review",
        explanation: "Omów zalecany okres unikania ciąży po szczepieniu. Dla Priorix ChPL wskazuje miesiąc; potwierdź aktualną polską wersję dokumentu.",
        source: "Priorix SmPC/ChPL, punkty 4.3 i 4.6",
      },
    ],
    alwaysVerify: [
      "Żywy charakter szczepionki — nie przenoś zasad ze szczepionek inaktywowanych.",
      "Aktualna polska ChPL Priorix, punkty 4.3–4.6 i 6.6.",
      "Rodzaj i termin podania immunoglobulin/preparatów krwi.",
      "Dokładna charakterystyka immunosupresji, w tym lek, dawka i czas zakończenia terapii.",
      "Wiek, wskazanie, uprawnienia do szczepienia i zgoda zgodnie z aktualnymi przepisami.",
    ],
    sources: [
      { label: "Priorix — Charakterystyka Produktu Leczniczego (SmPC)", url: "https://www.medicines.org.uk/emc/product/1159/smpc", sections: ["4.3", "4.4", "4.5", "4.6", "6.6"] },
    ],
  },
  {
    id: "gardasil-9",
    vaccine: "HPV",
    product: "Gardasil 9",
    version: "0.1.0",
    checkedAt: "2026-11-29",
    status: "draft_requires_pharmacist_review",
    indicationSummary: "Szczepionka rekombinowana, niezawierająca żywego wirusa. ChPL obejmuje czynne uodparnianie od 9. roku życia; schemat zależy od wieku w chwili pierwszej dawki. Kwalifikacja do szczepienia w aptece wymaga osobnego sprawdzenia kryteriów wieku i uprawnień.",
    questions: [
      ...commonQuestions,
      {
        id: "age-under-15-at-first-dose",
        text: "Czy pacjent miał mniej niż 15 lat w dniu pierwszej dawki Gardasil 9?",
        purpose: "Schemat 2- lub 3-dawkowy zależy od wieku w chwili pierwszej dawki. Sprawdź dokładne daty i aktualną ChPL.",
      },
      {
        id: "dose-dates",
        text: "Ile dawek HPV pacjent otrzymał, jakie to były preparaty i w jakich datach?",
        purpose: "Ustal pełną historię dawek. Nie zakładaj, że każda dawka lub produkt może być dowolnie zamieniany.",
      },
      {
        id: "previous-hpv-hypersensitivity",
        text: "Czy po Gardasil 9, Gardasil lub Silgard wystąpiła nadwrażliwość?",
        purpose: "Nadwrażliwość po wcześniejszym podaniu wymienionych preparatów jest przeciwwskazaniem do Gardasil 9.",
      },
      {
        id: "syncope",
        text: "Czy pacjent miał omdlenie po iniekcji lub szczepieniu?",
        purpose: "Zaplanuj bezpieczną pozycję i obserwację; omdlenie nie jest samo w sobie przeciwwskazaniem.",
      },
      {
        id: "pregnancy-hpv",
        text: "Czy pacjentka jest w ciąży?",
        purpose: "Nie zaleca się stosowania Gardasil 9 w ciąży; szczepienie należy odroczyć do zakończenia ciąży zgodnie z ChPL.",
      },
      {
        id: "thrombocytopenia",
        text: "Czy występuje małopłytkowość lub zaburzenie krzepnięcia zwiększające ryzyko krwawienia po podaniu domięśniowym?",
        purpose: "To środek ostrożności związany z drogą domięśniową, a nie automatyczne przeciwwskazanie.",
      },
    ],
    rules: [
      ...commonRules,
      {
        id: "previous-hpv-hypersensitivity",
        when: [{ questionId: "previous-hpv-hypersensitivity", answer: "yes" }],
        outcome: "do_not_vaccinate",
        explanation: "ChPL wskazuje, że osoby z nadwrażliwością po wcześniejszym Gardasil 9 lub Gardasil/Silgard nie powinny otrzymać Gardasil 9.",
        source: "Gardasil 9 ChPL, punkt 4.3",
      },
      {
        id: "pregnancy",
        when: [{ questionId: "pregnancy-hpv", answer: "yes" }],
        outcome: "defer_and_reassess",
        explanation: "Odrocz podanie do zakończenia ciąży; nie jest to wskazanie do rozpoczynania szczepienia w ciąży.",
        source: "Gardasil 9 ChPL, punkt 4.6",
      },
    ],
    alwaysVerify: [
      "Wiek w chwili pierwszej dawki i aktualny schemat dawkowania z punktu 4.2 ChPL.",
      "Daty, nazwy preparatów i kompletność wcześniejszego cyklu.",
      "Aktualna polska ChPL Gardasil 9, punkty 4.1–4.6.",
      "Ciąża, nadwrażliwość po wcześniejszych dawkach i ryzyko krwawienia.",
      "Nie utożsamiaj szczepienia HPV z leczeniem istniejącego zakażenia HPV.",
    ],
    sources: [
      { label: "EMA — Gardasil 9, polska ChPL", url: "https://www.ema.europa.eu/pl/documents/product-information/gardasil-9-epar-product-information_pl.pdf", sections: ["4.1", "4.2", "4.3", "4.4", "4.6"] },
    ],
  },
  {
    id: "abrysvo",
    vaccine: "RSV",
    product: "Abrysvo",
    version: "0.1.0",
    checkedAt: "2026-11-29",
    status: "draft_requires_pharmacist_review",
    indicationSummary: "Rekombinowana, dwuwalentna szczepionka RSV. ChPL obejmuje aktywne uodparnianie dorosłych oraz szczepienie w ciąży w celu ochrony niemowlęcia. Wiek i tydzień ciąży, a także aktualne krajowe zalecenia muszą być sprawdzone dla konkretnej wizyty.",
    questions: [
      ...commonQuestions,
      {
        id: "abrysvo-age",
        text: "Ile lat ma pacjent?",
        purpose: "Sprawdź aktualne wskazanie i krajowe zalecenia dla dorosłych; samo wskazanie rejestracyjne nie przesądza o finansowaniu ani uprawnieniu do szczepienia w aptece.",
      },
      {
        id: "pregnant",
        text: "Czy pacjentka jest w ciąży?",
        purpose: "Abrysvo ma odrębne wskazanie w ciąży do ochrony niemowlęcia. Ustal tydzień ciąży i sprawdź aktualną polską ChPL.",
      },
      {
        id: "gestational-week",
        text: "Który to tydzień ciąży?",
        purpose: "Okno podania należy odczytać z aktualnej polskiej ChPL i zaleceń krajowych; nie opieraj decyzji na nieaktualnych materiałach.",
        showWhen: { questionId: "pregnant", answer: "yes" },
      },
      {
        id: "immunocompromised",
        text: "Czy pacjent ma immunosupresję lub niedobór odporności?",
        purpose: "Nie jest to automatyczne przeciwwskazanie; odpowiedź immunologiczna może być słabsza. Ustal terapię i stan kliniczny.",
      },
      {
        id: "guillain-barre-history",
        text: "Czy w wywiadzie występował zespół Guillaina-Barrégo lub inne poważne zdarzenie neurologiczne po szczepieniu?",
        purpose: "Wymaga indywidualnej oceny i sprawdzenia aktualnych ostrzeżeń/środków ostrożności w ChPL.",
      },
    ],
    rules: [
      ...commonRules,
      {
        id: "pregnancy",
        when: [{ questionId: "pregnant", answer: "yes" }],
        outcome: "verify_eligibility",
        explanation: "Przed decyzją potwierdź tydzień ciąży i aktualne okno podania w polskiej ChPL. Wersje dokumentów mogą różnić się po aktualizacjach; nie koduj sztywno dawnego przedziału.",
        source: "Abrysvo ChPL, punkty 4.1–4.2; polska wersja dokumentu z 2026 r.",
      },
      {
        id: "gb-syndrome",
        when: [{ questionId: "guillain-barre-history", answer: "yes" }],
        outcome: "medical_review",
        explanation: "Wymagana jest indywidualna ocena korzyści i ryzyka oraz weryfikacja aktualnego ostrzeżenia w ChPL. Nie traktuj samego wywiadu jako automatycznego przeciwwskazania.",
        source: "Abrysvo ChPL, punkt 4.4 — sprawdzić aktualną wersję",
      },
    ],
    alwaysVerify: [
      "Aktualna polska ChPL Abrysvo, zwłaszcza punkty 4.1, 4.2, 4.4 i 6.6.",
      "Wskazanie dorosłego vs szczepienie w ciąży — to odrębne ścieżki.",
      "Aktualny tydzień ciąży i krajowe zalecenia obowiązujące w dniu wizyty.",
      "Małopłytkowość/zaburzenia krzepnięcia przy podaniu domięśniowym.",
      "Rekonstytucja, kontrola wyglądu i pełna identyfikowalność serii.",
    ],
    sources: [
      { label: "EMA — Abrysvo, polska ChPL", url: "https://www.ema.europa.eu/pl/documents/product-information/abrysvo-epar-product-information_pl.pdf", sections: ["4.1", "4.2", "4.3", "4.4", "6.6"] },
    ],
  },
  {
    id: "arexvy",
    vaccine: "RSV",
    product: "Arexvy",
    version: "0.1.0",
    checkedAt: "2026-11-29",
    status: "draft_requires_pharmacist_review",
    indicationSummary: "Rekombinowana, adiuwantowana szczepionka RSV. Aktualna informacja EMA obejmuje dorosłych ≥60 lat oraz osoby 18–59 lat ze zwiększonym ryzykiem choroby dolnych dróg oddechowych RSV. Nie jest to preparat do szczepienia w ciąży; nie przenoś na Arexvy wskazania ciążowego Abrysvo.",
    questions: [
      ...commonQuestions,
      {
        id: "age-60-plus",
        text: "Czy pacjent ma co najmniej 60 lat?",
        purpose: "Osoby w wieku 60 lat i starsze są objęte wskazaniem rejestracyjnym.",
      },
      {
        id: "age-18-59",
        text: "Jeśli pacjent nie ma 60 lat: czy ma co najmniej 18 lat?",
        purpose: "W wieku 18–59 lat wymagane jest zwiększone ryzyko choroby dolnych dróg oddechowych RSV.",
        showWhen: { questionId: "age-60-plus", answer: "no" },
      },
      {
        id: "increased-risk",
        text: "Jeśli pacjent ma 18–59 lat: czy występuje udokumentowane zwiększone ryzyko ciężkiej choroby dolnych dróg oddechowych RSV?",
        purpose: "Ustal rozpoznanie i podstawę zwiększonego ryzyka; nie uznawaj samego wieku poniżej 60 lat za wystarczające wskazanie.",
        showWhen: { questionId: "age-18-59", answer: "yes" },
      },
      {
        id: "pregnancy-arexvy",
        text: "Czy pacjentka jest w ciąży?",
        purpose: "Nie przenoś wskazania ciążowego Abrysvo na Arexvy. Zweryfikuj aktualną ChPL i krajowe zalecenia.",
      },
      {
        id: "gb-history",
        text: "Czy pacjent przebył zespół Guillaina-Barrégo lub wystąpiły u niego poważne objawy neurologiczne po szczepieniu?",
        purpose: "Sprawdź aktualne ostrzeżenia ChPL i przeprowadź indywidualną ocenę ryzyka.",
      },
      {
        id: "immunosuppression-arexvy",
        text: "Czy pacjent ma niedobór odporności lub przyjmuje leczenie immunosupresyjne?",
        purpose: "Nie jest to automatyczne przeciwwskazanie; może wpływać na odpowiedź immunologiczną i wymaga uwzględnienia stanu pacjenta.",
      },
    ],
    rules: [
      ...commonRules,
      {
        id: "younger-without-risk",
        when: [{ questionId: "age-60-plus", answer: "no" }, { questionId: "age-18-59", answer: "yes" }, { questionId: "increased-risk", answer: "no" }],
        outcome: "verify_eligibility",
        explanation: "U osoby w wieku 18–59 lat nie potwierdzono warunku zwiększonego ryzyka wymaganego we wskazaniu. Zweryfikuj kryteria z aktualnej ChPL.",
        source: "Arexvy ChPL, punkt 4.1",
      },
      {
        id: "arexvy-under-18",
        when: [{ questionId: "age-60-plus", answer: "no" }, { questionId: "age-18-59", answer: "no" }],
        outcome: "verify_eligibility",
        explanation: "Pacjent nie spełnia minimalnego wieku wskazania rejestracyjnego dla Arexvy. Nie kontynuuj kwalifikacji do podania tego produktu.",
        source: "Arexvy ChPL, punkt 4.1",
      },
      {
        id: "pregnancy",
        when: [{ questionId: "pregnancy-arexvy", answer: "yes" }],
        outcome: "medical_review",
        explanation: "Arexvy nie ma wskazania do szczepienia w ciąży analogicznego do Abrysvo. Nie podawaj na podstawie ekstrapolacji; zweryfikuj ChPL i skonsultuj sytuację.",
        source: "Arexvy ChPL, punkt 4.1 i 4.6",
      },
      {
        id: "gb-history",
        when: [{ questionId: "gb-history", answer: "yes" }],
        outcome: "medical_review",
        explanation: "Wymagana jest indywidualna ocena korzyści i ryzyka oraz sprawdzenie aktualnego ostrzeżenia w ChPL.",
        source: "Arexvy ChPL, punkt 4.4 — sprawdzić aktualną wersję",
      },
    ],
    alwaysVerify: [
      "Aktualna polska ChPL Arexvy, zwłaszcza punkty 4.1–4.4 i 6.6.",
      "Nie utożsamiaj wskazania Arexvy z Abrysvo — ścieżka ciążowa dotyczy innego produktu.",
      "Wiek i udokumentowane zwiększone ryzyko u osób 18–59 lat.",
      "Małopłytkowość/zaburzenia krzepnięcia i droga domięśniowa.",
      "Rekonstytucja proszku z zawiesiną zgodnie z punktem 6.6 ChPL.",
    ],
    sources: [
      { label: "EMA — Arexvy EPAR i aktualna dokumentacja produktu", url: "https://www.ema.europa.eu/pl/medicines/human/EPAR/arexvy", sections: ["4.1", "4.2", "4.3", "4.4", "6.6"] },
    ],
  },

  {
    id: "pneumococci-adults",
    vaccine: "Pneumokoki — dorośli",
    product: "PCV20 / PCV21 / PCV13 / PPSV23",
    version: "0.2.0",
    checkedAt: "2026-11-29",
    status: "draft_requires_pharmacist_review",
    indicationSummary: "Pneumokoki przenoszą się drogą kropelkową i mogą powodować zakażenia nieinwazyjne (np. zapalenie płuc, zatok i ucha środkowego) oraz inwazyjne (np. sepsę i zapalenie opon mózgowo-rdzeniowych). Ryzyko ciężkiego przebiegu rośnie u seniorów i osób z chorobami przewlekłymi lub zaburzeniami odporności. PSO 2027 zaleca szczepienie dorosłych po ukończeniu 50 lat oraz osób po ukończeniu 19 lat z grup ryzyka. Wybór preparatu i dalszych dawek zależy od wieku, historii szczepień, dat, ryzyka klinicznego, aktualnej ChPL, dostępności i finansowania. Algorytm nie wybiera automatycznie preparatu ani nie zastępuje konsultacji.",
    questions: [
      ...commonQuestions.filter((question) => question.id !== "previous-dose"),
      {
        id: "adult-19-plus",
        text: "Czy pacjent ukończył 19 lat?",
        purpose: "Ten moduł dotyczy dorosłych. Szczepienia dzieci i młodzieży, w tym osób po przeszczepieniu, wymagają odrębnego schematu PSO i nie są prowadzone tym algorytmem aptecznym.",
      },
      {
        id: "age-50-plus-pneumo",
        text: "Czy pacjent ukończył 50 lat?",
        purpose: "PSO 2027 zaleca szczepienie osobom po ukończeniu 50. roku życia niezależnie od dodatkowych czynników ryzyka.",
        showWhen: { questionId: "adult-19-plus", answer: "yes" },
      },
      {
        id: "risk-factor-pneumo",
        text: "Jeśli pacjent ma 19–49 lat: czy występuje choroba lub sytuacja zwiększająca ryzyko zakażenia pneumokokowego?",
        purpose: "Dopytaj konkretnie o przewlekłe choroby płuc (w tym POChP i astmę), serca, wątroby lub nerek, cukrzycę, alkoholizm, palenie tytoniu, niedobory odporności, brak śledziony/funkcjonalną asplenię, implant ślimakowy i wyciek płynu mózgowo-rdzeniowego. Ustal rozpoznanie, leczenie i dokumentację. Nie traktuj samej deklaracji „mam słabą odporność” jako rozpoznania.",
        showWhen: { questionId: "age-50-plus-pneumo", answer: "no" },
      },
      {
        id: "high-risk-pneumo",
        text: "Czy pacjent ma niedobór odporności, implant ślimakowy lub wyciek płynu mózgowo-rdzeniowego?",
        purpose: "Te sytuacje mogą wpływać na minimalny odstęp między dawkami w schematach sekwencyjnych. Ustal dokładne rozpoznanie, leczenie i dokumentację.",
        showWhen: { questionId: "adult-19-plus", answer: "yes" },
      },
      {
        id: "transplant-pneumo",
        text: "Czy pacjent przeszedł przeszczepienie komórek krwiotwórczych?",
        purpose: "Po przeszczepieniu obowiązuje odrębny, wielodawkowy schemat i planowanie przez zespół prowadzący. Nie stosuj rutynowego schematu dla pozostałych dorosłych.",
        showWhen: { questionId: "adult-19-plus", answer: "yes" },
      },
      {
        id: "any-pneumo-vaccine",
        text: "Czy pacjent kiedykolwiek otrzymał szczepionkę przeciw pneumokokom — również w dzieciństwie?",
        purpose: "Poproś o dokumentację szczepień, nazwę preparatu i datę każdej dawki. Nieznana lub niekompletna historia nie może być traktowana jak brak szczepienia.",
        showWhen: { questionId: "adult-19-plus", answer: "yes" },
      },
      {
        id: "prior-pcv13",
        text: "Czy w historii szczepień jest PCV13 (Prevenar 13)?",
        purpose: "PCV13 może wymagać uzupełnienia innym preparatem. Konieczna jest dokładna data podania oraz sprawdzenie wieku i czynników ryzyka.",
        showWhen: { questionId: "any-pneumo-vaccine", answer: "yes" },
      },
      {
        id: "prior-pcv15",
        text: "Czy pacjent otrzymał PCV15 (Vaxneuvance)?",
        purpose: "PCV15 jest elementem schematu sekwencyjnego. W typowym schemacie dorosłych dawkę PPSV23 rozważa się po co najmniej 12 miesiącach; w wybranych grupach wysokiego ryzyka możliwy jest krótszy odstęp. Potwierdź datę i dostępność preparatu — PCV15 może nie być dostępna w zwykłej dystrybucji aptecznej w Polsce.",
        showWhen: { questionId: "any-pneumo-vaccine", answer: "yes" },
      },
      {
        id: "prior-ppsv23",
        text: "Czy pacjent otrzymał PPSV23 (Pneumovax 23)?",
        purpose: "Po PPSV23 kolejną decyzję podejmuje się z uwzględnieniem odstępu co najmniej 12 miesięcy oraz wieku i ryzyka. Ustal dokładną datę.",
        showWhen: { questionId: "any-pneumo-vaccine", answer: "yes" },
      },
      {
        id: "prior-pcv20-21",
        text: "Czy pacjent otrzymał PCV20 (Prevenar 20) lub PCV21 (Capvaxive)?",
        purpose: "W standardowym schemacie dorosłych po pojedynczej dawce PCV20 lub PCV21 nie planuje się rutynowo kolejnej dawki. Potwierdź dokładny produkt i datę; po przeszczepieniu komórek krwiotwórczych obowiązuje odrębny schemat.",
        showWhen: { questionId: "any-pneumo-vaccine", answer: "yes" },
      },
      {
        id: "prior-pcv10-or-other",
        text: "Czy pacjent otrzymał PCV10, PCV7 albo inny preparat lub nie potrafi ustalić, co dokładnie podano?",
        purpose: "Historia szczepień dziecięcych, mieszane schematy lub brak dokumentacji wymagają indywidualnej interpretacji — nie zakładaj automatycznej równoważności preparatów.",
        showWhen: { questionId: "any-pneumo-vaccine", answer: "yes" },
      },
      {
        id: "interval-12m-pneumo",
        text: "Czy od ostatniej dawki pneumokokowej minęło co najmniej 12 miesięcy?",
        purpose: "To podstawowy punkt kontrolny dla wielu schematów dorosłych. Odpowiedź musi wynikać z dat w dokumentacji, a nie z pamięci pacjenta.",
        showWhen: { questionId: "any-pneumo-vaccine", answer: "yes" },
      },
      {
        id: "interval-8w-pneumo",
        text: "Jeśli nie minęło 12 miesięcy: czy minęło co najmniej 8 tygodni od poprzedniej dawki?",
        purpose: "Krótszy odstęp może być rozważany wyłącznie w określonych grupach wysokiego ryzyka i zgodnie z konkretnym schematem. Nie stosuj go automatycznie.",
        showWhen: { questionId: "interval-12m-pneumo", answer: "no" },
      },
      {
        id: "pneumo-documentation",
        text: "Czy można potwierdzić wcześniejsze szczepienia i czynniki ryzyka w dokumentacji (IKP, karta szczepień, dokumentacja medyczna)?",
        purpose: "Jeśli dokumentacji nie ma, nie odtwarzaj schematu na podstawie przypuszczeń. Zbierz dane i skieruj do weryfikacji.",
        showWhen: { questionId: "adult-19-plus", answer: "yes" },
      },
    ],
    rules: [
      ...commonRules,
      {
        id: "pneumo-under-19",
        when: [{ questionId: "adult-19-plus", answer: "no" }],
        outcome: "medical_review",
        explanation: "To algorytm dla dorosłych. Nie kontynuuj kwalifikacji według schematu dorosłych; skieruj pacjenta do punktu realizującego szczepienia dzieci i młodzieży według PSO.",
        source: "PSO 2027 — szczepienia obowiązkowe dzieci i młodzieży; odrębny schemat dla grup ryzyka",
      },
      {
        id: "pneumo-19-49-no-risk",
        when: [{ questionId: "adult-19-plus", answer: "yes" }, { questionId: "age-50-plus-pneumo", answer: "no" }, { questionId: "risk-factor-pneumo", answer: "no" }],
        outcome: "verify_eligibility",
        explanation: "U osoby w wieku 19–49 lat nie potwierdzono czynnika ryzyka wymaganego przez zalecenia dla dorosłych. Zweryfikuj wskazanie i aktualne krajowe kryteria przed wyborem preparatu.",
        source: "PSO 2027, część II.B — zalecenia dla dorosłych",
      },
      {
        id: "pneumo-post-transplant",
        when: [{ questionId: "transplant-pneumo", answer: "yes" }],
        outcome: "medical_review",
        explanation: "Po przeszczepieniu komórek krwiotwórczych stosuje się odrębny, wielodawkowy schemat. Nie używaj uproszczonego algorytmu dla pozostałych dorosłych; konieczny jest plan zespołu transplantacyjnego/specjalisty.",
        source: "PSO 2027 oraz specjalistyczne rekomendacje dla osób po HSCT",
      },
      {
        id: "pneumo-no-documentation",
        when: [{ questionId: "pneumo-documentation", answer: "no" }],
        outcome: "verify_eligibility",
        explanation: "Nie udało się potwierdzić historii szczepień lub czynników ryzyka w dokumentacji. Nie uznawaj samej niepewnej pamięci pacjenta za dowód braku wcześniejszych dawek; uzupełnij dane przed ustaleniem schematu.",
        source: "Zasada bezpieczeństwa algorytmu edukacyjnego — potwierdzenie dokumentacji szczepień i wskazania",
      },
      {
        id: "pneumo-no-prior-vaccine-50-plus",
        when: [{ questionId: "any-pneumo-vaccine", answer: "no" }, { questionId: "adult-19-plus", answer: "yes" }, { questionId: "age-50-plus-pneumo", answer: "yes" }],
        outcome: "proceed_to_full_assessment",
        explanation: "Wywiad wskazuje na brak wcześniejszego szczepienia u osoby po ukończeniu 50 lat. Zgodnie z PSO 2027 można rozważyć schemat PCV20/PCV21 albo PCV13 z PPSV23. Wybór zależy od dostępności, ChPL, wskazań i finansowania — nie wybieraj automatycznie preparatu.",
        source: "PSO 2027, część II.B i VII.C; rekomendacje eksperckie dla dorosłych z 22.07.2026",
      },
      {
        id: "pneumo-no-prior-vaccine-19-49-risk",
        when: [{ questionId: "any-pneumo-vaccine", answer: "no" }, { questionId: "adult-19-plus", answer: "yes" }, { questionId: "age-50-plus-pneumo", answer: "no" }, { questionId: "risk-factor-pneumo", answer: "yes" }],
        outcome: "proceed_to_full_assessment",
        explanation: "Wywiad wskazuje na brak wcześniejszego szczepienia u osoby w wieku 19–49 lat z czynnikiem ryzyka. Można rozważyć schemat dla grup ryzyka: PCV20/PCV21 albo PCV13 z PPSV23, z odstępem zależnym od rodzaju ryzyka i konkretnego schematu.",
        source: "PSO 2027, część II.B; rekomendacje eksperckie dla dorosłych z 22.07.2026",
      },
      {
        id: "pneumo-prior-pcv20-21",
        when: [{ questionId: "prior-pcv20-21", answer: "yes" }],
        outcome: "verify_eligibility",
        explanation: "Pacjent otrzymał PCV20 lub PCV21. W standardowym schemacie dorosłych nie planuje się rutynowej kolejnej dawki. Potwierdź dokumentację, datę i czy nie zachodzi szczególna sytuacja kliniczna.",
        source: "PSO 2027; aktualna ChPL wybranego produktu",
      },
      {
        id: "pneumo-prior-pcv13-interval-ok",
        when: [{ questionId: "prior-pcv13", answer: "yes" }, { questionId: "interval-12m-pneumo", answer: "yes" }],
        outcome: "proceed_to_full_assessment",
        explanation: "Po wcześniejszym PCV13 i odstępie co najmniej 12 miesięcy można rozważyć PCV20/PCV21 albo PPSV23. Dotyczy to osób w wieku ≥65 lat oraz odpowiednich grup ryzyka w wieku 19–64 lat. Ustal wiek, dokładny czynnik ryzyka, dostępność, ChPL i aktualne zalecenia — nie wybieraj automatycznie preparatu.",
        source: "Rekomendacje eksperckie dla dorosłych, Medycyna Praktyczna, 22.07.2026; PSO 2027",
      },
      {
        id: "pneumo-prior-pcv13-short-interval",
        when: [{ questionId: "prior-pcv13", answer: "yes" }, { questionId: "interval-12m-pneumo", answer: "no" }, { questionId: "high-risk-pneumo", answer: "yes" }, { questionId: "interval-8w-pneumo", answer: "yes" }],
        outcome: "proceed_to_full_assessment",
        explanation: "Krótszy odstęp po PCV13 można rozważyć wyłącznie w określonych grupach wysokiego ryzyka (niedobór odporności, implant ślimakowy lub wyciek PMR) i po potwierdzeniu dokładnych dat oraz konkretnego schematu.",
        source: "Rekomendacje eksperckie dla dorosłych, Medycyna Praktyczna, 22.07.2026",
      },
      {
        id: "pneumo-prior-ppsv23-interval-ok",
        when: [{ questionId: "prior-ppsv23", answer: "yes" }, { questionId: "interval-12m-pneumo", answer: "yes" }],
        outcome: "proceed_to_full_assessment",
        explanation: "U osoby w wieku ≥65 lat po wcześniejszym PPSV23 można rozważyć PCV20/PCV21 po co najmniej 12 miesiącach. U młodszych dorosłych z grup ryzyka schemat wymaga indywidualnego potwierdzenia w aktualnych zaleceniach. Potwierdź wiek, wskazanie, datę, dostępność i ChPL.",
        source: "Rekomendacje eksperckie dla dorosłych, Medycyna Praktyczna, 22.07.2026; PSO 2027",
      },
      {
        id: "pneumo-pcv13-short-interval-without-high-risk",
        when: [{ questionId: "prior-pcv13", answer: "yes" }, { questionId: "interval-12m-pneumo", answer: "no" }, { questionId: "high-risk-pneumo", answer: "no" }],
        outcome: "defer_and_reassess",
        explanation: "Nie potwierdzono czynnika wysokiego ryzyka uzasadniającego skrócenie odstępu. Po PCV13 zachowaj standardowy odstęp co najmniej 12 miesięcy przed kolejną dawką w tym schemacie.",
        source: "Rekomendacje eksperckie dla dorosłych, Medycyna Praktyczna, 22.07.2026",
      },
      {
        id: "pneumo-ppsv23-short-interval",
        when: [{ questionId: "prior-ppsv23", answer: "yes" }, { questionId: "interval-12m-pneumo", answer: "no" }],
        outcome: "defer_and_reassess",
        explanation: "Po PPSV23 nie potwierdzono wymaganego odstępu co najmniej 12 miesięcy przed rozważeniem kolejnej dawki PCV20/PCV21. Nie przenoś krótszego odstępu z innych schematów.",
        source: "Rekomendacje eksperckie dla dorosłych, Medycyna Praktyczna, 22.07.2026",
      },
      {
        id: "pneumo-pcv13-interval-under-8w",
        when: [{ questionId: "prior-pcv13", answer: "yes" }, { questionId: "interval-12m-pneumo", answer: "no" }, { questionId: "interval-8w-pneumo", answer: "no" }],
        outcome: "defer_and_reassess",
        explanation: "Po PCV13 nie upłynął ani standardowy odstęp 12 miesięcy, ani minimalny odstęp 8 tygodni stosowany w wybranych grupach wysokiego ryzyka. Odrocz planowanie kolejnej dawki i zweryfikuj daty.",
        source: "PSO 2027, część II.B; rekomendacje eksperckie dla dorosłych z 22.07.2026",
      },
      {
        id: "pneumo-ppsv23-interval-under-12m",
        when: [{ questionId: "prior-ppsv23", answer: "yes" }, { questionId: "interval-12m-pneumo", answer: "no" }],
        outcome: "defer_and_reassess",
        explanation: "Po PPSV23 nie upłynął wymagany w tym uproszczonym schemacie odstęp co najmniej 12 miesięcy. Nie przenoś krótszego odstępu z innych sekwencji szczepień.",
        source: "Rekomendacje eksperckie dla dorosłych, Medycyna Praktyczna, 22.07.2026",
      },
      {
        id: "pneumo-prior-pcv15",
        when: [{ questionId: "prior-pcv15", answer: "yes" }],
        outcome: "medical_review",
        explanation: "Po PCV15 należy zweryfikować schemat uzupełniający PPSV23 i odstęp. Z uwagi na ograniczoną dostępność PCV15 na polskim rynku aptecznym oraz możliwe zmiany rekomendacji nie wyliczaj kolejnej dawki automatycznie.",
        source: "ChPL Vaxneuvance; aktualne krajowe zalecenia i dostępność produktu",
      },
      {
        id: "pneumo-prior-old-or-unknown-product",
        when: [{ questionId: "prior-pcv10-or-other", answer: "yes" }],
        outcome: "medical_review",
        explanation: "PCV10, PCV7, mieszany schemat lub nieznany preparat wymaga indywidualnej interpretacji dokumentacji. Nie zakładaj, że można zastosować standardowy schemat dla osoby dotychczas nieszczepionej.",
        source: "PSO oraz ChPL konkretnych preparatów; indywidualna weryfikacja schematu",
      },
      {
        id: "pneumo-combined-history",
        when: [{ questionId: "prior-pcv13", answer: "yes" }, { questionId: "prior-ppsv23", answer: "yes" }],
        outcome: "medical_review",
        explanation: "Pacjent otrzymał już PCV13 i PPSV23. Nie planuj kolejnej dawki automatycznie; uwzględnij wiek w chwili szczepienia, odstępy, choroby i ewentualne przejście do innej grupy wieku.",
        source: "Rekomendacje eksperckie dla dorosłych; indywidualna weryfikacja",
      },
    ],
    alwaysVerify: [
      "Wiek i wskazanie: PSO 2027 zaleca szczepienie osobom po ukończeniu 50 lat oraz osobom po ukończeniu 19 lat z grup ryzyka.",
      "PSO 2027: u osób po ukończeniu 50 lat skrócony kalendarz wskazuje PCV13 + PPSV23 albo PCV20/PCV21; w wieku 19–49 lat szczepienie jest zalecane w grupach ryzyka.",
      "PCV20 (Prevenar 20) ma w ChPL dla dorosłych schemat pojedynczej dawki; nie ustalono potrzeby ponownego szczepienia PCV20. PCV21 (Capvaxive) ma odrębną ChPL — sprawdź jej dawkowanie.",
      "PCV13 i PCV15 to szczepionki skoniugowane; PPSV23 to szczepionka polisacharydowa. Nie opisuj PCV jako zapewniających stałą ochronę przez 4–5 lat — czas trwania ochrony nie jest uniwersalną regułą dawkowania.",
      "Pełna historia szczepień: PCV10, PCV13, PCV15, PCV20, PCV21 i PPSV23 — nazwa preparatu, data i kolejność dawek.",
      "Dokładne czynniki ryzyka, w szczególności niedobór odporności, implant ślimakowy, wyciek PMR i przeszczepienie komórek krwiotwórczych.",
      "Po przeszczepieniu komórek krwiotwórczych obowiązuje odrębny schemat wielodawkowy — konsultacja specjalistyczna.",
      "Odstęp 12 miesięcy jest typowym punktem odniesienia; krótszy odstęp ≥8 tygodni dotyczy wybranych grup wysokiego ryzyka i musi wynikać z konkretnego schematu.",
      "Refundacja PCV13, uprawnienie pacjenta, kod recepty i kryteria rozpoznania — sprawdź w aktualnym wykazie refundacyjnym; nie zakładaj refundacji na podstawie samego wieku.",
      "Aktualna polska ChPL konkretnego preparatu: punkty 4.1–4.4, 4.5, 4.8 i 6.6; dawka, droga podania, przeciwwskazania i środki ostrożności.",
      "Ostra choroba z gorączką może uzasadniać odroczenie; łagodne przeziębienie bez istotnego pogorszenia stanu nie jest automatycznym przeciwwskazaniem.",
      "Koadministracja z innymi szczepionkami, w tym przeciw grypie i COVID-19, zależy od ChPL konkretnego produktu.",
      "W aptece realizuj wyłącznie świadczenia mieszczące się w aktualnym zakresie uprawnień, umowy i procedur placówki.",
    ],
    learningPoints: [
      "Pneumokoki mogą wywoływać zakażenia nieinwazyjne (m.in. zapalenie płuc, zatok i ucha środkowego) oraz inwazyjne (m.in. sepsę i zapalenie opon mózgowo-rdzeniowych).",
      "PCV10 (Synflorix), PCV13 (Prevenar 13), PCV15 (Vaxneuvance), PCV20 (Prevenar 20) i PCV21 (Capvaxive) to szczepionki skoniugowane; PPSV23 (Pneumovax 23) jest szczepionką polisacharydową.",
      "Koniugacja polisacharydów z białkiem nośnikowym wpływa na charakter odpowiedzi immunologicznej; nie oznacza to, że każda szczepionka PCV jest zamienna z inną.",
      "Według informacji opublikowanych 22.07.2026 r. w Polsce dla dorosłych dostępne są PCV13, PCV20 i PCV21; PCV15 nie jest standardowo dostępna w aptekach, a PPSV23 bywa trudno dostępna. Sprawdzaj stan rynku w dniu wizyty.",
      "Dawka PCV20 dla dorosłych wynosi 0,5 ml domięśniowo. Nie przenoś drogi podania PPSV23 (IM lub SC) na szczepionki skoniugowane — sprawdź ChPL konkretnego produktu.",
      "Szczepienie przeciw pneumokokom można rozważać równolegle z innymi szczepieniami, ale zasady koadministracji trzeba sprawdzić w ChPL i aktualnych zaleceniach dla konkretnych produktów.",
      "Typowe działania niepożądane obejmują miejscowy ból i zaczerwienienie oraz przemijające objawy ogólne. Ciężka nadwrażliwość na składnik lub poprzednią dawkę jest przeciwwskazaniem; ostra choroba z gorączką może uzasadniać odroczenie.",
      "Łagodne przeziębienie bez istotnego pogorszenia stanu ogólnego nie jest automatycznym przeciwwskazaniem do szczepienia.",
    ],
    sources: [
      { label: "GIS — Program Szczepień Ochronnych na 2027 rok", url: "https://www.gov.pl/web/gis/program-szczepien-ochronnych-na-2027-rok", sections: ["Część II.B — szczepienia zalecane dla dorosłych", "VII.C — skrócony kalendarz dla dorosłych"] },
      { label: "Medycyna Praktyczna — aktualne rekomendacje szczepień dorosłych (22.07.2026)", url: "https://www.mp.pl/szczepienia/ekspert/pneumokoki_ekspert/pneumo-schemat/444326,jak-optymalnie-realizowac-profilaktyke-inwazyjnej-choroby-pneumokokowej-u-doroslych", sections: ["schematy według wcześniejszych szczepień", "odstępy między dawkami", "dostępność PCV-15 i PCV-21"] },
      { label: "NIZP PZH — Szczepionka przeciw pneumokokom, schemat u dorosłych", url: "https://szczepienia.pzh.gov.pl/szczepionki/pneumokoki/", sections: ["schemat szczepienia dorosłych", "refundacja"] },
      { label: "EMA — Prevenar 20, polska ChPL", url: "https://www.ema.europa.eu/pl/documents/product-information/prevenar-20-epar-product-information_pl.pdf", sections: ["4.1", "4.2", "4.3", "4.4", "4.5", "4.8", "6.6"] },
      { label: "EMA — Capvaxive", url: "https://www.ema.europa.eu/en/medicines/human/EPAR/capvaxive", sections: ["4.1", "4.2", "4.3", "4.4", "4.8", "6.6"] },
      { label: "EMA — Prevenar 13", url: "https://www.ema.europa.eu/en/medicines/human/EPAR/prevenar-13", sections: ["4.1", "4.2", "4.3", "4.4", "4.8", "6.6"] },
      { label: "EMA — Pneumovax 23", url: "https://www.ema.europa.eu/en/medicines/human/EPAR/pneumovax-23", sections: ["4.1", "4.2", "4.3", "4.4", "4.8", "6.6"] },
    ],
  },

  {
    id: "tick-borne-encephalitis",
    vaccine: "Kleszczowe zapalenie mózgu (KZM)",
    product: "FSME-IMMUN / Encepur",
    version: "0.1.0",
    checkedAt: "2026-11-29",
    status: "draft_requires_pharmacist_review",
    indicationSummary: "Profilaktyczne szczepienie inaktywowaną szczepionką przeciw KZM. Rozważ je u osób mieszkających, pracujących lub wypoczywających na terenach ryzyka, zwłaszcza przy częstym kontakcie z naturą. Schemat i dawki przypominające różnią się między FSME-IMMUN i Encepur — nie wolno przenosić terminów z jednego produktu na drugi.",
    questions: [
      ...commonQuestions,
      {
        id: "tbe-exposure",
        text: "Czy często przebywa Pani/Pan w lesie, na łąkach, działce lub w innych miejscach, gdzie może dojść do ukąszenia przez kleszcza?",
        purpose: "Ustal częstość i charakter ekspozycji: praca w terenie, rekreacja, miejsce zamieszkania i planowane podróże. Szczepienie jest profilaktyką przed ekspozycją, a nie leczeniem po ukąszeniu.",
      },
      {
        id: "tbe-acute-illness",
        text: "Czy obecnie występuje umiarkowana lub ostra choroba albo pacjent jest w trakcie leczenia ostrej infekcji?",
        purpose: "Dla FSME-IMMUN szczepienie należy przełożyć w przypadku umiarkowanej lub ostrej choroby, z gorączką lub bez. Dla Encepur sprawdź zapis ChPL dotyczący ostrej fazy choroby i okresu po wyleczeniu.",
      },
      {
        id: "tbe-age",
        text: "Czy pacjent ma co najmniej 12 lat?",
        purpose: "Encepur Adults jest przeznaczony od 12. roku życia, a FSME-IMMUN 0,5 ml od 16. roku życia. Dla młodszych osób istnieją odrębne preparaty pediatryczne i osobna ścieżka.",
      },
      {
        id: "tbe-product",
        text: "Czy wiadomo, którym preparatem rozpoczęto lub planuje się szczepienie: FSME-IMMUN czy Encepur?",
        purpose: "Ustal dokładną nazwę i wariant preparatu. Preferuj kontynuację tym samym produktem; ewentualna zamiana wymaga indywidualnej weryfikacji, szczególnie w schemacie przyspieszonym.",
      },
      {
        id: "tbe-fsme-product",
        text: "Czy wybranym preparatem jest FSME-IMMUN 0,5 ml dla dorosłych?",
        purpose: "FSME-IMMUN 0,5 ml jest przeznaczony od 16. roku życia. Encepur Adults ma wskazanie od 12. roku życia. Sprawdź dokładną nazwę na opakowaniu i ChPL.",
      },
      {
        id: "tbe-age-16",
        text: "Czy pacjent ma ukończone 16 lat?",
        purpose: "To granica wieku dla FSME-IMMUN 0,5 ml dla dorosłych. Encepur Adults jest wskazany od 12 lat; dla młodszych dzieci stosuje się odrębne preparaty pediatryczne.",
      },
      {
        id: "tbe-dose-history",
        text: "Czy pacjent otrzymał już co najmniej jedną dawkę szczepionki przeciw KZM?",
        purpose: "Jeśli tak, dopytaj o daty wszystkich dawek, nazwę preparatu, schemat (klasyczny/szybki) i ewentualne dawki przypominające. Nie rozpoczynaj automatycznie cyklu od początku.",
      },
      {
        id: "tbe-dose-records",
        text: "Czy ma Pani/Pan dokumentację potwierdzającą nazwy i daty wszystkich dawek przeciw KZM?",
        purpose: "Historia szczepień jest kluczowa: schemat FSME-IMMUN różni się od Encepur, a dawki przypominające zależą także od wieku i schematu podstawowego. Brak dokumentacji wymaga weryfikacji.",
      },
      {
        id: "tbe-severe-egg-allergy",
        text: "Czy po spożyciu jaj lub kontakcie z białkami kurzymi wystąpiła kiedykolwiek ciężka reakcja, np. anafilaksja?",
        purpose: "Ciężka nadwrażliwość na białka jaja/kurze ma znaczenie dla obu preparatów, ale zwykła alergia na jajo lub dodatni test nie oznaczają automatycznie takiego samego ryzyka. Sprawdź ChPL wybranego produktu.",
      },
      {
        id: "tbe-neurological-history",
        text: "Czy występowała u Pani/Pana ciężka choroba neurologiczna, drgawki lub istotne następstwa neurologiczne?",
        purpose: "To nie jest automatyczne przeciwwskazanie. ChPL Encepur zaleca szczególną uwagę przy ciężkich chorobach neurologicznych w wywiadzie; ustal rozpoznanie, stabilność i konsultację, jeśli potrzebna.",
      },
      {
        id: "tbe-immunosuppression",
        text: "Czy występuje niedobór odporności albo leczenie immunosupresyjne?",
        purpose: "Szczepionki są inaktywowane, więc immunosupresja nie oznacza automatycznie zakazu szczepienia. Może jednak osłabiać odpowiedź; sposób i termin szczepienia wymagają indywidualnej oceny.",
      },
      {
        id: "tbe-pregnancy",
        text: "Czy pacjentka jest w ciąży lub karmi piersią?",
        purpose: "Nie jest to automatycznie przeciwwskazanie bezwzględne. Szczepienie w ciąży należy rozważyć tylko wtedy, gdy ryzyko zakażenia jest szczególnie istotne; sprawdź ChPL i konsultację.",
      },
      {
        id: "tbe-near-exposure",
        text: "Czy planowana jest ekspozycja na kleszcze w najbliższych tygodniach, zanim będzie możliwe uzyskanie odpowiedzi po szczepieniu?",
        purpose: "Szczepienie nie daje natychmiastowej ochrony. Omów realny termin ekspozycji, możliwy schemat konkretnego produktu i dodatkowe metody ochrony przed kleszczami.",
      },
    ],
    rules: [
      ...commonRules,
      {
        id: "tbe-under-12",
        when: [{ questionId: "tbe-age", answer: "no" }],
        outcome: "verify_eligibility",
        explanation: "Pacjent ma mniej niż 12 lat. Nie stosuj preparatu dla dorosłych; potrzebna jest osobna ścieżka pediatryczna z doborem odpowiedniego produktu i dawki.",
        source: "ChPL Encepur Adults, punkt 4.1/4.4; ChPL FSME-IMMUN 0,5 ml, punkt 4.1",
      },
      {
        id: "tbe-acute-illness",
        when: [{ questionId: "tbe-acute-illness", answer: "yes" }],
        outcome: "defer_and_reassess",
        explanation: "Odrocz szczepienie do czasu ustąpienia ostrej choroby i ponownie oceń pacjenta. Dla Encepur Adults ChPL wskazuje także okres co najmniej 2 tygodni po wyleczeniu; potwierdź dokładne brzmienie aktualnej ChPL.",
        source: "FSME-IMMUN ChPL, punkt 4.3; Encepur Adults ChPL, punkt 4.3",
      },
      {
        id: "tbe-bleeding-risk",
        when: [{ questionId: "bleeding-risk", answer: "yes" }],
        outcome: "medical_review",
        explanation: "Zaburzenia krzepnięcia lub leczenie przeciwkrzepliwe wymagają oceny ryzyka krwawienia i drogi podania. ChPL dopuszcza podanie podskórne w określonych sytuacjach, ale nie jest to automatyczna decyzja do podjęcia bez oceny.",
        source: "FSME-IMMUN ChPL, punkt 4.4; Encepur Adults ChPL, punkt 4.2/4.4",
      },
      {
        id: "tbe-fsme-under-16",
        when: [{ questionId: "tbe-age", answer: "yes" }, { questionId: "tbe-age-16", answer: "no" }, { questionId: "tbe-fsme-product", answer: "yes" }],
        outcome: "verify_eligibility",
        explanation: "Pacjent ma 12–15 lat, a wybrano FSME-IMMUN 0,5 ml dla dorosłych. Ten wariant jest wskazany od 16. roku życia; zweryfikuj właściwy preparat pediatryczny lub Encepur Adults zgodnie z ChPL.",
        source: "FSME-IMMUN 0,5 ml ChPL, punkt 4.1; Encepur Adults ChPL, punkt 4.1",
      },
      {
        id: "tbe-severe-egg-allergy",
        when: [{ questionId: "tbe-severe-egg-allergy", answer: "yes" }],
        outcome: "medical_review",
        explanation: "Wywiad wskazuje na możliwą ciężką nadwrażliwość na białka jaja/kurze. Nie podawaj szczepionki w standardowej ścieżce aptecznej; zweryfikuj ChPL konkretnego preparatu i skieruj do oceny specjalistycznej.",
        source: "FSME-IMMUN ChPL, punkty 4.3–4.4; Encepur Adults ChPL, punkty 4.3–4.4",
      },
      {
        id: "tbe-neurological-history",
        when: [{ questionId: "tbe-neurological-history", answer: "yes" }],
        outcome: "medical_review",
        explanation: "Ciężka choroba neurologiczna w wywiadzie wymaga indywidualnej oceny korzyści i ryzyka. Nie traktuj każdej choroby neurologicznej jako bezwzględnego przeciwwskazania.",
        source: "Encepur Adults ChPL, punkt 4.4",
      },
      {
        id: "tbe-immunosuppression",
        when: [{ questionId: "tbe-immunosuppression", answer: "yes" }],
        outcome: "medical_review",
        explanation: "Niedobór odporności lub immunosupresja może osłabić odpowiedź poszczepienną. Ustal leczenie, stopień immunosupresji i potrzebę oceny odpowiedzi immunologicznej; nie jest to automatyczny zakaz dla szczepionki inaktywowanej.",
        source: "FSME-IMMUN ChPL, punkt 4.2/4.4; Encepur Adults ChPL, punkt 4.4",
      },
      {
        id: "tbe-pregnancy",
        when: [{ questionId: "tbe-pregnancy", answer: "yes" }],
        outcome: "medical_review",
        explanation: "W ciąży szczepienie należy rozważyć wyłącznie przy istotnym ryzyku zakażenia i po indywidualnej ocenie korzyści oraz ryzyka. Nie oznaczaj ciąży jako automatycznego bezwzględnego przeciwwskazania.",
        source: "Szczepienia.Info — KZM; aktualna ChPL konkretnego preparatu",
      },
      {
        id: "tbe-product-unknown",
        when: [{ questionId: "tbe-product", answer: "no" }],
        outcome: "verify_eligibility",
        explanation: "Nie ustalono preparatu. Nie można bezpiecznie wyliczyć terminów dawek ani przypominania bez nazwy produktu i historii szczepień.",
        source: "FSME-IMMUN ChPL, punkt 4.2; Encepur Adults ChPL, punkt 4.2",
      },
      {
        id: "tbe-prior-doses-unknown",
        when: [{ questionId: "tbe-dose-history", answer: "yes" }, { questionId: "tbe-dose-records", answer: "no" }],
        outcome: "verify_eligibility",
        explanation: "Pacjent pamięta wcześniejsze szczepienie, ale nie ma potwierdzonych dat i nazw preparatu. Uzupełnij dokumentację przed ustaleniem kolejnej dawki.",
        source: "ChPL FSME-IMMUN i Encepur Adults, punkt 4.2",
      },
      {
        id: "tbe-no-exposure",
        when: [{ questionId: "tbe-exposure", answer: "no" }],
        outcome: "verify_eligibility",
        explanation: "Nie ustalono istotnej ekspozycji na kleszcze. Omów indywidualne ryzyko, miejsce zamieszkania i podróże; szczepienie jest profilaktyką zależną od ryzyka ekspozycji.",
        source: "Encepur Adults ChPL, punkt 4.1; Szczepienia.Info — KZM",
      },
    ],
    alwaysVerify: [
      "Wybierz dokładny produkt: FSME-IMMUN 0,5 ml (od 16 lat) albo Encepur Adults (od 12 lat). Preparaty pediatryczne mają odrębne dawki i wskazania.",
      "FSME-IMMUN: dawka 2 po 1–3 miesiącach (przyspieszona po 14 dniach), dawka 3 po 5–12 miesiącach od dawki 2; pierwsza dawka przypominająca po 3 latach, następnie co 5 lat u osób <60 lat; u osób ≥60 lat dawki przypominające co 3 lata.",
      "Encepur Adults: schemat klasyczny 0, 14 dni–3 miesiące, następnie 9–12 miesięcy po dawce 2; schemat szybki 0, 7 i 21 dni. Dawka przypominająca: po 3 latach w schemacie klasycznym albo po 12–18 miesiącach w szybkim; kolejne odstępy zależą od wieku (<50 lat: 5 lat; >49 lat: 3 lata).",
      "Nie mieszaj schematów FSME-IMMUN i Encepur. Preferuj ten sam produkt w całym cyklu; wyjątkowa zamiana wymaga sprawdzenia zaleceń i dokumentacji.",
      "Przy przerwanym cyklu FSME-IMMUN po co najmniej dwóch dawkach ChPL dopuszcza kontynuację pojedynczą dawką uzupełniającą; dla Encepur sprawdź aktualną ChPL i nie wyliczaj automatycznie.",
      "Ciężka nadwrażliwość na składniki lub ciężka reakcja na białka jaja/kurze wymaga szczególnej oceny. Łagodna alergia na jajo nie jest automatycznie przeciwwskazaniem do FSME-IMMUN.",
      "Zaburzenia krzepnięcia i leki przeciwkrzepliwe: standardowo droga domięśniowa; podanie podskórne może być dopuszczone w określonych sytuacjach zgodnie z ChPL. Wymaga oceny ryzyka krwawienia i procedury.",
      "Immunosupresja może zmniejszać odpowiedź immunologiczną, ale szczepionki KZM są inaktywowane — nie przenoś przeciwwskazań dla szczepionek żywych.",
      "Ciąża i ciężkie choroby neurologiczne wymagają indywidualnej oceny korzyści i ryzyka; nie są uniwersalnymi przeciwwskazaniami bezwzględnymi.",
      "Szczepionka KZM nie chroni przed boreliozą ani innymi chorobami przenoszonymi przez kleszcze i nie jest profilaktyką poekspozycyjną po ukąszeniu.",
      "Przed podaniem sprawdź aktualną polską ChPL, stan zdrowia, temperaturę, wcześniejsze odczyny, zgodę, serię, termin ważności, łańcuch chłodniczy i zakres uprawnień punktu.",
    ],
    learningPoints: [
      "KZM jest chorobą wirusową przenoszoną głównie przez zakażone kleszcze. Szczepienie chroni przed KZM, ale nie przed boreliozą.",
      "U części chorych przebieg jest dwufazowy: początkowo objawy grypopodobne, a po okresie poprawy może wystąpić neuroinfekcja obejmująca opony mózgowo-rdzeniowe, mózg, móżdżek lub rdzeń.",
      "Powikłania mogą obejmować zaburzenia pamięci i koncentracji, przewlekłe bóle głowy, zaburzenia równowagi, niedowłady i inne długotrwałe następstwa neurologiczne.",
      "Szczepionki FSME-IMMUN i Encepur są szczepionkami inaktywowanymi. Nie leczą KZM i nie zapewniają natychmiastowej ochrony po pierwszej dawce.",
      "Trzy dawki tworzą cykl podstawowy, ale terminy dawki 3 i dawek przypominających zależą od produktu oraz schematu (klasyczny lub szybki).",
      "Najczęstsze odczyny to ból i zaczerwienienie w miejscu wkłucia, ból głowy, zmęczenie, bóle mięśni i stawów oraz czasem gorączka; zwykle są przemijające.",
      "Ochrona przed kleszczami nadal jest potrzebna: repelenty, odzież zakrywająca skórę, oglądanie ciała po powrocie i szybkie usunięcie kleszcza.",
      "Szczepienie po ukąszeniu nie zapobiega zakażeniu z tego ukąszenia. Po ekspozycji należy postępować zgodnie z zaleceniami dotyczącymi obserwacji i diagnostyki, a szczepienie traktować jako przyszłą profilaktykę.",
    ],
    sources: [
      { label: "Rejestr Produktów Leczniczych — FSME-IMMUN 0,5 ml, aktualna ChPL", url: "https://receptomat.pl/wp-content/uploads/2026/05/FSME-IMMUN-05-ml-szczepionka-charakterystyka-produktu-chpl.pdf", sections: ["4.1", "4.2", "4.3", "4.4", "4.8"] },
      { label: "Encepur Adults — Charakterystyka Produktu Leczniczego", url: "https://leki.pl/chpl/e/encepur-adults-chpl.pdf", sections: ["4.1", "4.2", "4.3", "4.4", "4.8"] },
      { label: "NIZP PZH — Szczepienia.Info: schematy szczepienia przeciw KZM", url: "https://szczepienia.pzh.gov.pl/faq/kto-i-kiedy-powinien-zostac-zaszczepiony-przeciw-kleszczowemu-zapaleniu-mozgu/", sections: ["schemat podstawowy", "dawki przypominające"] },
      { label: "WSSE Kraków — Szczepienia przeciw KZM", url: "https://www.gov.pl/web/wsse-krakow/szczepienia-przeciw-kleszczowemu-zapaleniu-mozgu-kzm2", sections: ["ryzyko ekspozycji", "profilaktyka"] },
      { label: "NIZP PZH — możliwość wymiennego stosowania FSME-IMMUN i Encepur", url: "https://szczepienia.pzh.gov.pl/faq/czy-mozna-wymiennie-stosowac-szczepionki-przeciw-kleszczowemu-zapaleniu-mozgu-roznych-producentow/", sections: ["zamiana preparatów", "schemat przyspieszony"] },
    ],
  },


];

export type AlgorithmEvaluation = {
  outcome: AlgorithmOutcome;
  explanation: string;
  matchedRuleIds: string[];
  unansweredRequiredQuestions: string[];
};

/**
 * Prosty, deterministyczny evaluator dla trybu szkoleniowego.
 * Priorytet: przeciwwskazanie > konsultacja > odroczenie > weryfikacja > kompletność.
 * Nie zwraca automatycznej decyzji "podaj szczepionkę".
 */
export function evaluateAlgorithm(
  algorithm: QualificationAlgorithm,
  answers: Record<string, ScreeningAnswer>,
): AlgorithmEvaluation {
  const visibleQuestions = algorithm.questions.filter((question) => {
    if (!question.showWhen) return true;
    return answers[question.showWhen.questionId] === question.showWhen.answer;
  });

  const unansweredRequiredQuestions = visibleQuestions
    .filter((question) => question.required !== false && (!answers[question.id] || answers[question.id] === "unknown"))
    .map((question) => question.id);

  const matchedRules = algorithm.rules.filter((rule) =>
    rule.when.every((condition) => answers[condition.questionId] === condition.answer),
  );

  const priority: AlgorithmOutcome[] = [
    "do_not_vaccinate",
    "medical_review",
    "defer_and_reassess",
    "verify_eligibility",
  ];

  for (const outcome of priority) {
    const matches = matchedRules.filter((rule) => rule.outcome === outcome);
    if (matches.length > 0) {
      return {
        outcome,
        explanation: matches.map((rule) => rule.explanation).join(" "),
        matchedRuleIds: matches.map((rule) => rule.id),
        unansweredRequiredQuestions,
      };
    }
  }

  if (unansweredRequiredQuestions.length > 0) {
    return {
      outcome: "verify_eligibility",
      explanation: "Nie wszystkie wymagane informacje zostały zebrane. Uzupełnij wywiad; odpowiedź NIE WIEM nie jest równoznaczna z odpowiedzią NIE.",
      matchedRuleIds: [],
      unansweredRequiredQuestions,
    };
  }

  return {
    outcome: "proceed_to_full_assessment",
    explanation: "Nie wykryto przesłanki uruchamiającej regułę blokującą w tym ograniczonym algorytmie. To nie jest ostateczna kwalifikacja ani zgoda na podanie — wykonaj pełną ocenę, sprawdź aktualną ChPL i uprawnienia.",
    matchedRuleIds: [],
    unansweredRequiredQuestions: [],
  };
}
