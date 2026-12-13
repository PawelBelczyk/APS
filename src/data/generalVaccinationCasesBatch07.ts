import type { LearningCase } from "./learningCases";

const pzhHbv = "https://szczepienia.pzh.gov.pl/szczepionki/wzw-b/";
const pzhAdultGuide = "https://szczepienia.pzh.gov.pl/wp-content/uploads/2026/01/szczepienia_ochrona-zdrowia_wyd_3_-poprawiony.pdf";
const pzhInterruptedSeries = "https://szczepienia.pzh.gov.pl/vaccines-in-poland/vaccination-implementation/?strona=4";

/** Praktyczne przypadki WZW B i weryfikacji historii szczepień dorosłych. */
export const generalVaccinationCasesBatch07: LearningCase[] = [
  {
    id: "hbv-interrupted-series-years-later",
    title: "Minęło kilka lat od drugiej dawki WZW B",
    competency: "WZW B · przerwana seria",
    estimatedMinutes: 2,
    brief: "Pacjent rozpoczął szczepienie przeciw WZW B. Otrzymał dwie dawki, ale z powodu zmiany miejsca zamieszkania nie zgłosił się na trzecią. Od drugiej dawki minęły cztery lata. Pyta, czy musi zaczynać cykl od początku.",
    task: "Która odpowiedź jest prawidłowa?",
    options: [
      { label: "Należy rozpocząć cały cykl od nowa, ponieważ odstęp przekroczył rok.", feedback: "Nie. Długie opóźnienie samo w sobie nie oznacza konieczności powtarzania prawidłowo podanych dawek." },
      { label: "Nie rozpoczynać cyklu od początku; zweryfikować dokumentację i dokończyć brakującą dawkę zgodnie z zaleceniami.", feedback: "Prawidłowo. PZH wskazuje, że przerwanego schematu nie rozpoczyna się ponownie; należy podać kolejną dawkę, gdy tylko jest to możliwe." },
      { label: "Uznać, że dwie dawki zawsze zapewniają pełne uodpornienie dorosłego.", feedback: "Nie. Standardowy schemat podstawowy u dorosłych obejmuje trzy dawki." }
    ],
    correctOption: 1,
    explanation: "Standardowy schemat szczepienia przeciw WZW B u dorosłych to 0–1–6 miesięcy. Jeśli seria została przerwana, nie rozpoczyna się jej od nowa. Po sprawdzeniu dat i wiarygodności wcześniejszych dawek należy kontynuować schemat, zachowując wymagane odstępy minimalne i zalecenia właściwe dla preparatu.",
    takeaway: "Przerwana seria WZW B nie oznacza restartu — najpierw ustal, które dawki rzeczywiście podano, a następnie dokończ schemat.",
    boundary: "Pytanie dotyczy standardowego schematu u dorosłego. Pacjenci z niedoborami odporności, dializowani lub po przeszczepieniu mogą wymagać odrębnego schematu i monitorowania odpowiedzi.",
    sources: [
      { label: "PZH — Szczepionka przeciw WZW B: zasady szczepień dorosłych", url: pzhHbv },
      { label: "PZH — Postępowanie po przerwaniu schematu szczepienia", url: pzhInterruptedSeries }
    ]
  },
  {
    id: "hbv-different-manufacturer-continuation",
    title: "Kolejna dawka WZW B — dostępny jest inny producent",
    competency: "WZW B · kontynuacja schematu",
    estimatedMinutes: 2,
    brief: "Pacjent otrzymał pierwszą dawkę szczepionki przeciw WZW B. Na kolejną wizytę przychodzi z informacją, że poprzedni preparat nie jest obecnie dostępny, ale dostępna jest inna szczepionka przeciw WZW B od innego producenta.",
    task: "Jak postąpić?",
    options: [
      { label: "Nie wolno kontynuować cyklu innym preparatem; trzeba czekać na identyczną nazwę handlową.", feedback: "Nie. PZH wskazuje możliwość wymiennego stosowania szczepionek przeciw WZW B różnych producentów." },
      { label: "Można automatycznie zamienić każdą szczepionkę skojarzoną zawierającą antygen WZW B na dowolny preparat.", feedback: "Nie. Informacja o wymienności dotyczy szczepionek przeciw WZW B; nie należy rozszerzać jej automatycznie na wszystkie preparaty skojarzone i schematy." },
      { label: "Po sprawdzeniu dokumentacji i rodzaju szczepionki można kontynuować schemat innym preparatem przeciw WZW B zgodnie z zaleceniami.", feedback: "Prawidłowo. PZH dopuszcza wymienne stosowanie dostępnych szczepionek przeciw WZW B różnych producentów." }
    ],
    correctOption: 2,
    explanation: "PZH podaje, że w realizacji schematu szczepienia przeciw WZW B można wymiennie stosować produkty różnych producentów. Trzeba jednak potwierdzić, że chodzi o szczepionkę przeciw WZW B o odpowiednim przeznaczeniu, zweryfikować wcześniejsze dawki i zastosować właściwe zalecenia dla konkretnego produktu.",
    takeaway: "Nie odkładaj automatycznie szczepienia z powodu braku tej samej marki — dla szczepionek przeciw WZW B PZH dopuszcza wymienność produktów.",
    boundary: "Nie przenoś tej zasady bez weryfikacji na szczepionki skojarzone ani na inne choroby.",
    sources: [
      { label: "PZH — Szczepionka przeciw WZW B: wymienność preparatów", url: pzhHbv },
      { label: "PZH — Ogólne zasady stosowania szczepionek", url: "https://szczepienia.pzh.gov.pl/wszystko-o-szczepieniach/jakie-sa-ogolne-zasady-stosowania-szczepionek/" }
    ]
  },
  {
    id: "hbv-low-antihbs-healthy-adult",
    title: "Po latach anty-HBs jest poniżej 10 — czy trzeba szczepić ponownie?",
    competency: "WZW B · interpretacja anty-HBs",
    estimatedMinutes: 2,
    brief: "Zdrowy, immunokompetentny pacjent ma dokumentację pełnego, prawidłowo wykonanego cyklu szczepienia przeciw WZW B. Po wielu latach wykonał badanie i uzyskał anty-HBs poniżej 10 j.m./l. Pyta, czy powinien przyjąć dawkę przypominającą.",
    task: "Która odpowiedź jest zgodna z zaleceniami PZH?",
    options: [
      { label: "Każdy wynik poniżej 10 j.m./l oznacza utratę ochrony i konieczność dawki przypominającej.", feedback: "Nie. U zdrowych osób po pełnym cyklu poziom przeciwciał może z czasem spaść, mimo utrzymywania się pamięci immunologicznej." },
      { label: "U zdrowej osoby po pełnym cyklu nie zaleca się rutynowych badań anty-HBs ani dawek przypominających wyłącznie z powodu niskiego wyniku po latach.", feedback: "Prawidłowo. PZH wskazuje, że pełny cykl zapewnia długotrwałą ochronę i u zdrowych osób nie ma potrzeby rutynowej kontroli przeciwciał ani dawek przypominających." },
      { label: "Należy powtórzyć cały cykl co pięć lat, niezależnie od wyniku.", feedback: "Nie. PZH nie zaleca rutynowego powtarzania cyklu u zdrowych osób po prawidłowym szczepieniu podstawowym." }
    ],
    correctOption: 1,
    explanation: "Po pełnym cyklu szczepienia odporność u zdrowych osób jest długotrwała. Stężenie anty-HBs może z czasem spaść poniżej 10 j.m./l, ale samo to nie oznacza utraty ochrony ani wskazania do dawki przypominającej. Inne zasady dotyczą określonych grup ryzyka, m.in. osób z niedoborami odporności, cukrzycą, zaawansowaną chorobą nerek, dializowanych oraz pacjentów po przeszczepieniu.",
    takeaway: "Nie interpretuj pojedynczego niskiego anty-HBs w oderwaniu od historii szczepień i stanu pacjenta.",
    boundary: "To zalecenie dotyczy zdrowej osoby immunokompetentnej z udokumentowanym pełnym cyklem. Nie stosuj go automatycznie u pacjentów z grup ryzyka.",
    sources: [
      { label: "PZH — Szczepionka przeciw WZW B: zasady szczepień dorosłych", url: pzhHbv },
      { label: "PZH — Długotrwałość odporności po szczepieniu WZW B", url: "https://szczepienia.pzh.gov.pl/szczepionki/wzw-b/?strona=12" }
    ]
  },
  {
    id: "hbv-healthcare-worker-antihbs-timing",
    title: "Pracownik ochrony zdrowia — kiedy sprawdzić anty-HBs?",
    competency: "WZW B · odpowiedź poszczepienna",
    estimatedMinutes: 2,
    brief: "Pracownik ochrony zdrowia zakończył trzydawkowy cykl szczepienia przeciw WZW B. Pyta, kiedy oznaczyć anty-HBs, aby ocenić odpowiedź poszczepienną przed dalszą pracą z ryzykiem kontaktu z krwią.",
    task: "Który termin jest właściwy według przewodnika PZH dla pracowników ochrony zdrowia?",
    options: [
      { label: "Najwcześniej po 4 tygodniach od ostatniej dawki, optymalnie między 4. a 6. tygodniem.", feedback: "Prawidłowo. PZH zaleca oznaczenie anty-HBs nie wcześniej niż po 4 tygodniach, najlepiej w okresie 4–6 tygodni po zakończeniu cyklu." },
      { label: "Dopiero po 12 miesiącach, ponieważ wcześniejszy wynik jest niewiarygodny.", feedback: "Nie. Zalecany termin oceny odpowiedzi poszczepiennej w tej grupie jest znacznie wcześniejszy." },
      { label: "Badanie należy wykonać przed pierwszą dawką, a później nie ma ono znaczenia.", feedback: "Nie. W tym przypadku chodzi o ocenę odpowiedzi po zakończonym cyklu szczepienia." }
    ],
    correctOption: 0,
    explanation: "U osób z grup ryzyka zakażenia HBV, w tym pracowników ochrony zdrowia, PZH zaleca oznaczenie anty-HBs nie wcześniej niż 4 tygodnie po ostatniej dawce, najlepiej między 4. a 6. tygodniem. Wynik poniżej 10 j.m./l wymaga dalszego postępowania zgodnie z zaleceniami dla tej grupy i procedurą medycyny pracy; po braku odpowiedzi na drugi pełny cykl pacjenta uznaje się za non-respondera.",
    takeaway: "U pracownika ochrony zdrowia oceń anty-HBs 4–6 tygodni po ostatniej dawce, a wynik interpretuj według zaleceń dla grupy ryzyka.",
    boundary: "To nie jest zalecenie rutynowego badania każdej zdrowej osoby po szczepieniu. Dalsze postępowanie przy wyniku poniżej 10 j.m./l powinno być prowadzone zgodnie z procedurą medycyny pracy.",
    sources: [
      { label: "PZH — Przewodnik po szczepieniach dorosłych dla pracowników ochrony zdrowia", url: pzhAdultGuide },
      { label: "PZH — Szczepionka przeciw WZW B", url: pzhHbv }
    ]
  },
  {
    id: "hbv-foreign-vaccination-record",
    title: "Pacjent ma dokumentację szczepienia WZW B z zagranicy",
    competency: "Historia szczepień · dokumentacja zagraniczna",
    estimatedMinutes: 2,
    brief: "Pacjent przeprowadził się do Polski. Pokazuje dokumentację szczepień wykonaną za granicą, w której zapisano dwie dawki szczepionki przeciw WZW B, ale nazwy handlowe są inne niż preparaty znane farmaceucie.",
    task: "Co powinno być pierwszym krokiem?",
    options: [
      { label: "Odrzucić wszystkie dawki, ponieważ zostały podane poza Polską.", feedback: "Nie. Sam fakt wykonania szczepienia za granicą nie unieważnia dokumentacji." },
      { label: "Uznać każdą wpisaną dawkę za ważną bez sprawdzania dat, preparatu i schematu.", feedback: "Nie. Trzeba ocenić wiarygodność dokumentu i dane pozwalające ustalić, jaki produkt oraz kiedy podano." },
      { label: "Zweryfikować dokumentację, daty, rodzaj szczepionki i odstępy, a następnie ustalić dalsze postępowanie według zaleceń dla WZW B.", feedback: "Prawidłowo. Nazwa handlowa z innego kraju nie wystarcza do odrzucenia dawki ani do automatycznego uznania jej za prawidłową." }
    ],
    correctOption: 2,
    explanation: "W przypadku szczepień wykonanych poza Polską należy ocenić dostępne potwierdzenie: daty, nazwę lub skład preparatu, dawkę, drogę podania i odstępy. Dla WZW B PZH dopuszcza wymienne stosowanie szczepionek różnych producentów, ale nie zwalnia to z weryfikacji, czy dokument dotyczy właściwego preparatu i prawidłowo podanej dawki. Przy niejasnościach należy uzyskać dodatkowe potwierdzenie lub konsultację.",
    takeaway: "Nie odrzucaj i nie zaliczaj automatycznie dawek z zagranicy — najpierw zweryfikuj dokument i schemat.",
    boundary: "Pytanie nie ustanawia jednej reguły uznawania wszystkich zagranicznych szczepień. Wątpliwości co do preparatu, dawki lub odstępu wymagają dodatkowej weryfikacji.",
    sources: [
      { label: "PZH — Szczepionka przeciw WZW B: wymienność preparatów", url: pzhHbv },
      { label: "GIS — Dokumentacja szczepień ochronnych", url: "https://www.gov.pl/web/gis/dokumentacja-szczepien-ochronnych" }
    ]
  }
];
