import type { LearningCase } from "./learningCases";

/**
 * Praktyczne przypadki dotyczące szczepień przeciw grypie w polskich aptekach.
 * Sezon 2026/2027. Materiał edukacyjny — przed użyciem klinicznym sprawdź
 * aktualną ChPL konkretnego opakowania i bieżące zalecenia.
 */
export const productSmPCCasesBatch10: LearningCase[] = [
  {
    id: "chpl-flu-age-product-selection",
    title: "Grypa — dobór preparatu do wieku",
    competency: "ChPL · Vaxigrip, Influvac, Efluelda",
    estimatedMinutes: 2,
    brief: "Do apteki zgłasza się 64-letni pacjent. Pyta, czy może otrzymać Efluelda zamiast standardowej szczepionki przeciw grypie.",
    task: "Która informacja o wskazaniach wiekowych jest prawidłowa?",
    options: [
      { label: "Efluelda jest wskazana od ukończenia 60 lat; Vaxigrip i Influvac od ukończenia 6. miesiąca życia.", feedback: "Tak. Granica wieku Efluelda jest wyższa niż dla standardowych preparatów." },
      { label: "Wszystkie trzy preparaty są wskazane dopiero od 65. roku życia.", feedback: "Nie. Vaxigrip i Influvac mają wskazanie od 6. miesiąca życia, a Efluelda od 60 lat." },
      { label: "Efluelda jest przeznaczona wyłącznie dla osób powyżej 75 lat.", feedback: "Nie. ChPL Efluelda wskazuje osoby dorosłe w wieku 60 lat i starsze." }
    ],
    correctOption: 0,
    explanation: "W sezonie 2026/2027 Vaxigrip i Influvac są przeznaczone dla osób od ukończenia 6. miesiąca życia. Efluelda jest szczepionką wysokodawkową wskazaną do czynnego uodpornienia osób dorosłych w wieku 60 lat i starszych. Źródło: ChPL Vaxigrip 2026/2027, Influvac 2026/2027 i Efluelda 2026/2027; Szczepienia.Info, sezon 2026/2027.",
    takeaway: "Efluelda: od 60 lat. Vaxigrip i Influvac: od 6. miesiąca życia.",
    boundary: "Wiek rejestracyjny nie jest jedynym elementem kwalifikacji. Sprawdź aktualną ChPL i zasady refundacji."
  },
  {
    id: "chpl-flu-efluelda-antigen-dose",
    title: "Efluelda — co oznacza wysoka dawka?",
    competency: "ChPL · Efluelda",
    estimatedMinutes: 2,
    brief: "Pacjent w wieku 68 lat porównuje Efluelda ze standardowym preparatem przeciw grypie. Zauważa, że na opakowaniu Efluelda podano 60 µg hemaglutyniny na szczep.",
    task: "Jak odnieść tę wartość do standardowej dawki szczepionki?",
    options: [
      { label: "Efluelda zawiera 60 µg HA każdego szczepu, a standardowe preparaty 15 µg HA każdego szczepu.", feedback: "Prawidłowo. Wysoka dawka oznacza czterokrotnie większą ilość hemaglutyniny na szczep." },
      { label: "Efluelda zawiera 60 µg łącznie na wszystkie szczepy, a standardowa 15 µg łącznie.", feedback: "Nie. Wartość odnosi się do każdego szczepu, nie do całej dawki." },
      { label: "Efluelda zawiera cztery razy więcej objętości szczepionki.", feedback: "Nie. Objętość dawki pozostaje 0,5 ml; zwiększona jest zawartość antygenu." }
    ],
    correctOption: 0,
    explanation: "W sezonie 2026/2027 Efluelda zawiera 60 µg hemaglutyniny na każdy z trzech szczepów w dawce 0,5 ml. Standardowe preparaty Influvac i Vaxigrip zawierają 15 µg HA na każdy szczep w dawce 0,5 ml. To różnica w ilości antygenu, a nie w objętości dawki. Źródło: ChPL Efluelda, Influvac i Vaxigrip 2026/2027.",
    takeaway: "Efluelda: 60 µg HA na szczep. Standard: 15 µg HA na szczep. Objętość: 0,5 ml.",
    boundary: "Nie utożsamiaj większej zawartości antygenu z możliwością samodzielnego zmieniania dawki lub schematu."
  },
  {
    id: "chpl-flu-efluelda-age-threshold",
    title: "Efluelda — pacjent przed 60. urodzinami",
    competency: "ChPL · Efluelda",
    estimatedMinutes: 2,
    brief: "Pacjent ma 59 lat, choruje przewlekle i prosi o Efluelda, ponieważ słyszał, że szczepionka wysokodawkowa zapewnia silniejszą odpowiedź.",
    task: "Co wynika z ChPL Efluelda?",
    options: [
      { label: "Wskazanie obejmuje osoby dorosłe od ukończenia 60 lat; u 59-latka nie mieści się ono w zarejestrowanej grupie wieku.", feedback: "Tak. ChPL określa dolną granicę wieku na 60 lat." },
      { label: "Każda choroba przewlekła automatycznie obniża granicę wieku do 50 lat.", feedback: "Nie. ChPL nie ustanawia takiego wyjątku." },
      { label: "Wysoką dawkę można stosować w każdym wieku, jeśli pacjent o nią poprosi.", feedback: "Nie. Preferencja pacjenta nie zmienia wskazania rejestracyjnego." }
    ],
    correctOption: 0,
    explanation: "Efluelda jest wskazana do czynnego uodpornienia osób dorosłych w wieku 60 lat i starszych. Samo występowanie choroby przewlekłej ani preferencja pacjenta nie zmieniają granicy wieku określonej w ChPL. Źródło: ChPL Efluelda 2026/2027, pkt 4.1.",
    takeaway: "Nie obniżaj granicy wieku Efluelda na podstawie samego czynnika ryzyka.",
    boundary: "Przypadek dotyczy wskazania rejestracyjnego, nie oceny wszystkich dostępnych opcji szczepienia dla pacjenta."
  },
  {
    id: "chpl-flu-vaxigrip-pregnancy",
    title: "Vaxigrip — szczepienie w ciąży",
    competency: "ChPL · Vaxigrip",
    estimatedMinutes: 2,
    brief: "Pacjentka w drugim trymestrze ciąży pyta, czy Vaxigrip może być zastosowany w ciąży, czy powinna czekać do porodu.",
    task: "Która informacja jest zgodna z ChPL?",
    options: [
      { label: "Vaxigrip jest wskazany do czynnego uodpornienia dorosłych, w tym kobiet w ciąży.", feedback: "Prawidłowo. ChPL wyraźnie obejmuje kobiety w ciąży." },
      { label: "Vaxigrip można podać dopiero po zakończeniu karmienia piersią.", feedback: "Nie. Ciąża nie jest w ChPL przeciwwskazaniem do stosowania Vaxigrip." },
      { label: "Szczepienie matki chroni wyłącznie ją i nie ma znaczenia dla niemowlęcia.", feedback: "Nie. ChPL opisuje również bierną ochronę niemowlęcia do ukończenia 6. miesiąca życia po szczepieniu matki." }
    ],
    correctOption: 0,
    explanation: "ChPL Vaxigrip wskazuje czynne uodpornienie dorosłych, w tym kobiet w ciąży. Szczepienie kobiety w ciąży może również zapewnić bierną ochronę niemowlęciu od urodzenia do wieku poniżej 6 miesięcy. Źródło: ChPL Vaxigrip 2026/2027, pkt 4.1, 4.4, 4.6 i 5.1.",
    takeaway: "Vaxigrip może być stosowany w ciąży; ChPL opisuje także ochronę niemowlęcia po urodzeniu.",
    boundary: "To pytanie dotyczy wskazania produktu. Indywidualna kwalifikacja i termin szczepienia muszą uwzględniać aktualne zalecenia."
  },
  {
    id: "chpl-flu-vaxigrip-fever-deferral",
    title: "Vaxigrip — pacjent z gorączką",
    competency: "ChPL · Vaxigrip",
    estimatedMinutes: 2,
    brief: "Pacjent zgłasza się na szczepienie Vaxigrip. Ma ostrą infekcję i gorączkę 38,5°C. Chce mimo to wykonać szczepienie, ponieważ następnego dnia wyjeżdża.",
    task: "Co zaleca ChPL?",
    options: [
      { label: "Odroczyć szczepienie do czasu ustąpienia gorączki.", feedback: "Tak. ChPL wskazuje odroczenie u pacjentów z ostrą chorobą przebiegającą z gorączką." },
      { label: "Podać szczepionkę, jeśli pacjent przyjmie lek przeciwgorączkowy.", feedback: "Nie. Obniżenie temperatury lekiem nie usuwa przyczyny odroczenia." },
      { label: "Odraczać szczepienie zawsze o 4 tygodnie, niezależnie od przebiegu choroby.", feedback: "Nie. ChPL wiąże odroczenie z ustąpieniem gorączki, nie podaje tu stałego czterotygodniowego okresu." }
    ],
    correctOption: 0,
    explanation: "ChPL Vaxigrip zaleca odroczenie szczepienia u pacjentów z ostrą chorobą przebiegającą z gorączką do czasu ustąpienia gorączki. Nie należy zastępować tej zasady doraźnym obniżeniem temperatury ani dopisywać nieokreślonego w ChPL stałego odstępu. Źródło: ChPL Vaxigrip 2026/2027, pkt 4.4.",
    takeaway: "Ostra choroba z gorączką: odrocz Vaxigrip do ustąpienia gorączki.",
    boundary: "Nie przenoś automatycznie szczegółowych zapisów jednego produktu na wszystkie szczepionki przeciw grypie."
  },
  {
    id: "chpl-flu-vaxigrip-route-coagulation",
    title: "Vaxigrip — zaburzenia krzepnięcia",
    competency: "ChPL · Vaxigrip",
    estimatedMinutes: 2,
    brief: "Pacjent z małopłytkowością ma otrzymać Vaxigrip. Pyta, czy z tego powodu szczepionkę należy podać podskórnie zamiast domięśniowo.",
    task: "Które stwierdzenie odpowiada ChPL?",
    options: [
      { label: "Vaxigrip można podać domięśniowo lub podskórnie; przy małopłytkowości i zaburzeniach krzepnięcia podanie domięśniowe wymaga ostrożności.", feedback: "Tak. ChPL dopuszcza drogę podskórną i wymaga ostrożności przy ryzyku krwawienia." },
      { label: "Vaxigrip należy podać dożylnie, aby uniknąć krwiaka.", feedback: "Nie. Podanie donaczyniowe jest zabronione." },
      { label: "Małopłytkowość jest zawsze bezwzględnym przeciwwskazaniem do każdej drogi podania.", feedback: "Nie. ChPL opisuje środek ostrożności dotyczący podania domięśniowego, a nie automatyczny zakaz każdej drogi." }
    ],
    correctOption: 0,
    explanation: "Preferowaną drogą podania Vaxigrip jest droga domięśniowa, ale ChPL dopuszcza również podanie podskórne. U osób z małopłytkowością lub zaburzeniami krzepnięcia należy zachować ostrożność z uwagi na możliwość krwawienia po podaniu domięśniowym. Szczepionki nie wolno podawać donaczyniowo. Źródło: ChPL Vaxigrip 2026/2027, pkt 4.2 i 4.4.",
    takeaway: "Vaxigrip: IM preferowane, SC dopuszczalne; przy zaburzeniach krzepnięcia zachowaj ostrożność.",
    boundary: "Wybór drogi podania wymaga oceny pacjenta i zgodności z aktualną ChPL oraz procedurą placówki."
  },
  {
    id: "chpl-flu-annual-revaccination",
    title: "Grypa — dlaczego szczepimy co sezon?",
    competency: "ChPL · szczepienia sezonowe",
    estimatedMinutes: 2,
    brief: "Pacjent otrzymał szczepionkę przeciw grypie w poprzednim sezonie. Pyta, dlaczego ma ponownie przyjąć dawkę, skoro szczepienie było wykonane prawidłowo.",
    task: "Które wyjaśnienie jest najbardziej trafne?",
    options: [
      { label: "Skład szczepionek jest aktualizowany w związku ze zmiennością wirusów, a ochrona poszczepienna utrzymuje się przez ograniczony czas.", feedback: "Prawidłowo. To dwa główne powody corocznego szczepienia." },
      { label: "Poprzednia dawka przestaje działać dokładnie po 12 miesiącach u każdego pacjenta.", feedback: "Nie. Nie należy przedstawiać ochrony jako identycznego, dokładnego terminu dla wszystkich." },
      { label: "Kolejna dawka jest konieczna wyłącznie wtedy, gdy pacjent chorował na grypę.", feedback: "Nie. Szczepienie sezonowe nie zależy od przebycia grypy w poprzednim sezonie." }
    ],
    correctOption: 0,
    explanation: "Wirusy grypy zmieniają się, dlatego skład szczepionek jest aktualizowany na kolejne sezony. Ponadto ochrona zapewniana przez szczepienie utrzymuje się przez ograniczony czas. Z tego powodu zaleca się szczepienie każdego roku. Źródło: ChPL Vaxigrip 2026/2027; Szczepienia.Info, Grypa — sezon 2026/2027.",
    takeaway: "Corocznie: aktualizowany skład szczepionki i ograniczony czas utrzymywania się ochrony.",
    boundary: "Nie wyznaczaj indywidualnego terminu szczepienia wyłącznie na podstawie daty poprzedniej dawki."
  },
  {
    id: "chpl-flu-vaxigrip-influvac-platform",
    title: "Influvac i Vaxigrip — czym różnią się preparaty?",
    competency: "ChPL · technologia szczepionek",
    estimatedMinutes: 2,
    brief: "Pacjent pyta, czy Influvac i Vaxigrip to dokładnie ten sam preparat, ponieważ oba są inaktywowanymi szczepionkami przeciw grypie i mają standardową dawkę 0,5 ml.",
    task: "Które porównanie jest prawidłowe?",
    options: [
      { label: "Influvac jest szczepionką podjednostkową, a Vaxigrip szczepionką z rozszczepionym wirionem.", feedback: "Tak. Oba preparaty są inaktywowane, ale różnią się charakterem antygenu." },
      { label: "Influvac jest szczepionką żywą donosową, a Vaxigrip inaktywowaną.", feedback: "Nie. Influvac również jest szczepionką inaktywowaną, podawaną we wstrzyknięciu." },
      { label: "Oba preparaty są wysokodawkowe i zawierają 60 µg HA na szczep.", feedback: "Nie. Standardowe Influvac i Vaxigrip zawierają 15 µg HA na szczep; wysokodawkową opcją jest Efluelda." }
    ],
    correctOption: 0,
    explanation: "Influvac jest inaktywowaną szczepionką podjednostkową zawierającą powierzchniowe białka wirusa grypy — hemaglutyninę i neuraminidazę. Vaxigrip jest inaktywowaną szczepionką typu split, zawierającą rozszczepione wiriony. W sezonie 2026/2027 oba standardowe preparaty zawierają 15 µg HA każdego z trzech szczepów w dawce 0,5 ml. Źródło: ChPL Influvac i Vaxigrip 2026/2027; Szczepienia.Info.",
    takeaway: "Influvac = podjednostkowa. Vaxigrip = split. Oba są inaktywowane.",
    boundary: "Różnica technologii nie oznacza automatycznie różnicy skuteczności u konkretnego pacjenta ani dowolnej zamienności."
  }
];
