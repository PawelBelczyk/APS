import type { LearningCase } from "./learningCases";

const nia = "https://www.nia.gov.pl/szczepienia-w-aptece/";
const pzh = "https://szczepienia.pzh.gov.pl/kwalifikacja-do-szczepienia/";
const gisPharmacy = "https://www.gov.pl/web/gis/szczepienia-zalecane-w-aptekach-bezpieczna-i-wygodna-forma-profilaktyki";
const gisTasks = "https://www.gov.pl/web/gis/zadania-osoby-wykonujacej-szczepienie-ochronne";

/** Praktyczne zasady wspólne dla szczepień wykonywanych w aptece. */
export const generalVaccinationCasesBatch02: LearningCase[] = [
  {
    id: "general-vaccination-post-dose-observation",
    title: "Obserwacja po szczepieniu",
    competency: "Podstawy szczepień · opieka po podaniu",
    estimatedMinutes: 2,
    brief: "Pacjent po szczepieniu przeciw grypie chce natychmiast wyjść z apteki, ponieważ dobrze się czuje. Uważa, że obserwacja jest potrzebna wyłącznie osobom z alergią.",
    task: "Jakie postępowanie jest zgodne ze standardową praktyką aptecznego punktu szczepień?",
    options: [
      { label: "Pozostawić pacjenta na obserwacji przez około 15 minut, zgodnie z procedurą punktu szczepień.", feedback: "Tak. Obserwacja po szczepieniu jest standardowym elementem bezpieczeństwa, także u pacjentów bez znanej alergii." },
      { label: "Obserwować wyłącznie pacjentów z rozpoznaną alergią, pozostali mogą wyjść od razu.", feedback: "Nie. Obserwacja nie jest ograniczona tylko do osób z alergią." },
      { label: "Obserwacja jest konieczna dopiero po 60 minutach od podania.", feedback: "Nie. Standardowe zalecenia dla aptecznych punktów szczepień wskazują krótką obserwację bezpośrednio po szczepieniu." }
    ],
    correctOption: 0,
    explanation: "GIS wskazuje, że po szczepieniu w aptece pacjent pozostaje na obserwacji przez około 15–20 minut. Celem jest możliwość szybkiej reakcji w razie wczesnych objawów niepożądanych, w tym reakcji alergicznej. Należy stosować procedurę obowiązującą w danym punkcie. Źródło: GIS, „Szczepienia zalecane w aptekach”.",
    takeaway: "Obserwacja po szczepieniu dotyczy każdego pacjenta — nie tylko osób z alergią.",
    boundary: "Czas obserwacji i dalsze postępowanie mogą zależeć od produktu, historii pacjenta i procedury punktu. Nie zastępuj procedury własnym skrótem.",
    sources: [{ label: "GIS — opieka po szczepieniu w aptece", url: gisPharmacy }]
  },
  {
    id: "general-vaccination-vasovagal-syncope",
    title: "Omdlenie po wkłuciu",
    competency: "Podstawy szczepień · reakcje bezpośrednie",
    estimatedMinutes: 2,
    brief: "Bezpośrednio po szczepieniu pacjent blednie, poci się, zgłasza nudności i zawroty głowy, po czym osuwa się na krzesło. Nie zgłasza świądu, pokrzywki ani duszności.",
    task: "Co powinno być pierwszym krokiem w postępowaniu?",
    options: [
      { label: "Zabezpieczyć pacjenta przed urazem, ułożyć go bezpiecznie w pozycji leżącej i ocenić stan oraz parametry życiowe, równolegle różnicując przyczynę objawów.", feedback: "Prawidłowo. Obraz może odpowiadać reakcji wazowagalnej, ale wymaga oceny i monitorowania; nie wolno z góry wykluczyć poważniejszej przyczyny." },
      { label: "Natychmiast posadzić pacjenta pionowo i podać mu wodę, bez dalszej oceny.", feedback: "Nie. Po omdleniu priorytetem jest bezpieczeństwo, pozycja ograniczająca ryzyko urazu i ocena stanu pacjenta." },
      { label: "Uznać, że to na pewno anafilaksja i nie sprawdzać innych objawów.", feedback: "Nie. Należy ocenić objawy i stan pacjenta; nie wolno rozpoznawać ani wykluczać anafilaksji na podstawie pojedynczej cechy." }
    ],
    correctOption: 0,
    explanation: "Omdlenie wazowagalne może wystąpić w związku ze stresem lub wkłuciem. Pacjenta należy zabezpieczyć przed urazem, ułożyć bezpiecznie i ocenić jego stan. Trzeba jednocześnie zwracać uwagę na objawy sugerujące anafilaksję lub inne stany nagłe i postępować zgodnie z procedurą ratunkową punktu. Źródło: NIA, „Szczepienia w aptece” — obserwacja i bezpieczeństwo.",
    takeaway: "Po omdleniu: bezpieczeństwo, pozycja leżąca, ocena stanu i różnicowanie — nie zgaduj przyczyny.",
    boundary: "To materiał edukacyjny, nie instrukcja zastępująca szkolenie z pierwszej pomocy i postępowania w anafilaksji. W razie podejrzenia stanu nagłego uruchom procedurę ratunkową.",
    sources: [{ label: "NIA — proces szczepienia w aptece, obserwacja i bezpieczeństwo", url: nia }]
  },
  {
    id: "general-vaccination-cocoadministration-same-limb",
    title: "Dwie szczepionki w to samo ramię",
    competency: "Podstawy szczepień · koadministracja",
    estimatedMinutes: 2,
    brief: "Pacjent otrzymuje podczas jednej wizyty dwie szczepionki iniekcyjne. Z przyczyn praktycznych obie mają być podane w ten sam mięsień naramienny.",
    task: "Jak należy rozmieścić miejsca wkłucia według materiału PZH?",
    options: [
      { label: "Można użyć tej samej kończyny, zachowując co najmniej 2,5 cm odstępu między miejscami wkłucia.", feedback: "Tak. PZH dopuszcza podanie w tę samą kończynę przy zachowaniu odpowiedniego odstępu." },
      { label: "Oba preparaty należy podać dokładnie w to samo miejsce, aby ograniczyć liczbę wkłuć.", feedback: "Nie. Szczepionek nie podaje się w to samo miejsce." },
      { label: "Podanie dwóch szczepionek podczas jednej wizyty zawsze wymaga użycia dwóch różnych kończyn.", feedback: "Nie. Można wykorzystać tę samą kończynę, zachowując co najmniej 2,5 cm odstępu." }
    ],
    correctOption: 0,
    explanation: "PZH opisuje możliwość podania kilku szczepionek podczas jednej wizyty w różne kończyny lub w tę samą kończynę, z zachowaniem co najmniej 2,5 cm odstępu między miejscami iniekcji. Należy też przestrzegać ChPL konkretnych produktów i zasad aseptyki. Źródło: Szczepienia.Info, „Kwalifikacja do szczepienia”.",
    takeaway: "Ta sama kończyna jest dopuszczalna — zachowaj minimum 2,5 cm między wkłuciami.",
    boundary: "Nie oznacza to możliwości mieszania preparatów w jednej strzykawce. Każdy produkt podaje się osobno, zgodnie z jego ChPL.",
    sources: [{ label: "PZH — kwalifikacja i koadministracja szczepień", url: pzh }]
  },
  {
    id: "general-vaccination-prescription-not-proof",
    title: "Recepta to nie dowód szczepienia",
    competency: "Podstawy szczepień · historia szczepień",
    estimatedMinutes: 2,
    brief: "Pacjent pokazuje w historii e-Recept receptę na szczepionkę zrealizowaną kilka miesięcy temu. Nie pamięta, czy szczepienie faktycznie zostało wykonane.",
    task: "Jak należy potraktować tę informację podczas ustalania historii szczepień?",
    options: [
      { label: "Nie uznawać samej recepty ani jej realizacji za potwierdzenie podania; poszukać wpisu o wykonanym szczepieniu lub innego wiarygodnego potwierdzenia.", feedback: "Prawidłowo. Wystawienie i realizacja recepty nie dowodzą, że szczepionka została podana." },
      { label: "Uznać receptę za wystarczający dowód pełnego szczepienia.", feedback: "Nie. Recepta potwierdza przepisanie produktu, a nie jego podanie." },
      { label: "Automatycznie uznać, że szczepienie wykonano w dniu realizacji recepty.", feedback: "Nie. Data realizacji nie jest datą podania szczepionki." }
    ],
    correctOption: 0,
    explanation: "NIA zaleca rozróżniać receptę wystawioną, receptę zrealizowaną i szczepienie faktycznie wykonane. Przy ustalaniu historii szczepień należy szukać wpisu w e-Karcie Szczepień lub innej wiarygodnej dokumentacji, a nie wnioskować o podaniu z samej recepty. Źródło: NIA, „Szczepienia w aptece” — historia recept i szczepień.",
    takeaway: "Recepta wystawiona ≠ recepta zrealizowana ≠ szczepienie wykonane.",
    boundary: "Brak wpisu w jednym źródle nie dowodzi, że pacjent nigdy nie był szczepiony. Zachowaj status „niepotwierdzone” i poszukaj dalszych danych.",
    sources: [{ label: "NIA — historia recept i szczepień", url: nia }]
  },
  {
    id: "general-vaccination-electronic-record",
    title: "Dokumentacja wykonanego szczepienia",
    competency: "Podstawy szczepień · dokumentacja",
    estimatedMinutes: 2,
    brief: "Farmaceuta podał pacjentowi szczepionkę. Pacjent otrzymał informację ustną, ale wpis w elektronicznej dokumentacji nie został jeszcze wykonany.",
    task: "Jakie działanie jest częścią prawidłowego procesu?",
    options: [
      { label: "Udokumentować faktycznie wykonane szczepienie w e-Karcie Szczepień i dokumentacji wymaganej dla punktu.", feedback: "Tak. NIA wskazuje dokumentowanie każdego wykonanego szczepienia w e-Karcie Szczepień i kompletnej dokumentacji." },
      { label: "Wystarczy odnotować wystawienie recepty; wpis o wykonaniu jest zbędny.", feedback: "Nie. Recepta nie zastępuje dokumentacji podania szczepionki." },
      { label: "Dokumentację należy uzupełnić wyłącznie wtedy, gdy wystąpi NOP.", feedback: "Nie. Wpis o wykonanym szczepieniu jest standardową częścią procesu, niezależnie od wystąpienia NOP." }
    ],
    correctOption: 0,
    explanation: "Proces szczepienia w aptece obejmuje odnotowanie każdego faktycznie wykonanego szczepienia w elektronicznej Karcie Szczepień oraz kompletnej dokumentacji. Należy postępować zgodnie z aktualnymi wymaganiami systemowymi i procedurą apteki. Źródło: NIA, „Szczepienia w aptece” — dokumentacja.",
    takeaway: "Każde wykonane szczepienie wymaga wpisu — sama recepta nie wystarcza.",
    boundary: "Nie wpisuj szczepienia, które nie zostało wykonane. W razie błędu w dokumentacji stosuj właściwą procedurę korekty.",
    sources: [{ label: "NIA — dokumentacja szczepień w aptece", url: nia }]
  },
  {
    id: "general-vaccination-vaccine-series-interruption",
    title: "Przerwana seria szczepienia",
    competency: "Podstawy szczepień · schematy dawek",
    estimatedMinutes: 2,
    brief: "Pacjent nie zgłosił się na kolejną dawkę szczepionki w zaplanowanym terminie. Minęło kilka miesięcy i pyta, czy całą serię trzeba rozpocząć od początku.",
    task: "Jaka odpowiedź jest najbezpieczniejsza bez znajomości konkretnego preparatu?",
    options: [
      { label: "Nie zakładać automatycznie konieczności rozpoczynania od początku; sprawdzić ChPL i zalecenia dla konkretnej szczepionki oraz odtworzyć daty wcześniejszych dawek.", feedback: "Prawidłowo. Zasady postępowania po opóźnieniu są zależne od konkretnego preparatu i schematu." },
      { label: "Każdą przerwaną serię trzeba zawsze rozpocząć od pierwszej dawki.", feedback: "Nie. Nie jest to uniwersalna zasada dla wszystkich szczepionek." },
      { label: "Każdą pominiętą dawkę można podać bez sprawdzania odstępów i poprzednich dawek.", feedback: "Nie. Trzeba sprawdzić schemat produktu i minimalne odstępy." }
    ],
    correctOption: 0,
    explanation: "Nie istnieje jedna reguła dla wszystkich szczepionek dotycząca opóźnionej dawki. Należy ustalić nazwę preparatu, daty i liczbę dotychczasowych dawek, a następnie zastosować schemat uzupełniający opisany w ChPL i aktualnych zaleceniach. Nie wolno ani automatycznie resetować każdej serii, ani podawać dawki bez sprawdzenia minimalnych odstępów. Źródło: PZH, „Kwalifikacja do szczepienia”.",
    takeaway: "Przerwana seria: najpierw produkt i historia dawek, potem właściwy schemat uzupełniający.",
    boundary: "To zasada metodyczna. Konkretna decyzja wymaga sprawdzenia aktualnej ChPL i zaleceń dla danego preparatu.",
    sources: [{ label: "PZH — kwalifikacja do szczepienia", url: pzh }]
  },
  {
    id: "general-vaccination-pregnancy-live-vaccine",
    title: "Ciąża a szczepionki żywe",
    competency: "Podstawy szczepień · szczególne grupy pacjentów",
    estimatedMinutes: 2,
    brief: "Pacjentka informuje podczas wywiadu, że jest w ciąży. Pyta o szczepienie preparatem zawierającym żywe, atenuowane drobnoustroje.",
    task: "Jaka zasada ogólna powinna ukierunkować dalsze postępowanie?",
    options: [
      { label: "Nie podawać rutynowo szczepionki żywej; sprawdzić ChPL konkretnego produktu i aktualne zalecenia, a szczepienie odroczyć lub skierować do odpowiedniej konsultacji.", feedback: "Tak. Szczepionki żywe są co do zasady przeciwwskazane w ciąży, ale decyzje i dalsze zalecenia należy opierać na konkretnym produkcie." },
      { label: "Wszystkie szczepionki, także żywe, są bezpieczne w ciąży, jeśli pacjentka wyrazi zgodę.", feedback: "Nie. Zgoda pacjentki nie znosi przeciwwskazań produktowych." },
      { label: "Ciąża oznacza bezwzględny zakaz wszystkich szczepień, także inaktywowanych.", feedback: "Nie. W ciąży są zalecane niektóre szczepienia, a inne są przeciwwskazane; trzeba rozróżnić typ preparatu i wskazania." }
    ],
    correctOption: 0,
    explanation: "W ciąży nie stosuje się rutynowo szczepionek żywych, atenuowanych. Jednocześnie ciąża nie oznacza zakazu wszystkich szczepień — niektóre szczepionki inaktywowane są zalecane w określonych okresach ciąży. Kwalifikacja wymaga identyfikacji preparatu, wskazania, ChPL i aktualnych zaleceń. Źródło: PZH, „Kwalifikacja do szczepienia”.",
    takeaway: "Ciąża nie oznacza „żadnych szczepień”; rozróżnij szczepionki żywe i inaktywowane oraz konkretne wskazania.",
    boundary: "Nie podejmuj decyzji na podstawie samego podziału „żywa/nieżywa”. Dla każdej szczepionki sprawdź ChPL i aktualne zalecenia dotyczące ciąży.",
    sources: [{ label: "PZH — kwalifikacja do szczepienia w ciąży", url: pzh }]
  },
  {
    id: "general-vaccination-counselling-expected-reactions",
    title: "Jak przygotować pacjenta na typowe odczyny?",
    competency: "Podstawy szczepień · komunikacja z pacjentem",
    estimatedMinutes: 2,
    brief: "Pacjent obawia się, że po szczepieniu wystąpi gorączka, ból ramienia i zmęczenie. Pyta, czy takie objawy oznaczają, że szczepionka mu zaszkodziła.",
    task: "Która odpowiedź jest najbardziej właściwa?",
    options: [
      { label: "Wyjaśnić, że miejscowy ból, zmęczenie lub krótkotrwała gorączka mogą być spodziewanymi reakcjami, ale trzeba przekazać też informacje o objawach alarmowych i sposobie uzyskania pomocy.", feedback: "Prawidłowo. Pacjent powinien znać zarówno typowe, przemijające reakcje, jak i sytuacje wymagające pilnej oceny." },
      { label: "Zapewnić, że po szczepieniu nie występują żadne objawy niepożądane.", feedback: "Nie. To nieprawdziwe i może opóźnić szukanie pomocy, gdy wystąpią niepokojące objawy." },
      { label: "Powiedzieć, że każdy ból ramienia oznacza ciężki NOP i wymaga wezwania pogotowia.", feedback: "Nie. Typowy miejscowy ból jest częstą, zwykle przemijającą reakcją; należy odróżniać go od objawów alarmowych." }
    ],
    correctOption: 0,
    explanation: "NIA zaleca poinformowanie pacjenta o spodziewanej reaktogenności oraz zapewnienie obserwacji i gotowości do postępowania w sytuacjach nagłych. Zakres informacji o konkretnych reakcjach należy dostosować do ChPL podawanego preparatu. Pacjent powinien wiedzieć, kiedy objawy wymagają pilnej pomocy, a kiedy wystarczy standardowa obserwacja lub kontakt z personelem medycznym. Źródło: NIA, „Szczepienia w aptece”.",
    takeaway: "Nie obiecuj braku odczynów. Wyjaśnij typowe reakcje i jasno opisz objawy alarmowe.",
    boundary: "Nie podawaj uniwersalnej listy działań niepożądanych dla wszystkich szczepionek. Informacje o częstości i charakterze reakcji są produktowo swoiste i wynikają z ChPL.",
    sources: [{ label: "NIA — obserwacja, bezpieczeństwo i informacja dla pacjenta", url: nia }]
  }
];
