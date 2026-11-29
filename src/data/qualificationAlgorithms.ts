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
