import type { LearningCase } from "./learningCases";

/** Druga partia pytań opartych na ChPL konkretnych preparatów. */
export const productSmPCCasesBatch02: LearningCase[] = [
  {
    id:"chpl-gardasil9-age-schedule", title:"Gardasil 9 — wiek przy pierwszej dawce", competency:"ChPL · Gardasil 9", estimatedMinutes:2,
    brief:"Pacjent rozpoczął szczepienie Gardasil 9 w wieku 14 lat. Rodzic pyta, czy ukończenie 15 lat przed kolejną dawką zmienia schemat.",
    task:"Który zapis ChPL jest prawidłowy?",
    options:[
      {label:"O schemacie decyduje wiek w chwili pierwszej dawki; w wieku 9–14 lat można zastosować 2 dawki w odstępie 5–13 miesięcy.",feedback:"Prawidłowo. ChPL odnosi granicę wieku do momentu pierwszej dawki."},
      {label:"O schemacie decyduje wiek w chwili drugiej dawki; po ukończeniu 15 lat trzeba rozpocząć cykl od nowa.",feedback:"ChPL nie nakazuje rozpoczynania cyklu od nowa z powodu urodzin między dawkami."},
      {label:"Każdy pacjent otrzymuje dokładnie 3 dawki, niezależnie od wieku.",feedback:"ChPL dopuszcza schemat dwudawkowy u osób, które rozpoczęły szczepienie w wieku 9–14 lat."}
    ], correctOption:0,
    explanation:"U osób w wieku 9–14 lat w chwili pierwszej dawki można zastosować schemat 2-dawkowy; drugą dawkę podaje się między 5. a 13. miesiącem po pierwszej. Źródło: ChPL Gardasil 9, pkt 4.2.",
    takeaway:"W Gardasil 9 sprawdź wiek pacjenta w dniu pierwszej dawki.",
    boundary:"Pytanie dotyczy schematu z ChPL; należy dodatkowo uwzględnić oficjalne zalecenia i szczególną sytuację pacjenta."
  },
  {
    id:"chpl-gardasil9-early-dose", title:"Gardasil 9 — druga dawka podana za wcześnie", competency:"ChPL · minimalne odstępy", estimatedMinutes:2,
    brief:"Pacjent rozpoczął dwudawkowy schemat Gardasil 9 w wieku 13 lat. Druga dawka została podana 4 miesiące po pierwszej.",
    task:"Co wynika z ChPL?",
    options:[
      {label:"Cykl jest ukończony, ponieważ podano dwie dawki.",feedback:"W schemacie dwudawkowym ChPL wymaga odstępu co najmniej 5 miesięcy."},
      {label:"Należy podać trzecią dawkę, ponieważ druga została podana przed upływem 5 miesięcy.",feedback:"Taką sytuację ChPL opisuje wprost."},
      {label:"Należy powtórzyć obie dawki od początku.",feedback:"ChPL wskazuje konieczność podania trzeciej dawki, a nie rozpoczęcia cyklu od nowa."}
    ], correctOption:1,
    explanation:"Jeżeli druga dawka w schemacie 2-dawkowym zostanie podana wcześniej niż 5 miesięcy po pierwszej, należy zawsze podać trzecią dawkę. Źródło: ChPL Gardasil 9, pkt 4.2.",
    takeaway:"W dwudawkowym schemacie odstęp krótszy niż 5 miesięcy oznacza konieczność trzeciej dawki.",
    boundary:"Pytanie sprawdza zapis ChPL, nie wyznacza samodzielnie terminu kolejnej dawki w indywidualnym przypadku."
  },
  {
    id:"chpl-gardasil9-pregnancy", title:"Gardasil 9 — pacjentka w ciąży", competency:"ChPL · ciąża", estimatedMinutes:2,
    brief:"Pacjentka rozpoczęła cykl Gardasil 9, a następnie dowiedziała się, że jest w ciąży. Pyta, czy powinna przyjąć kolejną dawkę zgodnie z kalendarzem.",
    task:"Jakie postępowanie opisuje ChPL?",
    options:[
      {label:"Kontynuować cykl bez zmian, ponieważ dane nie wskazują na zwiększone ryzyko wad.",feedback:"Mimo dostępnych danych ChPL nie zaleca stosowania szczepionki w okresie ciąży."},
      {label:"Przełożyć szczepienie lub przerwać cykl do czasu zakończenia ciąży.",feedback:"Prawidłowo. ChPL zaleca odroczenie szczepienia."},
      {label:"Natychmiast powtórzyć pierwszą dawkę po porodzie.",feedback:"ChPL nie zaleca automatycznego powtarzania już podanych dawek."}
    ], correctOption:1,
    explanation:"Dane po wprowadzeniu do obrotu nie wskazują na zwiększone ryzyko wad rozwojowych, ale są niewystarczające, by zalecać stosowanie Gardasil 9 w ciąży. Termin szczepienia należy przełożyć do zakończenia ciąży. Źródło: ChPL Gardasil 9, pkt 4.6.",
    takeaway:"Gardasil 9 w ciąży: odrocz dalsze szczepienie do zakończenia ciąży.",
    boundary:"To informacja o stosowaniu produktu w ciąży; indywidualne pytania pacjentki wymagają konsultacji z osobą uprawnioną do kwalifikacji."
  },
  {
    id:"chpl-gardasil9-not-treatment", title:"Gardasil 9 a istniejące zakażenie HPV", competency:"ChPL · profilaktyka a leczenie", estimatedMinutes:2,
    brief:"Pacjentka ma rozpoznane zakażenie jednym typem HPV. Pyta, czy Gardasil 9 wyleczy obecne zakażenie i usunie już istniejące zmiany.",
    task:"Która informacja jest zgodna z ChPL?",
    options:[
      {label:"Szczepionka ma działanie lecznicze, jeśli poda się pełny cykl.",feedback:"ChPL nie przypisuje Gardasil 9 działania leczniczego."},
      {label:"Szczepionka jest profilaktyczna; nie leczy istniejącego zakażenia ani choroby, ale może chronić przed innymi typami HPV objętymi szczepionką.",feedback:"Tak ChPL określa zakres działania produktu."},
      {label:"Wykrycie dowolnego typu HPV oznacza, że szczepienie nie może przynieść żadnej korzyści.",feedback:"Zakażenie jednym typem nie oznacza automatycznie braku potencjalnej ochrony przed pozostałymi typami."}
    ], correctOption:1,
    explanation:"Gardasil 9 jest przeznaczony wyłącznie do profilaktyki. Nie wpływa na aktywne zakażenie HPV ani nie leczy klinicznie stwierdzonej choroby. Osoba zakażona jednym lub kilkoma typami może nadal uzyskać ochronę przed innymi typami zawartymi w szczepionce. Źródło: ChPL Gardasil 9, pkt 4.4 i 5.1.",
    takeaway:"Gardasil 9 zapobiega, ale nie leczy; szczepienie nie zastępuje badań przesiewowych szyjki macicy.",
    boundary:"Pytanie nie zastępuje diagnostyki ani leczenia istniejących zmian."
  },
  {
    id:"chpl-shingrix-indication", title:"Shingrix — wskazanie u młodszej osoby dorosłej", competency:"ChPL · Shingrix", estimatedMinutes:2,
    brief:"Do apteki zgłasza się 35-letni pacjent z obniżoną odpornością związaną z leczeniem. Pyta, czy wiek wyklucza zastosowanie Shingrix.",
    task:"Który zapis odpowiada wskazaniu w ChPL?",
    options:[
      {label:"Shingrix jest wskazany wyłącznie od 50. roku życia.",feedback:"ChPL obejmuje także dorosłych od 18 lat o zwiększonym ryzyku zachorowania na półpasiec."},
      {label:"Shingrix jest wskazany u osób od 18 lat o zwiększonym ryzyku zachorowania oraz u osób od 50 lat.",feedback:"To prawidłowe rozróżnienie grup wskazanych w ChPL."},
      {label:"Shingrix jest wskazany u wszystkich osób od 18. roku życia bez dodatkowych warunków.",feedback:"Dla grupy 18–49 lat ChPL wymaga zwiększonego ryzyka zachorowania."}
    ], correctOption:1,
    explanation:"ChPL Shingrix wskazuje profilaktykę półpaśca i neuralgii półpaścowej u osób w wieku 50 lat i starszych oraz u osób w wieku 18 lat i starszych o zwiększonym ryzyku zachorowania. Źródło: ChPL Shingrix, pkt 4.1.",
    takeaway:"Shingrix: 50+ albo 18+ ze zwiększonym ryzykiem zachorowania.",
    boundary:"U młodszej osoby trzeba ustalić, czy spełnia warunek zwiększonego ryzyka."
  },
  {
    id:"chpl-shingrix-schedule", title:"Shingrix — podstawowy schemat dwóch dawek", competency:"ChPL · dawkowanie", estimatedMinutes:2,
    brief:"Pacjent otrzymał pierwszą dawkę Shingrix. Pyta, kiedy standardowo powinien przyjąć drugą dawkę i jaką objętość obejmuje każda dawka.",
    task:"Wybierz prawidłowy schemat podstawowy.",
    options:[
      {label:"Dwie dawki po 0,5 ml, standardowo w odstępie 2 miesięcy; elastycznie druga dawka może być podana po 2–6 miesiącach.",feedback:"To schemat opisany w ChPL."},
      {label:"Jedna dawka 0,5 ml, bez kolejnej dawki.",feedback:"Podstawowy cykl Shingrix składa się z dwóch dawek."},
      {label:"Trzy dawki po 0,5 ml w odstępach miesięcznych.",feedback:"ChPL nie opisuje takiego schematu podstawowego."}
    ], correctOption:0,
    explanation:"Schemat podstawowy Shingrix składa się z dwóch dawek po 0,5 ml. Drugą podaje się standardowo 2 miesiące po pierwszej; elastycznie można ją podać w okresie 2–6 miesięcy. Źródło: ChPL Shingrix, pkt 4.2.",
    takeaway:"Shingrix: 2 × 0,5 ml; standardowo odstęp 2 miesiące.",
    boundary:"Dla wybranych pacjentów z niedoborem lub obniżeniem odporności ChPL przewiduje również skrócenie odstępu."
  },
  {
    id:"chpl-shingrix-short-interval", title:"Shingrix — krótszy odstęp przy immunosupresji", competency:"ChPL · szczególne grupy pacjentów", estimatedMinutes:2,
    brief:"Pacjent z niedoborem odporności związanym z chorobą lub leczeniem otrzymał pierwszą dawkę Shingrix. Korzystne byłoby szybsze ukończenie cyklu.",
    task:"Jaki odstęp między dawkami dopuszcza ChPL w tej sytuacji?",
    options:[
      {label:"Druga dawka może być podana po 1–2 miesiącach od pierwszej.",feedback:"ChPL dopuszcza taki skrócony schemat u określonych pacjentów."},
      {label:"Druga dawka musi być podana dopiero po 12 miesiącach.",feedback:"ChPL dopuszcza w tej grupie krótszy odstęp."},
      {label:"Nie wolno skracać odstępu poniżej 6 miesięcy.",feedback:"To nie odpowiada zapisowi ChPL."}
    ], correctOption:0,
    explanation:"U osób, u których występuje lub może wystąpić niedobór albo obniżenie odporności związane z chorobą lub terapią i dla których korzystny byłby skrócony schemat, drugą dawkę można podać 1–2 miesiące po pierwszej. Źródło: ChPL Shingrix, pkt 4.2.",
    takeaway:"Shingrix: u wybranych pacjentów z obniżoną odpornością możliwy odstęp 1–2 miesiące.",
    boundary:"Nie skracaj schematu automatycznie u każdego pacjenta; ChPL wiąże tę możliwość z konkretną sytuacją kliniczną."
  },
  {
    id:"chpl-shingrix-prior-vaccine", title:"Shingrix po wcześniejszej żywej szczepionce", competency:"ChPL · wcześniejsze szczepienie", estimatedMinutes:2,
    brief:"Pacjent był wcześniej zaszczepiony żywą atenuowaną szczepionką przeciw półpaścowi. Pyta, czy z tego powodu nie może już otrzymać Shingrix.",
    task:"Co mówi ChPL?",
    options:[
      {label:"Wcześniejsze szczepienie żywą szczepionką bezwzględnie wyklucza Shingrix.",feedback:"ChPL dopuszcza podanie Shingrix osobom wcześniej zaszczepionym żywą szczepionką przeciw półpaścowi."},
      {label:"Shingrix może być podany według tego samego schematu szczepienia.",feedback:"To zapis zawarty w ChPL."},
      {label:"Należy podać tylko jedną dawkę Shingrix.",feedback:"ChPL nie ustanawia takiego skróconego schematu."}
    ], correctOption:1,
    explanation:"Shingrix może być podawany zgodnie z tym samym schematem szczepienia osobom wcześniej zaszczepionym żywą atenuowaną szczepionką przeciw półpaścowi. Źródło: ChPL Shingrix, pkt 4.2.",
    takeaway:"Wcześniejsza żywa szczepionka przeciw półpaścowi nie wyklucza automatycznie Shingrix.",
    boundary:"Przy indywidualnym planowaniu należy sprawdzić dokumentację wcześniejszego szczepienia i aktualne oficjalne zalecenia."
  },
  {
    id:"chpl-shingrix-varicella", title:"Czy Shingrix zapobiega ospie wietrznej?", competency:"ChPL · zakres wskazania", estimatedMinutes:2,
    brief:"Pacjent pyta, czy szczepienie Shingrix zabezpieczy go przed pierwszym zakażeniem wirusem ospy wietrznej.",
    task:"Która odpowiedź jest prawidłowa?",
    options:[
      {label:"Tak, Shingrix zapobiega zarówno ospie wietrznej, jak i półpaścowi.",feedback:"ChPL stwierdza, że produkt nie jest wskazany do zapobiegania ospie wietrznej jako pierwotnej infekcji."},
      {label:"Nie. Shingrix jest szczepionką przeciw półpaścowi i nie jest wskazany do zapobiegania pierwotnej infekcji VZV.",feedback:"Dokładnie tak określa to ChPL."},
      {label:"Tak, ale wyłącznie po podaniu trzech dawek.",feedback:"ChPL nie opisuje takiego wskazania ani schematu."}
    ], correctOption:1,
    explanation:"Shingrix jest wskazany do profilaktyki półpaśca i neuralgii półpaścowej. Nie jest wskazany do zapobiegania ospie wietrznej jako pierwotnej infekcji wirusem VZV. Źródło: ChPL Shingrix, pkt 4.1–4.2.",
    takeaway:"Shingrix zapobiega półpaścowi, a nie pierwotnej ospie wietrznej.",
    boundary:"Nie utożsamiaj profilaktyki reaktywacji VZV z uodpornieniem przeciw pierwotnemu zakażeniu."
  },
  {
    id:"chpl-prevenar20-adult-dose", title:"Prevenar 20 u dorosłego — liczba dawek", competency:"ChPL · Prevenar 20", estimatedMinutes:2,
    brief:"Dorosły pacjent w wieku 62 lat pyta, ile dawek Prevenar 20 obejmuje schemat opisany w ChPL dla osób dorosłych.",
    task:"Wybierz prawidłową odpowiedź.",
    options:[
      {label:"Jedna dawka 0,5 ml.",feedback:"To dawkowanie opisane w ChPL dla osób w wieku 18 lat i starszych."},
      {label:"Dwie dawki po 0,5 ml w odstępie 2 miesięcy.",feedback:"To nie jest schemat dawkowania Prevenar 20 u dorosłych."},
      {label:"Trzy dawki podstawowe i jedna przypominająca.",feedback:"Schemat czterodawkowy dotyczy niemowląt, a nie dorosłych."}
    ], correctOption:0,
    explanation:"U osób w wieku 18 lat i starszych ChPL Prevenar 20 przewiduje pojedynczą dawkę. Źródło: ChPL Prevenar 20, pkt 4.2.",
    takeaway:"Prevenar 20 u dorosłych: pojedyncza dawka 0,5 ml.",
    boundary:"Historię wcześniejszych szczepień przeciw pneumokokom i aktualne zalecenia należy ocenić osobno."
  },
  {
    id:"chpl-prevenar20-no-booster", title:"Prevenar 20 — czy powtarzać dawkę?", competency:"ChPL · ponowne szczepienie", estimatedMinutes:2,
    brief:"Pacjent otrzymał jedną dawkę Prevenar 20. Po roku pyta, czy powinien powtórzyć szczepienie, aby wzmocnić ochronę.",
    task:"Co stwierdza ChPL?",
    options:[
      {label:"Prevenar 20 należy powtarzać co roku.",feedback:"ChPL nie ustanawia corocznego schematu."},
      {label:"Konieczność ponownego szczepienia kolejną dawką Prevenar 20 nie została ustalona.",feedback:"To dokładny zapis ChPL."},
      {label:"Każdy dorosły powinien otrzymać drugą dawkę po 12 miesiącach.",feedback:"ChPL nie określa takiego schematu u dorosłych."}
    ], correctOption:1,
    explanation:"ChPL Prevenar 20 podaje pojedynczą dawkę dla osób dorosłych i zaznacza, że nie ustalono konieczności ponownego szczepienia kolejną dawką tego produktu. Źródło: ChPL Prevenar 20, pkt 4.2.",
    takeaway:"Nie twórz corocznego schematu Prevenar 20 — ChPL nie ustala potrzeby powtarzania dawki.",
    boundary:"To stwierdzenie dotyczy kolejnej dawki Prevenar 20; nie rozstrzyga wszystkich sekwencji innych szczepionek pneumokokowych."
  },
  {
    id:"chpl-prevenar20-flu-coadministration", title:"Prevenar 20 i szczepienie przeciw grypie", competency:"ChPL · jednoczesne podawanie", estimatedMinutes:2,
    brief:"Dorosły pacjent chce podczas jednej wizyty otrzymać Prevenar 20 oraz inaktywowaną szczepionkę przeciw grypie sezonowej QIV z adiuwantem.",
    task:"Który zapis ChPL jest prawidłowy?",
    options:[
      {label:"ChPL dopuszcza jednoczesne podanie; u pacjentów z chorobami współistniejącymi i wysokim ryzykiem ciężkiej choroby pneumokokowej można rozważyć oddzielne podanie, np. w odstępie około 4 tygodni.",feedback:"To uwzględnia możliwość koadministracji i szczególną uwagę opisaną w ChPL."},
      {label:"ChPL bezwzględnie zabrania jednoczesnego podania tych szczepionek.",feedback:"ChPL dopuszcza jednoczesne podanie wskazanej szczepionki przeciw grypie."},
      {label:"Można zmieszać obie szczepionki w jednej strzykawce.",feedback:"ChPL zabrania mieszania Prevenar 20 z innymi szczepionkami w tej samej strzykawce."}
    ], correctOption:0,
    explanation:"U dorosłych Prevenar 20 można podawać jednocześnie z inaktywowaną szczepionką przeciw grypie sezonowej QIV z adiuwantem. U pacjentów z chorobami współistniejącymi wiążącymi się z wysokim ryzykiem zagrażającej życiu choroby pneumokokowej można rozważyć oddzielne podanie, np. w odstępie około 4 tygodni. Szczepionek nie wolno mieszać w jednej strzykawce. Źródło: ChPL Prevenar 20, pkt 4.5.",
    takeaway:"Koadministracja może być dopuszczona, ale nie oznacza mieszania szczepionek w jednej strzykawce.",
    boundary:"Pytanie dotyczy konkretnej kombinacji opisanej w ChPL, nie wszystkich szczepionek przeciw grypie."
  },
  {
    id:"chpl-prevenar20-covid-coadministration", title:"Prevenar 20 i szczepionka mRNA przeciw COVID-19", competency:"ChPL · interakcje", estimatedMinutes:2,
    brief:"Dorosły pacjent pyta, czy Prevenar 20 można podać podczas tej samej wizyty co szczepionkę mRNA przeciw COVID-19.",
    task:"Co wynika z ChPL Prevenar 20?",
    options:[
      {label:"Jednoczesne podanie ze szczepionką mRNA przeciw COVID-19 jest dopuszczone.",feedback:"ChPL wymienia tę możliwość wprost."},
      {label:"Należy zachować obowiązkowy odstęp 4 tygodni.",feedback:"ChPL nie ustanawia takiego obowiązkowego odstępu dla szczepionki mRNA przeciw COVID-19."},
      {label:"Obie szczepionki należy zmieszać w jednej strzykawce.",feedback:"Nie wolno mieszać Prevenar 20 z innymi szczepionkami w tej samej strzykawce."}
    ], correctOption:0,
    explanation:"ChPL Prevenar 20 dopuszcza jednoczesne podawanie ze szczepionką mRNA przeciw COVID-19 ze zmodyfikowanymi nukleoz(t)ydami. Różne szczepionki należy podawać w różne miejsca ciała; nie wolno ich mieszać w jednej strzykawce. Źródło: ChPL Prevenar 20, pkt 4.5.",
    takeaway:"Prevenar 20 może być podany jednocześnie ze wskazaną szczepionką mRNA przeciw COVID-19, w osobnym miejscu.",
    boundary:"Sprawdź, czy konkretny preparat przeciw COVID-19 mieści się w opisie ChPL i aktualnych zaleceniach."
  }
];
