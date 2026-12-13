import type { LearningCase } from "./learningCases";

const gisGuidance = "https://www.gov.pl/web/gis/wytyczne-i-zalecenia-gis-i-gif-dla-punktow-szczepien";

/** Bezpieczne przygotowanie, przechowywanie i kontrola szczepionek w aptece. */
export const generalVaccinationCasesBatch04: LearningCase[] = [
  {
    id: "general-vaccine-lot-suspended-recalled",
    title: "Seria szczepionki została wstrzymana",
    competency: "Bezpieczeństwo produktu · status serii",
    estimatedMinutes: 2,
    brief: "Przed rozpoczęciem szczepień farmaceuta sprawdza komunikaty GIF i zauważa, że seria szczepionki znajdującej się w lodówce została wstrzymana w obrocie. Pacjent jest już umówiony na podanie preparatu z tej serii.",
    task: "Co należy zrobić z tą szczepionką?",
    options: [
      { label: "Podać ją, jeśli opakowanie jest nieuszkodzone i termin ważności nie upłynął.", feedback: "Nie. Dobry wygląd i ważny termin nie znoszą decyzji o wstrzymaniu lub wycofaniu serii." },
      { label: "Podać ją tylko pacjentowi, który wyrazi świadomą zgodę.", feedback: "Nie. Zgoda pacjenta nie upoważnia do użycia serii wstrzymanej lub wycofanej z obrotu." },
      { label: "Nie podawać; oddzielić preparat od zapasu do użycia, wyraźnie oznaczyć i zabezpieczyć.", feedback: "Prawidłowo. GIS wskazuje, że serii wstrzymanej lub wycofanej nie wolno podać, a preparat trzeba zabezpieczyć i oznaczyć." }
    ],
    correctOption: 2,
    explanation: "Wytyczne GIS/GIF z 17.09.2026 r. nakazują przed rozpoczęciem pracy sprawdzać status serii. Preparatu z serii wstrzymanej lub wycofanej nie wolno podawać pacjentowi; należy go oddzielić od produktów przeznaczonych do użycia i wyraźnie oznaczyć.",
    takeaway: "Status serii sprawdzasz niezależnie od terminu ważności i wyglądu opakowania.",
    boundary: "Dalsze postępowanie z zabezpieczonym preparatem prowadź zgodnie z komunikatem GIF i procedurą punktu.",
    sources: [
      { label: "GIS/GIF — Wytyczne i zalecenia dla punktów szczepień, status serii", url: gisGuidance }
    ]
  },
  {
    id: "general-vaccine-cold-chain-excursion",
    title: "Lodówka przekroczyła dopuszczalną temperaturę",
    competency: "Bezpieczeństwo produktu · łańcuch chłodniczy",
    estimatedMinutes: 2,
    brief: "Podczas porannej kontroli stwierdzono, że temperatura w lodówce ze szczepionkami przekroczyła zakres określony dla przechowywanych produktów. Nie wiadomo jeszcze, jak długo trwało odchylenie.",
    task: "Jaki powinien być pierwszy sposób postępowania?",
    options: [
      { label: "Podać szczepionki, jeśli aktualny odczyt wrócił już do prawidłowego zakresu.", feedback: "Nie. Prawidłowa temperatura w chwili kontroli nie potwierdza, że warunki były zachowane przez cały czas." },
      { label: "Zabezpieczyć preparaty, wstrzymać ich użycie, przeanalizować zapis temperatur i udokumentować zdarzenie.", feedback: "Tak. GIS zaleca zabezpieczenie szczepionek, ustalenie czasu i zakresu odchylenia oraz udokumentowanie zdarzenia." },
      { label: "Wyrzucić od razu wszystkie szczepionki bez sprawdzania zapisów i procedury.", feedback: "Nie. Nie należy samodzielnie przesądzać o utylizacji; preparaty trzeba zabezpieczyć i ocenić zgodnie z procedurą oraz informacjami o produkcie." }
    ],
    correctOption: 1,
    explanation: "Po awarii chłodzenia lub przekroczeniu dopuszczalnej temperatury szczepionek nie podaje się do czasu wyjaśnienia sytuacji. Należy zapewnić im odpowiednie warunki, przeanalizować dane monitoringu, ustalić czas i zakres odchylenia oraz udokumentować zdarzenie. O możliwości dalszego wykorzystania nie wolno decydować na podstawie przypuszczeń.",
    takeaway: "Odchylenie temperatury oznacza kwarantannę preparatów do czasu oceny — nie podawaj ich i nie podejmuj decyzji na oko.",
    boundary: "Dopuszczalność użycia zależy od danych dotyczących konkretnego produktu i właściwej oceny. Nie istnieje jeden uniwersalny czas, po którym każda szczepionka automatycznie nadaje się do użycia lub utylizacji.",
    sources: [
      { label: "GIS/GIF — Wytyczne i zalecenia dla punktów szczepień, przerwanie łańcucha chłodniczego", url: gisGuidance }
    ]
  },
  {
    id: "general-vaccine-temperature-record-missing",
    title: "Brak wiarygodnego zapisu temperatury",
    competency: "Bezpieczeństwo produktu · dokumentacja przechowywania",
    estimatedMinutes: 2,
    brief: "Po przerwie w dostawie prądu rejestrator temperatury nie zapisał części danych. Lodówka obecnie pokazuje prawidłową temperaturę, ale nie można potwierdzić warunków przechowywania w poprzednich godzinach.",
    task: "Czy można wykorzystać szczepionki, skoro bieżący odczyt jest prawidłowy?",
    options: [
      { label: "Nie. Zabezpieczyć szczepionki i wyjaśnić brak danych zgodnie z procedurą przed podjęciem decyzji o ich użyciu.", feedback: "Prawidłowo. Brak danych uniemożliwiających potwierdzenie warunków przechowywania wymaga zabezpieczenia preparatów i oceny." },
      { label: "Tak. Wystarczy zapisać aktualną temperaturę i uznać, że warunki były prawidłowe.", feedback: "Nie. Pojedynczy aktualny odczyt nie odtwarza brakującej historii temperatur." },
      { label: "Tak, jeżeli pracownik pamięta, że lodówka była zamknięta.", feedback: "Nie. Pamięć pracownika nie zastępuje obiektywnego zapisu monitoringu ani oceny odchylenia." }
    ],
    correctOption: 0,
    explanation: "GIS wymienia brak danych pozwalających potwierdzić prawidłowe warunki przechowywania jako sytuację wymagającą zabezpieczenia szczepionek i wyjaśnienia. Do czasu oceny nie należy ich podawać. Sam prawidłowy odczyt po przywróceniu zasilania nie dowodzi zachowania łańcucha chłodniczego w całym okresie.",
    takeaway: "Nie masz potwierdzenia warunków przechowywania — nie używaj preparatu do czasu wyjaśnienia.",
    boundary: "Nie zakładaj automatycznie, że wszystkie preparaty utraciły jakość ani że wszystkie można zachować. Potrzebna jest ocena konkretnego produktu i udokumentowanych danych.",
    sources: [
      { label: "GIS/GIF — Wytyczne i zalecenia dla punktów szczepień, przerwanie łańcucha chłodniczego", url: gisGuidance }
    ]
  },
  {
    id: "general-vaccine-expiry-control",
    title: "Kontrola terminów ważności w lodówce",
    competency: "Bezpieczeństwo produktu · gospodarka zapasem",
    estimatedMinutes: 2,
    brief: "W aptece znajduje się kilka rodzajów szczepionek. Część opakowań ma krótkie terminy ważności, a kontrola zapasu nie była wykonywana od kilku tygodni.",
    task: "Jaka organizacja kontroli jest zgodna z wytycznymi GIS/GIF?",
    options: [
      { label: "Sprawdzać termin tylko wtedy, gdy pacjent zgłosi się na szczepienie.", feedback: "Nie. Kontrola musi być zaplanowana i regularna, a nie wykonywana wyłącznie przy wydawaniu preparatu." },
      { label: "Wystarczy sprawdzić termin raz w roku, jeśli lodówka działa prawidłowo.", feedback: "Nie. GIS/GIF wskazuje regularną kontrolę terminów, co najmniej raz w miesiącu." },
      { label: "Wyznaczyć osobę odpowiedzialną i kontrolować terminy co najmniej raz w miesiącu; przeterminowane preparaty oddzielić, oznaczyć i zabezpieczyć przed użyciem.", feedback: "Tak. To odpowiada zaleceniom dotyczącym zarządzania zapasem i preparatami po terminie ważności." }
    ],
    correctOption: 2,
    explanation: "Wytyczne GIS/GIF zalecają wyznaczenie osoby odpowiedzialnej za regularną kontrolę terminów ważności wszystkich szczepionek. Kontrolę należy wykonywać co najmniej raz w miesiącu. Preparaty przeterminowane trzeba oddzielić, oznakować, zabezpieczyć przed przypadkowym użyciem i przekazać do utylizacji zgodnie z zasadami.",
    takeaway: "Kontrola terminów to stały proces — minimum raz w miesiącu, z wyraźnym odseparowaniem przeterminowanych preparatów.",
    boundary: "Sposób ewidencji, oznakowania i przekazania do utylizacji powinien wynikać z aktualnych przepisów i procedury apteki.",
    sources: [
      { label: "GIS/GIF — Wytyczne i zalecenia dla punktów szczepień, terminy ważności", url: gisGuidance }
    ]
  },
  {
    id: "general-vaccine-pre-administration-check",
    title: "Ostatnia kontrola przed podaniem szczepionki",
    competency: "Bezpieczeństwo produktu · kontrola przed iniekcją",
    estimatedMinutes: 2,
    brief: "Pacjent jest już przygotowany do szczepienia. Na stanowisku leży strzykawka z przygotowaną szczepionką, ale etykieta opakowania nie została jeszcze porównana z dokumentacją pacjenta.",
    task: "Który zestaw informacji należy potwierdzić przed podaniem?",
    options: [
      { label: "Wyłącznie nazwę szczepionki — pozostałe dane można sprawdzić po iniekcji.", feedback: "Nie. Kontrola po podaniu nie zapobiega pomyłce; wszystkie kluczowe dane muszą być zweryfikowane wcześniej." },
      { label: "Tożsamość pacjenta, zgodność produktu i dawki, termin ważności, numer serii, stan opakowania i preparatu oraz właściwą drogę i miejsce podania.", feedback: "Prawidłowo. GIS/GIF wymieniają te elementy jako część kontroli przed podaniem." },
      { label: "Tylko termin ważności i wygląd płynu, ponieważ reszta wynika z recepty.", feedback: "Nie. Recepta nie zastępuje sprawdzenia tożsamości pacjenta, dawki, serii, drogi ani miejsca podania." }
    ],
    correctOption: 1,
    explanation: "Przed podaniem personel powinien potwierdzić tożsamość pacjenta i zgodność danych z dokumentacją, nazwę oraz dawkę szczepionki, termin ważności, numer serii, ilość przeznaczoną do podania, integralność opakowania, wygląd preparatu, drogę i okolicę podania. Jeśli którykolwiek element budzi wątpliwości, nie należy podawać szczepionki do czasu ich wyjaśnienia.",
    takeaway: "Kontrola przed iniekcją obejmuje pacjenta, produkt, dawkę, serię, termin, wygląd, drogę i miejsce podania.",
    boundary: "To lista kontrolna wynikająca z wytycznych GIS/GIF. Szczegóły przygotowania i podania muszą dodatkowo odpowiadać ChPL konkretnego preparatu.",
    sources: [
      { label: "GIS/GIF — Wytyczne i zalecenia dla punktów szczepień, kontrola przed podaniem", url: gisGuidance }
    ]
  },
  {
    id: "general-vaccine-abnormal-appearance",
    title: "Szczepionka ma nietypowy wygląd",
    competency: "Bezpieczeństwo produktu · ocena preparatu",
    estimatedMinutes: 2,
    brief: "Przed podaniem farmaceuta zauważa, że zawiesina ma inną barwę i jest bardziej mętna niż opisano w dokumentacji produktu. Termin ważności jeszcze nie upłynął, a opakowanie jest całe.",
    task: "Jak należy postąpić?",
    options: [
      { label: "Nie podawać preparatu; zabezpieczyć go i wyjaśnić wątpliwość zgodnie z ChPL oraz procedurą punktu.", feedback: "Tak. Nietypowy wygląd jest powodem do wstrzymania podania do czasu wyjaśnienia." },
      { label: "Wstrząsnąć mocniej i podać, jeśli zawiesina stanie się bardziej jednorodna.", feedback: "Nie. Nie wolno próbować samodzielnie naprawiać podejrzanej jakości preparatu; sposób przygotowania określa ChPL." },
      { label: "Podać, ponieważ nie upłynął termin ważności i opakowanie jest nieuszkodzone.", feedback: "Nie. Ważny termin i całe opakowanie nie wykluczają problemu z jakością lub wyglądem produktu." }
    ],
    correctOption: 0,
    explanation: "GIS/GIF zaleca ocenę stanu opakowania i wyglądu szczepionki, w tym zmian barwy lub zmętnienia. Jeśli preparat budzi wątpliwości, nie należy go podawać do czasu wyjaśnienia. Kryteria prawidłowego wyglądu są produktowo swoiste i trzeba je porównać z właściwą ChPL.",
    takeaway: "Nietypowy wygląd oznacza wstrzymanie podania i weryfikację, a nie próbę „poprawienia” preparatu.",
    boundary: "Nie wszystkie szczepionki mają taki sam wygląd ani wymagają takiego samego przygotowania. Oceniaj produkt według jego ChPL.",
    sources: [
      { label: "GIS/GIF — Wytyczne i zalecenia dla punktów szczepień, ocena wyglądu", url: gisGuidance }
    ]
  },
  {
    id: "general-vaccine-transport-cold-chain",
    title: "Szczepionka przewożona do punktu szczepień",
    competency: "Bezpieczeństwo produktu · transport",
    estimatedMinutes: 2,
    brief: "Szczepionka została odebrana z hurtowni i przewieziona do apteki. Pracownik zakłada, że skoro preparat dotarł w zamkniętym opakowaniu, nie trzeba dokumentować ani kontrolować warunków transportu.",
    task: "Która zasada jest prawidłowa?",
    options: [
      { label: "Warunki transportu są ważne tylko przy przewozie między hurtowniami; dostawa do apteki nie wymaga kontroli.", feedback: "Nie. Wymagane warunki muszą być zachowane na każdym etapie drogi produktu do punktu szczepień." },
      { label: "Wystarczy sprawdzić temperaturę lodówki po włożeniu szczepionki do apteki.", feedback: "Nie. Prawidłowa temperatura w lodówce nie potwierdza warunków podczas wcześniejszego transportu." },
      { label: "Transport należy zorganizować tak, aby zachować wymagania konkretnego produktu i umożliwić kontrolę ich przestrzegania.", feedback: "Tak. GIS/GIF podkreśla zachowanie warunków i możliwość kontroli na każdym etapie przechowywania oraz dystrybucji." }
    ],
    correctOption: 2,
    explanation: "Wytyczne GIS/GIF wskazują, że warunki muszą być zachowane nie tylko w lodówce, lecz na całej drodze szczepionki — od miejsca wydania do punktu szczepień i dalej, jeśli jest transportowana w ramach organizacji pracy punktu. Transport musi odpowiadać wymaganiom danego produktu i umożliwiać kontrolę ich zachowania.",
    takeaway: "Łańcuch chłodniczy obejmuje całą drogę szczepionki, nie tylko lodówkę w aptece.",
    boundary: "Szczegółowe warunki transportu zależą od ChPL i wymagań konkretnego produktu.",
    sources: [
      { label: "GIS/GIF — Wytyczne i zalecenia dla punktów szczepień, transport", url: gisGuidance }
    ]
  },
  {
    id: "general-vaccine-storage-temperature-range",
    title: "Czy każda szczepionka musi być przechowywana w 2–8°C?",
    competency: "Bezpieczeństwo produktu · wymagania przechowywania",
    estimatedMinutes: 2,
    brief: "Nowy pracownik twierdzi, że wszystkie szczepionki bez wyjątku można przechowywać w temperaturze 2–8°C, ponieważ taki zakres zna z większości preparatów.",
    task: "Które stwierdzenie jest najdokładniejsze?",
    options: [
      { label: "Tak. Zakres 2–8°C jest uniwersalny i można go stosować do każdego produktu.", feedback: "Nie. Niektóre produkty mogą mieć inne warunki określone w dokumentacji." },
      { label: "Co do zasady wiele szczepionek wymaga 2–8°C, ale zawsze trzeba sprawdzić warunki przechowywania wskazane w ChPL konkretnego produktu.", feedback: "Prawidłowo. GIS/GIF opisuje 2–8°C jako typowy zakres, o ile ChPL danego produktu nie określa inaczej." },
      { label: "Warunki przechowywania można dobierać według rodzaju lodówki, a nie dokumentacji produktu.", feedback: "Nie. To wymagania konkretnego produktu określają dopuszczalne warunki; urządzenie musi im sprostać." }
    ],
    correctOption: 1,
    explanation: "GIS/GIF wskazuje, że w przypadku szczepionek wymagających standardowego łańcucha chłodniczego co do zasady stosuje się +2°C do +8°C, o ile charakterystyka danego produktu leczniczego nie określa innych warunków. Nie wolno przenosić tej reguły automatycznie na wszystkie szczepionki.",
    takeaway: "2–8°C to częsty standard, nie uniwersalna reguła — sprawdź ChPL każdego preparatu.",
    boundary: "W razie rozbieżności pierwszeństwo mają obowiązujące przepisy i wymagania dotyczące danego produktu.",
    sources: [
      { label: "GIS/GIF — Wytyczne i zalecenia dla punktów szczepień, przechowywanie", url: gisGuidance }
    ]
  }
];
