import type { LearningCase } from "./learningCases";

/** RSV — bezpieczeństwo, przygotowanie i praktyka podania. Oparte na aktualnych ChPL. */
export const productSmPCCasesBatch17: LearningCase[] = [
  {
    id: "rsv-chpl-hypersensitivity-contraindication",
    title: "RSV — alergia a składnik szczepionki",
    competency: "RSV · przeciwwskazania w ChPL",
    estimatedMinutes: 2,
    brief: "Pacjent zgłasza udokumentowaną ciężką reakcję nadwrażliwości na jeden ze składników rozważanej szczepionki RSV. Pyta, czy można mimo to podać preparat, jeśli reakcja wystąpiła wiele lat temu.",
    task: "Jak opisuje to ChPL Abrysvo i Arexvy?",
    options: [
      { label: "Nadwrażliwość na substancję czynną lub którąkolwiek substancję pomocniczą jest przeciwwskazaniem do danego produktu.", feedback: "Prawidłowo. Obie ChPL wymieniają nadwrażliwość na składniki jako przeciwwskazanie." },
      { label: "Przeciwwskazaniem jest wyłącznie reakcja anafilaktyczna po wcześniejszej dawce tej samej szczepionki.", feedback: "Nie. Zapis obejmuje także nadwrażliwość na substancje czynne lub pomocnicze, nie tylko reakcję po wcześniejszej dawce." },
      { label: "Odległy czas od reakcji oznacza, że przeciwwskazanie przestaje obowiązywać.", feedback: "Nie. ChPL nie wprowadza takiego ograniczenia czasowego." }
    ],
    correctOption: 0,
    explanation: "ChPL Abrysvo i Arexvy wskazują nadwrażliwość na substancję czynną lub którąkolwiek substancję pomocniczą jako przeciwwskazanie. W praktyce trzeba ustalić, czego dokładnie dotyczyła reakcja i odnieść ją do składu konkretnego produktu; nie wolno samodzielnie uznawać jej za nieistotną z powodu upływu czasu.",
    takeaway: "Przeciwwskazanie alergiczne odnosi się do składu konkretnego preparatu — sprawdź dokładny skład i charakter reakcji.",
    boundary: "Pytanie sprawdza zapis ChPL, nie diagnozuje alergii ani nie rozstrzyga niejasnej historii reakcji. Wątpliwości wymagają oceny lekarskiej.",
    sources: [
      { label: "ChPL Abrysvo, pkt 4.3 i 6.1", url: "https://www.ema.europa.eu/pl/documents/product-information/abrysvo-epar-product-information_pl.pdf" },
      { label: "ChPL Arexvy, pkt 4.3 i 6.1", url: "https://www.ema.europa.eu/pl/documents/product-information/arexvy-epar-product-information_pl.pdf" }
    ]
  },
  {
    id: "rsv-chpl-anaphylaxis-readiness",
    title: "RSV — gotowość na anafilaksję",
    competency: "RSV · bezpieczeństwo podania",
    estimatedMinutes: 2,
    brief: "W aptece przygotowano stanowisko do podania szczepionki RSV. Personel zakłada, że skoro ciężkie reakcje są rzadkie, nie trzeba sprawdzać dostępności wyposażenia ratunkowego przed rozpoczęciem szczepień.",
    task: "Jakie postępowanie jest zgodne z ChPL obu preparatów?",
    options: [
      { label: "Przed podaniem należy zawsze zapewnić możliwość odpowiedniego leczenia i nadzoru w razie reakcji anafilaktycznej.", feedback: "Prawidłowo. Obie ChPL zawierają taki wymóg." },
      { label: "Wystarczy poinformować pacjenta, aby w razie duszności sam zadzwonił po pomoc.", feedback: "Nie. ChPL wymaga zapewnienia możliwości leczenia i nadzoru, a nie przeniesienia odpowiedzialności na pacjenta." },
      { label: "Wymóg dotyczy wyłącznie pacjentów z rozpoznaną alergią.", feedback: "Nie. Zapis ChPL nie ogranicza gotowości do grupy z rozpoznaną alergią." }
    ],
    correctOption: 0,
    explanation: "ChPL Abrysvo i Arexvy wskazują, że przed podaniem należy zawsze zapewnić możliwość odpowiedniego leczenia i nadzoru na wypadek anafilaksji. Rzadkość zdarzenia nie znosi obowiązku przygotowania stanowiska i personelu.",
    takeaway: "Przed każdym szczepieniem musi być zapewniona gotowość do rozpoznania i leczenia anafilaksji.",
    boundary: "To przypomnienie wymogu organizacyjnego z ChPL. Nie zastępuje szkolenia z rozpoznawania anafilaksji ani lokalnej procedury ratunkowej.",
    sources: [
      { label: "ChPL Abrysvo, pkt 4.4", url: "https://www.ema.europa.eu/pl/documents/product-information/abrysvo-epar-product-information_pl.pdf" },
      { label: "ChPL Arexvy, pkt 4.4", url: "https://www.ema.europa.eu/pl/documents/product-information/arexvy-epar-product-information_pl.pdf" }
    ]
  },
  {
    id: "rsv-arexvy-immunosuppression-response",
    title: "Arexvy u pacjenta z immunosupresją",
    competency: "RSV · ograniczenia odpowiedzi immunologicznej",
    estimatedMinutes: 2,
    brief: "Pacjent przyjmuje ogólnoustrojowe leczenie immunosupresyjne. Pyta, czy po podaniu Arexvy można oczekiwać takiej samej odpowiedzi immunologicznej jak u osoby bez zaburzeń odporności.",
    task: "Które stwierdzenie odpowiada ostrzeżeniu w ChPL Arexvy?",
    options: [
      { label: "Leczenie immunosupresyjne lub niedobór odporności mogą osłabiać odpowiedź immunologiczną na szczepionkę.", feedback: "Prawidłowo. ChPL wymienia możliwość osłabionej odpowiedzi." },
      { label: "Immunosupresja zwiększa odpowiedź na antygen i gwarantuje dłuższą ochronę.", feedback: "Nie. ChPL wskazuje możliwość osłabionej, a nie wzmocnionej odpowiedzi." },
      { label: "ChPL gwarantuje identyczną skuteczność niezależnie od stopnia immunosupresji.", feedback: "Nie. Nie ma takiej gwarancji; dokument wyraźnie wskazuje możliwość osłabionej odpowiedzi." }
    ],
    correctOption: 0,
    explanation: "ChPL Arexvy podaje, że pacjenci otrzymujący ogólnoustrojowe leczenie immunosupresyjne lub osoby z niedoborem odporności mogą wykazywać osłabioną odpowiedź immunologiczną. Nie należy obiecywać identycznej ochrony jak u osób immunokompetentnych.",
    takeaway: "Przy immunosupresji uwzględnij możliwość słabszej odpowiedzi — nie obiecuj pełnej, jednakowej ochrony.",
    boundary: "To ostrzeżenie z ChPL, a nie automatyczne przeciwwskazanie. Indywidualny termin i zasadność szczepienia wymagają oceny klinicznej.",
    sources: [{ label: "ChPL Arexvy, pkt 4.4 i 5.1", url: "https://www.ema.europa.eu/pl/documents/product-information/arexvy-epar-product-information_pl.pdf" }]
  },
  {
    id: "rsv-arexvy-dose-route-site",
    title: "Arexvy — dawka i droga podania",
    competency: "RSV · dawkowanie i technika",
    estimatedMinutes: 2,
    brief: "Przygotowujesz Arexvy dla dorosłego pacjenta. W dokumentacji stanowiska trzeba potwierdzić objętość dawki i właściwą drogę podania.",
    task: "Który zestaw informacji jest zgodny z ChPL?",
    options: [
      { label: "Jedna dawka 0,5 ml, wyłącznie domięśniowo, najlepiej w mięsień naramienny.", feedback: "Prawidłowo. Tak określono dawkowanie i drogę podania." },
      { label: "Jedna dawka 0,25 ml podskórnie w okolicę ramienia.", feedback: "Nie. ChPL podaje dawkę 0,5 ml i drogę domięśniową." },
      { label: "Dwie dawki po 0,5 ml domięśniowo w odstępie miesiąca.", feedback: "Nie. ChPL określa pojedynczą dawkę 0,5 ml; nie ustanawia takiego schematu podstawowego." }
    ],
    correctOption: 0,
    explanation: "ChPL Arexvy określa jedną dawkę 0,5 ml. Szczepionkę podaje się wyłącznie domięśniowo, najlepiej w mięsień naramienny. Nie wolno przenosić objętości ani drogi podania z innych produktów.",
    takeaway: "Arexvy: 0,5 ml domięśniowo — zawsze sprawdź nazwę preparatu przed przygotowaniem dawki.",
    boundary: "Pytanie dotyczy dawkowania i drogi podania według ChPL, nie indywidualnej kwalifikacji pacjenta.",
    sources: [{ label: "ChPL Arexvy, pkt 4.2", url: "https://www.ema.europa.eu/pl/documents/product-information/arexvy-epar-product-information_pl.pdf" }]
  },
  {
    id: "rsv-arexvy-reconstitution-components",
    title: "Arexvy — co trzeba zrobić przed podaniem?",
    competency: "RSV · przygotowanie produktu",
    estimatedMinutes: 2,
    brief: "Otwierasz opakowanie Arexvy w postaci proszku i zawiesiny. Osoba pomagająca przy szczepieniu sugeruje pobranie samej zawiesiny do strzykawki, bez wcześniejszego połączenia składników.",
    task: "Jak należy przygotować tę postać produktu?",
    options: [
      { label: "Przed podaniem należy odtworzyć szczepionkę, łącząc proszek z dołączoną zawiesiną zgodnie z instrukcją ChPL.", feedback: "Prawidłowo. Oba składniki tworzą jedną dawkę po rekonstytucji." },
      { label: "Należy podać samą zawiesinę, ponieważ proszek pełni wyłącznie funkcję stabilizatora opakowania.", feedback: "Nie. Proszek zawiera antygen, a zawiesina system adiuwantowy." },
      { label: "Można połączyć składniki z dowolnym rozpuszczalnikiem do szczepionek, jeśli objętość końcowa wynosi 0,5 ml.", feedback: "Nie. Należy użyć składników dostarczonych z produktem i postępować zgodnie z instrukcją jego ChPL." }
    ],
    correctOption: 0,
    explanation: "Arexvy w postaci proszku i zawiesiny wymaga rekonstytucji przed podaniem. Proszek zawiera antygen RSVPreF3, a zawiesina system adiuwantowy AS01E. Nie należy zastępować dołączonej zawiesiny innym rozpuszczalnikiem ani podawać tylko jednego składnika.",
    takeaway: "Arexvy w postaci dwuskładnikowej wymaga rekonstytucji zgodnie z instrukcją producenta.",
    boundary: "To pytanie dotyczy postaci proszek + zawiesina. Przygotowanie konkretnego opakowania wykonuj według aktualnej instrukcji w pkt 6.6 ChPL.",
    sources: [{ label: "ChPL Arexvy, pkt 2 i 6.6", url: "https://www.ema.europa.eu/pl/documents/product-information/arexvy-epar-product-information_pl.pdf" }]
  },
  {
    id: "rsv-arexvy-cold-chain-freezing",
    title: "Arexvy — zamrożenie w lodówce",
    competency: "RSV · łańcuch chłodniczy",
    estimatedMinutes: 2,
    brief: "Podczas kontroli lodówki zauważasz, że opakowanie Arexvy mogło zostać zamrożone. Po rozmrożeniu zawartość wygląda prawidłowo i nie ma widocznych zmian.",
    task: "Jak należy postąpić zgodnie z ChPL?",
    options: [
      { label: "Nie używać produktu — Arexvy należy przechowywać w 2–8°C, nie zamrażać; po zamrożeniu nie można uznać go za zdatny tylko na podstawie wyglądu.", feedback: "Prawidłowo. ChPL nakazuje przechowywanie w lodówce i zakazuje zamrażania." },
      { label: "Można użyć po całkowitym rozmrożeniu, jeśli proszek i zawiesina wyglądają prawidłowo.", feedback: "Nie. Wygląd po rozmrożeniu nie potwierdza zachowania jakości produktu." },
      { label: "Należy przechowywać Arexvy w zamrażarce, aby wydłużyć okres ważności.", feedback: "Nie. Zamrażanie jest zabronione." }
    ],
    correctOption: 0,
    explanation: "ChPL Arexvy wskazuje przechowywanie w lodówce w temperaturze 2–8°C i zakazuje zamrażania. Nie należy podejmować decyzji o użyciu produktu po zamrożeniu na podstawie samego wyglądu. Zdarzenie trzeba obsłużyć zgodnie z procedurą jakościową i zasadami postępowania z odchyleniami temperatury.",
    takeaway: "Arexvy: 2–8°C, nie zamrażać. Wygląd po rozmrożeniu nie jest dowodem zachowania jakości.",
    boundary: "Pytanie nie opisuje wszystkich dopuszczonych przez ChPL krótkotrwałych odchyleń temperatury. Nie utożsamiaj zamrożenia z kontrolowanym odchyleniem powyżej 8°C.",
    sources: [{ label: "ChPL Arexvy, pkt 6.3–6.4", url: "https://www.ema.europa.eu/pl/documents/product-information/arexvy-epar-product-information_pl.pdf" }]
  },
  {
    id: "rsv-abrysvo-common-adverse-reactions",
    title: "Abrysvo — czego spodziewać się po szczepieniu?",
    competency: "RSV · działania niepożądane",
    estimatedMinutes: 2,
    brief: "Po szczepieniu Abrysvo pacjent pyta, które dolegliwości należą do najczęściej zgłaszanych u dorosłych i zwykle mają łagodne lub umiarkowane nasilenie.",
    task: "Która odpowiedź najlepiej odpowiada profilowi bezpieczeństwa opisanemu w ChPL?",
    options: [
      { label: "Ból w miejscu wstrzyknięcia, zmęczenie, ból głowy i bóle mięśni należą do często zgłaszanych reakcji.", feedback: "Prawidłowo. Są to typowe zgłaszane reakcje po Abrysvo u dorosłych." },
      { label: "Najczęstsze są trwałe zaburzenia neurologiczne i ciężkie reakcje narządowe.", feedback: "Nie. Nie jest to opis najczęściej zgłaszanych działań niepożądanych." },
      { label: "ChPL nie wymienia żadnych reakcji miejscowych ani ogólnoustrojowych.", feedback: "Nie. ChPL opisuje zarówno reakcje miejscowe, jak i ogólnoustrojowe." }
    ],
    correctOption: 0,
    explanation: "W ChPL Abrysvo do najczęściej zgłaszanych działań niepożądanych u dorosłych należą m.in. ból w miejscu wstrzyknięcia, zmęczenie, ból głowy i ból mięśni. Większość tych reakcji ma nasilenie łagodne lub umiarkowane i ustępuje w ciągu kilku dni. Profil reakcji u kobiet w ciąży opisano odrębnie.",
    takeaway: "Informuj o typowych, zwykle przemijających reakcjach, ale nie bagatelizuj objawów ciężkich lub nietypowych.",
    boundary: "Pytanie dotyczy najczęstszych reakcji u dorosłych. Nie jest pełną listą działań niepożądanych ani instrukcją leczenia konkretnego objawu.",
    sources: [{ label: "ChPL Abrysvo, pkt 4.8", url: "https://www.ema.europa.eu/pl/documents/product-information/abrysvo-epar-product-information_pl.pdf" }]
  },
  {
    id: "rsv-abrysvo-post-reconstitution-time",
    title: "Abrysvo — czas po rekonstytucji",
    competency: "RSV · stabilność po przygotowaniu",
    estimatedMinutes: 2,
    brief: "Przygotowano jednodawkową postać Abrysvo. Z przyczyn organizacyjnych szczepionka nie zostanie podana natychmiast. Zespół chce ustalić, jaki limit czasowy podaje ChPL dla tej postaci.",
    task: "Który zapis dotyczy jednodawkowej postaci Abrysvo?",
    options: [
      { label: "Podać natychmiast lub w ciągu 4 godzin, jeśli przechowywana jest w temperaturze 15–30°C; nie zamrażać.", feedback: "Prawidłowo. To warunki opisane dla jednodawkowej postaci po rekonstytucji." },
      { label: "Można przechowywać przez 24 godziny w dowolnej temperaturze pokojowej.", feedback: "Nie. ChPL nie przewiduje tak długiego czasu ani dowolnej temperatury." },
      { label: "Po rekonstytucji należy zawsze przechowywać w zamrażarce do chwili podania.", feedback: "Nie. Zamrażanie jest zabronione." }
    ],
    correctOption: 0,
    explanation: "Dla jednodawkowej postaci Abrysvo ChPL wskazuje podanie natychmiast po rekonstytucji lub w ciągu 4 godzin, jeśli produkt jest przechowywany w temperaturze 15–30°C. Nie wolno go zamrażać. Postać wielodawkowa ma odrębne warunki po rekonstytucji — nie przenoś między nimi limitów czasowych.",
    takeaway: "Sprawdź postać opakowania: warunków po rekonstytucji nie wolno automatycznie przenosić między postacią jedno- i wielodawkową.",
    boundary: "Pytanie dotyczy jednodawkowej postaci Abrysvo. Zawsze zweryfikuj wariant opakowania i aktualną ChPL przed przygotowaniem produktu.",
    sources: [{ label: "ChPL Abrysvo, pkt 6.3", url: "https://www.ema.europa.eu/pl/documents/product-information/abrysvo-epar-product-information_pl.pdf" }]
  }
];
