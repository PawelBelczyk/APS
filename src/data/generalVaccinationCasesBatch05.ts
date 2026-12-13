import type { LearningCase } from "./learningCases";

const pzhImmunity = "https://szczepienia.pzh.gov.pl/dla-lekarzy/szczepienia-doroslych/szczepienia-pacjentow-z-zaburzeniami-odpornosci/";
const patientLowImmunity = "https://pacjent.gov.pl/print/pdf/node/4741";
const niaPharmacy = "https://www.nia.gov.pl/szczepienia-w-aptece/";
const gisAdult = "https://www.gov.pl/web/gis/co-zrobic-zeby-sie-zaszczepic";

/** Choroby przewlekłe, immunosupresja i granice kwalifikacji w aptece. */
export const generalVaccinationCasesBatch05: LearningCase[] = [
  {
    id: "chronic-disease-not-contraindication",
    title: "Pacjent z cukrzycą obawia się szczepienia",
    competency: "Choroby przewlekłe · ocena ryzyka",
    estimatedMinutes: 2,
    brief: "Do apteki zgłasza się dorosły pacjent z dobrze kontrolowaną cukrzycą typu 2. Nie ma gorączki ani ostrej infekcji. Uważa, że sama cukrzyca oznacza przeciwwskazanie do szczepień.",
    task: "Która odpowiedź farmaceuty jest najbardziej właściwa?",
    options: [
      { label: "Cukrzyca zawsze wyklucza szczepienie w aptece.", feedback: "Nie. Sama diagnoza choroby przewlekłej nie jest automatycznym przeciwwskazaniem do wszystkich szczepień." },
      { label: "Choroba przewlekła może zwiększać ryzyko ciężkiego przebiegu niektórych zakażeń; należy ocenić konkretne szczepienie, aktualny stan pacjenta i przeciwwskazania.", feedback: "Prawidłowo. Choroba przewlekła często przemawia za oceną potrzeb szczepiennych, a nie za automatyczną rezygnacją." },
      { label: "Przy cukrzycy można podać każdą szczepionkę bez dodatkowego wywiadu.", feedback: "Nie. Nadal trzeba uwzględnić konkretny preparat, stan kliniczny, leki, historię szczepień i ChPL." }
    ],
    correctOption: 1,
    explanation: "Choroby przewlekłe, w tym cukrzyca, mogą zwiększać ryzyko powikłań zakażeń. Nie oznacza to jednak, że każdy preparat jest odpowiedni dla każdego pacjenta. Ocenę prowadzi się dla konkretnej szczepionki, z uwzględnieniem stanu pacjenta, leczenia, przeciwwskazań i aktualnych zaleceń.",
    takeaway: "Choroba przewlekła to sygnał do oceny potrzeb szczepiennych, a nie automatyczny zakaz szczepienia.",
    boundary: "Przypadek nie określa indywidualnego kalendarza szczepień ani nie zastępuje oceny klinicznej.",
    sources: [
      { label: "GIF — Informacje dla pacjentów z chorobami przewlekłymi", url: "https://www.gov.pl/web/gif/jesien-bez-infekcji-zlota-jesien-zaczyna-sie-od-profilaktyki" },
      { label: "NIA — Szczepienia w aptece", url: niaPharmacy }
    ]
  },
  {
    id: "immunosuppression-live-vaccine",
    title: "Pacjent przyjmuje lek immunosupresyjny",
    competency: "Immunosupresja · szczepionki żywe",
    estimatedMinutes: 2,
    brief: "Pacjent z chorobą autoimmunologiczną przyjmuje lek biologiczny hamujący działanie układu odpornościowego. Pyta o szczepionkę zawierającą żywe, osłabione drobnoustroje.",
    task: "Jak powinien postąpić farmaceuta?",
    options: [
      { label: "Podać szczepionkę, ponieważ pacjent jest dorosły i nie ma objawów infekcji.", feedback: "Nie. Brak objawów infekcji nie wyklucza ryzyka związanego z immunosupresją i szczepionką żywą." },
      { label: "Odmówić na zawsze wszystkich szczepień, ponieważ leczenie biologiczne wyklucza immunizację.", feedback: "Nie. Wiele szczepień nieżywych może być wskazanych; potrzebna jest indywidualna ocena." },
      { label: "Nie podawać jej automatycznie; ustalić dokładne leczenie i skierować pacjenta do lekarza prowadzącego w celu oceny bezpieczeństwa i terminu.", feedback: "Prawidłowo. Szczepionki żywe mogą być przeciwwskazane przy istotnej immunosupresji; decyzja zależy od leku, dawki, czasu terapii i stanu pacjenta." }
    ],
    correctOption: 2,
    explanation: "U osób z zaburzeniami odporności decyzje dotyczące szczepień zależą od rodzaju choroby, mechanizmu i intensywności leczenia oraz jego czasu trwania. Szczepionki żywe wymagają szczególnej ostrożności i często są przeciwwskazane podczas istotnej immunosupresji. Nie należy rozstrzygać tego wyłącznie na podstawie nazwy choroby.",
    takeaway: "Przy leczeniu biologicznym nie podawaj szczepionki żywej bez indywidualnej oceny lekarza prowadzącego.",
    boundary: "Nie wszystkie leki biologiczne wywołują taki sam stopień immunosupresji. Konieczna jest identyfikacja konkretnego leku i aktualnych zaleceń.",
    sources: [
      { label: "PZH — Szczepienia pacjentów z zaburzeniami odporności", url: pzhImmunity },
      { label: "Pacjent.gov.pl — Masz niską odporność, zaszczep się", url: patientLowImmunity }
    ]
  },
  {
    id: "planned-immunosuppressive-treatment",
    title: "Szczepienia przed rozpoczęciem immunosupresji",
    competency: "Immunosupresja · planowanie",
    estimatedMinutes: 2,
    brief: "Pacjent ma rozpocząć intensywne leczenie immunosupresyjne za kilka tygodni. Pyta, czy powinien teraz uzupełnić szczepienia, czy poczekać do zakończenia terapii.",
    task: "Która zasada jest najtrafniejsza?",
    options: [
      { label: "Warto odpowiednio wcześnie omówić status szczepień z lekarzem prowadzącym, ponieważ część szczepień może być korzystniej zaplanować przed rozpoczęciem immunosupresji.", feedback: "Tak. Planowanie przed terapią może zwiększyć bezpieczeństwo i szansę na uzyskanie odpowiedzi immunologicznej." },
      { label: "Wszystkie szczepienia należy wykonać w dniu rozpoczęcia leczenia, aby nie tracić czasu.", feedback: "Nie. Odpowiedź immunologiczna i wymagane odstępy zależą od rodzaju szczepionki oraz planowanej terapii." },
      { label: "Nie ma znaczenia, czy szczepienie odbywa się przed, w trakcie czy po immunosupresji.", feedback: "Nie. Czas podania może istotnie wpływać na bezpieczeństwo i skuteczność szczepienia." }
    ],
    correctOption: 0,
    explanation: "Jeżeli immunosupresja jest planowana, warto wcześniej przeprowadzić przegląd szczepień i uzgodnić plan z lekarzem prowadzącym. Dla szczepionek żywych i nieżywych mogą obowiązywać różne odstępy. Nie należy stosować jednego uniwersalnego terminu dla wszystkich leków i preparatów.",
    takeaway: "Przed planowaną immunosupresją uruchom przegląd szczepień odpowiednio wcześnie — nie czekaj do pierwszej dawki terapii.",
    boundary: "Konkretne odstępy czasowe zależą od preparatu, rodzaju i intensywności terapii oraz aktualnych zaleceń specjalistycznych.",
    sources: [
      { label: "PZH — Szczepienia pacjentów z zaburzeniami odporności", url: pzhImmunity },
      { label: "Pacjent.gov.pl — Masz niską odporność, zaszczep się", url: patientLowImmunity }
    ]
  },
  {
    id: "immunosuppression-inactivated-vaccine-response",
    title: "Szczepionka nieżywa podczas immunosupresji",
    competency: "Immunosupresja · skuteczność szczepienia",
    estimatedMinutes: 2,
    brief: "Pacjent po przeszczepieniu narządu przyjmuje leki immunosupresyjne. Pyta o szczepionkę nieżywą i zakłada, że skoro nie zawiera żywego drobnoustroju, jej skuteczność będzie taka sama jak u zdrowej osoby.",
    task: "Jak najlepiej wyjaśnić tę sytuację?",
    options: [
      { label: "Szczepionki nieżywe są zawsze nieskuteczne podczas immunosupresji.", feedback: "Nie. Odpowiedź może być osłabiona, ale szczepienia nieżywe często nadal mają istotne znaczenie." },
      { label: "Szczepionki nieżywe są zasadniczo bezpieczniejsze w tej sytuacji niż żywe, ale odpowiedź immunologiczna może być słabsza i plan wymaga indywidualnej oceny.", feedback: "Prawidłowo. Bezpieczeństwo i skuteczność to odrębne kwestie." },
      { label: "Szczepionka nieżywa zawsze zapewnia pełną ochronę, niezależnie od leczenia.", feedback: "Nie. Immunosupresja może ograniczać odpowiedź na szczepienie." }
    ],
    correctOption: 1,
    explanation: "Szczepionki nieżywe nie namnażają się w organizmie i zwykle mogą być stosowane u osób z obniżoną odpornością, jeśli nie ma innych przeciwwskazań. Jednak intensywna immunosupresja może osłabiać odpowiedź poszczepienną. Nie należy obiecywać takiego samego poziomu ochrony jak u osób immunokompetentnych.",
    takeaway: "Bezpieczniejsza kategoria preparatu nie oznacza gwarancji pełnej odpowiedzi immunologicznej.",
    boundary: "Wskazania, termin i ewentualna ocena odpowiedzi zależą od rodzaju przeszczepu, leków i zaleceń zespołu prowadzącego.",
    sources: [
      { label: "PZH — Szczepienia pacjentów z zaburzeniami odporności", url: pzhImmunity },
      { label: "Pacjent.gov.pl — Masz niską odporność, zaszczep się", url: patientLowImmunity }
    ]
  },
  {
    id: "high-dose-steroids-vaccination",
    title: "Pacjent przyjmuje duże dawki glikokortykosteroidu",
    competency: "Immunosupresja · glikokortykosteroidy",
    estimatedMinutes: 2,
    brief: "Pacjent od kilkunastu dni przyjmuje doustny glikokortykosteroid w dużej dawce. W aptece pyta o szczepienie preparatem żywym.",
    task: "Co jest najbezpieczniejszym kolejnym krokiem?",
    options: [
      { label: "Podać szczepionkę żywą, jeśli pacjent czuje się dobrze.", feedback: "Nie. Samopoczucie nie określa stopnia immunosupresji ani bezpieczeństwa szczepionki żywej." },
      { label: "Samodzielnie zalecić odstawienie glikokortykosteroidu na kilka dni i wykonać szczepienie.", feedback: "Nie. Nie wolno samodzielnie modyfikować leczenia immunosupresyjnego w celu wykonania szczepienia." },
      { label: "Ustalić dawkę, czas terapii i wskazanie; nie podawać szczepionki żywej bez oceny lekarza prowadzącego.", feedback: "Prawidłowo. Ryzyko zależy m.in. od dawki i czasu stosowania, a leczenia nie wolno odstawiać na własną rękę." }
    ],
    correctOption: 2,
    explanation: "Glikokortykosteroidy mogą powodować immunosupresję zależną od dawki, czasu stosowania i drogi podania. Przy dużych dawkach ogólnoustrojowych szczepionki żywe mogą być przeciwwskazane. Należy zebrać dokładne informacje o terapii i przekazać decyzję lekarzowi prowadzącemu.",
    takeaway: "Przy dużych dawkach steroidu sprawdź dawkę i czas terapii; nigdy nie zalecaj samodzielnego odstawienia leku.",
    boundary: "Nie każdy steroid, dawka ani droga podania oznaczają taki sam poziom immunosupresji. Nie stosuj uproszczonego progu bez weryfikacji aktualnych zaleceń.",
    sources: [
      { label: "PZH — Szczepienia pacjentów z zaburzeniami odporności", url: pzhImmunity }
    ]
  },
  {
    id: "asplenia-vaccination-risk",
    title: "Pacjent po usunięciu śledziony",
    competency: "Grupy ryzyka · asplenia",
    estimatedMinutes: 2,
    brief: "Pacjent informuje, że kilka lat temu przeszedł splenektomię. Nie pamięta, jakie szczepienia otrzymał, i pyta, czy może po prostu wybrać dowolną szczepionkę dostępną w aptece.",
    task: "Jak powinien zareagować farmaceuta?",
    options: [
      { label: "Wyjaśnić, że asplenia zwiększa ryzyko ciężkich zakażeń, zebrać dostępne informacje o szczepieniach i skierować pacjenta do lekarza w celu zaplanowania ochrony.", feedback: "Prawidłowo. Asplenia wymaga szczególnego, kompleksowego planu profilaktyki i weryfikacji historii szczepień." },
      { label: "Podać jedną dowolną szczepionkę, ponieważ każda poprawia odporność.", feedback: "Nie. Potrzebny jest plan obejmujący określone zagrożenia i właściwe schematy." },
      { label: "Uznać, że po usunięciu śledziony szczepienia są przeciwwskazane.", feedback: "Nie. Asplenia jest stanem zwiększonego ryzyka zakażeń i zwykle zwiększa znaczenie odpowiedniej profilaktyki." }
    ],
    correctOption: 0,
    explanation: "Śledziona odgrywa ważną rolę w ochronie przed zakażeniami, zwłaszcza wywoływanymi przez bakterie otoczkowe. Pacjent po splenektomii wymaga indywidualnego planu szczepień i oceny dotychczasowych dawek. Nie należy tworzyć schematu na podstawie niepełnych danych podczas krótkiej wizyty w aptece.",
    takeaway: "Asplenia to ważny czynnik ryzyka — potrzebny jest zaplanowany przegląd szczepień, nie przypadkowa pojedyncza dawka.",
    boundary: "Pytanie uczy rozpoznania grupy ryzyka i właściwego skierowania; nie przedstawia kompletnego kalendarza dla pacjenta po splenektomii.",
    sources: [
      { label: "PZH — Szczepienia pacjentów z zaburzeniami odporności, asplenia", url: pzhImmunity },
      { label: "NIA — Ocena potrzeb pacjenta w aptece", url: niaPharmacy }
    ]
  },
  {
    id: "transplant-patient-pharmacy-boundary",
    title: "Pacjent po przeszczepieniu pyta o szczepienie",
    competency: "Grupy ryzyka · transplantacja",
    estimatedMinutes: 2,
    brief: "Pacjent po przeszczepieniu nerki przyjmuje kilka leków immunosupresyjnych. Nie ma przy sobie dokumentacji, ale prosi o wykonanie szczepienia podczas dzisiejszej wizyty.",
    task: "Która decyzja najlepiej uwzględnia bezpieczeństwo pacjenta?",
    options: [
      { label: "Wykonać szczepienie zgodnie ze standardowym schematem dla wieku, bez uwzględniania transplantacji.", feedback: "Nie. Transplantacja i immunosupresja zmieniają ocenę bezpieczeństwa, terminu i możliwej odpowiedzi na szczepienie." },
      { label: "Nie wykonywać dziś szczepienia bez danych o transplantacji i terapii; poprosić o dokumentację i uzgodnić plan z zespołem transplantacyjnym.", feedback: "Prawidłowo. W tej sytuacji niezbędna jest indywidualna ocena uwzględniająca rodzaj przeszczepu, czas od transplantacji i leczenie." },
      { label: "Odmówić pacjentowi wszystkich szczepień do końca życia.", feedback: "Nie. Wiele szczepień może być zalecanych po transplantacji, ale ich termin i dobór wymagają specjalistycznego planu." }
    ],
    correctOption: 1,
    explanation: "U biorców przeszczepów dobór i czas szczepień zależą m.in. od rodzaju przeszczepu, czasu od transplantacji, intensywności immunosupresji i historii szczepień. Część szczepień może być istotna, ale nie należy podejmować decyzji na podstawie samego wieku pacjenta.",
    takeaway: "Po transplantacji szczepienia planuje się indywidualnie z zespołem prowadzącym — nie według samego wieku.",
    boundary: "Nie jest to zakaz szczepień; to rozpoznanie sytuacji wymagającej danych klinicznych i uzgodnienia specjalistycznego.",
    sources: [
      { label: "PZH — Szczepienia pacjentów z zaburzeniami odporności", url: pzhImmunity },
      { label: "Pacjent.gov.pl — Masz niską odporność, zaszczep się", url: patientLowImmunity }
    ]
  },
  {
    id: "chronic-disease-medication-review",
    title: "Lista leków zmienia ocenę kwalifikacji",
    competency: "Wywiad · leki i immunosupresja",
    estimatedMinutes: 2,
    brief: "Pacjent zgłasza się po szczepienie i mówi jedynie, że leczy się na reumatoidalne zapalenie stawów. Dopiero dopytany ujawnia, że przyjmuje metotreksat i lek biologiczny.",
    task: "Co pokazuje ten przypadek?",
    options: [
      { label: "Nazwa choroby wystarcza do oceny; lista leków nie wnosi istotnych informacji.", feedback: "Nie. To rodzaj i intensywność leczenia mogą istotnie zmieniać ocenę bezpieczeństwa oraz skuteczności szczepienia." },
      { label: "Wystarczy zapytać o alergie; leki przewlekłe nie mają znaczenia dla szczepień.", feedback: "Nie. Wywiad lekowy jest ważną częścią oceny, szczególnie przy podejrzeniu immunosupresji." },
      { label: "Należy zebrać nazwy leków, dawki i czas terapii oraz sprawdzić, czy wymagają indywidualnego planu lub konsultacji.", feedback: "Prawidłowo. Rozpoznanie choroby nie zastępuje oceny konkretnego leczenia." }
    ],
    correctOption: 2,
    explanation: "W chorobach reumatycznych ryzyko i odpowiedź na szczepienia zależą nie tylko od samego rozpoznania, ale również od stosowanych leków, ich dawek i czasu terapii. Pytanie o nazwę leku biologicznego, metotreksat, steroidy i inne leki immunomodulujące może ujawnić istotną informację, której nie widać w krótkiej deklaracji o chorobie.",
    takeaway: "Pytaj o konkretne leki, dawki i czas terapii — nazwa choroby nie wystarcza.",
    boundary: "Farmaceuta nie powinien samodzielnie modyfikować leczenia ani wyznaczać odstępów bez uwzględnienia konkretnego schematu i zaleceń lekarza.",
    sources: [
      { label: "PZH — Szczepienia pacjentów z zaburzeniami odporności, choroby reumatyczne", url: pzhImmunity },
      { label: "NIA — Kwalifikacja i wywiad w aptece", url: niaPharmacy }
    ]
  }
];
