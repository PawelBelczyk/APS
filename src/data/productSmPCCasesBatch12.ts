import type { LearningCase } from "./learningCases";

const priorixChpl = "https://pl.gsk.com/media/i3kdbokq/priorix-chpl-ii-1757-onepfs-20_08_2026.pdf";

/**
 * MMR — Priorix. Przypadki dla dorosłych i typowych decyzji w aptecznym punkcie szczepień.
 * Każda reguła produktowa prowadzi bezpośrednio do aktualnej ChPL Priorix.
 */
export const productSmPCCasesBatch12: LearningCase[] = [
  {
    id: "chpl-priorix-adult-dose-and-previous-mmr",
    title: "Priorix — dawka u dorosłego i wcześniejsze MMR",
    competency: "ChPL · dawkowanie",
    estimatedMinutes: 2,
    brief: "Do apteki zgłasza się dorosły pacjent, który wcześniej otrzymał szczepionkę przeciw odrze, śwince i różyczce, ale nie pamięta jej nazwy. Pyta, czy Priorix można zastosować jako kolejną dawkę.",
    task: "Które stwierdzenie prawidłowo opisuje zapis ChPL Priorix?",
    options: [
      { label: "U osób od 12. miesiąca życia zalecana jest dawka 0,5 ml; Priorix może być stosowany także po wcześniejszej szczepionce monowalentnej lub skojarzonej MMR, a potrzebę drugiej dawki określają oficjalne zalecenia.", feedback: "Prawidłowo. ChPL opisuje dawkę 0,5 ml i dopuszcza zastosowanie po wcześniejszym preparacie monowalentnym lub skojarzonym." },
      { label: "Priorix można podać wyłącznie osobie, która nigdy wcześniej nie otrzymała szczepionki MMR.", feedback: "Nie. ChPL wprost dopuszcza zastosowanie po wcześniejszej szczepionce monowalentnej lub skojarzonej." },
      { label: "Każdy dorosły musi otrzymać dokładnie trzy dawki Priorix w odstępach miesiąca.", feedback: "Nie. ChPL nie ustanawia takiego schematu dla wszystkich dorosłych; drugą dawkę określają oficjalne zalecenia." }
    ],
    correctOption: 0,
    explanation: "ChPL Priorix zaleca jedną dawkę 0,5 ml u osób w wieku 12 miesięcy i starszych. Druga dawka powinna być podana zgodnie z oficjalnymi zaleceniami. Produkt może być stosowany u osób wcześniej zaszczepionych inną monowalentną lub skojarzoną szczepionką przeciw odrze, śwince i różyczce. Źródło: ChPL Priorix, pkt 4.2.",
    takeaway: "Priorix: 0,5 ml; wcześniejsze MMR innym produktem nie wyklucza zastosowania. Schemat kolejnej dawki sprawdź w oficjalnych zaleceniach.",
    boundary: "Nie wyprowadzaj z samej ChPL indywidualnego schematu uzupełniającego dla dorosłego. Najpierw ustal udokumentowaną historię szczepień i zastosuj aktualne zalecenia.",
    sources: [
      { label: "ChPL Priorix — pkt 4.1 i 4.2", url: priorixChpl }
    ]
  },
  {
    id: "chpl-priorix-pregnancy-conception",
    title: "Priorix — ciąża i planowanie ciąży",
    competency: "ChPL · przeciwwskazania",
    estimatedMinutes: 2,
    brief: "Pacjentka planuje ciążę i zgłasza się na szczepienie MMR. Chce wiedzieć, czy może rozpocząć starania bezpośrednio po podaniu Priorix.",
    task: "Jaka informacja z ChPL jest kluczowa?",
    options: [
      { label: "Ciąża jest przeciwwskazaniem, a po szczepieniu należy unikać zajścia w ciążę przez 1 miesiąc.", feedback: "Tak. Priorix jest żywą szczepionką, a ChPL podaje miesięczny okres unikania ciąży po szczepieniu." },
      { label: "Szczepienie jest dozwolone w ciąży, jeśli pacjentka nie ma gorączki.", feedback: "Nie. Ciąża jest wymieniona w ChPL jako przeciwwskazanie." },
      { label: "Po szczepieniu należy odczekać 6 miesięcy przed próbą zajścia w ciążę.", feedback: "Nie. ChPL Priorix wskazuje okres 1 miesiąca." }
    ],
    correctOption: 0,
    explanation: "Ciąża jest przeciwwskazaniem do podania Priorix. Kobietom należy przekazać, że przez 1 miesiąc po szczepieniu powinny unikać zajścia w ciążę. Źródło: ChPL Priorix, pkt 4.3 i 4.6.",
    takeaway: "Priorix w ciąży — nie podawać. Po szczepieniu — unikać zajścia w ciążę przez 1 miesiąc.",
    boundary: "Nie utożsamiaj przypadkowego podania szczepionki we wczesnej, nierozpoznanej ciąży z automatycznym wskazaniem do przerwania ciąży; takie zdarzenie wymaga indywidualnej konsultacji.",
    sources: [
      { label: "ChPL Priorix — pkt 4.3 i 4.6", url: priorixChpl }
    ]
  },
  {
    id: "chpl-priorix-immunosuppression",
    title: "Priorix — leczenie immunosupresyjne",
    competency: "ChPL · żywa szczepionka",
    estimatedMinutes: 2,
    brief: "Pacjent przyjmuje obecnie lek immunosupresyjny i pyta o szczepienie Priorix. Inny pacjent stosuje wyłącznie miejscowy preparat steroidowy.",
    task: "Która interpretacja ChPL jest prawidłowa?",
    options: [
      { label: "Bieżąca lub niedawna terapia immunosupresyjna, w tym duże dawki kortykosteroidów, jest przeciwwskazaniem; miejscowe lub małe dawki pozajelitowe kortykosteroidów nie są automatycznie przeciwwskazaniem.", feedback: "Prawidłowo. ChPL rozróżnia istotną immunosupresję od miejscowego lub małego dawkowania kortykosteroidów." },
      { label: "Każde zastosowanie kortykosteroidu, także miejscowego, bezwzględnie wyklucza szczepienie.", feedback: "Nie. ChPL wyraźnie wskazuje wyjątki dla kortykosteroidów miejscowych i małych dawek pozajelitowych." },
      { label: "Leczenie immunosupresyjne nie ma znaczenia, ponieważ Priorix nie zawiera żywych drobnoustrojów.", feedback: "Nie. Priorix jest żywą, atenuowaną szczepionką, a terapia immunosupresyjna jest istotnym przeciwwskazaniem." }
    ],
    correctOption: 0,
    explanation: "ChPL wymienia bieżącą lub niedawną terapię immunosupresyjną, w tym wysokie dawki kortykosteroidów, jako przeciwwskazanie. Jednocześnie podaje, że miejscowe kortykosteroidy lub małe dawki pozajelitowe, np. stosowane w profilaktyce astmy lub terapii zastępczej, nie stanowią same w sobie przeciwwskazania. Ocena konkretnego leczenia wymaga ustalenia preparatu, dawki, drogi i czasu stosowania. Źródło: ChPL Priorix, pkt 4.3 i 4.4.",
    takeaway: "Przy Priorix ustal rodzaj, dawkę, drogę i czas leczenia immunosupresyjnego. Nie traktuj każdego steroidu jednakowo.",
    boundary: "Farmaceuta nie powinien samodzielnie oceniać złożonej immunosupresji ani wyznaczać bezpiecznego terminu po leczeniu. Wątpliwości wymagają konsultacji lekarskiej.",
    sources: [
      { label: "ChPL Priorix — pkt 4.3 i 4.4", url: priorixChpl }
    ]
  },
  {
    id: "chpl-priorix-immunoglobulin-blood-products",
    title: "Priorix — immunoglobulina lub transfuzja przed szczepieniem",
    competency: "ChPL · interakcje",
    estimatedMinutes: 2,
    brief: "Pacjent chce otrzymać Priorix, ale trzy tygodnie temu otrzymał immunoglobulinę. Uważa, że skoro czuje się dobrze, nie ma powodu do zmiany terminu.",
    task: "Co wynika z ChPL Priorix?",
    options: [
      { label: "Szczepienie należy odroczyć co najmniej 3 miesiące, a zależnie od dawki immunoglobuliny nawet do 11 miesięcy.", feedback: "Tak. Biernie nabyte przeciwciała mogą osłabić odpowiedź na żywą szczepionkę MMR." },
      { label: "Wystarczy odczekać 7 dni od podania immunoglobuliny.", feedback: "Nie. ChPL wskazuje znacznie dłuższy okres zależny od dawki produktu krwiopochodnego." },
      { label: "Immunoglobulina nie wpływa na odpowiedź na szczepionki żywe, więc można szczepić od razu.", feedback: "Nie. Przeciwciała biernie nabyte mogą zmniejszyć odpowiedź na szczepienie." }
    ],
    correctOption: 0,
    explanation: "Po podaniu ludzkiej immunoglobuliny lub transfuzji krwi należy wstrzymać się z podaniem Priorix przez 3 miesiące lub dłużej — do 11 miesięcy — zależnie od dawki immunoglobuliny. Przed ustaleniem terminu trzeba zidentyfikować rodzaj i dawkę preparatu oraz sprawdzić właściwe zalecenia. Źródło: ChPL Priorix, pkt 4.5.",
    takeaway: "Po immunoglobulinie lub transfuzji nie wyznaczaj terminu „z pamięci”: ChPL podaje 3–11 miesięcy zależnie od dawki.",
    boundary: "Nie stosuj jednego odstępu do wszystkich preparatów krwiopochodnych. Ustal dokładny produkt, dawkę i datę podania; w razie braku danych skieruj do weryfikacji lekarskiej.",
    sources: [
      { label: "ChPL Priorix — pkt 4.5", url: priorixChpl }
    ]
  },
  {
    id: "chpl-priorix-live-vaccine-spacing",
    title: "Priorix — odstęp od innej szczepionki żywej",
    competency: "ChPL · odstępy między szczepieniami",
    estimatedMinutes: 2,
    brief: "Pacjent ma zaplanowane szczepienie Priorix oraz inną żywą szczepionkę przeciwwirusową. Terminy nie wypadają tego samego dnia.",
    task: "Jaki odstęp opisuje ChPL Priorix, jeśli szczepionki nie są podawane jednocześnie?",
    options: [
      { label: "Co najmniej 1 miesiąc między szczepieniami.", feedback: "Prawidłowo. ChPL pozwala na podanie jednoczesne, a jeśli nie jest to możliwe, wskazuje co najmniej miesięczny odstęp." },
      { label: "Wystarczy odstęp 24 godzin.", feedback: "Nie. To zbyt krótki odstęp dla dwóch żywych szczepionek przeciwwirusowych podawanych w różne dni." },
      { label: "Zawsze trzeba zachować odstęp 6 miesięcy.", feedback: "Nie. ChPL Priorix wskazuje co najmniej 1 miesiąc." }
    ],
    correctOption: 0,
    explanation: "Priorix może być podany jednocześnie z wymienionymi w ChPL szczepionkami. Jeżeli nie można podać go w tym samym czasie co inną żywą, atenuowaną szczepionkę przeciwwirusową, należy zachować co najmniej miesięczny odstęp. Przy jednoczesnym podaniu szczepionki iniekcyjne należy podawać w różne miejsca. Źródło: ChPL Priorix, pkt 4.5.",
    takeaway: "Żywe szczepionki przeciwwirusowe: tego samego dnia albo — jeśli osobne terminy — odstęp co najmniej 1 miesiąca.",
    boundary: "Sprawdź, czy konkretny drugi produkt należy do grupy szczepionek objętych tą regułą i czy jego własna ChPL nie zawiera dodatkowych warunków.",
    sources: [
      { label: "ChPL Priorix — pkt 4.5", url: priorixChpl }
    ]
  },
  {
    id: "chpl-priorix-egg-allergy",
    title: "Priorix — ciężka alergia na białko jaja",
    competency: "ChPL · nadwrażliwość",
    estimatedMinutes: 2,
    brief: "Pacjent zgłasza przebytą anafilaksję po spożyciu jaja. Nie miał wcześniej szczepionki MMR. Pyta, czy alergia na jajo automatycznie wyklucza Priorix.",
    task: "Jak opisuje tę sytuację ChPL?",
    options: [
      { label: "To środek ostrożności wymagający dokładnej oceny korzyści i ryzyka oraz gotowości do leczenia reakcji nadwrażliwości; nie należy automatycznie utożsamiać go z wymienionym przeciwwskazaniem na każdy składnik.", feedback: "Prawidłowo. ChPL opisuje ciężkie reakcje po spożyciu jaj jako sytuację wymagającą szczególnej ostrożności." },
      { label: "Każda alergia pokarmowa na jajo jest bezwzględnym przeciwwskazaniem do Priorix.", feedback: "Nie. ChPL wskazuje szczególną ostrożność przy reakcjach natychmiastowych po spożyciu jaj, a nie automatyczny zakaz dla każdej alergii." },
      { label: "Alergia na jajo nie ma żadnego znaczenia, ponieważ szczepionka nie zawiera białek pochodzenia kurzego.", feedback: "Nie. ChPL opisuje możliwość obecności śladowych ilości białka jaja." }
    ],
    correctOption: 0,
    explanation: "Wirusy odry i świnki są namnażane w hodowli komórek zarodka kurzego, dlatego szczepionka może zawierać śladowe ilości białka jaja. U osób z reakcjami natychmiastowymi, w tym anafilaksją po spożyciu jaj, ChPL zaleca szczególną ostrożność, ocenę korzyści i ryzyka oraz zapewnienie dostępności odpowiedniego leczenia. Źródło: ChPL Priorix, pkt 4.4.",
    takeaway: "Anafilaksja po jaju wymaga indywidualnej oceny i przygotowania do leczenia reakcji — nie sprowadzaj jej do prostego „tak/nie”.",
    boundary: "Nie przeprowadzaj samodzielnie próby szczepienia ani nie rozstrzygaj ryzyka ciężkiej alergii na podstawie samej nazwy alergenu. Wymagana jest ocena zgodna z procedurą i zakresem kompetencji.",
    sources: [
      { label: "ChPL Priorix — pkt 4.4", url: priorixChpl }
    ]
  },
  {
    id: "chpl-priorix-neomycin-contact-dermatitis",
    title: "Priorix — kontaktowe zapalenie skóry po neomycynie",
    competency: "ChPL · rozróżnianie reakcji alergicznych",
    estimatedMinutes: 2,
    brief: "Pacjent mówi, że po maści z neomycyną wystąpiło u niego kontaktowe zaczerwienienie i wyprysk skóry. Nie zgłaszał duszności, obrzęku ani reakcji uogólnionej.",
    task: "Który zapis ChPL Priorix jest tu szczególnie ważny?",
    options: [
      { label: "Kontaktowe zapalenie skóry wywołane neomycyną w wywiadzie nie jest samo w sobie przeciwwskazaniem do szczepienia.", feedback: "Tak. ChPL wyraźnie odróżnia kontaktowe zapalenie skóry od nadwrażliwości na neomycynę stanowiącej przeciwwskazanie." },
      { label: "Każdy wyprysk po neomycynie oznacza bezwzględne przeciwwskazanie do Priorix.", feedback: "Nie. ChPL wyraźnie zaznacza, że kontaktowe zapalenie skóry po neomycynie nie jest przeciwwskazaniem." },
      { label: "Neomycyna nie występuje w Priorix, więc nie trzeba analizować tej informacji.", feedback: "Nie. ChPL podaje, że szczepionka zawiera śladowe ilości neomycyny." }
    ],
    correctOption: 0,
    explanation: "Nadwrażliwość na neomycynę jest wymieniona wśród przeciwwskazań, ale ChPL precyzuje, że stwierdzone w wywiadzie kontaktowe zapalenie skóry wywołane neomycyną nie stanowi przeciwwskazania. Kluczowe jest prawidłowe rozpoznanie rodzaju wcześniejszej reakcji i odróżnienie wyprysku kontaktowego od reakcji natychmiastowej lub uogólnionej. Źródło: ChPL Priorix, pkt 4.3.",
    takeaway: "Kontaktowe zapalenie skóry po neomycynie ≠ automatyczne przeciwwskazanie do Priorix.",
    boundary: "Jeżeli opis reakcji jest niejasny, ciężki lub sugeruje reakcję natychmiastową, nie klasyfikuj go samodzielnie jako wyprysku kontaktowego.",
    sources: [
      { label: "ChPL Priorix — pkt 4.3", url: priorixChpl }
    ]
  },
  {
    id: "chpl-priorix-thrombocytopenia-route",
    title: "Priorix — małopłytkowość i droga podania",
    competency: "ChPL · droga podania i bezpieczeństwo",
    estimatedMinutes: 2,
    brief: "Pacjent ma rozpoznaną małopłytkowość. Po ocenie lekarskiej szczepienie MMR uznano za możliwe, ale trzeba uwzględnić ryzyko krwawienia i nawrót małopłytkowości.",
    task: "Jaką drogę podania zaleca ChPL Priorix w tej sytuacji?",
    options: [
      { label: "Podskórną, z zachowaniem ostrożności i po ocenie stosunku korzyści do ryzyka.", feedback: "Prawidłowo. ChPL wskazuje drogę podskórną u osób z trombocytopenią lub zaburzeniami krzepnięcia." },
      { label: "Wyłącznie domięśniową, ponieważ droga podskórna jest zabroniona.", feedback: "Nie. ChPL zaleca drogę podskórną u pacjentów z trombocytopenią lub zaburzeniami krzepnięcia." },
      { label: "Doustną, aby uniknąć krwawienia po wkłuciu.", feedback: "Nie. Priorix jest szczepionką do wstrzykiwań; ChPL opisuje drogę podskórną lub domięśniową, z preferencją podskórną w tej sytuacji." }
    ],
    correctOption: 0,
    explanation: "U pacjentów z istniejącą trombocytopenią lub jej wystąpieniem po wcześniejszym szczepieniu MMR należy dokładnie ocenić stosunek korzyści do ryzyka. ChPL zaleca zachowanie ostrożności i podanie podskórne. Źródło: ChPL Priorix, pkt 4.2 i 4.4.",
    takeaway: "Małopłytkowość: ocena korzyści i ryzyka oraz droga podskórna zgodnie z ChPL Priorix.",
    boundary: "Nie traktuj samej zmiany drogi podania jako rozwiązania wszystkich problemów hematologicznych. Wcześniejsza małopłytkowość po MMR wymaga indywidualnej oceny.",
    sources: [
      { label: "ChPL Priorix — pkt 4.2 i 4.4", url: priorixChpl }
    ]
  },
  {
    id: "chpl-priorix-mild-infection-fever",
    title: "Priorix — przeziębienie czy ostra choroba z gorączką?",
    competency: "ChPL · odroczenie szczepienia",
    estimatedMinutes: 2,
    brief: "Dwie osoby zgłaszają się na szczepienie Priorix. Pierwsza ma łagodny katar bez istotnego pogorszenia samopoczucia. Druga przechodzi ostrą, ciężką chorobę przebiegającą z gorączką.",
    task: "Które postępowanie jest zgodne z ChPL Priorix?",
    options: [
      { label: "Łagodne przeziębienie nie jest przeciwwskazaniem; u osoby z ostrą ciężką chorobą przebiegającą z gorączką szczepienie należy odroczyć.", feedback: "Prawidłowo. ChPL rozróżnia łagodną infekcję od ostrej i ciężkiej choroby z gorączką." },
      { label: "Obie osoby należy zawsze odroczyć na co najmniej 4 tygodnie.", feedback: "Nie. ChPL nie uznaje łagodnego przeziębienia za przeciwwskazanie i nie podaje tu stałego czterotygodniowego okresu." },
      { label: "Obie osoby można zaszczepić bez względu na nasilenie choroby i gorączkę.", feedback: "Nie. Ostra ciężka choroba przebiegająca z gorączką jest wskazaniem do odroczenia." }
    ],
    correctOption: 0,
    explanation: "ChPL Priorix zaleca odroczenie podania u osób z ostrymi i ciężkimi chorobami przebiegającymi z gorączką. Jednocześnie łagodna infekcja, taka jak przeziębienie, nie jest przeciwwskazaniem do szczepienia. Źródło: ChPL Priorix, pkt 4.3.",
    takeaway: "Łagodne przeziębienie samo w sobie nie blokuje Priorix; ostra ciężka choroba z gorączką oznacza odroczenie.",
    boundary: "Oceń rzeczywisty stan pacjenta i odróżnij łagodną infekcję od ostrej ciężkiej choroby. Nie stosuj arbitralnego, stałego okresu odroczenia.",
    sources: [
      { label: "ChPL Priorix — pkt 4.3", url: priorixChpl }
    ]
  }
];
