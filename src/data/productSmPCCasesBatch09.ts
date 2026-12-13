import type { LearningCase } from "./learningCases";

/**
 * Dodatkowe przypadki praktyczne oparte na konkretnych zapisach ChPL.
 * Zakres ograniczony do preparatów spotykanych w rutynowej praktyce aptecznej.
 * Materiał edukacyjny — nie zastępuje kwalifikacji ani aktualnej dokumentacji produktu.
 */
export const productSmPCCasesBatch09: LearningCase[] = [
  {
    id: "chpl-encepur-egg-test-not-allergy",
    title: "Encepur Adults — dodatni test na białko jaja",
    competency: "ChPL · Encepur Adults",
    estimatedMinutes: 2,
    brief: "Pacjent zgłasza dodatni wynik testu skórnego na białko jaja kurzego. Nie opisuje reakcji alergicznej po spożyciu jaj ani po wcześniejszych szczepieniach. Pyta, czy sam wynik testu wyklucza Encepur Adults.",
    task: "Które stwierdzenie najwierniej oddaje zapis ChPL?",
    options: [
      { label: "Sam dodatni test skórny lub wynik ankiety, bez klinicznej alergii, nie oznacza automatycznie zwiększonego ryzyka po Encepur Adults.", feedback: "Tak. ChPL rozróżnia sam wynik testu lub ankiety od rzeczywistej alergii klinicznej." },
      { label: "Każdy dodatni test na białko jaja jest bezwzględnym przeciwwskazaniem.", feedback: "To nadmierne uproszczenie i nie oddaje zapisu ChPL dotyczącego samego wyniku testu." },
      { label: "Alergia na białko jaja nie ma żadnego znaczenia, nawet jeśli pacjent przebył ciężką reakcję alergiczną.", feedback: "Nie. Nie wolno przenosić informacji o samym teście na pacjenta z potwierdzoną reakcją kliniczną." }
    ],
    correctOption: 0,
    explanation: "ChPL wskazuje, że u osób uznanych za uczulone na białka kurze wyłącznie na podstawie ankiety lub dodatniego testu skórnego na ogół nie stwierdza się zwiększonego ryzyka związanego ze stosowaniem Encepur Adults. Jednocześnie ChPL wymienia albuminę jaja kurzego jako pozostałość procesu produkcji i opisuje nadwrażliwość na składniki jako przeciwwskazanie. Źródło: ChPL Encepur Adults, pkt 4.3–4.4.",
    takeaway: "Nie utożsamiaj dodatniego testu z potwierdzoną alergią kliniczną — ustal, jaka reakcja rzeczywiście wystąpiła.",
    boundary: "To rozróżnienie nie upoważnia do samodzielnego rozstrzygania ciężkiej alergii. Przy wiarygodnym wywiadzie reakcji klinicznej potrzebna jest indywidualna ocena."
  },
  {
    id: "chpl-encepur-acute-illness-deferral",
    title: "Encepur Adults — powrót do zdrowia po ostrej chorobie",
    competency: "ChPL · Encepur Adults",
    estimatedMinutes: 2,
    brief: "Pacjent zakończył leczenie ostrej choroby wymagającej terapii. Od wyzdrowienia minął tydzień. Chce dziś rozpocząć szczepienie Encepur Adults.",
    task: "Jaki zapis ChPL ma tu bezpośrednie znaczenie?",
    options: [
      { label: "Szczepionki nie należy podawać w ostrej fazie takiej choroby ani przez co najmniej 2 tygodnie po wyleczeniu.", feedback: "Prawidłowo. ChPL określa minimalny okres po wyleczeniu." },
      { label: "Po ustąpieniu gorączki szczepienie można zawsze wykonać następnego dnia.", feedback: "Nie. ChPL wskazuje co najmniej 2 tygodnie po wyleczeniu w opisanej sytuacji." },
      { label: "Każda przebyta infekcja oznacza trwałe przeciwwskazanie do Encepur Adults.", feedback: "Nie. ChPL opisuje odroczenie w określonej sytuacji, a nie trwały zakaz." }
    ],
    correctOption: 0,
    explanation: "ChPL Encepur Adults wskazuje, że szczepionki nie należy podawać osobom w ostrej fazie choroby wymagającej leczenia oraz w ciągu co najmniej 2 tygodni po wyleczeniu. W przedstawionym przypadku tydzień od wyzdrowienia nie spełnia tego warunku. Źródło: ChPL Encepur Adults, pkt 4.3.",
    takeaway: "Przy Encepur Adults sprawdź, czy pacjent zakończył ostrą chorobę wymagającą leczenia co najmniej 2 tygodnie wcześniej.",
    boundary: "Nie przenoś tego zapisu automatycznie na inne szczepionki — sprawdzaj ChPL konkretnego produktu."
  },
  {
    id: "chpl-encepur-subcutaneous-bleeding",
    title: "Encepur Adults — zaburzenia krzepnięcia i droga podania",
    competency: "ChPL · Encepur Adults",
    estimatedMinutes: 2,
    brief: "U pacjenta ze skazą krwotoczną rozważane jest szczepienie Encepur Adults. Zespół pyta, czy ChPL dopuszcza inną drogę niż domięśniowa.",
    task: "Która odpowiedź jest zgodna z ChPL?",
    options: [
      { label: "W uzasadnionych przypadkach, np. przy skazie krwotocznej, można rozważyć podanie podskórne; podanie donaczyniowe jest zabronione.", feedback: "Tak. ChPL opisuje podanie podskórne jako wyjątek, a nie rutynową drogę." },
      { label: "Podanie dożylne jest preferowane, ponieważ omija ryzyko krwiaka.", feedback: "Nie. ChPL bezwzględnie zabrania podania donaczyniowego." },
      { label: "Podanie podskórne jest standardową drogą u każdego pacjenta.", feedback: "Nie. Standardowo szczepionkę podaje się domięśniowo; droga podskórna jest możliwością w uzasadnionych przypadkach." }
    ],
    correctOption: 0,
    explanation: "Encepur Adults należy podawać domięśniowo, najlepiej w mięsień naramienny. ChPL dopuszcza podanie podskórne w uzasadnionych przypadkach, np. u pacjentów ze skazą krwotoczną, i wyraźnie zabrania podania donaczyniowego. Źródło: ChPL Encepur Adults, pkt 4.2 i 4.4.",
    takeaway: "Podskórnie tylko w uzasadnionym przypadku; Encepur Adults nigdy donaczyniowo.",
    boundary: "Zmiana drogi podania wymaga uzasadnienia klinicznego i zgodności z obowiązującymi procedurami."
  },
  {
    id: "chpl-engerixb-adult-strength",
    title: "Engerix B — właściwa moc dla dorosłego",
    competency: "ChPL · Engerix B",
    estimatedMinutes: 2,
    brief: "Do apteki zgłasza się 34-letni pacjent rozpoczynający szczepienie przeciw WZW B preparatem Engerix B. Na półce dostępne są opakowania 10 mikrogramów/0,5 ml oraz 20 mikrogramów/1 ml.",
    task: "Która moc jest przeznaczona standardowo dla osoby w tym wieku?",
    options: [
      { label: "20 mikrogramów w 1 ml — dawka przeznaczona dla osób od 16. roku życia.", feedback: "Prawidłowo. ChPL przypisuje dawkę 20 mikrogramów/1 ml osobom od 16 lat." },
      { label: "10 mikrogramów w 0,5 ml — jest to standardowa dawka dla wszystkich dorosłych.", feedback: "Nie. Ta moc jest przeznaczona zasadniczo dla osób do 15. roku życia włącznie." },
      { label: "Obie moce są zawsze równoważne u dorosłych i można je zamieniać bez zmiany schematu.", feedback: "Nie. Nie należy ignorować mocy, objętości ani wskazań opisanych w ChPL." }
    ],
    correctOption: 0,
    explanation: "ChPL Engerix B 20 mikrogramów wskazuje dawkę 20 µg w 1 ml dla osób w wieku od 16 lat. Preparat 10 µg/0,5 ml jest przeznaczony dla noworodków, niemowląt, dzieci i młodzieży do 15 lat włącznie. Istnieje odrębny wyjątek dotyczący zastosowania dawki 20 µg u osób w wieku 11–15 lat według schematu dwudawkowego przy spełnieniu określonych warunków. Źródło: ChPL Engerix B 20 µg, pkt 4.2.",
    takeaway: "U dorosłego standardowa dawka Engerix B to 20 µg/1 ml — zawsze sprawdź moc i objętość opakowania.",
    boundary: "To pytanie dotyczy dawki produktu, nie indywidualnego schematu. Niewydolność nerek i inne szczególne sytuacje mają odrębne zasady."
  },
  {
    id: "chpl-engerixb-mild-infection",
    title: "Engerix B — łagodna infekcja bez gorączki",
    competency: "ChPL · Engerix B",
    estimatedMinutes: 2,
    brief: "Pacjent rozpoczynający szczepienie Engerix B ma lekki katar i niewielki ból gardła. Nie gorączkuje, czuje się dobrze i nie wymaga leczenia ostrej choroby.",
    task: "Jak ChPL odnosi się do łagodnych infekcji?",
    options: [
      { label: "Łagodne infekcje nie stanowią przeciwwskazania do podania Engerix B.", feedback: "Tak. ChPL wyraźnie odróżnia łagodne infekcje od ostrych chorób przebiegających z gorączką." },
      { label: "Każdy katar wymaga odroczenia szczepienia o co najmniej 2 tygodnie.", feedback: "Nie. Taki zapis nie dotyczy każdej łagodnej infekcji." },
      { label: "Szczepienie jest możliwe tylko po zastosowaniu antybiotyku.", feedback: "Nie. Antybiotyk nie jest warunkiem podania szczepionki." }
    ],
    correctOption: 0,
    explanation: "ChPL Engerix B wskazuje, że szczepienie należy odroczyć w okresie ostrych chorób przebiegających z gorączką, natomiast łagodne infekcje nie stanowią przeciwwskazania. Źródło: ChPL Engerix B 10 µg, pkt 4.3; analogiczny zapis w ChPL Engerix B 20 µg należy sprawdzić dla stosowanego wariantu.",
    takeaway: "Nie utożsamiaj lekkiego kataru z ostrą chorobą przebiegającą z gorączką.",
    boundary: "Przypadek zakłada łagodne objawy i brak gorączki. Stan pacjenta oraz właściwą ChPL należy ocenić indywidualnie."
  },
  {
    id: "chpl-engerixb-route-no-gluteal",
    title: "Engerix B — dlaczego nie podawać w pośladek?",
    competency: "ChPL · Engerix B",
    estimatedMinutes: 2,
    brief: "W dokumentacji szczepień pacjenta zapisano, że poprzednią dawkę Engerix B podano domięśniowo w okolicę pośladkową. Pacjent pyta, czy miejsce podania ma znaczenie dla odpowiedzi poszczepiennej.",
    task: "Który zapis ChPL należy zapamiętać?",
    options: [
      { label: "Nie należy podawać Engerix B w mięsień pośladkowy ani śródskórnie, ponieważ może to prowadzić do niższego poziomu przeciwciał.", feedback: "Prawidłowo. ChPL wskazuje właściwą drogę i miejsca podania oraz konsekwencję niewłaściwego podania." },
      { label: "Podanie w pośladek jest preferowane u dorosłych, bo zapewnia silniejszą odpowiedź.", feedback: "Nie. ChPL odradza tę lokalizację." },
      { label: "Droga podania nie ma znaczenia, jeśli dawka objętościowa była prawidłowa.", feedback: "Nie. Miejsce i droga podania wpływają na odpowiedź immunologiczną." }
    ],
    correctOption: 0,
    explanation: "ChPL Engerix B zaleca podanie domięśniowe w mięsień naramienny u dorosłych. Nie należy podawać szczepionki w mięsień pośladkowy ani śródskórnie, ponieważ może to prowadzić do uzyskania niższego poziomu przeciwciał anty-HBs. Szczepionki nie wolno podawać dożylnie. Źródło: ChPL Engerix B 20 µg, pkt 4.2 i 4.4.",
    takeaway: "Engerix B u dorosłych podaje się domięśniowo w mięsień naramienny — nie w pośladek, nie śródskórnie i nigdy dożylnie.",
    boundary: "Nie oceniaj skuteczności wcześniejszej dawki wyłącznie na podstawie miejsca wkłucia. Dalsze postępowanie wymaga oceny historii szczepień i ewentualnych badań zgodnie z zaleceniami."
  },
  {
    id: "chpl-engerixb-hbig-separate-sites",
    title: "Engerix B i immunoglobulina anty-HBs — dwa miejsca",
    competency: "ChPL · Engerix B",
    estimatedMinutes: 2,
    brief: "W ramach postępowania po możliwym narażeniu na HBV lekarz zlecił pierwszą dawkę Engerix B oraz immunoglobulinę anty-HBs podczas tej samej wizyty.",
    task: "Jak należy rozmieścić oba wstrzyknięcia zgodnie z ChPL?",
    options: [
      { label: "Podać je w dwa różne miejsca wstrzyknięcia.", feedback: "Tak. ChPL dopuszcza jednoczesne podanie, ale wymaga dwóch różnych miejsc." },
      { label: "Zmieszać oba preparaty w jednej strzykawce.", feedback: "Nie. To odrębne produkty i nie należy ich mieszać." },
      { label: "Podać oba preparaty w to samo miejsce, aby ułatwić obserwację reakcji.", feedback: "Nie. ChPL wskazuje dwa różne miejsca podania." }
    ],
    correctOption: 0,
    explanation: "W przypadku stwierdzonego lub przypuszczalnego bezpośredniego narażenia na HBV ChPL Engerix B dopuszcza podanie pierwszej dawki szczepionki równocześnie z immunoglobuliną ludzką przeciw HBV. Wstrzyknięcia muszą być wykonane w dwa różne miejsca. Opisane postępowanie wymaga pilnej oceny i realizacji zgodnie z właściwymi procedurami poekspozycyjnymi. Źródło: ChPL Engerix B 20 µg, pkt 4.2 i 4.5.",
    takeaway: "Engerix B i HBIg mogą być podane jednocześnie, ale w dwa różne miejsca.",
    boundary: "To nie jest instrukcja samodzielnego prowadzenia profilaktyki poekspozycyjnej. Narażenie na HBV wymaga pilnego postępowania według aktualnych procedur."
  }
];
