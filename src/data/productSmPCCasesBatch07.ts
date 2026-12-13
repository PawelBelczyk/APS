import type { LearningCase } from "./learningCases";

/** Partia 7: IXIARO, Verorab i Rabipur — podróżne szczepienia przeciw JEV i wściekliźnie. */
export const productSmPCCasesBatch07: LearningCase[] = [
  {
    id: "chpl-ixiaro-adult-accelerated",
    title: "IXIARO — przyspieszony schemat u dorosłego",
    competency: "ChPL · IXIARO",
    estimatedMinutes: 2,
    brief: "Dorosły w wieku 34 lat ma wyjechać w rejon ryzyka japońskiego zapalenia mózgu. Nie zdąży zrealizować standardowego odstępu 28 dni między dawkami.",
    task: "Jaki przyspieszony schemat dopuszcza ChPL dla tej grupy wieku?",
    options: [
      { label: "Dwie dawki: dzień 0. i dzień 7.", feedback: "Tak. Schemat przyspieszony jest dopuszczony u dorosłych od 18 do 65 lat." },
      { label: "Dwie dawki: dzień 0. i dzień 3.", feedback: "Nie. To nie jest schemat przyspieszony IXIARO opisany w ChPL." },
      { label: "Jedna dawka w dniu 0.", feedback: "Nie. Ochrona nie jest zapewniona przed otrzymaniem drugiej dawki." }
    ],
    correctOption: 0,
    explanation: "U dorosłych w wieku 18–65 lat ChPL dopuszcza schemat przyspieszony: dawka 0,5 ml w dniu 0. i druga dawka 7 dni później. Szczepienie podstawowe powinno być zakończone co najmniej tydzień przed możliwą ekspozycją. Źródło: ChPL IXIARO, pkt 4.2 i 4.4.",
    takeaway: "IXIARO: przyspieszony schemat 0–7 dotyczy dorosłych 18–65 lat, a nie każdej grupy wieku.",
    boundary: "Nie utożsamiaj ukończenia cyklu z natychmiastową ochroną — ChPL wymaga jeszcze tygodnia przed ekspozycją."
  },
  {
    id: "chpl-ixiaro-infant-dose",
    title: "IXIARO — dawka dla dziecka poniżej 3 lat",
    competency: "ChPL · IXIARO",
    estimatedMinutes: 2,
    brief: "Dziecko ma 20 miesięcy. Lekarz rozważa szczepienie przeciw japońskiemu zapaleniu mózgu preparatem IXIARO.",
    task: "Jaka objętość jednej dawki podstawowej jest opisana w ChPL?",
    options: [
      { label: "0,25 ml", feedback: "Prawidłowo. Dla dzieci od 2 miesięcy do poniżej 3 lat ChPL określa dawkę 0,25 ml." },
      { label: "0,5 ml", feedback: "Nie. To dawka stosowana od ukończenia 3 lat." },
      { label: "0,1 ml", feedback: "Nie. ChPL nie opisuje takiej dawki dla tej grupy wieku." }
    ],
    correctOption: 0,
    explanation: "U dzieci w wieku od 2 miesięcy do poniżej 3 lat podstawowy cykl obejmuje dwie dawki po 0,25 ml w dniach 0. i 28. ChPL opisuje osobną procedurę przygotowania dawki 0,25 ml w pkt 6.6. Źródło: ChPL IXIARO, pkt 4.2 i 6.6.",
    takeaway: "W IXIARO granicą zmiany objętości dawki jest 3. rok życia: poniżej 3 lat — 0,25 ml.",
    boundary: "To pytanie dotyczy objętości dawki; nie zastępuje oceny wskazań do szczepienia dziecka."
  },
  {
    id: "chpl-ixiaro-bleeding-disorder",
    title: "IXIARO — zaburzenia krzepnięcia",
    competency: "ChPL · IXIARO",
    estimatedMinutes: 2,
    brief: "Pacjent z hemofilią wymaga rozważenia szczepienia IXIARO. Podanie domięśniowe może wiązać się u niego z ryzykiem krwawienia.",
    task: "Jaką możliwość opisuje ChPL w wyjątkowych sytuacjach?",
    options: [
      { label: "Podanie podskórne, z uwzględnieniem możliwie słabszej odpowiedzi i braku danych o skuteczności klinicznej tej drogi", feedback: "Tak. ChPL dopuszcza taką drogę wyjątkowo, ale podkreśla ograniczenia danych." },
      { label: "Podanie donaczyniowe, aby uniknąć krwiaka", feedback: "Nie. IXIARO nigdy nie wolno podawać donaczyniowo." },
      { label: "Podanie domięśniowe bez żadnych dodatkowych środków ostrożności", feedback: "Nie. ChPL wskazuje, że szczepionki domięśniowej nie należy podawać tą drogą osobom z hemofilią lub innymi zaburzeniami krzepnięcia." }
    ],
    correctOption: 0,
    explanation: "W wyjątkowych sytuacjach IXIARO można podać podskórnie osobom z małopłytkowością lub zaburzeniami krzepnięcia. ChPL zaznacza, że odpowiedź może być słabsza i nie ma danych świadczących o klinicznej skuteczności podania podskórnego. Źródło: ChPL IXIARO, pkt 4.2 i 4.4.",
    takeaway: "Wyjątkowa alternatywna droga podania nie oznacza równoważności udokumentowanej skuteczności.",
    boundary: "Sposób podania i kwalifikacja pacjenta wymagają decyzji osoby uprawnionej; nie jest to instrukcja samodzielnej zmiany drogi."
  },
  {
    id: "chpl-ixiaro-immunosuppression",
    title: "IXIARO — leczenie immunosupresyjne",
    competency: "ChPL · IXIARO",
    estimatedMinutes: 2,
    brief: "Pacjent przyjmuje leczenie immunosupresyjne i pyta, czy po szczepieniu IXIARO można zakładać uzyskanie typowej odpowiedzi odpornościowej.",
    task: "Co należy przekazać na podstawie ChPL?",
    options: [
      { label: "Może nie dojść do uzyskania odpowiedniej odpowiedzi immunologicznej", feedback: "Prawidłowo. ChPL wskazuje to ograniczenie u osób leczonych immunosupresyjnie lub z niedoborami odporności." },
      { label: "Odpowiedź jest zawsze taka sama jak u osób immunokompetentnych", feedback: "Nie. ChPL wyraźnie zastrzega możliwość niewystarczającej odpowiedzi." },
      { label: "IXIARO jest żywą szczepionką i dlatego zawsze jest przeciwwskazana", feedback: "Nie. IXIARO jest szczepionką inaktywowaną; ChPL ostrzega o możliwie słabszej odpowiedzi." }
    ],
    correctOption: 0,
    explanation: "IXIARO jest szczepionką inaktywowaną. ChPL wskazuje jednak, że u osób otrzymujących leczenie immunosupresyjne lub z niedoborami odporności może nie dojść do odpowiedniej odpowiedzi immunologicznej. Źródło: ChPL IXIARO, pkt 2 i 4.5.",
    takeaway: "Nie myl szczepionki inaktywowanej z gwarancją prawidłowej odpowiedzi u pacjenta z immunosupresją.",
    boundary: "Pytanie dotyczy możliwej immunogenności, a nie indywidualnej decyzji o terminie szczepienia."
  },
  {
    id: "chpl-verorab-prep-schedule",
    title: "Verorab — podstawowy schemat przed ekspozycją",
    competency: "ChPL · Verorab",
    estimatedMinutes: 2,
    brief: "Osoba z grupy zwiększonego ryzyka zawodowego rozważa przedekspozycyjne szczepienie przeciw wściekliźnie preparatem Verorab.",
    task: "Jaki tradycyjny schemat domięśniowy opisuje ChPL?",
    options: [
      { label: "Trzy dawki w dniach 0., 7. i 21. lub 28.", feedback: "Tak. To tradycyjny schemat przedekspozycyjny podania domięśniowego." },
      { label: "Dwie dawki w dniach 0. i 7.", feedback: "Nie. Nie jest to tradycyjny trzydawkowy schemat IM Verorab opisany w ChPL." },
      { label: "Pięć dawek w dniach 0., 3., 7., 14. i 28.", feedback: "Nie. To jeden ze schematów poekspozycyjnych, a nie tradycyjny schemat przedekspozycyjny." }
    ],
    correctOption: 0,
    explanation: "ChPL Verorab opisuje tradycyjne szczepienie przed ekspozycją jako trzy dawki domięśniowe w dniach 0., 7. i 21. lub 28. Istnieje również schemat tygodniowy, ale nie należy ich ze sobą mylić. Źródło: ChPL Verorab, pkt 4.2.",
    takeaway: "Najpierw rozpoznaj, czy pytanie dotyczy PrEP czy PEP — schematy nie są zamienne.",
    boundary: "Szczepienie i dalsze postępowanie należy prowadzić zgodnie z aktualnymi zaleceniami i oceną ryzyka."
  },
  {
    id: "chpl-verorab-pep-rig-window",
    title: "Verorab — kiedy można dołączyć immunoglobulinę?",
    competency: "ChPL · Verorab",
    estimatedMinutes: 2,
    brief: "Pacjent po ekspozycji kategorii III zgłasza się do ośrodka leczenia wścieklizny. Szczepienie rozpoczęto, ale immunoglobuliny nie udało się podać podczas pierwszej wizyty.",
    task: "Jakie okno czasowe podania immunoglobuliny opisuje ChPL?",
    options: [
      { label: "Może być podana do 7 dni po pierwszej dawce szczepionki", feedback: "Tak. ChPL wskazuje maksymalnie 7 dni od podania pierwszej dawki." },
      { label: "Może być podana w dowolnym momencie, także po zakończeniu całego cyklu", feedback: "Nie. ChPL określa ograniczone okno czasowe." },
      { label: "Nie wolno jej podać, jeśli szczepienie już rozpoczęto", feedback: "Nie. ChPL dopuszcza podanie do 7 dni po pierwszej dawce." }
    ],
    correctOption: 0,
    explanation: "W ekspozycji kategorii III immunoglobulinę przeciw wściekliźnie należy podać równocześnie ze szczepionką, jeśli to możliwe. ChPL Verorab dopuszcza jej podanie do 7 dni po pierwszej dawce szczepionki. PEP musi być prowadzona pod kontrolą lekarza w specjalistycznym ośrodku. Źródło: ChPL Verorab, pkt 4.2.",
    takeaway: "W PEP termin immunoglobuliny jest ograniczony — nie odkładaj pilnego skierowania.",
    boundary: "To sytuacja wymagająca natychmiastowego postępowania w specjalistycznym ośrodku; quiz nie służy do prowadzenia PEP."
  },
  {
    id: "chpl-verorab-previously-vaccinated",
    title: "Verorab — pacjent wcześniej zaszczepiony",
    competency: "ChPL · Verorab",
    estimatedMinutes: 2,
    brief: "Pacjent po nowej ekspozycji ma wiarygodną dokumentację pełnego wcześniejszego szczepienia przeciw wściekliźnie preparatem wytwarzanym na liniach komórkowych.",
    task: "Co ChPL podaje dla wcześniej zaszczepionych w profilaktyce poekspozycyjnej?",
    options: [
      { label: "Dwie dawki: w dniu 0. i 3.; immunoglobulina nie jest wskazana", feedback: "Prawidłowo. To schemat opisany dla osób uprzednio zaszczepionych." },
      { label: "Pełny pięciodawkowy schemat oraz zawsze immunoglobulina", feedback: "Nie. ChPL odróżnia osoby wcześniej zaszczepione od nieuodpornionych." },
      { label: "Nie podaje się już żadnej dawki szczepionki", feedback: "Nie. ChPL opisuje dwie dawki przypominające po ekspozycji." }
    ],
    correctOption: 0,
    explanation: "U osób uprzednio zaszczepionych, które spełniają kryteria opisane w ChPL, podaje się po jednej dawce domięśniowo w dniach 0. i 3. Immunoglobulina przeciw wściekliźnie nie jest wskazana. Źródło: ChPL Verorab, pkt 4.2.",
    takeaway: "Dokumentacja wcześniejszego pełnego szczepienia zmienia schemat PEP i wskazanie do immunoglobuliny.",
    boundary: "Status wcześniejszego uodpornienia musi zostać zweryfikowany przez specjalistyczny ośrodek; nie opieraj go wyłącznie na deklaracji pacjenta."
  },
  {
    id: "chpl-verorab-immunocompromised",
    title: "Verorab — obniżona odporność po ekspozycji",
    competency: "ChPL · Verorab",
    estimatedMinutes: 2,
    brief: "Pacjent z obniżoną odpornością został skierowany do ośrodka po ekspozycji kategorii II lub III na wirusa wścieklizny.",
    task: "Jakie ograniczenie schematu podkreśla ChPL?",
    options: [
      { label: "Należy zastosować pełny schemat szczepienia; ChPL wskazuje też immunoglobulinę dla kategorii II i III", feedback: "Tak. U osób z obniżoną odpornością nie należy stosować skróconego schematu opisanego dla immunokompetentnych." },
      { label: "Można zastosować dowolny skrócony schemat bez kontroli odpowiedzi", feedback: "Nie. ChPL wskazuje pełny schemat i dodatkowe postępowanie." },
      { label: "Nie należy podawać szczepionki, ponieważ jest inaktywowana", feedback: "Nie. Obniżona odporność nie oznacza automatycznie zakazu szczepienia przeciw wściekliźnie po ekspozycji." }
    ],
    correctOption: 0,
    explanation: "ChPL Verorab wskazuje, że u osób z obniżoną odpornością po ekspozycji kategorii II i III należy stosować pełny schemat szczepienia oraz immunoglobulinę przeciw wściekliźnie. PEP prowadzi się pod kontrolą lekarza w specjalistycznym ośrodku. Źródło: ChPL Verorab, pkt 4.2.",
    takeaway: "Immunosupresja może zmienić intensywność PEP — nie stosuj automatycznie uproszczonego schematu.",
    boundary: "To przypadek pilny, wymagający prowadzenia przez specjalistyczny ośrodek; nie jest to instrukcja samodzielnego doboru schematu."
  },
  {
    id: "chpl-rabipur-two-dose-prep",
    title: "Rabipur — schemat dwudawkowy PrEP",
    competency: "ChPL · Rabipur",
    estimatedMinutes: 2,
    brief: "W pełni immunokompetentny dorosły planuje przedekspozycyjne szczepienie przeciw wściekliźnie preparatem Rabipur.",
    task: "Jaki alternatywny tygodniowy schemat opisuje aktualna ChPL?",
    options: [
      { label: "Dwie dawki w dniach 0. i 7.", feedback: "Tak. ChPL dopuszcza taki schemat u osób w pełni kompetentnych immunologicznie." },
      { label: "Dwie dawki w dniach 0. i 3.", feedback: "Nie. Taki schemat nie jest alternatywnym jednotygodniowym schematem PrEP Rabipur." },
      { label: "Jedna dawka w dniu 0.", feedback: "Nie. Schemat obejmuje dwie dawki." }
    ],
    correctOption: 0,
    explanation: "Aktualna ChPL Rabipur dopuszcza alternatywny jednotygodniowy schemat PrEP z dwiema dawkami w dniach 0. i 7. wyłącznie u osób w pełni kompetentnych immunologicznie. Źródło: ChPL Rabipur, pkt 4.2.",
    takeaway: "Rabipur ma opisany schemat 0–7 dla osób immunokompetentnych — nie przenoś go na pacjentów z obniżoną odpornością.",
    boundary: "Schemat należy stosować zgodnie z oficjalnymi zaleceniami i po ocenie wskazań do PrEP."
  },
  {
    id: "chpl-rabipur-immunosuppressed-prep",
    title: "Rabipur — PrEP u osoby z obniżoną odpornością",
    competency: "ChPL · Rabipur",
    estimatedMinutes: 2,
    brief: "Pacjent z obniżoną odpornością potrzebuje przedekspozycyjnego szczepienia przeciw wściekliźnie. Pyta o wygodny schemat dwudawkowy 0–7.",
    task: "Który schemat podstawowy wskazuje ChPL dla tej osoby?",
    options: [
      { label: "Klasyczny schemat trzydawkowy; po szczepieniu badanie serologiczne 2–4 tygodnie po ostatniej dawce", feedback: "Tak. ChPL wskazuje klasyczny schemat i kontrolę odpowiedzi." },
      { label: "Schemat 0–7 bez dodatkowej kontroli", feedback: "Nie. Skrócony schemat nie jest standardowym wyborem u osób z obniżoną odpornością." },
      { label: "Jedna dawka, ponieważ odpowiedź nie zależy od odporności", feedback: "Nie. ChPL zaleca u tej grupy trzy dawki i ocenę serologiczną." }
    ],
    correctOption: 0,
    explanation: "U osób z obniżoną odpornością ChPL Rabipur wskazuje klasyczny trzydawkowy schemat PrEP oraz badanie serologiczne 2–4 tygodnie po ostatniej dawce w celu oceny potrzeby dodatkowej dawki. Źródło: ChPL Rabipur, pkt 4.2.",
    takeaway: "Przy obniżonej odporności nie zakładaj, że skrócony schemat zapewni odpowiednią odpowiedź.",
    boundary: "ChPL zaleca konsultację ze specjalistą chorób zakaźnych lub immunologiem."
  },
  {
    id: "chpl-rabipur-pep-immunoglobulin-window",
    title: "Rabipur — okno czasowe dla immunoglobuliny",
    competency: "ChPL · Rabipur",
    estimatedMinutes: 2,
    brief: "Pacjent po ekspozycji kategorii III rozpoczął profilaktykę poekspozycyjną. Zespół ośrodka ustala termin podania immunoglobuliny przeciw wściekliźnie.",
    task: "Do kiedy ChPL dopuszcza jej podanie po pierwszej dawce szczepionki?",
    options: [
      { label: "Maksymalnie do 7 dni po pierwszym szczepieniu", feedback: "Prawidłowo. ChPL wyznacza granicę 7 dni od pierwszej dawki." },
      { label: "Do 14 dni po pierwszym szczepieniu", feedback: "Nie. To przekracza okno opisane w ChPL." },
      { label: "Tylko przed podaniem pierwszej dawki szczepionki", feedback: "Nie. ChPL dopuszcza podanie po rozpoczęciu szczepienia, maksymalnie do 7 dni." }
    ],
    correctOption: 0,
    explanation: "W ekspozycji kategorii III ChPL Rabipur wskazuje szczepionkę i immunoglobulinę przeciw wściekliźnie. Immunoglobulinę można podać maksymalnie do 7 dni od daty pierwszego szczepienia. Źródło: ChPL Rabipur, pkt 4.2.",
    takeaway: "Okno dla immunoglobuliny jest krótkie — pilne skierowanie do ośrodka ma znaczenie.",
    boundary: "PEP jest pilnym postępowaniem medycznym; o kwalifikacji i realizacji decyduje specjalistyczny zespół."
  },
  {
    id: "chpl-rabipur-reconstitution-immediate",
    title: "Rabipur — po rekonstytucji",
    competency: "ChPL · Rabipur",
    estimatedMinutes: 2,
    brief: "Personel przygotował roztwór Rabipur z proszku i rozpuszczalnika, ale planuje pozostawić go na późniejszą część dnia.",
    task: "Jak należy postąpić zgodnie z ChPL?",
    options: [
      { label: "Podać natychmiast po rekonstytucji", feedback: "Tak. ChPL wskazuje, że szczepionkę należy podać natychmiast po przygotowaniu." },
      { label: "Przechować przez 24 godziny w temperaturze pokojowej", feedback: "Nie. ChPL nie przewiduje takiego przechowywania po rekonstytucji." },
      { label: "Zamrozić i rozmrozić bezpośrednio przed podaniem", feedback: "Nie. Szczepionki nie wolno zamrażać; po rekonstytucji należy ją podać natychmiast." }
    ],
    correctOption: 0,
    explanation: "ChPL Rabipur wskazuje, że po rekonstytucji szczepionkę należy podać natychmiast. Produkt przed rekonstytucją należy przechowywać w lodówce w temperaturze 2–8°C i chronić przed światłem. Źródło: ChPL Rabipur, pkt 6.3–6.4 i 6.6.",
    takeaway: "Rabipur po rekonstytucji: nie odkładaj podania i nie planuj przechowywania roztworu.",
    boundary: "W razie opóźnienia lub wątpliwości co do jakości przygotowanego produktu należy postępować zgodnie z procedurą placówki i ChPL."
  }
];
