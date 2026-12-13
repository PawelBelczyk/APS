import type { LearningCase } from "./learningCases";

const niaCoadministration = "https://www.nia.gov.pl/szczepienia-w-aptece/";
const pzhQualification = "https://szczepienia.pzh.gov.pl/kwalifikacja-do-szczepienia/?strona=1";
const pzhContraindications = "https://szczepienia.pzh.gov.pl/faq/jakie-sa-przeciwwskazania-do-szczepien-doroslych/";
const gisGuidance = "https://www.gov.pl/web/gis/wytyczne-i-zalecenia-gis-i-gif-dla-punktow-szczepien";

/**
 * Podstawy szczepień — wiedza przekrojowa dla farmaceutów.
 * To zasady ogólne; w przypadku konkretnego produktu zawsze sprawdź jego ChPL
 * oraz aktualne zalecenia krajowe.
 */
export const generalVaccinationCases: LearningCase[] = [
  {
    id: "general-vaccination-coadministration-same-visit",
    title: "Kilka szczepień podczas jednej wizyty",
    competency: "Podstawy szczepień · koadministracja",
    estimatedMinutes: 2,
    brief: "Do apteki zgłasza się 68-letni pacjent, który kwalifikuje się do szczepienia przeciw grypie i pneumokokom. Pyta, czy musi przyjść dwa razy, aby zachować odstęp między szczepionkami.",
    task: "Która odpowiedź najlepiej odzwierciedla aktualne rekomendacje dla dorosłych?",
    options: [
      { label: "Co do zasady szczepienia można wykonać podczas jednej wizyty, w różne miejsca anatomiczne, o ile nie ma przeciwwskazania, ograniczenia ChPL ani szczególnego powodu klinicznego do odstępu.", feedback: "Prawidłowo. Aktualne rekomendacje dla dorosłych preferują realizację potrzebnych szczepień podczas jednej wizyty, jeśli nie ma konkretnego ograniczenia." },
      { label: "Między każdą szczepionką trzeba zachować co najmniej 4 tygodnie.", feedback: "Nie. Taki odstęp nie jest ogólną zasadą dla wszystkich szczepionek." },
      { label: "Szczepionki można podać jednocześnie tylko wtedy, gdy zostaną zmieszane w jednej strzykawce.", feedback: "Nie. Szczepionek nie należy mieszać w jednej strzykawce, chyba że dokumentacja konkretnego produktu wyraźnie to przewiduje." }
    ],
    correctOption: 0,
    explanation: "Rekomendacja NIA oparta na uaktualnionych polskich zaleceniach ekspertów wskazuje, że dorosłemu kwalifikującemu się do kilku szczepień należy co do zasady podać je podczas jednej wizyty, chyba że istnieje udokumentowane przeciwwskazanie, ograniczenie ChPL lub uzasadniony klinicznie odstęp. Preparaty podaje się w różne miejsca anatomiczne; nie miesza się ich w jednej strzykawce. Źródło: NIA, „Koadministracja — najważniejsze szczepienia w praktyce aptecznej” (2026).",
    takeaway: "Nie twórz odstępu „na wszelki wypadek”. Najpierw sprawdź zalecenia i ChPL konkretnej kombinacji.",
    boundary: "To reguła ogólna dla dorosłych, a nie zgoda na każdą możliwą kombinację. Ograniczenia konkretnego produktu i aktualne zalecenia mają pierwszeństwo.",
    sources: [
      { label: "NIA — koadministracja szczepień w praktyce aptecznej (2026)", url: niaCoadministration }
    ]
  },
  {
    id: "general-vaccination-live-live-spacing",
    title: "Dwie szczepionki żywe — odstęp",
    competency: "Podstawy szczepień · szczepionki żywe",
    estimatedMinutes: 2,
    brief: "Pacjent otrzymał szczepionkę żywą podawaną we wstrzyknięciu. Po dwóch tygodniach zgłasza się na kolejną żywą szczepionkę przeciwwirusową. Nie ma możliwości podania ich tego samego dnia.",
    task: "Jaka zasada odstępu jest ogólnie stosowana dla dwóch żywych szczepionek przeciwwirusowych podawanych w różne dni?",
    options: [
      { label: "Zachować co najmniej 4 tygodnie odstępu.", feedback: "Tak. Żywe szczepionki przeciwwirusowe podaje się tego samego dnia albo — jeśli w różne dni — z odstępem co najmniej 4 tygodni." },
      { label: "Wystarczy odstęp 24 godzin.", feedback: "Nie. Dla tej kombinacji ogólna zasada przewiduje dłuższy odstęp." },
      { label: "Zawsze trzeba zachować 6 miesięcy.", feedback: "Nie. Nie jest to ogólna zasada dla dwóch żywych szczepionek przeciwwirusowych." }
    ],
    correctOption: 0,
    explanation: "Zgodnie z materiałem edukacyjnym PZH szczepionki atenuowane można podawać na jednej wizycie lub w odstępie minimum 4 tygodni. Zasada dotyczy odpowiednich szczepionek żywych; zawsze sprawdź ChPL obu produktów i szczególne zalecenia dla danej kombinacji. Źródło: Szczepienia.Info, „Kwalifikacja do szczepienia”.",
    takeaway: "Dwie żywe szczepionki przeciwwirusowe: tego samego dnia albo co najmniej 4 tygodnie odstępu.",
    boundary: "Nie przenoś tej reguły automatycznie na wszystkie produkty biologiczne i wszystkie drogi podania. Sprawdź kategorię obu szczepionek i ich ChPL.",
    sources: [
      { label: "PZH — kwalifikacja do szczepienia, odstępy między szczepionkami", url: pzhQualification }
    ]
  },
  {
    id: "general-vaccination-inactivated-live-spacing",
    title: "Szczepionka inaktywowana i żywa",
    competency: "Podstawy szczepień · rodzaje szczepionek",
    estimatedMinutes: 2,
    brief: "Pacjent otrzymał szczepionkę inaktywowaną, a kilka dni później chce otrzymać szczepionkę żywą. Pyta, czy musi odczekać miesiąc.",
    task: "Które stwierdzenie jest najtrafniejsze?",
    options: [
      { label: "Szczepionki inaktywowane i żywe można zasadniczo podawać podczas jednej wizyty lub w dowolnych odstępach, z uwzględnieniem ChPL i szczególnych zaleceń.", feedback: "Prawidłowo. Ogólna reguła nie wymaga miesięcznego odstępu między szczepionką inaktywowaną a żywą." },
      { label: "Zawsze trzeba zachować co najmniej 4 tygodnie.", feedback: "Nie. Minimalny odstęp 4 tygodni dotyczy określonych kombinacji szczepionek żywych, a nie każdej pary." },
      { label: "Szczepionki żywe można podawać dopiero 6 miesięcy po każdej szczepionce inaktywowanej.", feedback: "Nie. Nie jest to ogólna zasada." }
    ],
    correctOption: 0,
    explanation: "PZH wskazuje, że szczepionki inaktywowane oraz kombinacje szczepionek inaktywowanych i atenuowanych można podawać na jednej wizycie lub w dowolnych odstępach czasu. W przypadku konkretnego produktu należy jednak sprawdzić jego ChPL oraz aktualne zalecenia. Źródło: Szczepienia.Info, „Kwalifikacja do szczepienia”.",
    takeaway: "Nie stosuj odstępu 4 tygodni do każdej pary szczepionek — rozróżnij typy preparatów.",
    boundary: "To zasada ogólna. Nie zastępuje ograniczeń dotyczących konkretnego produktu, schematu ani szczególnej sytuacji pacjenta.",
    sources: [
      { label: "PZH — kwalifikacja do szczepienia, odstępy między szczepionkami", url: pzhQualification }
    ]
  },
  {
    id: "general-vaccination-mild-infection",
    title: "Katar przed szczepieniem",
    competency: "Podstawy szczepień · odroczenie",
    estimatedMinutes: 2,
    brief: "Pacjent zgłasza się na szczepienie przeciw grypie. Ma niewielki katar, bez gorączki i bez pogorszenia samopoczucia. Obawia się, że szczepienie trzeba przełożyć.",
    task: "Jak najlepiej zinterpretować sam fakt łagodnego przeziębienia?",
    options: [
      { label: "Łagodna infekcja, taka jak przeziębienie, sama w sobie nie jest przeciwwskazaniem; decyzja zależy od stanu pacjenta i ChPL konkretnej szczepionki.", feedback: "Prawidłowo. Łagodna infekcja nie jest automatycznym powodem odroczenia." },
      { label: "Każdy katar wymaga odroczenia szczepienia o 4 tygodnie.", feedback: "Nie. PZH wyraźnie odróżnia łagodną infekcję od ostrej choroby o ciężkim przebiegu." },
      { label: "Objawy infekcji nie mają znaczenia nawet przy ciężkim stanie i wysokiej gorączce.", feedback: "Nie. Ostra choroba o ciężkim lub średnio ciężkim przebiegu, zwłaszcza z wysoką gorączką, może uzasadniać odroczenie." }
    ],
    correctOption: 0,
    explanation: "PZH wskazuje, że łagodna choroba, np. przeziębienie, nie jest przeciwwskazaniem do szczepienia. Ostra choroba o ciężkim lub średnio ciężkim przebiegu, w tym wysoka gorączka, może uzasadniać odroczenie do poprawy stanu pacjenta. Ostatecznie należy uwzględnić ChPL konkretnego preparatu. Źródło: Szczepienia.Info, „Jakie są przeciwwskazania do szczepień dorosłych?”.",
    takeaway: "Katar bez istotnego pogorszenia stanu ≠ automatyczne odroczenie.",
    boundary: "Nie kwalifikuj wyłącznie na podstawie pojedynczego objawu. Oceń ogólny stan pacjenta i sprawdź ChPL szczepionki.",
    sources: [
      { label: "PZH — przeciwwskazania do szczepień dorosłych", url: pzhContraindications }
    ]
  },
  {
    id: "general-vaccination-anaphylaxis-history",
    title: "Anafilaksja po poprzedniej dawce",
    competency: "Podstawy szczepień · bezpieczeństwo",
    estimatedMinutes: 2,
    brief: "Pacjent zgłasza, że po poprzedniej dawce tej samej szczepionki wystąpiła u niego ciężka, uogólniona reakcja anafilaktyczna. Nie ma jeszcze dokumentacji zdarzenia.",
    task: "Jaki jest najbezpieczniejszy następny krok?",
    options: [
      { label: "Nie podawać kolejnej dawki automatycznie; wyjaśnić zdarzenie, zweryfikować produkt i skierować do oceny lekarskiej zgodnie z procedurą.", feedback: "Tak. Prawidłowo rozpoznana ciężka reakcja anafilaktyczna po poprzedniej dawce lub na składnik szczepionki jest zasadniczym przeciwwskazaniem." },
      { label: "Podać kolejną dawkę w inną kończynę i wydłużyć obserwację.", feedback: "Nie. Zmiana miejsca wkłucia ani dłuższa obserwacja nie znoszą przeciwwskazania." },
      { label: "Uznać, że brak dokumentacji oznacza, iż reakcja nie miała miejsca.", feedback: "Nie. Brak dokumentu nie unieważnia zgłoszenia pacjenta; wymaga ono wyjaśnienia." }
    ],
    correctOption: 0,
    explanation: "PZH wskazuje układową, nasilona reakcję anafilaktyczną po poprzedniej dawce szczepionki lub anafilaksję na składnik szczepionki jako przeciwwskazanie. W praktyce nie należy jednak rozpoznawać anafilaksji wyłącznie na podstawie nieprecyzyjnego opisu. Trzeba ustalić nazwę preparatu, objawy, czas ich wystąpienia i dokumentację oraz postąpić zgodnie z procedurą konsultacji. Źródło: Szczepienia.Info, „Jakie są przeciwwskazania do szczepień dorosłych?”.",
    takeaway: "Zgłoszona anafilaksja po poprzedniej dawce zatrzymuje automatyczne podanie — najpierw wyjaśnij zdarzenie.",
    boundary: "Nie każda wysypka, omdlenie ani miejscowy odczyn oznacza anafilaksję. Nie rozstrzygaj niejasnego zdarzenia bez odpowiedniej oceny.",
    sources: [
      { label: "PZH — przeciwwskazania do szczepień dorosłych", url: pzhContraindications }
    ]
  },
  {
    id: "general-vaccination-cold-chain-range",
    title: "Temperatura przechowywania szczepionek",
    competency: "Podstawy szczepień · łańcuch chłodniczy",
    estimatedMinutes: 2,
    brief: "Farmaceuta sprawdza lodówkę punktu szczepień. Większość przechowywanych preparatów wymaga standardowych warunków chłodniczych, ale nie pamięta, czy wystarczy ustawić urządzenie na 2–8°C i nie prowadzić dalszego monitorowania.",
    task: "Które postępowanie jest prawidłowe?",
    options: [
      { label: "Utrzymywać i monitorować warunki wymagane przez producenta; dla standardowych szczepionek chłodniczych jest to zwykle 2–8°C, z dokumentowaniem kontroli.", feedback: "Prawidłowo. Kluczowe są wymagania konkretnego produktu, monitorowanie i dokumentowanie warunków." },
      { label: "Ustawić 2–8°C raz i nie sprawdzać temperatury, jeśli lodówka działa.", feedback: "Nie. Samo ustawienie temperatury nie potwierdza, że warunki były zachowane przez cały czas." },
      { label: "Wszystkie szczepionki można bezpiecznie przechowywać w zamrażarce.", feedback: "Nie. Zamrożenie może uszkodzić szczepionkę; należy stosować warunki określone w ChPL." }
    ],
    correctOption: 0,
    explanation: "Wytyczne GIS i GIF dla punktów szczepień z 17.09.2026 wymagają przechowywania i transportu zgodnie z warunkami producenta oraz monitorowania i dokumentowania temperatury. Dla standardowych szczepionek wymagających chłodzenia typowy zakres wynosi 2–8°C, ale nie wolno zakładać, że identyczne warunki dotyczą każdego produktu. Źródło: GIS/GIF, „Wytyczne i zalecenia dla punktów szczepień”.",
    takeaway: "Nie zapamiętuj wyłącznie liczby 2–8°C — sprawdzaj ChPL, monitoruj i dokumentuj warunki.",
    boundary: "Warunki przechowywania mogą różnić się między produktami i etapami przygotowania. ChPL konkretnej szczepionki ma kluczowe znaczenie.",
    sources: [
      { label: "GIS/GIF — wytyczne dla punktów szczepień (17.09.2026)", url: gisGuidance }
    ]
  },
  {
    id: "general-vaccination-temperature-excursion",
    title: "Awaria lodówki — co zrobić ze szczepionkami?",
    competency: "Podstawy szczepień · przerwanie łańcucha chłodniczego",
    estimatedMinutes: 2,
    brief: "Rano farmaceuta stwierdza, że w nocy lodówka z preparatami szczepionkowymi przekroczyła dopuszczalny zakres temperatury. Nie wiadomo, jak długo trwało odchylenie.",
    task: "Co należy zrobić przed podaniem którejkolwiek z tych szczepionek?",
    options: [
      { label: "Zabezpieczyć i oznaczyć preparaty, wstrzymać ich użycie, odtworzyć dane o temperaturze i uzyskać ocenę zgodną z procedurą oraz wymaganiami producenta.", feedback: "Prawidłowo. Nie wolno podawać preparatu, dopóki nie zostanie wyjaśnione, czy zachował jakość." },
      { label: "Podawać je normalnie, jeśli wyglądają prawidłowo.", feedback: "Nie. Wygląd nie potwierdza zachowania jakości po odchyleniu temperatury." },
      { label: "Automatycznie wyrzucić wszystkie preparaty bez dokumentowania zdarzenia.", feedback: "Nie. Najpierw należy je zabezpieczyć i przeprowadzić ocenę zgodnie z procedurą; decyzja nie powinna być zgadywana." }
    ],
    correctOption: 0,
    explanation: "GIS/GIF zaleca, aby po podejrzeniu przerwania łańcucha chłodniczego zabezpieczyć szczepionki i nie podawać ich do czasu wyjaśnienia sytuacji. Należy przeanalizować zapisy monitorowania temperatury i postąpić zgodnie z procedurą oraz wymaganiami producenta. Nie wolno samodzielnie uznawać preparatu za bezpieczny tylko na podstawie wyglądu. Źródło: GIS/GIF, „Wytyczne i zalecenia dla punktów szczepień”.",
    takeaway: "Odchylenie temperatury = wstrzymaj użycie, zabezpiecz, udokumentuj i oceń. Nie zgaduj.",
    boundary: "Nie ma jednego uniwersalnego czasu ani zakresu odchylenia dopuszczalnego dla wszystkich szczepionek. Ocena musi dotyczyć konkretnego produktu i serii.",
    sources: [
      { label: "GIS/GIF — postępowanie przy naruszeniu łańcucha chłodniczego", url: gisGuidance }
    ]
  },
  {
    id: "general-vaccination-pre-administration-check",
    title: "Ostatnia kontrola przed podaniem",
    competency: "Podstawy szczepień · kontrola preparatu",
    estimatedMinutes: 2,
    brief: "Pacjent jest już przygotowany do szczepienia. Farmaceuta ma w ręku opakowanie preparatu, ale nie sprawdził jeszcze numeru serii ani terminu ważności.",
    task: "Który zestaw czynności powinien poprzedzać podanie?",
    options: [
      { label: "Potwierdzić pacjenta, nazwę i dawkę preparatu, termin ważności, numer serii, stan opakowania i wygląd szczepionki oraz właściwą drogę i miejsce podania.", feedback: "Tak. To podstawowa kontrola bezpieczeństwa wskazana w wytycznych dla punktów szczepień." },
      { label: "Wystarczy sprawdzić nazwę handlową; pozostałe dane są potrzebne tylko przy reklamacji.", feedback: "Nie. Weryfikacja obejmuje także dawkę, serię, ważność, opakowanie i sposób podania." },
      { label: "Sprawdzić wyłącznie temperaturę lodówki; nie trzeba oglądać opakowania ani preparatu.", feedback: "Nie. Prawidłowe przechowywanie nie zastępuje kontroli produktu przed podaniem." }
    ],
    correctOption: 0,
    explanation: "Wytyczne GIS/GIF wymieniają przed podaniem m.in. potwierdzenie tożsamości pacjenta i zgodności z dokumentacją, nazwę i dawkę szczepionki, termin ważności, numer serii, integralność opakowania, wygląd preparatu oraz właściwą drogę i okolicę podania. Źródło: GIS/GIF, „Wytyczne i zalecenia dla punktów szczepień”.",
    takeaway: "Przed wkłuciem: właściwy pacjent, właściwy produkt, dawka, seria, termin, wygląd i droga podania.",
    boundary: "To kontrola przed podaniem, a nie pełny proces kwalifikacji ani dokumentowania szczepienia. Stosuj również lokalną listę kontrolną i ChPL.",
    sources: [
      { label: "GIS/GIF — kontrola szczepionki przed podaniem", url: gisGuidance }
    ]
  }
];
