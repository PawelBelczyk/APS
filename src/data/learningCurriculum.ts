export type LearningLesson = {
  title: string;
  explanation: string;
  keyPoints: string[];
};

export type LearningKnowledgeCheck = {
  question: string;
  options: string[];
  correctOption: number;
  explanation: string;
};

export type LearningTrack = {
  id: string;
  title: string;
  purpose: string;
  objectives: string[];
  lessons: LearningLesson[];
  knowledgeCheck: LearningKnowledgeCheck;
  practice: string;
  evidenceBoundary: string;
};

/**
 * Educational curriculum for the simulator.
 * Lessons teach professional reasoning and source literacy; they are not
 * clinical protocols, product monographs, or authorization to vaccinate.
 */
export const learningTracks: LearningTrack[] = [
  {
    id: "patient-interview",
    title: "Prowadzenie wywiadu",
    purpose: "Zbieranie informacji istotnych dla konkretnego pacjenta i szczepionki.",
    objectives: [
      "Dobierać pytania do celu wizyty zamiast odczytywać sztywną listę.",
      "Dopytywać o szczegóły odpowiedzi, które mogą zmieniać dalsze postępowanie.",
      "Odróżniać informację potwierdzoną, deklarację pacjenta i brak wiedzy.",
    ],
    lessons: [
      {
        title: "Wywiad zaczyna się od celu wizyty",
        explanation: "Najpierw ustal, jakiego szczepienia dotyczy rozmowa i co pacjent chce osiągnąć. Następnie zbieraj informacje, które mogą mieć znaczenie dla konkretnego produktu, schematu lub bezpieczeństwa. Pytania powinny wynikać z kontekstu, a nie z mechanicznego odczytywania całej listy.",
        keyPoints: [
          "Potwierdź cel wizyty i nazwę rozważanego preparatu, jeśli jest już znana.",
          "Zadawaj jedno zrozumiałe pytanie naraz.",
          "Dopytuj o szczegóły, gdy odpowiedź jest niejednoznaczna.",
        ],
      },
      {
        title: "Pytania otwarte i doprecyzowujące",
        explanation: "Pytania otwarte pomagają poznać historię własnymi słowami pacjenta. Pytania zamknięte są przydatne do potwierdzenia konkretnego faktu. Gdy pacjent mówi o alergii, reakcji lub wcześniejszym szczepieniu, nie dopowiadaj za niego szczegółów — ustal, co dokładnie się wydarzyło i skąd pochodzi informacja.",
        keyPoints: [
          "Unikaj pytań sugerujących oczekiwaną odpowiedź.",
          "Oddzielaj obserwację pacjenta od interpretacji zdarzenia.",
          "Podsumuj odpowiedź własnymi słowami i pozwól pacjentowi ją skorygować.",
        ],
      },
    ],
    knowledgeCheck: {
      question: "Pacjent mówi: „Po poprzednim szczepieniu źle się czułem”. Jaki jest najlepszy następny krok w rozmowie?",
      options: [
        "Uznać to automatycznie za ciężką reakcję.",
        "Dopytać o objawy, czas wystąpienia, przebieg, leczenie i źródło informacji.",
        "Pominąć tę informację, jeśli pacjent nie ma dokumentacji.",
      ],
      correctOption: 1,
      explanation: "Samo ogólne określenie „źle się czułem” nie opisuje rodzaju ani ciężkości zdarzenia. Trzeba zebrać szczegóły i zachować rozróżnienie między relacją pacjenta a dokumentacją.",
    },
    practice: "Podczas rozmowy wybieraj pytania, które rzeczywiście zmniejszają niepewność.",
    evidenceBoundary: "Odpowiedź pacjenta nie jest automatycznie dokumentacją medyczną.",
  },
  {
    id: "vaccination-history",
    title: "Historia szczepień",
    purpose: "Ocena kompletności historii i rozpoznawanie, kiedy potrzebne są dodatkowe dane.",
    objectives: [
      "Ustalać nazwę preparatu, datę i liczbę udokumentowanych dawek.",
      "Rozpoznawać, kiedy wpis nie pozwala potwierdzić produktu lub schematu.",
      "Nie traktować braku wpisu ani niepamięci jako dowodu, że szczepienia nie było.",
    ],
    lessons: [
      {
        title: "Co składa się na użyteczny wpis",
        explanation: "Do interpretacji historii szczepień potrzebne mogą być: nazwa produktu, data podania, dawka, numer kolejny w schemacie oraz wiarygodne źródło wpisu. Zakres wymaganych danych zależy od szczepionki i pytania, na które próbujesz odpowiedzieć. Ogólna informacja o szczepieniu przeciw danej chorobie nie zawsze wystarcza do ustalenia konkretnego produktu.",
        keyPoints: [
          "Nie utożsamiaj nazwy choroby z nazwą produktu.",
          "Sprawdź datę i kolejność dawek, gdy mają znaczenie dla schematu.",
          "Zapisz, których elementów nie udało się potwierdzić.",
        ],
      },
      {
        title: "Brak danych to nie negatywna historia",
        explanation: "Brak wpisu, niepamięć pacjenta i niejednoznaczny dokument to różne sytuacje, ale żadna z nich sama w sobie nie dowodzi, że szczepienia nie było. W edukacyjnym zapisie APS należy zachować niepewność i wskazać, jakiego potwierdzenia brakuje.",
        keyPoints: [
          "Nie zamieniaj wartości „nieznane” na „nie”.",
          "Nie uzupełniaj dat, dawek ani nazw preparatów na podstawie domysłu.",
          "Wyraźnie odróżniaj deklarację pacjenta od wpisu w dokumentacji.",
        ],
      },
    ],
    knowledgeCheck: {
      question: "Pacjent nie pamięta, czy otrzymał wcześniej szczepienie, a w dostępnej dokumentacji nie ma wpisu. Co można bezpiecznie stwierdzić?",
      options: [
        "Na pewno nigdy nie był szczepiony.",
        "Historia pozostaje niepotwierdzona i wymaga dalszej weryfikacji zgodnie z zasadami dla danego preparatu.",
        "Można samodzielnie dopisać brakującą dawkę.",
      ],
      correctOption: 1,
      explanation: "Brak wpisu i brak pamięci nie są dowodem braku wcześniejszego szczepienia. Nie wolno tworzyć fikcyjnej dokumentacji ani zakładać kompletnego schematu bez podstaw.",
    },
    practice: "Porównuj deklarację pacjenta z dostępnymi wpisami i zaznaczaj nierozstrzygnięte elementy.",
    evidenceBoundary: "Symulowana historia w aplikacji nie jest połączeniem z P1 ani e-Kartą Szczepień.",
  },
  {
    id: "safety-screening",
    title: "Bezpieczeństwo i czynniki ryzyka",
    purpose: "Rozpoznawanie informacji wymagających pogłębienia wywiadu lub konsultacji.",
    objectives: [
      "Uściślać charakter wcześniejszej reakcji po szczepieniu i alergii.",
      "Rozróżniać chorobę przewlekłą od konkretnego czynnika ryzyka istotnego dla produktu.",
      "Rozpoznawać brakujące dane i nie zamieniać odpowiedzi „nie wiem” na „nie”.",
    ],
    lessons: [
      {
        title: "Rozpoznaj, czego dotyczy informacja o bezpieczeństwie",
        explanation: "Hasła takie jak „alergia”, „osłabiona odporność” czy „reakcja po szczepieniu” są początkiem wywiadu, a nie kompletnym opisem klinicznym. Znaczenie informacji zależy od szczegółów, konkretnego produktu, dokumentacji i aktualnych zaleceń. Nie przypisuj pacjentowi rozpoznania na podstawie pojedynczego słowa.",
        keyPoints: [
          "Ustal substancję lub produkt, którego dotyczy zgłaszana reakcja.",
          "Zbierz opis zdarzenia, jego czas, ciężkość i dalszy przebieg.",
          "W razie niejasności zachowaj status nierozstrzygnięty.",
        ],
      },
      {
        title: "Niepewność i eskalacja",
        explanation: "Bezpieczny proces edukacyjny musi pokazywać, kiedy danych jest za mało, kiedy potrzebna jest konsultacja i kiedy należy odroczyć dalsze postępowanie do czasu wyjaśnienia sytuacji. Brak rozpoznanej przeszkody nie jest równoznaczny z potwierdzeniem możliwości wykonania świadczenia.",
        keyPoints: [
          "Oddziel brak przeciwwskazania od potwierdzenia wskazania i schematu.",
          "Nie próbuj rozstrzygać niejasnej ciężkiej reakcji wyłącznie automatycznym formularzem.",
          "Zapisuj powód konsultacji lub potrzebę uzupełnienia danych.",
        ],
      },
    ],
    knowledgeCheck: {
      question: "W profilu pacjenta widnieje informacja „alergia — szczegóły nieznane”. Jak należy ją traktować w ćwiczeniu?",
      options: [
        "Jako potwierdzony brak przeciwwskazań.",
        "Jako informację wymagającą doprecyzowania, bez automatycznego rozstrzygnięcia.",
        "Jako dowód uczulenia na wszystkie składniki szczepionek.",
      ],
      correctOption: 1,
      explanation: "Nieznany alergen i nieznany charakter reakcji nie pozwalają ani potwierdzić bezpieczeństwa, ani rozpoznać uczulenia na wszystkie produkty. Trzeba zachować niepewność i uzupełnić dane.",
    },
    practice: "Wskazuj, które informacje są ustalone, a które wymagają weryfikacji.",
    evidenceBoundary: "Moduł nie zastępuje indywidualnej oceny klinicznej ani aktualnej ChPL.",
  },
  {
    id: "product-knowledge",
    title: "Wiedza o preparatach",
    purpose: "Czytanie dokumentacji produktu i rozumienie różnic między preparatami.",
    objectives: [
      "Odnajdywać wskazania, dawkowanie, drogę podania i przeciwwskazania w ChPL.",
      "Sprawdzać wymagania właściwe dla konkretnego produktu, a nie tylko grupy szczepionek.",
      "Odróżniać informacje rejestracyjne od zaleceń i zasad organizacji świadczenia.",
    ],
    lessons: [
      {
        title: "Czytaj ChPL konkretnego produktu",
        explanation: "Charakterystyka Produktu Leczniczego opisuje warunki stosowania określonego produktu. Nie należy przenosić schematu, przeciwwskazania ani ostrzeżenia z innej szczepionki tylko dlatego, że należy do tej samej grupy. Zawsze upewnij się, że nazwa i wariant dokumentu odpowiadają analizowanemu preparatowi.",
        keyPoints: [
          "Sprawdź nazwę handlową, postać i wariant produktu.",
          "Zwróć uwagę na wersję i datę dokumentu.",
          "Nie uogólniaj zapisów jednej ChPL na całą grupę szczepionek.",
        ],
      },
      {
        title: "Nawiguj po sekcjach dokumentacji",
        explanation: "W pracy z ChPL najczęściej potrzebujesz odnaleźć wskazania, dawkowanie, przeciwwskazania, ostrzeżenia, interakcje, ciążę i laktację, działania niepożądane oraz skład. Numery sekcji pomagają szybko dotrzeć do właściwego zagadnienia, ale zawsze czytaj pełny kontekst zapisu i odnośniki.",
        keyPoints: [
          "Sekcja 4.1 opisuje wskazania, a 4.2 dawkowanie i sposób podawania.",
          "Sekcje 4.3–4.6 obejmują m.in. przeciwwskazania, ostrzeżenia, interakcje oraz ciążę i laktację.",
          "Sekcje 4.8 i 6.1 pomagają sprawdzić działania niepożądane i skład.",
        ],
      },
      {
        title: "Oddziel rejestrację od zaleceń",
        explanation: "ChPL, programy szczepień, zalecenia instytucji zdrowia publicznego i przepisy organizujące świadczenie odpowiadają na różne pytania. Mogą się uzupełniać, ale nie są tym samym źródłem. W notatce edukacyjnej wskaż, czy omawiasz zapis rejestracyjny, zalecenie eksperckie czy wymóg prawny.",
        keyPoints: [
          "Przypisuj każdą regułę do konkretnego źródła.",
          "Nie opisuj zalecenia jako dosłownego zapisu ChPL.",
          "Zapisuj rozbieżności zamiast ukrywać je w jednej uproszczonej regule.",
        ],
      },
    ],
    knowledgeCheck: {
      question: "Masz sprawdzić przeciwwskazania dla konkretnej szczepionki. Które podejście jest właściwe?",
      options: [
        "Skorzystać z ChPL dowolnego preparatu z tej samej grupy.",
        "Odnaleźć aktualną ChPL dokładnie tego produktu i przeczytać właściwe sekcje w kontekście.",
        "Oprzeć się wyłącznie na opisie innej aplikacji.",
      ],
      correctOption: 1,
      explanation: "Wymagania mogą różnić się między produktami tej samej grupy. Dokument musi dotyczyć właściwego preparatu i być aktualny.",
    },
    practice: "Przy każdej regule sprawdzaj, jakiego produktu i jakiego źródła dotyczy.",
    evidenceBoundary: "Treści produktowe wymagają bieżącej weryfikacji w aktualnej ChPL.",
  },
  {
    id: "clinical-reasoning",
    title: "Rozumowanie i uzasadnianie decyzji",
    purpose: "Łączenie zebranych danych w bezpieczny, przejrzysty tok rozumowania.",
    objectives: [
      "Wskazywać fakty, które wpłynęły na ocenę przypadku.",
      "Rozpoznawać sytuacje odroczenia, konsultacji i potrzeby uzupełnienia danych.",
      "Uzasadniać wnioski źródłem i wskazywać granice pewności.",
    ],
    lessons: [
      {
        title: "Od faktu do wniosku",
        explanation: "Dobre rozumowanie pokazuje kolejne ogniwa: jaki fakt zebrano, jak potwierdzono jego źródło, do jakiego produktu lub pytania się odnosi i jaki ma wpływ na dalsze postępowanie. Sam wynik bez uzasadnienia utrudnia wykrycie błędnego założenia.",
        keyPoints: [
          "Wskaż konkretne fakty, a nie ogólne wrażenie.",
          "Powiąż fakt z właściwym zapisem źródłowym.",
          "Oddziel to, co wiadomo, od interpretacji i wniosku.",
        ],
      },
      {
        title: "Priorytety i kilka jednoczesnych ustaleń",
        explanation: "W jednym przypadku może występować więcej niż jeden istotny czynnik. Nie należy ukrywać dodatkowych ustaleń tylko dlatego, że jeden z nich wyznacza najważniejszy następny krok. Jednocześnie brak wymaganej informacji musi pozostać widoczny i nie może zostać pominięty przez korzystny wynik innej reguły.",
        keyPoints: [
          "Zauważaj współwystępujące czynniki.",
          "Wyjaśniaj, który z nich ma pierwszeństwo i dlaczego.",
          "Nie pozwól, aby częściowa odpowiedź zamknęła nierozstrzygnięty wywiad.",
        ],
      },
    ],
    knowledgeCheck: {
      question: "Kilka reguł pasuje do przypadku, ale jedno wymagane pytanie pozostaje bez odpowiedzi. Co powinno pokazać dobre omówienie?",
      options: [
        "Wyłącznie najbardziej korzystny wynik.",
        "Rozpoznane ustalenia oraz informację, że brak odpowiedzi nadal wymaga weryfikacji.",
        "Usunąć wszystkie wcześniejsze ustalenia i rozpocząć od zera.",
      ],
      correctOption: 1,
      explanation: "Przejrzyste omówienie zachowuje już rozpoznane fakty, ale nie pozwala, by niekompletny wywiad został uznany za zakończony.",
    },
    practice: "Nie wybieraj wyłącznie wyniku — wyjaśnij, które ustalenia do niego prowadzą.",
    evidenceBoundary: "Wynik symulatora jest informacją edukacyjną, nie decyzją o podaniu szczepionki.",
  },
  {
    id: "integrated-visit",
    title: "Kompleksowa symulacja wizyty",
    purpose: "Ćwiczenie całego procesu od rozmowy do omówienia wniosków.",
    objectives: [
      "Prowadzić rozmowę bez pomijania istotnych informacji.",
      "Zauważać sprzeczności i luki w danych pacjenta.",
      "Podsumować ustalenia, niepewności i następny bezpieczny krok.",
    ],
    lessons: [
      {
        title: "Pracuj etapami, ale myśl o całym procesie",
        explanation: "Wizyta szkoleniowa łączy rozmowę, sprawdzenie dostępnych danych, analizę właściwego produktu, ocenę niepewności i przekazanie pacjentowi zrozumiałego podsumowania. Każdy etap powinien pozostawiać ślad w rozumowaniu, a nie tylko prowadzić do kliknięcia kolejnego przycisku.",
        keyPoints: [
          "Zacznij od celu i zebrania informacji.",
          "Sprawdź kompletność oraz wiarygodność danych.",
          "Zakończ jasnym podsumowaniem ustaleń i dalszego kroku.",
        ],
      },
      {
        title: "Omówienie po zakończeniu przypadku",
        explanation: "Po symulacji przeanalizuj nie tylko końcowy wybór, ale także pytania, które zadałeś, pominięte dane, źródła i uzasadnienie. Powtórka powinna koncentrować się na konkretnym błędzie lub luce, a nie wyłącznie na zdobyciu większej liczby punktów.",
        keyPoints: [
          "Nazwij najważniejszy błąd lub dobrze wykonany element.",
          "Sprawdź, czy wniosek wynikał z dostępnych informacji.",
          "Wróć do przypadku po zapoznaniu się z omówieniem.",
        ],
      },
    ],
    knowledgeCheck: {
      question: "Jaki jest najważniejszy cel omówienia po symulacji?",
      options: [
        "Zapamiętać wyłącznie końcową punktację.",
        "Zrozumieć tok rozumowania, źródła, pominięte dane i bezpieczny następny krok.",
        "Potwierdzić, że symulacja zastępuje szkolenie praktyczne.",
      ],
      correctOption: 1,
      explanation: "Punktacja jest pomocnicza. Wartość edukacyjna wynika z analizy procesu i rozumienia, dlaczego określone informacje zmieniły dalsze postępowanie.",
    },
    practice: "Przejdź cały przypadek samodzielnie, a następnie porównaj tok rozumowania z omówieniem.",
    evidenceBoundary: "Symulacja nie jest szkoleniem formalnym ani potwierdzeniem uprawnień zawodowych.",
  },,

  {
    id: "pharmacy-vaccination-scope",
    title: "Szczepienia w aptece — zakres 2026",
    purpose: "Poznaj katalog szczepień realizowanych w aptekach i odróżniaj usługę od refundacji preparatu.",
    objectives: [
      "Wskazać grupy szczepień wymienione w wykazie NFZ dla aptek w 2026 roku.",
      "Rozróżnić finansowanie kwalifikacji i podania od poziomu odpłatności samej szczepionki.",
      "Sprawdzać aktualny wykaz i podstawę prawną zamiast opierać się na nieaktualnych listach."
    ],
    lessons: [
      {
        title: "Co obejmuje katalog apteczny w 2026 roku",
        explanation: "Od 1 lutego 2026 r. wykaz szczepień ochronnych realizowanych w aptekach został rozszerzony. Zestawienie NFZ obejmuje szczepienia przeciw COVID-19, grypie, KZM, błonicy, tężcowi, krztuścowi, HPV, pneumokokom, półpaścowi, odrze-śwince-różyczce, poliomyelitis, WZW A i B, RSV, ospie wietrznej, durowi brzusznemu, meningokokom B i ACWY, a także żółtej gorączce. W wykazie znajdują się również preparaty skojarzone, dlatego nie należy utożsamiać pozycji wykazu z liczbą pojedynczych produktów.",
        keyPoints: [
          "Wykaz dotyczy osób dorosłych i szczepień realizowanych w aptekach spełniających warunki umowy z NFZ.",
          "Lista obejmuje zarówno szczepienia sezonowe, jak i szczepienia wymagające indywidualnej oceny wskazań.",
          "Zakres wykazu nie zastępuje sprawdzenia konkretnego preparatu, ChPL ani aktualnych zasad realizacji świadczenia."
        ]
      },
      {
        title: "Usługa farmaceuty a koszt preparatu",
        explanation: "W informacji NFZ z 5 lutego 2026 r. wskazano, że Fundusz finansuje kwalifikację i podanie szczepionki jako usługę farmaceuty. Odpłatność za sam preparat jest odrębną kwestią i zależy od produktu, wskazań oraz uprawnień pacjenta do refundacji. Nie wolno zatem wyciągać wniosku, że skoro usługa jest finansowana, każda szczepionka jest bezpłatna.",
        keyPoints: [
          "Oddziel koszt kwalifikacji i podania od ceny szczepionki.",
          "Sprawdź aktualne zasady refundacji dla konkretnego produktu i pacjenta.",
          "Nie przenoś poziomu odpłatności jednego preparatu na całą grupę szczepień."
        ]
      },
      {
        title: "Weryfikuj aktualny wykaz",
        explanation: "Katalog szczepień aptecznych wynika z dokumentów urzędowych i może się zmieniać. Informacja NFZ jest praktycznym zestawieniem, natomiast podstawę i szczegółowy zakres należy weryfikować w aktualnym obwieszczeniu Ministra Zdrowia oraz zarządzeniach NFZ. Przy rozbieżności pierwszeństwo ma aktualny dokument właściwy dla danego zagadnienia.",
        keyPoints: [
          "Sprawdź datę obowiązywania wykazu, a nie tylko datę publikacji artykułu.",
          "Odróżniaj zakres świadczenia od wskazań rejestracyjnych produktu.",
          "Zapisz źródło i datę weryfikacji informacji."
        ]
      }
    ],
    knowledgeCheck: {
      question: "NFZ finansuje kwalifikację i podanie szczepionki w aptece. Czy oznacza to, że każdy preparat jest bezpłatny dla pacjenta?",
      options: [
        "Tak, finansowanie usługi oznacza bezpłatny preparat.",
        "Nie. Koszt usługi i odpłatność za preparat to odrębne kwestie.",
        "Tak, jeśli szczepienie znajduje się w wykazie aptecznym."
      ],
      correctOption: 1,
      explanation: "NFZ rozdziela finansowanie usługi farmaceuty od odpłatności za produkt. Ta druga zależy od konkretnej szczepionki i zasad refundacji."
    },
    practice: "Przed rozmową z pacjentem sprawdź, czy szczepienie jest w aktualnym wykazie aptecznym, a następnie osobno zweryfikuj preparat i jego odpłatność.",
    evidenceBoundary: "Moduł opisuje zakres organizacyjny na podstawie wykazu 2026. Nie rozstrzyga wskazań, kwalifikacji klinicznej ani zasad refundacji konkretnego opakowania bez sprawdzenia aktualnych dokumentów."
  },
];
