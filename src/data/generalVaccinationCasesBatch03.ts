import type { LearningCase } from "./learningCases";

const niaEmergency = "https://www.nia.gov.pl/wp-content/uploads/2025/05/Rola-farmaceutow-w-procesie-immunizacji-osob-doroslych.pdf";
const gisNop = "https://www.gov.pl/web/gis/niepozadane-odczyny-poszczepienne-nop";

/** Sytuacje nagłe i NOP — praktyka aptecznego punktu szczepień. */
export const generalVaccinationCasesBatch03: LearningCase[] = [
  {
    id: "general-vaccination-anaphylaxis-recognition",
    title: "Po szczepieniu pojawia się duszność i obrzęk",
    competency: "Bezpieczeństwo · rozpoznawanie anafilaksji",
    estimatedMinutes: 2,
    brief: "Kilka minut po szczepieniu pacjent zaczyna zgłaszać narastający ucisk w gardle. Pojawia się chrypka, świszczący oddech i obrzęk warg. Na skórze widoczna jest pokrzywka.",
    task: "Które rozpoznanie i sposób reakcji są najbardziej właściwe?",
    options: [
      { label: "Typowy odczyn miejscowy — wystarczy chłodny okład.", feedback: "Nie. Objawy oddechowe i obrzęk poza miejscem wkłucia nie są zwykłym odczynem miejscowym." },
      { label: "Podejrzenie anafilaksji — natychmiast uruchomić procedurę ratunkową.", feedback: "Tak. Szybko narastające objawy obejmujące skórę i układ oddechowy po ekspozycji mogą oznaczać anafilaksję. Nie czekaj na dalsze pogorszenie." },
      { label: "Reakcja lękowa — pozostawić pacjenta samego na kilka minut.", feedback: "Nie. Nie wolno przypisywać takich objawów stresowi bez pilnej oceny. Chrypka, ucisk w gardle i świsty są objawami alarmowymi." }
    ],
    correctOption: 1,
    explanation: "Materiał NIA wymienia m.in. pokrzywkę, obrzęk twarzy lub języka, świsty, duszność, chrypkę, spadek ciśnienia i omdlenie jako objawy możliwej anafilaksji. W opisanej sytuacji należy natychmiast wezwać pomoc i wdrożyć procedurę ratunkową punktu szczepień.",
    takeaway: "Narastające objawy oddechowe lub krążeniowe po szczepieniu traktuj jako stan nagły.",
    boundary: "Pytanie uczy rozpoznawania sytuacji alarmowej. Nie zastępuje szkolenia z anafilaksji ani lokalnej procedury ratunkowej.",
    sources: [
      { label: "NIA — Rola farmaceuty w procesie immunizacji, reakcja anafilaktyczna", url: niaEmergency }
    ]
  },
  {
    id: "general-vaccination-anaphylaxis-adrenaline-priority",
    title: "Anafilaksja — co jest lekiem pierwszego wyboru?",
    competency: "Bezpieczeństwo · priorytety postępowania",
    estimatedMinutes: 2,
    brief: "U pacjenta po szczepieniu występują szybko narastająca duszność, uogólniona pokrzywka i osłabienie. Ktoś proponuje najpierw podać lek przeciwhistaminowy i poczekać na efekt.",
    task: "Które postępowanie jest właściwe w podejrzeniu anafilaksji?",
    options: [
      { label: "Podać wyłącznie lek przeciwhistaminowy i ocenić pacjenta po 30 minutach.", feedback: "Nie. Takie postępowanie opóźnia leczenie stanu bezpośredniego zagrożenia życia." },
      { label: "Podać lek przeciwgorączkowy, ponieważ objawy wystąpiły po szczepieniu.", feedback: "Nie. Lek przeciwgorączkowy nie leczy anafilaksji i nie odpowiada na objawy zagrażające drożności dróg oddechowych lub krążeniu." }
      { label: "Nie opóźniać leczenia ratunkowego — wezwać pomoc i podać adrenalinę zgodnie z procedurą.", feedback: "Prawidłowo. Adrenalina jest kluczowym lekiem w postępowaniu w anafilaksji; leki przeciwhistaminowe nie mogą opóźniać jej podania." },
    ],
    correctOption: 2,
    explanation: "W materiale NIA dotyczącym pierwszej pomocy w aptece postępowanie w anafilaksji obejmuje wezwanie pomocy, adrenalinę, zapewnienie drożności dróg oddechowych i monitorowanie pacjenta. Nie należy zastępować adrenaliny lekiem przeciwhistaminowym ani czekać na samoistne ustąpienie objawów.",
    takeaway: "Przy podejrzeniu anafilaksji nie odkładaj adrenaliny na rzecz leków objawowych.",
    boundary: "Sposób przygotowania i podania adrenaliny musi odpowiadać aktualnej procedurze, dostępnej postaci produktu i kompetencjom personelu.",
    sources: [
      { label: "NIA — Rola farmaceuty w procesie immunizacji, reakcja anafilaktyczna", url: niaEmergency }
    ]
  },
  {
    id: "general-vaccination-anaphylaxis-positioning",
    title: "Anafilaksja — bezpieczne ułożenie pacjenta",
    competency: "Bezpieczeństwo · pozycja pacjenta",
    estimatedMinutes: 2,
    brief: "Pacjent po szczepieniu ma objawy sugerujące anafilaksję i wyraźne osłabienie z zawrotami głowy. Chce wstać i przejść do poczekalni. U innego pacjenta dominowałaby nasilona duszność.",
    task: "Która zasada doboru pozycji jest zgodna z materiałem szkoleniowym NIA?",
    options: [
      { label: "Nie pozwalać pacjentowi wstawać; dobrać bezpieczną pozycję do objawów i stanu świadomości.", feedback: "Tak. Przy spadku ciśnienia stosuje się pozycję na plecach z uniesionymi nogami; przy duszności pozycję siedzącą, a u nieprzytomnego oddychającego — bezpieczną pozycję boczną." },
      { label: "Każdego pacjenta ułożyć płasko na plecach, niezależnie od duszności i świadomości.", feedback: "Nie. Pozycję dobiera się do stanu pacjenta; materiał NIA rozróżnia m.in. hipotonię, duszność i nieprzytomność z zachowanym oddechem." },
      { label: "Pozwolić pacjentowi chodzić, aby ocenić, czy zawroty głowy ustępują.", feedback: "Nie. Wstawanie i chodzenie mogą pogorszyć stan pacjenta z zaburzeniami krążenia i zwiększają ryzyko upadku." }
    ],
    correctOption: 0,
    explanation: "NIA opisuje różne pozycje zależnie od obrazu klinicznego: na plecach z uniesionymi nogami przy spadku ciśnienia, siedzącą przy duszności oraz boczną bezpieczną u osoby nieprzytomnej, ale oddychającej. Pacjent z podejrzeniem anafilaksji nie powinien samodzielnie wstawać ani chodzić.",
    takeaway: "Nie każ pacjentowi wstawać. Ułożenie dobierz do krążenia, oddychania i świadomości.",
    boundary: "W realnym zdarzeniu postępuj według przeszkolenia i procedury ratunkowej; priorytetem jest wezwanie zespołu ratownictwa medycznego.",
    sources: [
      { label: "NIA — Rola farmaceuty w procesie immunizacji, reakcja anafilaktyczna", url: niaEmergency }
    ]
  },
  {
    id: "general-vaccination-adrenaline-formulation-route",
    title: "Adrenalina — sprawdź stężenie i drogę podania",
    competency: "Bezpieczeństwo · przygotowanie zestawu ratunkowego",
    estimatedMinutes: 2,
    brief: "W zestawie ratunkowym znajdują się różne postaci adrenaliny. W sytuacji nagłej pracownik sięga po ampułko-strzykawkę opisaną jako 1 mg/10 ml i chce użyć jej domięśniowo.",
    task: "Co należy wiedzieć przed użyciem preparatu?",
    options: [
      { label: "Każda postać adrenaliny ma takie samo stężenie, więc droga podania nie ma znaczenia.", feedback: "Nie. Pomylenie stężeń i dróg podania może doprowadzić do poważnego błędu." },
      { label: "Nie utożsamiać różnych stężeń i postaci; roztwór 1 mg/10 ml jest przeznaczony do podania dożylnego, nie domięśniowego w ostrej anafilaksji.", feedback: "Prawidłowo. Materiał NIA wyraźnie odróżnia tę postać od preparatów stosowanych domięśniowo." },
      { label: "Preparat 1 mg/10 ml jest zawsze właściwy do podania domięśniowego, bo zawiera adrenalinę.", feedback: "Nie. Sam fakt, że substancją jest adrenalina, nie oznacza zamienności postaci i dróg podania." }
    ],
    correctOption: 1,
    explanation: "Materiał NIA rozróżnia roztwór 1 mg/ml oraz postaci 300 µg/0,3 ml lub 150 µg/0,3 ml przeznaczone do podania domięśniowego od roztworu 1 mg/10 ml, który podaje się dożylnie i którego nie zaleca się do domięśniowego leczenia ostrej reakcji anafilaktycznej. Zestaw i procedura muszą być znane personelowi przed rozpoczęciem szczepień.",
    takeaway: "Przed użyciem adrenaliny zawsze sprawdź stężenie, postać i właściwą drogę podania.",
    boundary: "To ćwiczenie zapobiega pomyleniu postaci leku. Nie jest instrukcją dawkowania ani zamiennikiem szkolenia praktycznego.",
    sources: [
      { label: "NIA — Rola farmaceuty w procesie immunizacji, adrenalina we wstrząsie anafilaktycznym", url: niaEmergency }
    ]
  },
  {
    id: "general-vaccination-anaphylaxis-improvement-monitoring",
    title: "Objawy ustąpiły po adrenalinie — czy można zakończyć pomoc?",
    competency: "Bezpieczeństwo · monitorowanie po interwencji",
    estimatedMinutes: 2,
    brief: "Po wdrożeniu procedury ratunkowej i podaniu adrenaliny pacjent mówi, że oddycha już łatwiej. Chce wrócić do domu, zanim przyjedzie zespół ratownictwa medycznego.",
    task: "Jak powinien postąpić personel punktu szczepień?",
    options: [
      { label: "Pozwolić pacjentowi wyjść, jeśli subiektywnie czuje się lepiej.", feedback: "Nie. Chwilowa poprawa nie jest podstawą do zakończenia nadzoru po podejrzeniu anafilaksji." },
      { label: "Zakończyć obserwację i ograniczyć się do zapisania zdarzenia w dokumentacji.", feedback: "Nie. Dokumentacja jest ważna, ale nie zastępuje dalszej opieki i przekazania pacjenta zespołowi ratunkowemu." }
      { label: "Kontynuować nadzór, monitorować oddech, tętno i świadomość oraz przekazać pacjenta zespołowi ratownictwa medycznego.", feedback: "Tak. Poprawa objawów nie kończy postępowania w stanie nagłym; NIA zaleca monitorowanie do przybycia służb ratunkowych." },
    ],
    correctOption: 2,
    explanation: "W materiale NIA wskazano monitorowanie oddechu, tętna i poziomu świadomości do czasu przybycia służb ratunkowych. W przypadku utrzymywania się lub nawrotu objawów należy kontynuować działania zgodnie z procedurą i poleceniami dyspozytora lub zespołu ratownictwa.",
    takeaway: "Poprawa po interwencji nie oznacza, że pacjent może samodzielnie opuścić punkt szczepień.",
    boundary: "Materiał edukacyjny nie określa czasu obserwacji szpitalnej. O dalszym postępowaniu decyduje zespół medyczny.",
    sources: [
      { label: "NIA — Rola farmaceuty w procesie immunizacji, reakcja anafilaktyczna", url: niaEmergency }
    ]
  },
  {
    id: "general-vaccination-common-local-reaction",
    title: "Ból ramienia i niewielka gorączka dzień po szczepieniu",
    competency: "NOP · typowe reakcje po szczepieniu",
    estimatedMinutes: 2,
    brief: "Pacjent dzień po szczepieniu zgłasza tkliwość ramienia, niewielkie zaczerwienienie i podwyższoną temperaturę. Czuje się ogólnie dobrze, objawy nie nasilają się i nie ma duszności ani obrzęku twarzy.",
    task: "Jak najlepiej wyjaśnić tę sytuację?",
    options: [
      { label: "To mogą być typowe, łagodne reakcje po szczepieniu; należy przekazać zalecenia obserwacji i wskazać objawy alarmowe.", feedback: "Tak. GIS wymienia podwyższoną temperaturę, tkliwość i zaczerwienienie miejsca wkłucia wśród najczęściej obserwowanych łagodnych reakcji." },
      { label: "Każda gorączka po szczepieniu oznacza ciężki NOP i wymaga wezwania pogotowia.", feedback: "Nie. O pilności decyduje obraz kliniczny i nasilenie objawów, a nie sam fakt wystąpienia podwyższonej temperatury." },
      { label: "Objawy należy zignorować, ponieważ po szczepieniu nie występują działania niepożądane.", feedback: "Nie. Pacjent powinien otrzymać rzetelną informację, jakich reakcji może się spodziewać i kiedy szukać pomocy." }
    ],
    correctOption: 0,
    explanation: "GIS wskazuje podwyższoną temperaturę, tkliwość i zaczerwienienie w miejscu wkłucia jako częste łagodne reakcje. W opisanym przypadku, przy dobrym stanie ogólnym i braku objawów alarmowych, można wyjaśnić typowy przebieg i zalecić obserwację. Narastające, nietypowe lub ciężkie objawy wymagają oceny medycznej.",
    takeaway: "Wyjaśniaj typowe odczyny, ale zawsze informuj pacjenta, jakie objawy wymagają pilnej pomocy.",
    boundary: "Nie rozpoznawaj NOP wyłącznie na podstawie krótkiego opisu. Jeśli stan pacjenta budzi niepokój, skieruj go do odpowiedniej pomocy medycznej.",
    sources: [
      { label: "GIS — Niepożądane odczyny poszczepienne (NOP)", url: gisNop }
    ]
  },
  {
    id: "general-vaccination-nop-temporal-association",
    title: "Objaw po szczepieniu — czy to dowód związku przyczynowego?",
    competency: "NOP · interpretacja zdarzeń",
    estimatedMinutes: 2,
    brief: "Pacjent zgłasza dolegliwość, która pojawiła się kilka dni po szczepieniu. Jest przekonany, że szczepionka na pewno ją spowodowała i oczekuje jednoznacznego potwierdzenia.",
    task: "Które wyjaśnienie jest najbardziej rzetelne?",
    options: [
      { label: "Każdy objaw występujący po szczepieniu jest na pewno spowodowany szczepionką.", feedback: "Nie. Następstwo czasowe nie przesądza o związku przyczynowo-skutkowym." },
      { label: "Zdarzenie po szczepieniu może być NOP w rozumieniu definicji czasowej, ale sam związek czasowy nie dowodzi przyczynowości.", feedback: "Prawidłowo. GIS podkreśla, że zdarzenie może być reakcją organizmu, skutkiem błędu podania albo koincydencją niezwiązaną ze szczepieniem." },
      { label: "Jeżeli objaw nie wystąpił bezpośrednio po podaniu, nie może być NOP.", feedback: "Nie. Definicja GIS obejmuje określony okres po szczepieniu, a nie wyłącznie pierwsze minuty." }
    ],
    correctOption: 1,
    explanation: "GIS opisuje NOP jako niepożądany objaw chorobowy występujący w określonym czasie po szczepieniu. Wśród możliwych przyczyn wymienia indywidualną reakcję organizmu, nieprawidłowe podanie oraz koincydencję. Związek czasowy jest podstawą do oceny zdarzenia, ale sam nie dowodzi, że szczepionka była jego przyczyną.",
    takeaway: "„Po szczepieniu” nie znaczy automatycznie „z powodu szczepienia”.",
    boundary: "To pytanie dotyczy definicji i komunikacji. Ocena konkretnego zdarzenia wymaga danych klinicznych i właściwej ścieżki zgłoszenia.",
    sources: [
      { label: "GIS — Niepożądane odczyny poszczepienne (NOP)", url: gisNop }
    ]
  },
  {
    id: "general-vaccination-nop-reporting-route",
    title: "Pacjent chce zgłosić podejrzenie NOP",
    competency: "NOP · zgłaszanie i odpowiedzialność",
    estimatedMinutes: 2,
    brief: "Pacjent po szczepieniu zgłasza niepokojący objaw i pyta farmaceutę, czy może samodzielnie zgłosić podejrzenie działania niepożądanego. Farmaceuta chce też wiedzieć, czy sam ma obowiązek wysłać zgłoszenie NOP do sanepidu w ciągu 24 godzin.",
    task: "Która odpowiedź prawidłowo rozróżnia ścieżki zgłaszania opisane przez GIS?",
    options: [
      { label: "Wyłącznie farmaceuta wykonujący szczepienie może zgłosić NOP, a pacjent nie ma takiej możliwości.", feedback: "Nie. GIS opisuje możliwość bezpośredniego zgłoszenia podejrzenia działania niepożądanego przez pacjenta lub pracownika medycznego do URPL." },
      { label: "Każdy pracownik apteki ma taki sam ustawowy obowiązek zgłoszenia do PSSE w ciągu 24 godzin jak lekarz.", feedback: "Nie. GIS wskazuje obowiązek zgłoszenia do PSSE w ciągu 24 godzin po stronie lekarza lub felczera. Nie należy bez podstawy przypisywać go każdemu pracownikowi apteki." }
      { label: "Lekarz lub felczer ma obowiązek zgłoszenia podejrzenia NOP do PSSE w ciągu 24 godzin; pacjent lub pracownik medyczny może też samodzielnie zgłosić podejrzenie działania niepożądanego do URPL.", feedback: "Tak. To rozróżnia ustawowy obowiązek lekarza lub felczera od możliwości bezpośredniego zgłoszenia do URPL." },
    ],
    correctOption: 2,
    explanation: "Według GIS lekarz lub felczer ma obowiązek zgłosić podejrzenie lub rozpoznanie NOP do właściwej PSSE w ciągu 24 godzin. Jednocześnie pacjent lub pracownik medyczny może samodzielnie zgłosić podejrzenie działania niepożądanego szczepionki do URPL; możliwe jest także zgłoszenie do producenta. W praktyce farmaceuta powinien udokumentować zgłoszone informacje i wskazać pacjentowi właściwą ścieżkę, nie przedstawiając nieistniejącego obowiązku jako faktu.",
    takeaway: "Nie myl obowiązku lekarza lub felczera z możliwością zgłoszenia do URPL przez pacjenta albo pracownika medycznego.",
    boundary: "To podsumowanie informacji GIS, a nie indywidualna porada prawna. W razie wątpliwości należy sprawdzić aktualne przepisy i procedury obowiązujące w punkcie.",
    sources: [
      { label: "GIS — Niepożądane odczyny poszczepienne (NOP)", url: gisNop }
    ]
  }
];
