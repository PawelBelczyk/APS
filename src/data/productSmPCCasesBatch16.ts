import type { LearningCase } from "./learningCases";

/** RSV — praktyczne decyzje: ryzyko, wybór preparatu, schemat, refundacja i ochrona niemowląt. */
export const productSmPCCasesBatch16: LearningCase[] = [
  {
    id: "rsv-adult-risk-not-registration-alone",
    title: "RSV — czy każdy dorosły powinien się zaszczepić?",
    competency: "RSV · rozpoznawanie grup ryzyka",
    estimatedMinutes: 2,
    brief: "Do apteki przychodzi 54-letni pacjent z POChP. Mówi, że sąsiad w podobnym wieku nie ma chorób przewlekłych i również chce szczepić się przeciw RSV. Pyta, czy obaj mają takie samo wskazanie.",
    task: "Która informacja najlepiej odzwierciedla polskie zalecenia?",
    options: [
      { label: "PSO 2026 zaleca szczepienie dorosłym od 18 lat ze zwiększonym ryzykiem RSV; POChP jest jednym z istotnych czynników ryzyka.", feedback: "Prawidłowo. Warto odróżnić szerokie wskazanie rejestracyjne preparatów od krajowego zalecenia uwzględniającego ryzyko." },
      { label: "Szczepienie jest zalecane każdej zdrowej osobie dorosłej od 18 lat, bez względu na ryzyko.", feedback: "PSO 2026 nie formułuje takiego powszechnego zalecenia dla wszystkich dorosłych." },
      { label: "Szczepienie jest zalecane wyłącznie po ukończeniu 60 lat; choroby przewlekłe nie mają znaczenia u młodszych dorosłych.", feedback: "To zbyt wąskie ujęcie. PSO obejmuje także dorosłych od 18 lat ze zwiększonym ryzykiem." }
    ],
    correctOption: 0,
    explanation: "PSO 2026 zaleca szczepienie przeciw RSV osobom dorosłym od 18. roku życia ze zwiększonym ryzykiem zachorowania. PZH wymienia m.in. POChP, astmę, niewydolność serca, cukrzycę, przewlekłą chorobę nerek, choroby hematologiczne i immunosupresję jako czynniki ryzyka ciężkiego przebiegu.",
    takeaway: "U dorosłych nie zatrzymuj się na wieku z ChPL — zapytaj o czynniki ryzyka, zwłaszcza choroby płuc, serca i obniżoną odporność.",
    boundary: "To edukacyjne rozpoznanie grup ryzyka, nie samodzielna kwalifikacja do szczepienia.",
    sources: [{ label: "PZH — RSV: grupy ryzyka i zalecenia", url: "https://szczepienia.pzh.gov.pl/szczepionki/rsv-2/" }]
  },
  {
    id: "rsv-pregnancy-abrysvo-only",
    title: "RSV w ciąży — który preparat?",
    competency: "RSV · dobór preparatu",
    estimatedMinutes: 2,
    brief: "Pacjentka w 30. tygodniu ciąży pyta o szczepienie przeciw RSV. W aptece słyszała nazwy Abrysvo i Arexvy i zakłada, że oba preparaty można zastosować w ciąży.",
    task: "Który preparat jest przeznaczony do szczepienia ciężarnej w celu ochrony niemowlęcia?",
    options: [
      { label: "Abrysvo — ma wskazanie do szczepienia w ciąży w celu biernej ochrony niemowlęcia; Arexvy nie jest preparatem do tego zastosowania.", feedback: "Prawidłowo. Wskazanie ochrony niemowlęcia przez szczepienie matki dotyczy Abrysvo." },
      { label: "Arexvy — adiuwant zapewnia lepszy transfer przeciwciał przez łożysko.", feedback: "ChPL Arexvy nie zawiera wskazania do szczepienia w ciąży." },
      { label: "Oba preparaty są równoważne w ciąży, ponieważ chronią przed tym samym wirusem.", feedback: "Nie można przenosić wskazania jednego produktu na drugi." }
    ],
    correctOption: 0,
    explanation: "Abrysvo ma wskazanie do czynnego uodparniania ciężarnych w celu ochrony niemowlęcia od urodzenia do 6. miesiąca życia. PZH wskazuje, że szczepienie ciężarnej można wykonać wyłącznie preparatem Abrysvo. Nie należy utożsamiać wspólnego celu ochrony przed RSV z zamiennością produktów.",
    takeaway: "Szczepienie ciężarnej przeciw RSV: Abrysvo, nie Arexvy.",
    boundary: "Termin szczepienia i kwalifikację ustala się zgodnie z ChPL oraz aktualnymi zaleceniami.",
    sources: [
      { label: "ChPL Abrysvo, pkt 4.1–4.2", url: "https://www.ema.europa.eu/pl/documents/product-information/abrysvo-epar-product-information_pl.pdf" },
      { label: "PZH — szczepienie przeciw RSV w ciąży", url: "https://szczepienia.pzh.gov.pl/szczepionki/rsv-2/" },
      { label: "ChPL Arexvy, pkt 4.1 i 4.6", url: "https://www.ema.europa.eu/pl/documents/product-information/arexvy-epar-product-information_pl.pdf" }
    ]
  },
  {
    id: "rsv-single-dose-no-routine-booster",
    title: "RSV — czy szczepienie trzeba powtarzać co sezon?",
    competency: "RSV · schemat szczepienia",
    estimatedMinutes: 2,
    brief: "Pacjent w wieku 68 lat otrzymał szczepionkę przeciw RSV w poprzednim roku. Przed kolejnym sezonem pyta o coroczną dawkę przypominającą, tak jak przy grypie.",
    task: "Co wynika z ChPL Abrysvo i Arexvy?",
    options: [
      { label: "Oba preparaty podaje się w jednej dawce 0,5 ml; potrzeba kolejnej dawki nie została ustalona.", feedback: "Prawidłowo. ChPL obu produktów nie ustanawia rutynowego corocznego schematu przypominającego." },
      { label: "Każdy preparat należy podawać ponownie każdej jesieni.", feedback: "ChPL nie opisuje corocznego schematu dla szczepionek przeciw RSV." },
      { label: "Po pierwszej dawce zawsze należy podać drugą po 6 miesiącach.", feedback: "Takiego rutynowego schematu nie ma w ChPL tych preparatów." }
    ],
    correctOption: 0,
    explanation: "ChPL Abrysvo i Arexvy opisują pojedynczą dawkę 0,5 ml. W obu dokumentach zaznaczono, że potrzeba ponownego szczepienia nie została ustalona. Nie należy przenosić na RSV corocznego schematu stosowanego przy grypie.",
    takeaway: "RSV: jedna dawka; brak ustalonego rutynowego corocznego doszczepiania.",
    boundary: "Jeżeli pojawią się nowe krajowe zalecenia lub zmieni się ChPL, należy je uwzględnić; nie twórz schematu na podstawie analogii do grypy.",
    sources: [
      { label: "ChPL Abrysvo, pkt 4.2", url: "https://www.ema.europa.eu/pl/documents/product-information/abrysvo-epar-product-information_pl.pdf" },
      { label: "ChPL Arexvy, pkt 4.2", url: "https://www.ema.europa.eu/pl/documents/product-information/arexvy-epar-product-information_pl.pdf" }
    ]
  },
  {
    id: "rsv-refund-age-groups",
    title: "RSV — odpłatność dla pacjenta 63- i 67-letniego",
    competency: "RSV · refundacja w aptece",
    estimatedMinutes: 2,
    brief: "W aptece realizowane są recepty na szczepionkę przeciw RSV. Jeden pacjent ma 63 lata, drugi 67 lat. Obaj pytają o poziom refundacji.",
    task: "Jak wygląda refundacja dla dorosłych według aktualnych informacji GIS?",
    options: [
      { label: "W wieku 60–64 lata refundacja wynosi 50%, a od 65 lat szczepionka jest bezpłatna (100% refundacji).", feedback: "Prawidłowo. Granicą pełnej refundacji dla seniorów jest ukończone 65 lat." },
      { label: "Wszyscy od 60 lat otrzymują szczepionkę bezpłatnie.", feedback: "Nie. Dla grupy 60–64 lata obowiązuje 50% odpłatności." },
      { label: "Refundacja 50% przysługuje dopiero od 65 lat, a młodsi seniorzy płacą pełną cenę.", feedback: "To odwraca progi refundacyjne." }
    ],
    correctOption: 0,
    explanation: "GIS podaje 50% refundacji aptecznej dla osób w wieku 60+ oraz pełną refundację dla osób w wieku 65+. W praktyce oznacza to 50% odpłatności w wieku 60–64 lata i bezpłatną szczepionkę od 65. roku życia. Szczepienie ciężarnych preparatem Abrysvo jest odrębną kategorią refundacyjną — bezpłatną.",
    takeaway: "RSV: 60–64 lata — 50%; 65+ — 100%. Ciąża i Abrysvo — osobna ścieżka bezpłatna.",
    boundary: "Przed realizacją recepty sprawdź aktualne obwieszczenie refundacyjne, uprawnienie pacjenta i prawidłowy kod na recepcie.",
    sources: [
      { label: "GIS — szczepienia przeciw RSV i refundacja", url: "https://www.gov.pl/web/gis/syncytialny-wirus-oddechowy-rsv" },
      { label: "PZH — finansowanie szczepionek przeciw RSV", url: "https://szczepienia.pzh.gov.pl/szczepionki/rsv-2/" }
    ]
  },
  {
    id: "rsv-maternal-vaccine-does-not-exclude-infant-mab",
    title: "RSV — czy szczepienie matki wyklucza przeciwciało dla niemowlęcia?",
    competency: "RSV · profilaktyka bierna niemowląt",
    estimatedMinutes: 2,
    brief: "Matka została zaszczepiona Abrysvo w ciąży. Po porodzie pyta, czy jej dziecko automatycznie nie może już otrzymać przeciwciała monoklonalnego przeciw RSV.",
    task: "Co podaje PZH?",
    options: [
      { label: "Szczepienie matki nie powinno samo w sobie wykluczać profilaktyki biernej niemowlęcia przeciwciałem monoklonalnym.", feedback: "Prawidłowo. PZH wyraźnie zaznacza, że szczepienie matki nie wyklucza profilaktyki biernej dziecka." },
      { label: "Po szczepieniu matki podanie przeciwciała monoklonalnego jest zawsze przeciwwskazane.", feedback: "PZH nie wskazuje takiego przeciwwskazania." },
      { label: "Przeciwciało monoklonalne można podać wyłącznie wtedy, gdy matka nie była szczepiona i dziecko jest wcześniakiem.", feedback: "Profilaktyka bierna ma szersze wskazania; decyzję podejmuje się zgodnie z zaleceniami pediatrycznymi." }
    ],
    correctOption: 0,
    explanation: "PZH opisuje dwie metody profilaktyki RSV u niemowląt: szczepienie matki w ciąży preparatem Abrysvo oraz podanie dziecku przeciwciała monoklonalnego. Szczepienie matki nie powinno być powodem wykluczenia dziecka z profilaktyki biernej. To odrębna decyzja pediatryczna.",
    takeaway: "Szczepienie matki i przeciwciało monoklonalne dla niemowlęcia to odrębne strategie; jedna nie wyklucza automatycznie drugiej.",
    boundary: "Farmaceuta nie ustala schematu profilaktyki biernej niemowlęcia — rodzic powinien omówić go z pediatrą lub lekarzem rodzinnym.",
    sources: [{ label: "PZH — profilaktyka bierna RSV u niemowląt", url: "https://szczepienia.pzh.gov.pl/szczepionki/rsv-2/" }]
  },
  {
    id: "rsv-prior-infection-not-durable-immunity",
    title: "RSV — czy przebyte zakażenie daje trwałą odporność?",
    competency: "RSV · odporność po zakażeniu",
    estimatedMinutes: 2,
    brief: "Pacjent w wieku 66 lat przeszedł zakażenie RSV poprzedniej zimy. Uważa, że nie może ponownie zachorować i szczepienie nie ma już sensu.",
    task: "Jak skorygować to przekonanie?",
    options: [
      { label: "Po RSV można zachorować ponownie; przebycie zakażenia nie daje trwałej odporności.", feedback: "Prawidłowo. PZH i GIS wskazują, że ponowne zakażenia są możliwe, a odporność po infekcji nie jest trwała." },
      { label: "Jedno zakażenie zapewnia dożywotnią odporność na wszystkie podtypy RSV.", feedback: "Nie. Zakażenie RSV nie zapewnia trwałej odporności." },
      { label: "Ponowne zakażenie jest możliwe tylko u dzieci, nie u dorosłych.", feedback: "Dorośli również mogą chorować na RSV więcej niż raz." }
    ],
    correctOption: 0,
    explanation: "PZH informuje, że zakażenie RSV można przechodzić więcej niż raz. GIS podkreśla, że przebycie zakażenia nie daje trwałej odporności. Przebyta infekcja nie powinna być traktowana jako gwarancja ochrony przed kolejnym sezonem.",
    takeaway: "Przebyte RSV nie oznacza trwałej odporności — reinfekcje są możliwe.",
    boundary: "Pytanie sprawdza fakt immunologiczny; samo przebycie zakażenia nie przesądza indywidualnie o wskazaniu, terminie ani refundacji szczepienia.",
    sources: [
      { label: "PZH — RSV: zakażenie i odporność", url: "https://szczepienia.pzh.gov.pl/szczepionki/rsv-2/" },
      { label: "GIS — syncytialny wirus oddechowy", url: "https://www.gov.pl/web/gis/syncytialny-wirus-oddechowy-rsv" }
    ]
  }
];
