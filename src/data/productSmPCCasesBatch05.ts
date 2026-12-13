import type { LearningCase } from "./learningCases";

/** Partia 5: Adacel, Boostrix i Boostrix Polio — różne decyzje praktyczne z ChPL. */
export const productSmPCCasesBatch05: LearningCase[] = [
  {
    id:"chpl-adacel-not-primary", title:"Adacel — czy to szczepienie podstawowe?", competency:"ChPL · Adacel", estimatedMinutes:2,
    brief:"Dorosły bez dokumentacji szczepień chce rozpocząć od zera uodpornienie przeciw błonicy, tężcowi i krztuścowi. Prosi o jedną dawkę Adacel.",
    task:"Jakie ograniczenie produktu trzeba uwzględnić?",
    options:[
      {label:"Adacel jest szczepionką przypominającą i nie powinien być stosowany do szczepienia podstawowego.",feedback:"Prawidłowo. ChPL określa Adacel jako preparat przypominający, a nie samodzielny pełny cykl podstawowy."},
      {label:"Adacel zawsze zastępuje cały cykl podstawowy jedną dawką.",feedback:"ChPL nie wskazuje Adacel jako szczepienia podstawowego."},
      {label:"Adacel można stosować wyłącznie po ukończeniu 65 lat.",feedback:"ChPL wskazuje stosowanie od 4. roku życia po szczepieniu podstawowym."}
    ], correctOption:0,
    explanation:"Adacel jest wskazany do szczepienia przypominającego przeciw błonicy, tężcowi i krztuścowi u osób od 4 lat po szczepieniu podstawowym. ChPL wyraźnie zaznacza, że nie powinien być stosowany w szczepieniu podstawowym. Źródło: ChPL Adacel, pkt 4.1 i 4.4.",
    takeaway:"Adacel = dawka przypominająca, nie samodzielny cykl podstawowy.",
    boundary:"Przy nieznanej lub niepełnej historii szczepień potrzebny jest odpowiedni schemat uzupełniający zgodny z oficjalnymi zaleceniami."
  },
  {
    id:"chpl-adacel-pregnancy-trimester", title:"Adacel — szczepienie w ciąży", competency:"ChPL · ciąża", estimatedMinutes:2,
    brief:"Pacjentka w 24. tygodniu ciąży pyta, czy ChPL dopuszcza podanie Adacel w celu biernej ochrony noworodka przed krztuścem.",
    task:"Które stwierdzenie jest zgodne z ChPL?",
    options:[
      {label:"Adacel można zastosować w drugim lub trzecim trymestrze ciąży w celu biernej ochrony niemowlęcia przed krztuścem.",feedback:"Prawidłowo. ChPL wymienia drugi i trzeci trymestr."},
      {label:"Adacel można podać wyłącznie przed zajściem w ciążę.",feedback:"ChPL dopuszcza podanie podczas drugiego lub trzeciego trymestru."},
      {label:"Adacel jest przeciwwskazany przez całą ciążę, ponieważ zawiera antygen krztuśca.",feedback:"ChPL opisuje stosowanie w ciąży w celu ochrony niemowlęcia."}
    ], correctOption:0,
    explanation:"Adacel może być zastosowany u kobiet w ciąży podczas drugiego lub trzeciego trymestru, aby zapewnić bierną ochronę niemowląt przed krztuścem. Należy stosować go zgodnie z oficjalnymi zaleceniami. Źródło: ChPL Adacel, pkt 4.1, 4.2 i 4.6.",
    takeaway:"Adacel w ciąży: ChPL dopuszcza II i III trymestr dla ochrony niemowlęcia.",
    boundary:"ChPL nie ustala samodzielnie krajowego terminu realizacji szczepienia. Termin należy odczytywać z aktualnych oficjalnych zaleceń."
  },
  {
    id:"chpl-adacel-gbs-history", title:"Adacel — zespół Guillaina–Barrégo po szczepieniu", competency:"ChPL · środki ostrożności", estimatedMinutes:2,
    brief:"Pacjent przebył zespół Guillaina–Barrégo, który wystąpił w ciągu 6 tygodni po wcześniejszej szczepionce zawierającej toksoid tężcowy. Pyta o Adacel.",
    task:"Jak interpretuje to ChPL?",
    options:[
      {label:"To sytuacja wymagająca dokładnego rozważenia korzyści i ryzyka, a nie automatycznego uznania za bezwzględne przeciwwskazanie.",feedback:"Prawidłowo. ChPL wymaga indywidualnego rozważenia korzyści i ryzyka."},
      {label:"To zawsze bezwzględne przeciwwskazanie do każdej szczepionki.",feedback:"ChPL nie formułuje tego zapisu jako automatycznego przeciwwskazania."},
      {label:"Nie ma znaczenia, ponieważ Adacel nie zawiera toksoidu tężcowego.",feedback:"Adacel zawiera toksoid tężcowy, a ChPL opisuje tę sytuację jako szczególny środek ostrożności."}
    ], correctOption:0,
    explanation:"Jeśli zespół Guillaina–Barrégo wystąpił w ciągu 6 tygodni po wcześniejszym podaniu szczepionki zawierającej toksoid tężcowy, decyzja o podaniu kolejnej szczepionki zawierającej toksoid tężcowy, w tym Adacel, powinna opierać się na dokładnym rozważeniu potencjalnych korzyści i ryzyka. Źródło: ChPL Adacel, pkt 4.4.",
    takeaway:"GBS w ciągu 6 tygodni po szczepionce z toksoidem tężcowym = indywidualna ocena korzyści i ryzyka.",
    boundary:"Nie sprowadzaj ostrzeżenia do automatycznej zgody ani automatycznego zakazu. Wymaga oceny medycznej."
  },
  {
    id:"chpl-adacel-wound", title:"Adacel — rana z ryzykiem tężca", competency:"ChPL · postępowanie z raną", estimatedMinutes:2,
    brief:"Pacjent z raną zanieczyszczoną ziemią ma udokumentowany wcześniejszy cykl szczepienia przeciw tężcowi. Rozważana jest dawka przypominająca Adacel.",
    task:"Co dopuszcza ChPL w ramach postępowania z raną?",
    options:[
      {label:"Adacel może być użyty, z immunoglobuliną przeciwtężcową lub bez niej, zgodnie z oficjalnymi zaleceniami.",feedback:"Prawidłowo. ChPL Adacel dopuszcza oba warianty zależnie od wskazań i zaleceń."},
      {label:"Adacel można podać tylko wtedy, gdy immunoglobulina przeciwtężcowa nie jest dostępna.",feedback:"ChPL nie ustanawia takiego ograniczenia."},
      {label:"Adacel nigdy nie może być stosowany w postępowaniu z ranami.",feedback:"ChPL wprost opisuje takie zastosowanie."}
    ], correctOption:0,
    explanation:"Adacel można stosować w ramach postępowania z ranami niosącymi ryzyko zachorowania na tężec, z jednoczesnym podaniem immunoglobuliny przeciwtężcowej lub bez niej, zgodnie z oficjalnymi zaleceniami. Źródło: ChPL Adacel, pkt 4.2.",
    takeaway:"Adacel może być elementem postępowania z raną; decyzja o TIG wynika z oficjalnego protokołu.",
    boundary:"To nie jest samodzielny algorytm profilaktyki poekspozycyjnej. Ocenę rany, historii szczepień i wskazań do TIG prowadzi się według aktualnych zaleceń."
  },
  {
    id:"chpl-boostrix-age", title:"Boostrix — dolna granica wieku", competency:"ChPL · Boostrix", estimatedMinutes:2,
    brief:"Rodzic pyta, czy Boostrix można zastosować jako dawkę przypominającą u dziecka, które ukończyło właśnie 4 lata.",
    task:"Jaki wiek minimalny wskazuje ChPL Boostrix?",
    options:[
      {label:"Od ukończenia 4 lat.",feedback:"Prawidłowo. ChPL wskazuje stosowanie od 4. roku życia."},
      {label:"Od ukończenia 10 lat.",feedback:"ChPL dopuszcza stosowanie od 4 lat."},
      {label:"Od ukończenia 6 miesięcy.",feedback:"To nie jest dolna granica wieku dla Boostrix."}
    ], correctOption:0,
    explanation:"Boostrix jest wskazany do szczepienia przypominającego przeciw błonicy, tężcowi i krztuścowi u osób w wieku od 4 lat. Zalecana dawka to pojedyncze 0,5 ml. Źródło: ChPL Boostrix, pkt 4.1–4.2.",
    takeaway:"Boostrix: booster od 4. roku życia, jedna dawka 0,5 ml.",
    boundary:"Nie przenoś dolnej granicy wieku między preparatami Tdap/Tdap-IPV — sprawdzaj ChPL konkretnego produktu."
  },
  {
    id:"chpl-boostrix-encephalopathy", title:"Boostrix — encefalopatia po poprzedniej szczepionce", competency:"ChPL · przeciwwskazania", estimatedMinutes:2,
    brief:"W dokumentacji pacjenta odnotowano encefalopatię o nieznanej etiologii, która wystąpiła w ciągu 7 dni po szczepionce zawierającej antygeny krztuśca.",
    task:"Jakie postępowanie opisuje ChPL Boostrix?",
    options:[
      {label:"Nie podawać kolejnej szczepionki zawierającej komponentę krztuścową; kontynuować szczepienia przeciw błonicy i tężcowi preparatami bez składnika krztuścowego.",feedback:"Prawidłowo. ChPL wymienia taką encefalopatię jako przeciwwskazanie do Boostrix i wskazuje kontynuację DT."},
      {label:"Podać Boostrix w połowie dawki.",feedback:"ChPL nie przewiduje zmniejszania dawki w tej sytuacji."},
      {label:"Podać Boostrix bez zmian, ponieważ zdarzenie wystąpiło po poprzedniej szczepionce.",feedback:"To właśnie określone zdarzenie po szczepionce z komponentą krztuścową stanowi przeciwwskazanie."}
    ], correctOption:0,
    explanation:"Boostrix jest przeciwwskazany u osób z encefalopatią o nieznanej etiologii, która wystąpiła w ciągu 7 dni po szczepionce zawierającej antygeny krztuśca. U tych osób należy zrezygnować ze szczepienia przeciw krztuścowi i kontynuować cykl szczepionkami przeciw błonicy i tężcowi. Źródło: ChPL Boostrix, pkt 4.3.",
    takeaway:"Encefalopatia o nieznanej etiologii do 7 dni po szczepionce krztuścowej = przeciwwskazanie do kolejnej dawki z komponentą krztuścową.",
    boundary:"To konkretne przeciwwskazanie produktowe. Nie utożsamiaj go z każdym odczynem poszczepiennym ani z samą gorączką."
  },
  {
    id:"chpl-boostrix-high-fever", title:"Boostrix — gorączka 40°C po poprzedniej dawce", competency:"ChPL · ostrożność przy kolejnej dawce", estimatedMinutes:2,
    brief:"Pacjent po poprzedniej szczepionce z komponentą krztuścową miał gorączkę 40°C w ciągu 48 godzin. Pyta o kolejną dawkę Boostrix.",
    task:"Jak ChPL zaleca potraktować taką historię?",
    options:[
      {label:"Należy dokładnie rozważyć decyzję o kolejnej dawce zawierającej komponentę krztuścową.",feedback:"Prawidłowo. To szczególna sytuacja wymagająca oceny, a nie automatycznego pominięcia wywiadu."},
      {label:"To zawsze bezwzględne przeciwwskazanie do wszystkich szczepionek.",feedback:"ChPL opisuje konieczność dokładnego rozważenia kolejnej dawki krztuścowej, nie taki ogólny zakaz."},
      {label:"Nie ma znaczenia, jeśli gorączka ustąpiła.",feedback:"ChPL wymienia gorączkę ≥40°C w ciągu 48 godzin jako zdarzenie wymagające szczególnej oceny."}
    ], correctOption:0,
    explanation:"Po gorączce co najmniej 40°C w ciągu 48 godzin po wcześniejszej szczepionce zawierającej komponentę krztuścową, bez innej możliwej przyczyny, należy dokładnie rozważyć decyzję o podaniu następnej dawki z komponentą krztuścową. Źródło: ChPL Boostrix, pkt 4.4.",
    takeaway:"Gorączka ≥40°C w 48 h po dawce krztuścowej = dokładna ocena przed kolejną dawką.",
    boundary:"Nie myl środka ostrożności z formalnym przeciwwskazaniem. Uwzględnij okoliczności i oficjalne zalecenia."
  },
  {
    id:"chpl-boostrix-coagulation", title:"Boostrix — zaburzenia krzepnięcia", competency:"ChPL · droga podania i bezpieczeństwo", estimatedMinutes:2,
    brief:"Pacjent ma zaburzenia krzepnięcia. Zgodnie z oficjalnymi zaleceniami szczepienie Boostrix jest wskazane, ale istnieje ryzyko krwawienia po iniekcji domięśniowej.",
    task:"Jakie środki ostrożności opisuje ChPL?",
    options:[
      {label:"Zachować ostrożność; jeśli podanie jest zgodne z oficjalnymi zaleceniami, można rozważyć drogę podskórną i zastosować zdecydowany ucisk bez rozcierania przez co najmniej 2 minuty.",feedback:"Prawidłowo. ChPL opisuje możliwość podania podskórnego w takich wyjątkowych okolicznościach."},
      {label:"Podać domięśniowo i intensywnie rozmasować miejsce wkłucia.",feedback:"ChPL zaleca zdecydowany ucisk bez rozcierania."},
      {label:"Zaburzenia krzepnięcia zawsze oznaczają bezwzględne przeciwwskazanie.",feedback:"ChPL opisuje środki ostrożności, a nie automatyczne przeciwwskazanie w każdej sytuacji."}
    ], correctOption:0,
    explanation:"U osób z trombocytopenią lub zaburzeniami krzepnięcia Boostrix należy stosować ostrożnie ze względu na ryzyko krwawienia po podaniu domięśniowym. Jeżeli podanie jest zgodne z oficjalnymi zaleceniami, można rozważyć drogę podskórną. Po podaniu należy uciskać miejsce wkłucia przez co najmniej 2 minuty, bez rozcierania. Źródło: ChPL Boostrix, pkt 4.4.",
    takeaway:"Ryzyko krwawienia: ostrożność, ewentualnie SC zgodnie z zaleceniami, ucisk ≥2 min bez masażu.",
    boundary:"Nie zmieniaj samodzielnie drogi podania bez sprawdzenia wskazań i oficjalnych zaleceń."
  },
  {
    id:"chpl-boostrix-polio-age-antigens", title:"Boostrix Polio — co obejmuje ochrona?", competency:"ChPL · Boostrix Polio", estimatedMinutes:2,
    brief:"Pacjent chce dawkę przypominającą przeciw błonicy, tężcowi i krztuścowi, a dodatkowo pyta o ochronę przeciw polio.",
    task:"Co odróżnia Boostrix Polio od Boostrix?",
    options:[
      {label:"Boostrix Polio zawiera dodatkowo inaktywowane antygeny poliowirusa typów 1, 2 i 3.",feedback:"Prawidłowo. To szczepionka Tdap-IPV."},
      {label:"Boostrix Polio zawiera antygeny meningokoków A, C, W i Y.",feedback:"To nie jest skład Boostrix Polio."},
      {label:"Oba preparaty mają identyczny skład, a nazwa Polio oznacza tylko dodatkowe wskazanie.",feedback:"Boostrix Polio zawiera dodatkowo inaktywowane poliowirusy typów 1, 2 i 3."}
    ], correctOption:0,
    explanation:"Jedna dawka Boostrix Polio zawiera antygeny błonicy, tężca i krztuśca oraz inaktywowane poliowirusy typów 1, 2 i 3. Jest wskazana do szczepienia przypominającego przeciw tym czterem chorobom u osób od 3 lat. Źródło: ChPL Boostrix Polio, pkt 2 i 4.1.",
    takeaway:"Boostrix = Tdap; Boostrix Polio = Tdap-IPV (dodatkowo polio 1, 2 i 3).",
    boundary:"Nie zakładaj zamienności preparatów — wybór zależy od wskazania, historii szczepień i ChPL."
  },
  {
    id:"chpl-boostrix-polio-coadministration", title:"Boostrix Polio — jednocześnie z MMR lub HPV", competency:"ChPL · interakcje", estimatedMinutes:2,
    brief:"Pacjent chce podczas jednej wizyty otrzymać Boostrix Polio oraz szczepionkę MMR albo HPV.",
    task:"Jakie dane o jednoczesnym podawaniu zawiera ChPL?",
    options:[
      {label:"ChPL opisuje możliwość jednoczesnego podania z MMR/MMR-V i HPV bez klinicznie istotnego zaburzenia odpowiedzi immunologicznej.",feedback:"Prawidłowo. Te konkretne grupy szczepionek wymieniono w ChPL."},
      {label:"ChPL zabrania jednoczesnego podawania Boostrix Polio z każdą inną szczepionką.",feedback:"ChPL wymienia MMR/MMR-V oraz HPV jako szczepionki, z którymi można podawać go jednocześnie."},
      {label:"Można wymieszać Boostrix Polio i MMR w jednej strzykawce.",feedback:"Jednoczesne podanie nie oznacza mieszania preparatów w jednej strzykawce."}
    ], correctOption:0,
    explanation:"ChPL Boostrix Polio opisuje jednoczesne podawanie ze szczepionkami MMR/MMR-V oraz HPV bez klinicznie istotnego zaburzenia odpowiedzi immunologicznej. Wstrzyknięcia należy wykonywać w różne miejsca ciała. Źródło: ChPL Boostrix Polio, pkt 4.5.",
    takeaway:"Koadministracja MMR/MMR-V lub HPV jest opisana; podawaj w różne miejsca.",
    boundary:"Nie rozszerzaj automatycznie tych danych na wszystkie szczepionki. ChPL zaznacza, że nie badano każdej możliwej kombinacji."
  },
  {
    id:"chpl-boostrix-polio-hiv", title:"Boostrix Polio — pacjent z HIV", competency:"ChPL · zaburzenia odporności", estimatedMinutes:2,
    brief:"Pacjent żyjący z HIV pyta, czy samo rozpoznanie zakażenia wyklucza podanie Boostrix Polio.",
    task:"Które stwierdzenie jest zgodne z ChPL?",
    options:[
      {label:"Zakażenie HIV samo w sobie nie jest przeciwwskazaniem, ale u osób z zaburzeniami odporności odpowiedź immunologiczna może być słabsza.",feedback:"Prawidłowo. ChPL rozróżnia brak przeciwwskazania od możliwej słabszej odpowiedzi."},
      {label:"Każde zakażenie HIV jest bezwzględnym przeciwwskazaniem.",feedback:"ChPL wprost wskazuje, że zakażenie HIV nie stanowi przeciwwskazania."},
      {label:"HIV gwarantuje silniejszą odpowiedź na szczepionkę.",feedback:"ChPL ostrzega, że u osób z zaburzeniami odporności prawidłowa odpowiedź może się nie pojawić."}
    ], correctOption:0,
    explanation:"ChPL Boostrix Polio wskazuje, że zakażenie HIV nie stanowi przeciwwskazania. Jednocześnie u pacjentów z zaburzeniami odporności może nie pojawić się prawidłowa odpowiedź immunologiczna. Źródło: ChPL Boostrix Polio, pkt 4.4.",
    takeaway:"HIV ≠ automatyczne przeciwwskazanie; możliwa jest osłabiona odpowiedź immunologiczna.",
    boundary:"Nie oceniaj stanu odporności wyłącznie na podstawie rozpoznania HIV. Znaczenie mają stan kliniczny i leczenie."
  },
  {
    id:"chpl-boostrix-polio-pku", title:"Boostrix Polio — fenyloalanina i fenyloketonuria", competency:"ChPL · substancje pomocnicze", estimatedMinutes:2,
    brief:"Pacjent z fenyloketonurią pyta o skład Boostrix Polio i obecność fenyloalaniny.",
    task:"Jaką informację podaje ChPL?",
    options:[
      {label:"Jedna dawka zawiera 0,0298 mikrograma fenyloalaniny; ChPL zwraca uwagę na możliwość szkodliwości u osób z PKU.",feedback:"Prawidłowo. To szczegółowa informacja o substancji pomocniczej o znanym działaniu."},
      {label:"Preparat nie zawiera fenyloalaniny.",feedback:"ChPL podaje jej ilość w jednej dawce."},
      {label:"Jedna dawka zawiera 0,0298 miligrama fenyloalaniny, co jest ilością tysiąc razy większą.",feedback:"Jednostką w ChPL są mikrogramy, nie miligramy."}
    ], correctOption:0,
    explanation:"ChPL wskazuje, że każda dawka Boostrix Polio zawiera 0,0298 mikrograma fenyloalaniny. Fenyloalanina może być szkodliwa dla pacjentów z fenyloketonurią, u których dochodzi do jej gromadzenia. Źródło: ChPL Boostrix Polio, pkt 2 i 4.4.",
    takeaway:"Przy PKU sprawdź informację o fenyloalaninie: 0,0298 µg w dawce Boostrix Polio.",
    boundary:"To ostrzeżenie dotyczące substancji pomocniczej; nie zastępuje indywidualnej oceny pacjenta i aktualnych zaleceń."
  }
];
