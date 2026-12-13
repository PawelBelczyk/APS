import type { LearningCase } from "./learningCases";

/** Partia 6: Stamaril, Vivotif i Typhim Vi — decyzje i praktyczne niuanse z ChPL. */
export const productSmPCCasesBatch06: LearningCase[] = [
  {
    id: "chpl-stamaril-thymus-history",
    title: "Stamaril — przebyta choroba grasicy",
    competency: "ChPL · Stamaril",
    estimatedMinutes: 2,
    brief: "Pacjent planuje podróż do regionu ryzyka żółtej febry. W wywiadzie podaje przebytą chorobę grasicy, obecnie czuje się dobrze.",
    task: "Jak należy potraktować tę informację przed kwalifikacją do szczepienia?",
    options: [
      { label: "To przeciwwskazanie wymienione w ChPL — nie kwalifikować do podania Stamaril", feedback: "Prawidłowo. ChPL wymienia zaburzenia czynności grasicy w wywiadzie, w tym grasiczak i miastenię, jako przeciwwskazanie." },
      { label: "Można szczepić, jeśli choroba jest w remisji", feedback: "Nie. Sam fakt przebytej choroby grasicy ma znaczenie w ChPL; nie należy samodzielnie znosić przeciwwskazania na podstawie dobrego samopoczucia." },
      { label: "Wystarczy zmniejszyć dawkę szczepionki", feedback: "Nie. ChPL nie przewiduje zmniejszania dawki w takiej sytuacji." }
    ],
    correctOption: 0,
    explanation: "Stamaril jest żywą szczepionką przeciw żółtej febrze. ChPL wymienia zaburzenia funkcjonowania grasicy w wywiadzie (m.in. miastenię i grasiczaka) oraz wycięcie grasicy jako przeciwwskazania. Źródło: ChPL Stamaril, pkt 4.3.",
    takeaway: "Przy żywej szczepionce nie pomijaj w wywiadzie chorób i zabiegów dotyczących grasicy.",
    boundary: "To pytanie sprawdza treść ChPL, nie zastępuje pełnej kwalifikacji ani oceny wymogów podróży."
  },
  {
    id: "chpl-stamaril-age-over-60",
    title: "Stamaril — pacjent po 60. roku życia",
    competency: "ChPL · Stamaril",
    estimatedMinutes: 2,
    brief: "Osoba w wieku 67 lat planuje wyjazd do kraju, w którym występuje ryzyko żółtej febry. Pyta, czy wiek sam w sobie wyklucza szczepienie.",
    task: "Które stwierdzenie najlepiej odzwierciedla ChPL?",
    options: [
      { label: "Wiek powyżej 60 lat wymaga indywidualnej oceny korzyści i ryzyka; nie jest automatycznie bezwzględnym przeciwwskazaniem", feedback: "Tak. ChPL zwraca uwagę na większe ryzyko rzadkich, ciężkich działań niepożądanych i wymaga oceny ryzyka." },
      { label: "Każda osoba po 60. roku życia ma bezwzględne przeciwwskazanie", feedback: "Nie. ChPL opisuje tę grupę jako wymagającą szczególnej oceny, a nie jako automatycznie wykluczoną." },
      { label: "Wiek nie ma znaczenia, jeśli pacjent jest ogólnie zdrowy", feedback: "Nie. ChPL wyraźnie wskazuje osoby powyżej 60. roku życia jako grupę wymagającą szczególnej ostrożności." }
    ],
    correctOption: 0,
    explanation: "U osób powyżej 60 lat częściej występują określone ciężkie, choć rzadkie reakcje po szczepieniu. Podanie należy rozważyć po ocenie ryzyka zakażenia w miejscu podróży i ryzyka działań niepożądanych. Źródło: ChPL Stamaril, pkt 4.4.",
    takeaway: "Ostrzeżenie i konieczność oceny korzyści–ryzyka to nie to samo co bezwzględne przeciwwskazanie.",
    boundary: "Decyzja wymaga oceny indywidualnej i uwzględnienia rzeczywistego ryzyka ekspozycji."
  },
  {
    id: "chpl-stamaril-coadmin-typhim",
    title: "Stamaril i Typhim Vi podczas jednej wizyty",
    competency: "ChPL · Stamaril",
    estimatedMinutes: 2,
    brief: "Podróżny potrzebuje szczepienia przeciw żółtej febrze oraz durowi brzusznemu szczepionką polisacharydową Vi. Oba preparaty mają być podane tego samego dnia.",
    task: "Jak postąpić zgodnie z ChPL Stamaril?",
    options: [
      { label: "Można podać jednocześnie, w oddzielne miejsca ciała", feedback: "Prawidłowo. ChPL dopuszcza jednoczesne podanie szczepionki przeciw durowi brzusznemu zawierającej polisacharyd Vi." },
      { label: "Należy zachować co najmniej 4 tygodnie odstępu", feedback: "Nie. ChPL Stamaril dopuszcza podanie jednoczesne z polisacharydową szczepionką Vi." },
      { label: "Można zmieszać oba preparaty w jednej strzykawce", feedback: "Nie. Szczepionek nie wolno mieszać w jednej strzykawce; przy jednoczesnym podaniu stosuje się oddzielne miejsca." }
    ],
    correctOption: 0,
    explanation: "ChPL Stamaril dopuszcza jednoczesne podanie szczepionki przeciw durowi brzusznemu zawierającej polisacharyd otoczkowy Vi. Preparatów nie wolno mieszać w jednej strzykawce; szczepionki wstrzykiwane podaje się w oddzielne miejsca. Źródło: ChPL Stamaril, pkt 4.5.",
    takeaway: "Rozróżniaj możliwość koadministracji od zakazu mieszania preparatów w jednej strzykawce.",
    boundary: "Pytanie dotyczy Typhim Vi jako szczepionki polisacharydowej Vi; nie przenoś tej reguły automatycznie na doustny Vivotif."
  },
  {
    id: "chpl-stamaril-live-vaccine",
    title: "Stamaril — pacjent w trakcie immunosupresji",
    competency: "ChPL · Stamaril",
    estimatedMinutes: 2,
    brief: "Pacjent przyjmuje lek biologiczny o znanym działaniu immunosupresyjnym i pyta o szczepienie przeciw żółtej febrze przed podróżą.",
    task: "Jaki jest właściwy wniosek na podstawie ChPL?",
    options: [
      { label: "Stamaril jest przeciwwskazany podczas leczenia immunosupresyjnego", feedback: "Tak. ChPL wymienia leczenie immunosupresyjne, w tym biologiczne produkty lecznicze o takich właściwościach." },
      { label: "Można podać szczepionkę, jeśli zastosuje się połowę dawki", feedback: "Nie. ChPL nie przewiduje redukcji dawki w celu obejścia przeciwwskazania." },
      { label: "Wystarczy zachować 7 dni odstępu od leku", feedback: "Nie. ChPL nie podaje uniwersalnego siedmiodniowego odstępu pozwalającego na podanie." }
    ],
    correctOption: 0,
    explanation: "Stamaril jest żywą atenuowaną szczepionką. Niedobory odporności oraz leczenie immunosupresyjne, w tym biologiczne produkty o znanych właściwościach immunosupresyjnych, są wymienione w pkt 4.3. Źródło: ChPL Stamaril, pkt 4.3–4.4.",
    takeaway: "Przy żywych szczepionkach sprawdź dokładnie rodzaj i aktualność immunosupresji — nie wymyślaj krótkiego odstępu od leku.",
    boundary: "Nie ustalaj samodzielnie bezpiecznego terminu wznowienia szczepień; wymaga to oceny lekarza prowadzącego/specjalisty."
  },
  {
    id: "chpl-vivotif-age-schedule",
    title: "Vivotif — wiek i pełny cykl",
    competency: "ChPL · Vivotif",
    estimatedMinutes: 2,
    brief: "Rodzic pyta o doustną szczepionkę Vivotif dla dziecka, które właśnie ukończyło 5 lat. Wyjazd planowany jest za kilka tygodni.",
    task: "Jaki schemat dawkowania opisuje ChPL?",
    options: [
      { label: "Trzy kapsułki: w dniach 1., 3. i 5.", feedback: "Prawidłowo. Pełny cykl obejmuje trzy kapsułki przyjmowane co drugi dzień." },
      { label: "Jedna kapsułka jednorazowo", feedback: "Nie. Jedna kapsułka nie stanowi pełnego cyklu szczepienia Vivotif." },
      { label: "Trzy kapsułki przez trzy kolejne dni", feedback: "Nie. ChPL wskazuje dni 1., 3. i 5., a nie kolejne dni." }
    ],
    correctOption: 0,
    explanation: "Vivotif jest wskazany do czynnego uodparniania doustnego osób dorosłych i dzieci od 5. roku życia. Pełny cykl obejmuje kapsułki przyjmowane w dniach 1., 3. i 5. Źródło: ChPL Vivotif, pkt 4.1–4.2.",
    takeaway: "Zapamiętaj: Vivotif — od 5 lat, trzy kapsułki w dniach 1–3–5.",
    boundary: "To schemat z ChPL; przed zastosowaniem sprawdź aktualną wersję dokumentu i przeciwwskazania."
  },
  {
    id: "chpl-vivotif-how-to-take",
    title: "Vivotif — jak połknąć kapsułkę?",
    competency: "ChPL · Vivotif",
    estimatedMinutes: 2,
    brief: "Pacjent przyjmuje pierwszą kapsułkę Vivotif. Chce ją otworzyć i wymieszać zawartość z ciepłą herbatą, bo ma trudność z połykaniem.",
    task: "Który sposób podania jest zgodny z ChPL?",
    options: [
      { label: "Połknąć kapsułkę w całości, na czczo, popijając chłodną lub letnią wodą do 37°C", feedback: "Tak. Kapsułki nie należy żuć; należy ją połknąć szybko po włożeniu do ust." },
      { label: "Otworzyć kapsułkę i wymieszać zawartość z gorącym napojem", feedback: "Nie. ChPL opisuje połykanie kapsułki w całości i wskazuje temperaturę wody nie wyższą niż 37°C." },
      { label: "Rozgryźć kapsułkę po posiłku, aby poprawić wchłanianie", feedback: "Nie. Kapsułkę należy przyjąć na czczo i co najmniej godzinę przed kolejnym posiłkiem." }
    ],
    correctOption: 0,
    explanation: "Kapsułkę należy przyjąć na czczo, co najmniej godzinę przed kolejnym posiłkiem, popijając zimną lub letnią wodą o temperaturze nie wyższej niż 37°C. Nie należy jej żuć; trzeba połknąć ją jak najszybciej po włożeniu do ust. Źródło: ChPL Vivotif, pkt 4.2.",
    takeaway: "Vivotif to kapsułka dojelitowa — nie rozgryzaj jej i nie popijaj gorącym płynem.",
    boundary: "Przy niemożności połknięcia kapsułki nie improwizuj sposobu podania; należy zweryfikować możliwość zastosowania innej szczepionki."
  },
  {
    id: "chpl-vivotif-antibiotic-gap",
    title: "Vivotif — antybiotyk w trakcie cyklu",
    competency: "ChPL · Vivotif",
    estimatedMinutes: 2,
    brief: "Pacjent rozpoczął cykl Vivotif, ale w drugim dniu otrzymał antybiotyk z powodu zakażenia bakteryjnego.",
    task: "Co wynika z ChPL dotyczącej interakcji?",
    options: [
      { label: "Antybiotyk może zahamować szczepionkowe bakterie; szczepienie należy odroczyć w trakcie leczenia i zachować co najmniej 3 dni odstępu przed oraz po antybiotykoterapii", feedback: "Prawidłowo. Przy antybiotykach o długim działaniu może być potrzebny dłuższy odstęp." },
      { label: "Antybiotyk nie ma znaczenia, ponieważ szczepionka jest doustna", feedback: "Nie. Działanie przeciwbakteryjne może zahamować żywe drobnoustroje szczepionkowe." },
      { label: "Wystarczy przyjąć kolejną kapsułkę dwie godziny po antybiotyku", feedback: "Nie. ChPL określa odstęp liczony w dniach, a nie w godzinach." }
    ],
    correctOption: 0,
    explanation: "Leczenie antybiotykiem lub sulfonamidem o działaniu przeciwbakteryjnym może zahamować wzrost drobnoustrojów szczepionkowych. ChPL zaleca odroczenie Vivotif w trakcie leczenia oraz zachowanie co najmniej 3 dni przed rozpoczęciem i po zakończeniu takiego leczenia; przy antybiotykach długodziałających należy rozważyć dłuższy odstęp. Źródło: ChPL Vivotif, pkt 4.5.",
    takeaway: "Żywa doustna szczepionka bakteryjna i antybiotyk mogą się wzajemnie „minąć” — pamiętaj o odstępie liczonym w dniach.",
    boundary: "Nie opóźniaj koniecznego leczenia zakażenia w celu dokończenia szczepienia."
  },
  {
    id: "chpl-vivotif-malaria-prophylaxis",
    title: "Vivotif i profilaktyka malarii",
    competency: "ChPL · Vivotif",
    estimatedMinutes: 2,
    brief: "Podróżny ma przyjmować lek w profilaktyce malarii. Planuje rozpocząć go dzień po ostatniej kapsułce Vivotif.",
    task: "Jaki odstęp zaleca ChPL Vivotif?",
    options: [
      { label: "Co najmniej 3 dni między ostatnią kapsułką a rozpoczęciem profilaktyki malarii", feedback: "Tak. ChPL zaleca ukończenie cyklu Vivotif przed rozpoczęciem leków przeciwmalarycznych i zachowanie co najmniej 3 dni odstępu." },
      { label: "Nie ma potrzeby zachowania odstępu", feedback: "Nie. ChPL wskazuje konkretny odstęp co najmniej 3 dni." },
      { label: "Wystarczy 3 godziny", feedback: "Nie. ChPL podaje odstęp w dniach, nie godzinach." }
    ],
    correctOption: 0,
    explanation: "Jeżeli konieczna jest profilaktyka malarii, zaleca się zakończyć pełny cykl Vivotif przed jej rozpoczęciem. Należy zachować co najmniej 3 dni pomiędzy ostatnią dawką Vivotif a rozpoczęciem profilaktyki. Źródło: ChPL Vivotif, pkt 4.5.",
    takeaway: "Przy planowaniu szczepień podróżnych sprawdź nie tylko datę wyjazdu, lecz także termin rozpoczęcia chemioprofilaktyki.",
    boundary: "Dobór leku przeciwmalarycznego i jego termin rozpoczęcia wymagają odrębnej oceny."
  },
  {
    id: "chpl-typhim-age-single-dose",
    title: "Typhim Vi — jedna dawka czy seria?",
    competency: "ChPL · Typhim Vi",
    estimatedMinutes: 2,
    brief: "Dorosły podróżny nie był wcześniej szczepiony przeciw durowi brzusznemu. Pyta, ile dawek Typhim Vi obejmuje podstawowe uodpornienie.",
    task: "Jaki schemat podaje ChPL?",
    options: [
      { label: "Jedna dawka 0,5 ml", feedback: "Prawidłowo. ChPL opisuje jednorazowe podanie jednej dawki." },
      { label: "Dwie dawki w odstępie miesiąca", feedback: "Nie. Taki schemat nie jest schematem podstawowym opisanym w ChPL Typhim Vi." },
      { label: "Trzy dawki w dniach 1., 3. i 5.", feedback: "Nie. To schemat doustnego Vivotif, a nie iniekcyjnego Typhim Vi." }
    ],
    correctOption: 0,
    explanation: "Uodpornienie Typhim Vi uzyskuje się po jednorazowym podaniu jednej dawki 0,5 ml. Szczepionka jest przeznaczona dla dorosłych, młodzieży i dzieci po ukończeniu 2 lat. Źródło: ChPL Typhim Vi, pkt 4.1–4.2.",
    takeaway: "Nie przenoś schematu Vivotif na Typhim Vi: preparaty przeciw durowi mają różną postać i dawkowanie.",
    boundary: "Pytanie dotyczy schematu preparatu Typhim Vi, nie indywidualnych zaleceń podróżnych."
  },
  {
    id: "chpl-typhim-revaccination",
    title: "Typhim Vi — kiedy dawka przypominająca?",
    competency: "ChPL · Typhim Vi",
    estimatedMinutes: 2,
    brief: "Pacjent był szczepiony Typhim Vi trzy lata temu i nadal regularnie podróżuje do regionów endemicznego występowania duru brzusznego.",
    task: "Co zaleca ChPL, jeśli narażenie nadal się utrzymuje?",
    options: [
      { label: "Powtarzać szczepienie co 3 lata", feedback: "Tak. ChPL wskazuje powtarzanie szczepienia co 3 lata u osób nadal narażonych." },
      { label: "Powtarzać co roku", feedback: "Nie. ChPL nie wskazuje corocznego schematu przypominającego." },
      { label: "Nie podawać kolejnej dawki, ponieważ jedna dawka chroni dożywotnio", feedback: "Nie. ChPL wskazuje trzyletni odstęp przy utrzymującym się narażeniu." }
    ],
    correctOption: 0,
    explanation: "Jeśli osoba nadal jest narażona na zakażenie, szczepienie Typhim Vi należy powtarzać co 3 lata. Schemat jest taki sam u dorosłych, młodzieży i dzieci. Źródło: ChPL Typhim Vi, pkt 4.2.",
    takeaway: "Typhim Vi: dawka pojedyncza, a przy utrzymującym się narażeniu — przypomnienie co 3 lata.",
    boundary: "Termin szczepienia należy zestawić z datą ekspozycji i aktualnymi zaleceniami dla podróżnych."
  },
  {
    id: "chpl-typhim-coadmin",
    title: "Typhim Vi — szczepienia podczas jednej wizyty",
    competency: "ChPL · Typhim Vi",
    estimatedMinutes: 2,
    brief: "Podróżny ma zaplanowane tego samego dnia szczepienie Typhim Vi oraz szczepienie przeciw WZW A.",
    task: "Czy ChPL dopuszcza jednoczesne podanie tych szczepionek?",
    options: [
      { label: "Tak, w oddzielne miejsca ciała", feedback: "Prawidłowo. ChPL wymienia szczepionkę przeciw WZW A wśród preparatów, z którymi Typhim Vi może być podany jednocześnie." },
      { label: "Nie, zawsze trzeba zachować 4 tygodnie odstępu", feedback: "Nie. ChPL dopuszcza jednoczesne podanie wymienionych szczepionek." },
      { label: "Tak, ale oba preparaty należy zmieszać w jednej strzykawce", feedback: "Nie. Jednoczesne podanie oznacza oddzielne miejsca podania, a nie mieszanie preparatów." }
    ],
    correctOption: 0,
    explanation: "ChPL Typhim Vi wymienia możliwość jednoczesnego podania m.in. ze szczepionkami przeciw żółtej gorączce, błonicy, tężcowi, polio, wściekliźnie, meningokokom oraz WZW A i B. Należy podawać je w oddzielne miejsca. Źródło: ChPL Typhim Vi, pkt 4.5.",
    takeaway: "Znajomość listy szczepionek dopuszczonych do koadministracji pomaga sensownie planować szczepienia przed podróżą.",
    boundary: "Koadministracja nie oznacza mieszania szczepionek w jednej strzykawce."
  },
  {
    id: "chpl-typhim-immunosuppression",
    title: "Typhim Vi — osłabiona odpowiedź immunologiczna",
    competency: "ChPL · Typhim Vi",
    estimatedMinutes: 2,
    brief: "Pacjent przyjmuje leczenie immunosupresyjne i pyta, czy Typhim Vi zapewni mu taką samą odpowiedź jak osobie immunokompetentnej.",
    task: "Które stwierdzenie jest zgodne z ChPL?",
    options: [
      { label: "Immunogenność może być obniżona przez leczenie immunosupresyjne lub niedobory odporności", feedback: "Tak. ChPL wskazuje możliwość obniżonej odpowiedzi immunologicznej." },
      { label: "Leczenie immunosupresyjne zawsze zwiększa odpowiedź na szczepionkę", feedback: "Nie. ChPL wskazuje możliwość obniżenia immunogenności." },
      { label: "ChPL gwarantuje pełną ochronę niezależnie od stanu odporności", feedback: "Nie. Nie ma takiej gwarancji; odpowiedź może być osłabiona." }
    ],
    correctOption: 0,
    explanation: "ChPL informuje, że immunogenność Typhim Vi może być obniżona przez leczenie immunosupresyjne lub niedobory odporności. To ostrzeżenie dotyczące możliwej odpowiedzi, a nie automatyczny wniosek o braku jakiejkolwiek odpowiedzi. Źródło: ChPL Typhim Vi, pkt 4.4.",
    takeaway: "Rozróżniaj możliwość słabszej odpowiedzi od przeciwwskazania do szczepienia.",
    boundary: "Pytanie nie rozstrzyga indywidualnej kwalifikacji pacjenta z immunosupresją."
  }
];
