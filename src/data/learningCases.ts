export type LearningCaseOption = {
  label: string;
  feedback: string;
};

export type LearningCaseSource = {\n  label: string;\n  url: string;\n};\n\nexport type LearningCase = {\n  sources?: LearningCaseSource[];
  id: string;
  title: string;
  competency: string;
  estimatedMinutes: number;
  brief: string;
  task: string;
  options: LearningCaseOption[];
  correctOption: number;
  explanation: string;
  takeaway: string;
  boundary: string;
};

/**
 * Cases teach source literacy and professional reasoning.
 * They intentionally avoid making product-specific clinical recommendations.
 */
export const learningCases: LearningCase[] = [
  {
    id: "missing-vaccination-record",
    title: "Brak wpisu w dokumentacji",
    competency: "Ocena wiarygodności danych",
    estimatedMinutes: 3,
    brief: "Pacjent deklaruje, że kilka lat temu otrzymał szczepienie, ale nie pamięta nazwy preparatu ani daty. W dokumentach dostępnych podczas ćwiczenia nie ma potwierdzającego wpisu.",
    task: "Który opis najlepiej oddaje aktualny stan wiedzy?",
    options: [
      { label: "Pacjent na pewno nie był szczepiony, ponieważ nie ma wpisu.", feedback: "Brak wpisu w dostępnych dokumentach nie dowodzi, że zdarzenie nie miało miejsca." },
      { label: "Szczepienie jest potwierdzone, bo pacjent je pamięta.", feedback: "Relacja pacjenta jest ważną informacją, ale nie zastępuje potwierdzenia szczegółów wymaganych do oceny konkretnego schematu." },
      { label: "Pacjent zgłasza wcześniejsze szczepienie, ale preparat i data pozostają niepotwierdzone.", feedback: "To rozdziela deklarację pacjenta od informacji potwierdzonej dokumentacją i zachowuje widoczną niepewność." },
    ],
    correctOption: 2,
    explanation: "Zapis powinien zachować źródło informacji. Deklaracja pacjenta może być prawdziwa, ale bez szczegółów nie należy dopisywać nazwy preparatu, daty ani numeru dawki. Następny krok zależy od wymagań właściwego produktu i schematu.",
    takeaway: "Nie zamieniaj braku dokumentu w dowód braku szczepienia ani deklaracji w potwierdzony wpis.",
    boundary: "To ćwiczenie dokumentowania niepewności. Nie określa, czy ani kiedy należy podać konkretny produkt.",
  },
  {
    id: "product-monograph-mismatch",
    title: "ChPL niewłaściwego produktu",
    competency: "Krytyczna praca ze źródłami",
    estimatedMinutes: 3,
    brief: "W notatce szkoleniowej znaleziono fragment ChPL szczepionki z tej samej grupy co analizowany preparat. Nazwa handlowa i wariant produktu są jednak inne.",
    task: "Jak postąpić przed wykorzystaniem tej informacji?",
    options: [
      { label: "Przenieść zapis, ponieważ preparaty należą do tej samej grupy.", feedback: "Podobieństwo grupy nie potwierdza identyczności wskazań, schematu ani ostrzeżeń." },
      { label: "Odnaleźć aktualną ChPL dokładnie analizowanego produktu i porównać właściwe sekcje.", feedback: "Najpierw potwierdź tożsamość produktu, wersję dokumentu i kontekst zapisu." },
      { label: "Pominąć ChPL i oprzeć się na streszczeniu z nieznanego źródła.", feedback: "Streszczenie bez identyfikowalnego źródła nie pozwala zweryfikować treści." },
    ],
    correctOption: 1,
    explanation: "Źródło musi odpowiadać produktowi, którego dotyczy analiza. Weryfikuj nazwę, wariant, datę lub wersję dokumentu oraz pełny kontekst właściwej sekcji. Nie uogólniaj zapisu z innego preparatu.",
    takeaway: "Zgodność grupy szczepionek nie oznacza zgodności dokumentacji produktu.",
    boundary: "Przypadek uczy weryfikacji źródła; nie przytacza ani nie rozstrzyga żadnej reguły klinicznej.",
  },
  {
    id: "conflicting-information",
    title: "Sprzeczne informacje",
    competency: "Rozpoznawanie sprzeczności",
    estimatedMinutes: 3,
    brief: "Pacjent podaje jedną datę wcześniejszego szczepienia, a przedstawiony dokument zawiera inną. Nie wiadomo, czy dokument dotyczy tego samego preparatu ani czy data została poprawnie odczytana.",
    task: "Co powinno znaleźć się w podsumowaniu przed wyciągnięciem wniosku?",
    options: [
      { label: "Wybrać datę podaną przez pacjenta, bo zna własną historię.", feedback: "Nie ma podstaw, aby automatycznie uznać jedno źródło za rozstrzygające." },
      { label: "Wybrać datę z dokumentu, bo dokument zawsze ma pierwszeństwo.", feedback: "Najpierw trzeba potwierdzić, czego dotyczy dokument i czy został poprawnie odczytany." },
      { label: "Opisać obie informacje, wskazać ich źródła i zaplanować weryfikację rozbieżności.", feedback: "To zachowuje ślad audytowy i nie tworzy pozornej pewności." },
    ],
    correctOption: 2,
    explanation: "Sprzeczności nie należy rozstrzygać intuicyjnie. Zapisz, kto lub jaki dokument podał daną informację, czego brakuje do identyfikacji zdarzenia i co trzeba zweryfikować przed wykorzystaniem danych.",
    takeaway: "Nie ukrywaj rozbieżności — pokaż ją i ustal, jak ją wyjaśnić.",
    boundary: "Ćwiczenie dotyczy jakości danych, a nie zasad ustalania schematu szczepienia.",
  },
  {
    id: "uncertain-clinical-rule",
    title: "Niepewna reguła kliniczna",
    competency: "Granice kompetencji i eskalacja",
    estimatedMinutes: 3,
    brief: "Podczas analizy przypadku pojawia się pytanie o szczególny stan pacjenta i możliwość zastosowania konkretnego preparatu. Dostępna notatka jest nieaktualna, a zespół nie potrafi wskazać aktualnego źródła.",
    task: "Jaki jest najbardziej rzetelny sposób postępowania edukacyjnego?",
    options: [
      { label: "Zastosować zapamiętaną regułę, nawet jeśli nie wiadomo, z jakiego produktu pochodzi.", feedback: "Pamięć i reguła z nieustalonego źródła nie wystarczają do rozstrzygnięcia konkretnego przypadku." },
      { label: "Oznaczyć kwestię jako nierozstrzygniętą, znaleźć aktualne źródło właściwe dla produktu i eskalować zgodnie z procedurą.", feedback: "To jawnie pokazuje granicę wiedzy i wskazuje ścieżkę weryfikacji zamiast zgadywania." },
      { label: "Usunąć pytanie z dokumentacji, aby nie blokowało podsumowania.", feedback: "Pominięcie niepewności może stworzyć fałszywy obraz kompletności oceny." },
    ],
    correctOption: 1,
    explanation: "Jeżeli nie można potwierdzić reguły w aktualnym źródle właściwym dla produktu, nie należy przedstawiać jej jako pewnej. W praktyce trzeba postępować zgodnie z zakresem uprawnień, procedurami placówki i właściwą ścieżką konsultacji.",
    takeaway: "Umiejętność rozpoznania granicy własnej wiedzy jest elementem bezpieczeństwa zawodowego.",
    boundary: "To scenariusz kompetencyjny. Nie zastępuje konsultacji, ChPL ani procedur obowiązujących w placówce.",
  },
  {
    id: "reported-severe-reaction",
    title: "Ciężka reakcja po wcześniejszym szczepieniu",
    competency: "Bezpieczeństwo i konsultacja",
    estimatedMinutes: 4,
    brief: "Pacjent mówi, że po wcześniejszym szczepieniu wystąpiła u niego ciężka reakcja. Nie ma przy sobie dokumentacji. Nie potrafi dokładnie podać nazwy preparatu ani opisać całego przebiegu zdarzenia.",
    task: "Jaki powinien być następny krok farmaceuty w tej sytuacji?",
    options: [
      { label: "Kontynuować kwalifikację, ponieważ brak dokumentacji oznacza, że reakcji nie można potwierdzić.", feedback: "Brak dokumentu nie unieważnia zgłoszenia pacjenta i nie jest podstawą do automatycznego uznania sytuacji za bezpieczną." },
      { label: "Samodzielnie uznać, że pacjent ma trwałe przeciwwskazanie do wszystkich szczepionek.", feedback: "Nie można rozpoznać przyczyny ani zakresu przeciwwskazania na podstawie krótkiej, niezweryfikowanej relacji." },
      { label: "Nie rozstrzygać kwalifikacji automatycznie; zebrać opis zdarzenia i skierować pacjenta do konsultacji lekarskiej.", feedback: "To zachowuje bezpieczeństwo: zgłoszona ciężka reakcja wymaga wyjaśnienia, a nie zgadywania ani automatycznej decyzji aptecznej." },
    ],
    correctOption: 2,
    explanation: "Ustal, o jaki produkt mogło chodzić, jakie objawy wystąpiły, kiedy się zaczęły, jak długo trwały i czy potrzebne było leczenie. Zapisz, że są to informacje zgłoszone przez pacjenta, a nie potwierdzone dokumentacją. Przy zgłoszonej ciężkiej reakcji nie podejmuj samodzielnie automatycznej decyzji o kwalifikacji — potrzebna jest konsultacja lekarska.",
    takeaway: "Ciężka reakcja po wcześniejszej dawce oznacza: zatrzymaj automatyczne rozstrzygnięcie, zbierz szczegóły i skieruj do konsultacji lekarskiej.",
    boundary: "Ćwiczenie nie diagnozuje anafilaksji ani nie ustala trwałego przeciwwskazania. Ocenę należy oprzeć na dokumentacji, aktualnej ChPL właściwego produktu i konsultacji lekarskiej.",
  },
];
