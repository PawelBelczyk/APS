import type { LearningCase } from "./learningCases";

/** Partia 8: Arexvy, MenQuadfi i Vaxneuvance — szczegóły wskazań, ograniczeń i bezpieczeństwa z ChPL. */
export const productSmPCCasesBatch08: LearningCase[] = [
  {
    id: "chpl-arexvy-current-age-indication",
    title: "Arexvy — rejestracja a zalecenie szczepienia",
    competency: "RSV · wskazanie rejestracyjne i ocena ryzyka",
    estimatedMinutes: 2,
    brief: "Do apteki zgłasza się zdrowy 42-latek. Znalazł informację, że Arexvy jest zarejestrowana od 18. roku życia, i uznał, że szczepienie jest rutynowo zalecane każdej dorosłej osobie.",
    task: "Jak prawidłowo wyjaśnić różnicę między rejestracją a zaleceniami w Polsce?",
    options: [
      { label: "Rejestracja obejmuje dorosłych od 18 lat, ale PSO zaleca szczepienie dorosłym od 18 lat ze zwiększonym ryzykiem RSV; sam wiek rejestracyjny nie oznacza powszechnego zalecenia dla każdego.", feedback: "Prawidłowo. Wskazanie rejestracyjne i krajowe zalecenie szczepienia to dwie różne kwestie." },
      { label: "Każda osoba od 18 lat powinna otrzymać Arexvy, niezależnie od stanu zdrowia i ryzyka.", feedback: "PSO nie formułuje powszechnego zalecenia dla wszystkich zdrowych dorosłych." },
      { label: "Arexvy jest zarejestrowana wyłącznie od 60. roku życia, a młodsi dorośli nie mogą jej otrzymać.", feedback: "To nieaktualna granica wskazania rejestracyjnego w UE." }
    ],
    correctOption: 0,
    explanation: "Aktualna ChPL Arexvy, pkt 4.1, obejmuje czynne uodparnianie dorosłych od 18. roku życia. Jednocześnie PSO 2026 zaleca szczepienie osobom od 18 lat ze zwiększonym ryzykiem zachorowania na RSV. PZH wymienia m.in. przewlekłe choroby płuc (w tym POChP i astmę), niewydolność serca, cukrzycę, immunosupresję i przewlekłą chorobę nerek jako czynniki ryzyka ciężkiego przebiegu.",
    takeaway: "Wskazanie w ChPL ≠ automatyczne zalecenie dla każdego dorosłego. Uwzględnij ryzyko pacjenta i PSO.",
    boundary: "Pytanie dotyczy rozróżnienia rejestracji i zaleceń, a nie samodzielnej kwalifikacji ani indywidualnej decyzji o szczepieniu.",
    sources: [
      { label: "ChPL Arexvy, pkt 4.1", url: "https://www.ema.europa.eu/pl/documents/product-information/arexvy-epar-product-information_pl.pdf" },
      { label: "PZH — RSV: zalecenia i grupy ryzyka", url: "https://szczepienia.pzh.gov.pl/szczepionki/rsv-2/" }
    ]
  },
  {
    id: "chpl-arexvy-repeat-dose",
    title: "Arexvy — czy dawkę powtarza się co roku?",
    competency: "ChPL · Arexvy",
    estimatedMinutes: 2,
    brief: "Pacjent otrzymał Arexvy w poprzednim roku i pyta, czy powinien powtórzyć szczepienie przed kolejnym sezonem infekcyjnym, podobnie jak szczepienie przeciw grypie.",
    task: "Co mówi ChPL o dawkowaniu i kolejnej dawce?",
    options: [
      { label: "Podaje się jedną dawkę 0,5 ml; konieczność kolejnej dawki nie została ustalona", feedback: "Prawidłowo. ChPL nie ustanawia corocznego schematu przypominającego." },
      { label: "Należy podawać jedną dawkę każdej jesieni", feedback: "ChPL nie opisuje corocznego dawkowania Arexvy." },
      { label: "Po pierwszej dawce zawsze podaje się drugą po 6 miesiącach", feedback: "Takiego rutynowego schematu ChPL nie podaje." }
    ],
    correctOption: 0,
    explanation: "Arexvy jest podawana jako jedna dawka 0,5 ml. ChPL zaznacza, że nie ustalono konieczności podawania kolejnej dawki. Nie należy samodzielnie przenosić na tę szczepionkę corocznego schematu stosowanego w profilaktyce grypy. Źródło: ChPL Arexvy, pkt 4.2.",
    takeaway: "Jedna dawka w ChPL nie oznacza automatycznie corocznej dawki przypominającej.",
    boundary: "Zapis ChPL i ewentualne przyszłe zalecenia krajowe należy rozpatrywać osobno; sprawdź aktualną wersję dokumentów."
  },
  {
    id: "chpl-arexvy-coadministration",
    title: "Arexvy — szczepienia podczas jednej wizyty",
    competency: "ChPL · Arexvy",
    estimatedMinutes: 2,
    brief: "Pacjent chce podczas jednej wizyty otrzymać Arexvy oraz szczepionkę przeciw grypie, przeciw COVID-19 i rekombinowaną szczepionkę przeciw półpaścowi.",
    task: "Które postępowanie jest zgodne z ChPL Arexvy?",
    options: [
      { label: "Jednoczesne podanie jest dopuszczone dla wymienionych szczepionek; preparaty iniekcyjne należy podać w różne miejsca", feedback: "Tak. ChPL wymienia te grupy szczepionek i wymaga różnych miejsc wstrzyknięcia." },
      { label: "Wszystkie szczepionki trzeba zmieszać w jednej strzykawce", feedback: "Nie. Jednoczesne podanie nie oznacza mieszania preparatów." },
      { label: "Każda z tych szczepionek wymaga zachowania co najmniej 4 tygodni odstępu", feedback: "Nie. ChPL dopuszcza jednoczesne podawanie wskazanych szczepionek." }
    ],
    correctOption: 0,
    explanation: "ChPL dopuszcza jednoczesne podawanie Arexvy ze szczepionką mRNA przeciw COVID-19, skoniugowaną szczepionką przeciw pneumokokom, rekombinowaną szczepionką przeciw półpaścowi z adiuwantem oraz wymienionymi inaktywowanymi szczepionkami przeciw grypie. Jeśli podawane są we wstrzyknięciu, należy użyć różnych miejsc. Źródło: ChPL Arexvy, pkt 4.5.",
    takeaway: "Koadministracja oznacza osobne miejsca podania, nigdy wspólną strzykawkę.",
    boundary: "Nie rozszerzaj tej listy na szczepionki niewymienione w ChPL — dla nich dane dotyczące jednoczesnego podawania mogą nie być dostępne."id: "chpl-arexvy-coadministration",
    title: "Arexvy — szczepienia podczas jednej wizyty",
    competency: "ChPL · Arexvy",
    estimatedMinutes: 2,
    brief: "Pacjent chce podczas jednej wizyty otrzymać Arexvy oraz szczepionkę przeciw grypie, przeciw COVID-19 i rekombinowaną szczepionkę przeciw półpaścowi.",
    task: "Które postępowanie jest zgodne z ChPL Arexvy?",
    options: [
      { label: "Jednoczesne podanie jest dopuszczone dla wymienionych szczepionek; preparaty iniekcyjne należy podać w różne miejsca", feedback: "Tak. ChPL wymienia te grupy szczepionek i wymaga różnych miejsc wstrzyknięcia." },
      { label: "Wszystkie szczepionki trzeba zmieszać w jednej strzykawce", feedback: "Nie. Jednoczesne podanie nie oznacza mieszania preparatów." },
      { label: "Każda z tych szczepionek wymaga zachowania co najmniej 4 tygodni odstępu", feedback: "Nie. ChPL dopuszcza jednoczesne podawanie wskazanych szczepionek." }
    ],
    correctOption: 0,
    explanation: "ChPL dopuszcza jednoczesne podawanie Arexvy ze szczepionką mRNA przeciw COVID-19, skoniugowaną szczepionką przeciw pneumokokom, rekombinowaną szczepionką przeciw półpaścowi z adiuwantem oraz wymienionymi inaktywowanymi szczepionkami przeciw grypie. Jeśli podawane są we wstrzyknięciu, należy użyć różnych miejsc. Źródło: ChPL Arexvy, pkt 4.5.",
    takeaway: "Koadministracja oznacza osobne miejsca podania, nigdy wspólną strzykawkę.",
    boundary: "Nie rozszerzaj tej listy na szczepionki niewymienione w ChPL — dla nich dane dotyczące jednoczesnego podawania mogą nie być dostępne.",
    sources: [{ label: "ChPL Arexvy, pkt 4.5", url: "https://www.ema.europa.eu/pl/documents/product-information/arexvy-epar-product-information_pl.pdf" }]
  },
  {
    id: "chpl-arexvy-pregnancy-lactation",
    title: "Arexvy — ciąża i karmienie piersią",
    competency: "ChPL · Arexvy",
    estimatedMinutes: 2,
    brief: "Kobieta w ciąży pyta o Arexvy. Inna pacjentka, karmiąca piersią, również chce otrzymać tę szczepionkę.",
    task: "Jakie stanowisko przedstawia ChPL dla obu sytuacji?",
    options: [
      { label: "Arexvy nie jest zalecana ani w ciąży, ani podczas karmienia piersią", feedback: "Tak. ChPL podaje brak odpowiednich danych i nie zaleca stosowania w obu sytuacjach." },
      { label: "Szczepionka jest zalecana w każdym trymestrze i podczas laktacji", feedback: "Nie. ChPL nie zawiera takiego zalecenia." },
      { label: "Jest przeciwwskazana wyłącznie w pierwszym trymestrze, ale zalecana w laktacji", feedback: "Nie. ChPL nie ogranicza zastrzeżenia wyłącznie do pierwszego trymestru." }
    ],
    correctOption: 0,
    explanation: "ChPL informuje o braku danych klinicznych dotyczących stosowania Arexvy w ciąży oraz o braku danych dotyczących przenikania do mleka. Szczepionka nie jest zalecana do stosowania w okresie ciąży ani u kobiet karmiących piersią. Źródło: ChPL Arexvy, pkt 4.6.",
    takeaway: "Brak danych i zapis „niezalecana” trzeba odróżniać od automatycznego dopisywania przeciwwskazania, którego ChPL nie wymienia.",
    boundary: "Wątpliwości dotyczące szczepienia w ciąży lub laktacji wymagają indywidualnej oceny przez osobę uprawnioną."
  },
  {
    id: "chpl-menquadfi-adult-single-dose",
    title: "MenQuadfi — dawka u dorosłego",
    competency: "ChPL · MenQuadfi",
    estimatedMinutes: 2,
    brief: "Dorosły pacjent w wieku 29 lat nie był wcześniej szczepiony przeciw meningokokom. Pyta o podstawowy schemat MenQuadfi.",
    task: "Jaki schemat podstawowy opisuje ChPL dla osoby w tym wieku?",
    options: [
      { label: "Jedna dawka 0,5 ml", feedback: "Prawidłowo. Od ukończenia 12. miesiąca życia schemat podstawowy obejmuje pojedynczą dawkę." },
      { label: "Dwie dawki 0,5 ml w odstępie 2 miesięcy", feedback: "Ten schemat dotyczy niemowląt rozpoczynających szczepienie od 6. tygodnia życia." },
      { label: "Trzy dawki w dniach 0., 7. i 28.", feedback: "ChPL nie opisuje takiego schematu podstawowego dla dorosłych." }
    ],
    correctOption: 0,
    explanation: "MenQuadfi jest wskazana od ukończenia 6. tygodnia życia. W schemacie podstawowym osoby w wieku 12 miesięcy i starsze otrzymują pojedynczą dawkę 0,5 ml. Źródło: ChPL MenQuadfi, pkt 4.1 i 4.2.",
    takeaway: "MenQuadfi: u osoby dorosłej schemat podstawowy to jedna dawka 0,5 ml.",
    boundary: "Dawkowanie podstawowe nie rozstrzyga potrzeby dawki przypominającej — tę należy ocenić w kontekście wcześniejszych szczepień i ryzyka."
  },
  {
    id: "chpl-menquadfi-serogroup-coverage",
    title: "MenQuadfi — czego nie obejmuje ochrona?",
    competency: "ChPL · MenQuadfi",
    estimatedMinutes: 2,
    brief: "Pacjent po szczepieniu MenQuadfi uważa, że jest zabezpieczony przed każdą inwazyjną chorobą meningokokową, w tym wywołaną przez serogrupę B.",
    task: "Jak należy skorygować tę informację?",
    options: [
      { label: "MenQuadfi obejmuje serogrupy A, C, W i Y, ale nie serogrupę B", feedback: "Tak. Zakres ochrony jest ograniczony do czterech serogrup wskazanych w nazwie szczepionki." },
      { label: "MenQuadfi obejmuje wszystkie serogrupy meningokoków", feedback: "Nie. ChPL wyraźnie ogranicza ochronę do A, C, W i Y." },
      { label: "MenQuadfi chroni wyłącznie przed serogrupą C", feedback: "Nie. Jest to szczepionka czterowalentna A, C, W i Y." }
    ],
    correctOption: 0,
    explanation: "ChPL wskazuje, że MenQuadfi zapewnia ochronę jedynie przed zakażeniami wywoływanymi przez Neisseria meningitidis grup A, C, W i Y. Nie chroni przed zakażeniami wywoływanymi przez inne grupy, w tym B. Źródło: ChPL MenQuadfi, pkt 4.4.",
    takeaway: "MenQuadfi = ACWY. Nie utożsamiaj ochrony przed ACWY z ochroną przed MenB.",
    boundary: "To zakres antygenów zawartych w preparacie, a nie pełna ocena ryzyka meningokokowego pacjenta."
  },
  {
    id: "chpl-menquadfi-complement-inhibitor",
    title: "MenQuadfi — pacjent przyjmujący ekulizumab",
    competency: "ChPL · MenQuadfi",
    estimatedMinutes: 2,
    brief: "Pacjent przyjmuje ekulizumab. Otrzymał MenQuadfi i zakłada, że wytworzone przeciwciała całkowicie eliminują jego zwiększone ryzyko inwazyjnej choroby meningokokowej.",
    task: "Która informacja z ChPL jest najważniejsza?",
    options: [
      { label: "Ryzyko pozostaje zwiększone mimo wytworzenia przeciwciał po szczepieniu", feedback: "Prawidłowo. Hamowanie końcowego etapu aktywacji dopełniacza wiąże się z utrzymującym się ryzykiem." },
      { label: "Po szczepieniu ryzyko jest takie samo jak u każdej osoby zdrowej", feedback: "Nie. ChPL podkreśla zwiększone ryzyko u osób stosujących inhibitory dopełniacza." },
      { label: "Ekulizumab zwiększa skuteczność MenQuadfi i zapewnia pełną ochronę", feedback: "Nie. ChPL wskazuje na zwiększone ryzyko, nawet jeśli powstaną przeciwciała." }
    ],
    correctOption: 0,
    explanation: "ChPL wskazuje, że osoby z dziedzicznymi niedoborami dopełniacza oraz osoby stosujące leki hamujące końcowy etap aktywacji dopełniacza, takie jak ekulizumab, mają zwiększone ryzyko inwazyjnej choroby meningokokowej wywoływanej przez serogrupy A, C, W i Y, nawet jeśli po szczepieniu wytworzą przeciwciała. Źródło: ChPL MenQuadfi, pkt 4.4.",
    takeaway: "Szczepienie nie znosi szczególnego ryzyka związanego z blokadą dopełniacza.",
    boundary: "Pacjent przyjmujący inhibitor dopełniacza wymaga specjalistycznego planu profilaktyki; samo szczepienie nie wystarcza do uznania ryzyka za wyeliminowane."
  },
  {
    id: "chpl-menquadfi-men-a-booster",
    title: "MenQuadfi — ryzyko serogrupy A po roku",
    competency: "ChPL · MenQuadfi",
    estimatedMinutes: 2,
    brief: "Osoba z utrzymującym się ryzykiem ekspozycji na meningokoki serogrupy A otrzymała MenQuadfi ponad rok temu. Pyta, czy dawka przypominająca może być rozważona.",
    task: "Co podaje ChPL w odniesieniu do serogrupy A?",
    options: [
      { label: "Przy podejrzewanym ryzyku MenA i dawce podanej ponad rok wcześniej można rozważyć dawkę przypominającą", feedback: "Tak. ChPL opisuje stopniowe zmniejszanie miana przeciwciał wobec serogrupy A i możliwość rozważenia dawki przypominającej." },
      { label: "Dawka przypominająca jest bezwzględnie zakazana po pierwszej dawce", feedback: "Nie. ChPL dopuszcza rozważenie dawki przypominającej w opisanej sytuacji." },
      { label: "Każdy pacjent musi otrzymywać dawkę przypominającą dokładnie co 12 miesięcy", feedback: "Nie. ChPL nie ustanawia powszechnego corocznego schematu dla wszystkich." }
    ],
    correctOption: 0,
    explanation: "ChPL opisuje stopniowe zmniejszanie się miana przeciwciał bakteriobójczych przeciw serogrupie A. Jeśli podejrzewa się ryzyko zakażenia MenA, a dawkę MenQuadfi podano ponad rok wcześniej, można rozważyć dawkę przypominającą. Znaczenie kliniczne obserwacji dotyczącej spadku miana nie jest znane. Źródło: ChPL MenQuadfi, pkt 4.4.",
    takeaway: "To warunkowe rozważenie dawki przypominającej przy ryzyku MenA, a nie automatyczny coroczny kalendarz.",
    boundary: "Decyzję należy oprzeć na rzeczywistym ryzyku ekspozycji i aktualnych oficjalnych zaleceniach."
  },
  {
    id: "chpl-vaxneuvance-adult-dose",
    title: "Vaxneuvance — schemat dla dorosłego",
    competency: "ChPL · Vaxneuvance",
    estimatedMinutes: 2,
    brief: "Dorosły pacjent w wieku 52 lat pyta o podstawowe dawkowanie Vaxneuvance i o to, czy ChPL określa rutynową kolejną dawkę tego samego preparatu.",
    task: "Który opis jest zgodny z ChPL?",
    options: [
      { label: "Jedna dawka 0,5 ml; potrzeba ponownego szczepienia kolejną dawką Vaxneuvance nie została określona", feedback: "Tak. ChPL podaje pojedynczą dawkę dla dorosłych i nie określa potrzeby kolejnej dawki." },
      { label: "Dwie dawki 0,5 ml w odstępie 8 tygodni", feedback: "Nie. To nie jest schemat opisany dla dorosłych." },
      { label: "Jedna dawka co roku", feedback: "ChPL nie ustanawia corocznego schematu Vaxneuvance." }
    ],
    correctOption: 0,
    explanation: "Dla osób w wieku 18 lat i starszych ChPL Vaxneuvance podaje jedną dawkę 0,5 ml. Nie określono potrzeby ponownego szczepienia kolejną dawką Vaxneuvance. Źródło: ChPL Vaxneuvance, pkt 4.2.",
    takeaway: "Vaxneuvance u dorosłych: jedna dawka 0,5 ml; ChPL nie określa potrzeby kolejnej dawki tego produktu.",
    boundary: "Nie wyciągaj z tego wniosku o całym przyszłym planie szczepień przeciw pneumokokom — uwzględnij wcześniejsze preparaty i aktualne zalecenia."
  },
  {
    id: "chpl-vaxneuvance-subcutaneous-exception",
    title: "Vaxneuvance — droga podania przy zaburzeniach krzepnięcia",
    competency: "ChPL · Vaxneuvance",
    estimatedMinutes: 2,
    brief: "Pacjent z zaburzeniami krzepnięcia ma otrzymać Vaxneuvance. Zespół rozważa ryzyko krwawienia po podaniu domięśniowym.",
    task: "Jaką możliwość wyjątkową opisuje ChPL?",
    options: [
      { label: "Podanie podskórne można rozważyć, jeśli potencjalne korzyści wyraźnie przewyższają ryzyko", feedback: "Prawidłowo. ChPL dopuszcza tę drogę warunkowo, a nie jako rutynową alternatywę." },
      { label: "Podanie donaczyniowe jest bezpieczniejszą alternatywą", feedback: "Nie. Vaxneuvance nie wolno podawać donaczyniowo." },
      { label: "Podanie podskórne jest zawsze równoważne domięśniowemu i preferowane", feedback: "Nie. ChPL przedstawia je jako możliwość warunkową, gdy korzyści wyraźnie przewyższają ryzyko." }
    ],
    correctOption: 0,
    explanation: "Vaxneuvance należy podawać domięśniowo. U osób z małopłytkowością lub zaburzeniami krzepnięcia ChPL zaleca ostrożność z uwagi na możliwość krwawienia lub zasinienia; szczepionkę można podać podskórnie, jeśli potencjalne korzyści wyraźnie przewyższają ryzyka. Źródło: ChPL Vaxneuvance, pkt 4.2 i 4.4.",
    takeaway: "Podanie podskórne Vaxneuvance jest wyjątkiem zależnym od bilansu korzyści i ryzyka, nie standardową drogą.",
    boundary: "Nie zmieniaj samodzielnie drogi podania — decyzja wymaga oceny klinicznej i zgodności z aktualnymi procedurami."
  },
  {
    id: "chpl-vaxneuvance-diphtheria-toxoid-allergy",
    title: "Vaxneuvance — nadwrażliwość na toksoid błoniczy",
    competency: "ChPL · Vaxneuvance",
    estimatedMinutes: 2,
    brief: "W dokumentacji pacjenta znajduje się informacja o ciężkiej reakcji nadwrażliwości po szczepionce zawierającej toksoid błoniczy. Rozważane jest podanie Vaxneuvance.",
    task: "Jak traktuje ten problem ChPL Vaxneuvance?",
    options: [
      { label: "Nadwrażliwość na szczepionkę zawierającą toksoid błoniczy jest wymieniona jako przeciwwskazanie", feedback: "Tak. To konkretny zapis przeciwwskazań w ChPL." },
      { label: "To wyłącznie łagodne ostrzeżenie, które nie ma znaczenia przy kwalifikacji", feedback: "Nie. ChPL wymienia taką nadwrażliwość w punkcie przeciwwskazań." },
      { label: "Toksoid błoniczy nie występuje w Vaxneuvance ani w jej białku nośnikowym", feedback: "Nie. Polisacharydy są skoniugowane z białkiem nośnikowym CRM197, pochodną toksoidu błoniczego." }
    ],
    correctOption: 0,
    explanation: "ChPL wymienia nadwrażliwość na substancje czynne, substancje pomocnicze lub jakąkolwiek szczepionkę zawierającą toksoid błoniczy jako przeciwwskazanie. Polisacharydy pneumokokowe w Vaxneuvance są skoniugowane z białkiem nośnikowym CRM197. Źródło: ChPL Vaxneuvance, pkt 2 i 4.3.",
    takeaway: "Przy Vaxneuvance sprawdź historię nadwrażliwości na szczepionki zawierające toksoid błoniczy.",
    boundary: "Nie utożsamiaj każdego nieswoistego odczynu poszczepiennego z nadwrażliwością — potrzebna jest rzetelna ocena rodzaju wcześniejszej reakcji."
  },
  {
    id: "chpl-vaxneuvance-coadministration",
    title: "Vaxneuvance — jednoczesne szczepienia",
    competency: "ChPL · Vaxneuvance",
    estimatedMinutes: 2,
    brief: "Pacjent ma podczas jednej wizyty otrzymać Vaxneuvance oraz inną szczepionkę podawaną we wstrzyknięciu.",
    task: "Jak należy zaplanować miejsca podania zgodnie z ChPL?",
    options: [
      { label: "Szczepionki iniekcyjne należy podać w różne miejsca wstrzyknięcia", feedback: "Tak. ChPL wskazuje oddzielne miejsca podania." },
      { label: "Obie szczepionki należy podać w to samo miejsce, aby ograniczyć liczbę wkłuć", feedback: "Nie. ChPL wymaga różnych miejsc wstrzyknięcia." },
      { label: "Należy zmieszać preparaty w jednej strzykawce, jeśli podawane są tego samego dnia", feedback: "Nie. ChPL nie dopuszcza mieszania preparatów; należy zachować odrębne miejsca podania." }
    ],
    correctOption: 0,
    explanation: "ChPL Vaxneuvance wskazuje, że różne szczepionki podawane w postaci wstrzyknięć należy zawsze podawać w różne miejsca wstrzyknięcia. Źródło: ChPL Vaxneuvance, pkt 4.5.",
    takeaway: "Przy jednoczesnym podawaniu szczepionek iniekcyjnych wybierz różne miejsca wkłucia.",
    boundary: "Ten zapis o miejscach podania nie jest sam w sobie potwierdzeniem koadministracji każdej możliwej pary szczepionek — sprawdź dane dotyczące konkretnej kombinacji."
  }
];
