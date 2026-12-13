import type { LearningCase } from "./learningCases";

const spikevaxChpl = "https://www.ema.europa.eu/pl/documents/product-information/spikevax-epar-product-information_pl.pdf";
const ministryGuidance = "https://www.gov.pl/web/zdrowie/komunikat-nr-39-ministra-zdrowia-w-sprawie-realizacji-szczepien-przeciw-covid-19-w-sezonie-20262027";

/**
 * COVID-19 — sezon 2026/2027.
 * Przypadki dla dorosłych w praktyce aptecznej. Schematy krajowe i zapisy ChPL
 * są rozdzielone; przy każdej odpowiedzi wskazano dokument oraz konkretne punkty.
 */
export const productSmPCCasesBatch11: LearningCase[] = [
  {
    id: "chpl-covid-xfg-adult-dose",
    title: "COVID-19 — preparat i dawka dla dorosłego",
    competency: "ChPL · Spikevax XFG",
    estimatedMinutes: 2,
    brief: "Do apteki zgłasza się 42-letni pacjent, który chce zaszczepić się przeciw COVID-19 w sezonie 2026/2027. Pyta, jaki preparat jest obecnie stosowany i jaka jest dawka dla dorosłych.",
    task: "Która odpowiedź prawidłowo opisuje sezonowy schemat w Polsce?",
    options: [
      { label: "Spikevax XFG — jedna dawka 50 µg w objętości 0,5 ml.", feedback: "Tak. To schemat dla osób w wieku 12 lat i starszych w sezonie 2026/2027." },
      { label: "Spikevax XFG — 25 µg w objętości 0,25 ml.", feedback: "Nie. To dawka pediatryczna, nie schemat dla dorosłego." },
      { label: "Spikevax XFG — dwie dawki 50 µg w odstępie 28 dni u każdego dorosłego.", feedback: "Nie. Komunikat MZ przewiduje jedną dawkę dla osób od 12. roku życia, z odrębnymi decyzjami w ciężkim niedoborze odporności." }
    ],
    correctOption: 0,
    explanation: "W sezonie 2026/2027 w Polsce osoby w wieku 12 lat i starsze otrzymują jedną dawkę Spikevax XFG 50 µg/0,5 ml. ChPL opisuje wskazanie i dawkowanie produktu; krajowy komunikat określa realizowany sezonowy schemat szczepienia. Źródła: ChPL Spikevax XFG, pkt 4.1 i 4.2; Komunikat MZ nr 39 z 7.09.2026.",
    takeaway: "Dorosły / osoba ≥12 lat: Spikevax XFG 50 µg w 0,5 ml — jedna dawka w schemacie sezonowym.",
    boundary: "Nie przenoś dawki pediatrycznej 0,25 ml na dorosłych. Zawsze sprawdź nazwę i wariant ampułko-strzykawki.",
    sources: [
      { label: "ChPL Spikevax XFG — pkt 4.1 i 4.2", url: spikevaxChpl },
      { label: "Komunikat MZ nr 39 — sezon 2026/2027", url: ministryGuidance }
    ]
  },
  {
    id: "chpl-covid-minimum-interval",
    title: "COVID-19 — minimalny odstęp od poprzedniej dawki",
    competency: "ChPL · Spikevax XFG",
    estimatedMinutes: 2,
    brief: "Pacjent 35-letni pokazuje wpis o poprzedniej dawce szczepionki przeciw COVID-19 podanej 6 tygodni temu. Pyta, czy może już otrzymać Spikevax XFG.",
    task: "Jaki minimalny odstęp od ostatniej dawki szczepionki przeciw COVID-19 określa ChPL dla osoby w wieku ≥12 lat?",
    options: [
      { label: "Co najmniej 3 miesiące.", feedback: "Prawidłowo. ChPL Spikevax XFG określa minimalny odstęp 3 miesięcy od ostatniej dawki szczepionki przeciw COVID-19." },
      { label: "Co najmniej 28 dni.", feedback: "Nie. 28 dni dotyczy określonych schematów pediatrycznych, a nie standardowego odstępu dla osób ≥12 lat." },
      { label: "Nie ma minimalnego odstępu — dawkę można podać w dowolnym terminie.", feedback: "Nie. ChPL określa minimalny odstęp od ostatniej dawki." }
    ],
    correctOption: 0,
    explanation: "W ChPL Spikevax XFG dla osób w wieku 12 lat i starszych wskazano podanie dawki co najmniej 3 miesiące po ostatniej dawce szczepionki przeciw COVID-19. W konkretnym przypadku należy dodatkowo uwzględnić aktualny krajowy komunikat i indywidualne zalecenia lekarza. Źródło: ChPL Spikevax XFG, pkt 4.2.",
    takeaway: "Dla osób ≥12 lat: sprawdź minimum 3 miesiące od ostatniej dawki COVID-19.",
    boundary: "Nie utożsamiaj minimalnego odstępu z automatyczną kwalifikacją. Sprawdź również aktualne zalecenia sezonowe.",
    sources: [
      { label: "ChPL Spikevax XFG — pkt 4.2", url: spikevaxChpl }
    ]
  },
  {
    id: "chpl-covid-severe-immunocompromise",
    title: "COVID-19 — ciężki niedobór odporności",
    competency: "ChPL · Spikevax XFG",
    estimatedMinutes: 2,
    brief: "Pacjent po leczeniu immunosupresyjnym pyta, czy przy ciężkim niedoborze odporności może otrzymać dodatkową dawkę Spikevax XFG wcześniej niż pozostali pacjenci.",
    task: "Które stwierdzenie prawidłowo oddaje zasady dla osób ≥12 lat?",
    options: [
      { label: "Dodatkowe dawki mogą być rozważone po co najmniej 2 miesiącach od ostatniej dawki, według decyzji osoby wykonującej opiekę zdrowotną z uwzględnieniem sytuacji klinicznej; w Polsce odrębne postępowanie każdorazowo ustala lekarz.", feedback: "Tak. ChPL i komunikat MZ wskazują dodatkowe dawki w ciężkim niedoborze odporności, ale wymagają indywidualnej decyzji." },
      { label: "Każda osoba z dowolnym niedoborem odporności musi otrzymać dodatkową dawkę dokładnie po 28 dniach.", feedback: "Nie. To nie jest automatyczny schemat dla wszystkich osób z obniżoną odpornością." },
      { label: "Dodatkowa dawka jest bezwzględnie zakazana po wcześniejszym szczepieniu.", feedback: "Nie. ChPL przewiduje możliwość dodatkowych dawek u osób z ciężkim niedoborem odporności." }
    ],
    correctOption: 0,
    explanation: "ChPL Spikevax XFG dopuszcza dodatkowe dawki u osób z ciężkim niedoborem odporności w odstępie co najmniej 2 miesięcy od ostatniej dawki, z uwzględnieniem indywidualnych okoliczności klinicznych. Komunikat MZ na sezon 2026/2027 wskazuje, że o odrębnym postępowaniu i szczepieniu w Polsce każdorazowo decyduje lekarz. Źródła: ChPL Spikevax XFG, pkt 4.2; Komunikat MZ nr 39.",
    takeaway: "Ciężki niedobór odporności: dodatkowa dawka może być możliwa po ≥2 miesiącach, ale wymaga indywidualnej decyzji lekarza.",
    boundary: "Nie utożsamiaj każdego leczenia immunosupresyjnego z automatycznym wskazaniem do dodatkowej dawki.",
    sources: [
      { label: "ChPL Spikevax XFG — pkt 4.2", url: spikevaxChpl },
      { label: "Komunikat MZ nr 39 — zasady dla ciężkiego niedoboru odporności", url: ministryGuidance }
    ]
  },
  {
    id: "chpl-covid-acute-illness",
    title: "COVID-19 — infekcja i gorączka przed szczepieniem",
    competency: "ChPL · Spikevax XFG",
    estimatedMinutes: 2,
    brief: "Pacjent zgłasza się na szczepienie. Ma katar i niewielki stan podgorączkowy, ale czuje się dobrze. Pyta, czy każda infekcja oznacza konieczność odroczenia.",
    task: "Co wynika z ChPL Spikevax XFG?",
    options: [
      { label: "Łagodna infekcja lub niewielka gorączka nie powinny opóźniać szczepienia; odroczenie dotyczy ostrej ciężkiej choroby przebiegającej z gorączką lub ostrego zakażenia.", feedback: "Prawidłowo. ChPL rozróżnia łagodną infekcję od ostrej ciężkiej choroby." },
      { label: "Każdy katar wymaga odroczenia szczepienia o 14 dni.", feedback: "Nie. ChPL nie ustanawia takiej zasady dla łagodnej infekcji." },
      { label: "Nawet ostra ciężka choroba z wysoką gorączką nie ma znaczenia dla terminu szczepienia.", feedback: "Nie. W takiej sytuacji ChPL zaleca odroczenie." }
    ],
    correctOption: 0,
    explanation: "ChPL Spikevax XFG wskazuje, że szczepienie należy odroczyć u osób z ostrą ciężką chorobą przebiegającą z gorączką lub ostrym zakażeniem. Łagodna infekcja i/lub niewielka gorączka nie powinny opóźniać szczepienia. Źródło: ChPL Spikevax XFG, pkt 4.4.",
    takeaway: "Łagodna infekcja ≠ automatyczne odroczenie. Ostra ciężka choroba z gorączką — odrocz.",
    boundary: "Oceniaj stan pacjenta, a nie samą obecność pojedynczego objawu.",
    sources: [
      { label: "ChPL Spikevax XFG — pkt 4.4", url: spikevaxChpl }
    ]
  },
  {
    id: "chpl-covid-anaphylaxis-contraindication",
    title: "COVID-19 — ciężka reakcja alergiczna",
    competency: "ChPL · Spikevax XFG",
    estimatedMinutes: 2,
    brief: "Pacjent zgłasza przebytą reakcję anafilaktyczną po poprzedniej dawce szczepionki zawierającej tę samą substancję czynną. Pyta, czy można po prostu zmienić miejsce podania.",
    task: "Jak ChPL traktuje ciężką reakcję nadwrażliwości po wcześniejszej dawce?",
    options: [
      { label: "Ciężka reakcja nadwrażliwości po poprzedniej dawce lub na składnik szczepionki stanowi przeciwwskazanie do podania Spikevax XFG.", feedback: "Tak. Nie jest to problem, który można rozwiązać przez zmianę miejsca wkłucia." },
      { label: "Można podać kolejną dawkę, jeśli pacjent pozostanie w aptece przez 30 minut.", feedback: "Nie. Obserwacja po szczepieniu nie znosi przeciwwskazania." },
      { label: "Wystarczy podać połowę dawki.", feedback: "Nie. ChPL nie przewiduje zmniejszania dawki w celu obejścia przeciwwskazania." }
    ],
    correctOption: 0,
    explanation: "ChPL Spikevax XFG wymienia ciężką reakcję nadwrażliwości, np. anafilaksję, po poprzedniej dawce szczepionki lub na jej składnik jako przeciwwskazanie. Nie należy próbować omijać tego przeciwwskazania przez zmianę miejsca wkłucia, skrócenie lub zmniejszenie dawki. Zgłoszenie takiej reakcji wymaga wyjaśnienia i postępowania zgodnego z procedurą oraz konsultacji lekarskiej. Źródło: ChPL Spikevax XFG, pkt 4.3 i 4.4.",
    takeaway: "Anafilaksja po poprzedniej dawce lub na składnik: przeciwwskazanie, nie „środek ostrożności do obejścia”.",
    boundary: "Nie rozpoznawaj anafilaksji wyłącznie na podstawie nieprecyzyjnego opisu. Ustal szczegóły i dokumentację, nie podejmuj automatycznej decyzji.",
    sources: [
      { label: "ChPL Spikevax XFG — pkt 4.3 i 4.4", url: spikevaxChpl }
    ]
  },
  {
    id: "chpl-covid-pregnancy",
    title: "COVID-19 — szczepienie w ciąży",
    competency: "ChPL · Spikevax XFG oraz zalecenia MZ",
    estimatedMinutes: 2,
    brief: "Pacjentka w ciąży pyta, czy szczepienie przeciw COVID-19 jest zalecane w sezonie 2026/2027 i czy ciąża sama w sobie wyklucza podanie Spikevax XFG.",
    task: "Która odpowiedź prawidłowo rozdziela ChPL i krajowe zalecenia?",
    options: [
      { label: "Ciąża sama w sobie nie jest wymieniona jako przeciwwskazanie w ChPL; MZ wskazuje kobiety w ciąży jako grupę, dla której szczepienie jest szczególnie zalecane.", feedback: "Tak. Trzeba odróżnić informacje o stosowaniu w ciąży w ChPL od krajowego zalecenia dotyczącego grup priorytetowych." },
      { label: "ChPL bezwzględnie zakazuje stosowania Spikevax XFG u każdej kobiety w ciąży.", feedback: "Nie. Nie należy przedstawiać ciąży jako bezwzględnego przeciwwskazania." },
      { label: "Szczepienie w ciąży jest zalecane wyłącznie po porodzie.", feedback: "Nie. Komunikat MZ wymienia kobiety w ciąży wśród grup, dla których szczepienie jest szczególnie wskazane." }
    ],
    correctOption: 0,
    explanation: "W ChPL należy sprawdzić informacje dotyczące stosowania w ciąży w pkt 4.6. Komunikat MZ na sezon 2026/2027 wymienia kobiety w ciąży wśród grup, dla których szczepienie jest szczególnie wskazane. Są to dwa różne poziomy informacji: dokument produktu oraz krajowe zalecenie. Źródła: ChPL Spikevax XFG, pkt 4.6; Komunikat MZ nr 39.",
    takeaway: "Nie utożsamiaj braku przeciwwskazania w ChPL z zaleceniem — sprawdzaj osobno krajowe wytyczne.",
    boundary: "Indywidualne postępowanie w ciąży powinno uwzględniać ocenę kliniczną i aktualne zalecenia lekarza.",
    sources: [
      { label: "ChPL Spikevax XFG — pkt 4.6", url: spikevaxChpl },
      { label: "Komunikat MZ nr 39 — grupy, dla których szczepienie jest szczególnie wskazane", url: ministryGuidance }
    ]
  }
];
