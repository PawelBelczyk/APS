import type { LearningCase } from "./learningCases";

/** Partia 3: Bexsero, Nimenrix i Engerix B — pytania produktowe oparte na ChPL. */
export const productSmPCCasesBatch03: LearningCase[] = [
  {
    id:"chpl-bexsero-adult-schedule", title:"Bexsero — schemat u dorosłego", competency:"ChPL · Bexsero", estimatedMinutes:2,
    brief:"Dorosły pacjent chce rozpocząć szczepienie przeciw meningokokom grupy B preparatem Bexsero. Pyta, ile dawek obejmuje podstawowy schemat.",
    task:"Który schemat opisuje ChPL dla młodzieży od 11 lat i dorosłych?",
    options:[
      {label:"Dwie dawki po 0,5 ml, w odstępie co najmniej miesiąca.",feedback:"Prawidłowo. To podstawowy schemat dla osób od 11. roku życia."},
      {label:"Jedna dawka 0,5 ml.",feedback:"ChPL przewiduje dwie dawki w schemacie podstawowym."},
      {label:"Trzy dawki po 0,5 ml w odstępach miesięcznych.",feedback:"To nie jest schemat podstawowy dla młodzieży i dorosłych."}
    ], correctOption:0,
    explanation:"Dla młodzieży od 11 lat i dorosłych ChPL Bexsero określa dwie dawki po 0,5 ml, z odstępem co najmniej miesiąca. Źródło: ChPL Bexsero, pkt 4.2.",
    takeaway:"Bexsero od 11. roku życia: 2 × 0,5 ml, odstęp minimum miesiąc.",
    boundary:"ChPL nie zawiera danych dotyczących stosowania u dorosłych powyżej 50 lat. Schemat nie zastępuje oceny oficjalnych zaleceń."
  },
  {
    id:"chpl-bexsero-over50", title:"Bexsero — pacjent po 50. roku życia", competency:"ChPL · zakres danych", estimatedMinutes:2,
    brief:"Pacjent w wieku 58 lat pyta o szczepienie Bexsero. W ulotce widzi schemat dla dorosłych i chce wiedzieć, czy obejmuje on również jego grupę wiekową.",
    task:"Co dokładnie mówi ChPL?",
    options:[
      {label:"Skuteczność i bezpieczeństwo są w pełni potwierdzone dla wszystkich dorosłych bez ograniczeń wieku.",feedback:"ChPL wskazuje brak danych u osób dorosłych powyżej 50 lat."},
      {label:"Nie ma danych dotyczących stosowania Bexsero u dorosłych powyżej 50. roku życia.",feedback:"To prawidłowe odczytanie ograniczenia danych w ChPL."},
      {label:"Bexsero jest przeciwwskazany u każdej osoby po 50. roku życia.",feedback:"Brak danych nie jest równoznaczny z formalnym przeciwwskazaniem."}
    ], correctOption:1,
    explanation:"ChPL Bexsero wskazuje, że nie ma danych dotyczących stosowania u dorosłych powyżej 50 lat. Nie należy zamieniać braku danych w formalne przeciwwskazanie ani w potwierdzenie bezpieczeństwa. Źródło: ChPL Bexsero, pkt 4.2 i 5.1.",
    takeaway:"Brak danych ≠ przeciwwskazanie, ale też ≠ potwierdzone bezpieczeństwo.",
    boundary:"To pytanie sprawdza interpretację informacji o zakresie danych, nie stanowi rekomendacji szczepienia konkretnej osoby."
  },
  {
    id:"chpl-bexsero-coadministration", title:"Bexsero — jednoczesne podanie innych szczepionek", competency:"ChPL · interakcje", estimatedMinutes:2,
    brief:"Nastolatek ma podczas jednej wizyty otrzymać Bexsero oraz szczepionki zawierające antygeny błonicy, tężca, krztuśca i WZW B. Rodzic pyta, czy można podać szczepionki tego samego dnia.",
    task:"Która odpowiedź najlepiej odzwierciedla ChPL Bexsero?",
    options:[
      {label:"Bexsero można podawać jednocześnie z wymienionymi w ChPL antygenami/szczepionkami, w różne miejsca ciała; można rozważyć oddzielne wizyty ze względu na częstsze reakcje, np. gorączkę.",feedback:"Prawidłowo. ChPL dopuszcza określone koadministracje, ale zwraca uwagę na większą częstość reakcji."},
      {label:"Bexsero nie wolno podawać z żadną inną szczepionką podczas tej samej wizyty.",feedback:"ChPL wymienia szereg szczepionek, z którymi Bexsero może być podawane jednocześnie."},
      {label:"Wszystkie szczepionki można zmieszać w jednej strzykawce.",feedback:"Szczepionek nie wolno mieszać w jednej strzykawce; wymagane są oddzielne miejsca podania."}
    ], correctOption:0,
    explanation:"ChPL wymienia m.in. antygeny błonicy, tężca, krztuśca, WZW B, HPV? Nie — HPV nie jest w wymienionej liście. Bexsero może być podawane jednocześnie m.in. ze szczepionkami zawierającymi antygeny błonicy, tężca, krztuśca oraz WZW B. Jednoczesne podanie może zwiększać częstość gorączki i tkliwości. Jeśli szczepionki podawane są jednocześnie, należy użyć różnych miejsc wstrzyknięcia. Źródło: ChPL Bexsero, pkt 4.5.",
    takeaway:"Koadministracja Bexsero jest możliwa tylko z preparatami wymienionymi w ChPL; osobne miejsca podania.",
    boundary:"Nie zakładaj, że każda kombinacja szczepionek była badana; ChPL wymienia konkretne antygeny i preparaty."
  },
  {
    id:"chpl-bexsero-minor-infection", title:"Bexsero — łagodne przeziębienie", competency:"ChPL · środki ostrożności", estimatedMinutes:2,
    brief:"Pacjent zgłasza niewielki katar bez gorączki i dobry stan ogólny. Ma zaplanowane szczepienie Bexsero.",
    task:"Jak ChPL opisuje taką sytuację?",
    options:[
      {label:"Każda infekcja, nawet łagodny katar, wymaga odroczenia szczepienia.",feedback:"ChPL rozróżnia ciężką ostrą chorobę gorączkową od łagodnej infekcji."},
      {label:"Łagodna infekcja, taka jak przeziębienie, nie powinna skutkować odroczeniem; ciężką ostrą chorobę gorączkową należy odroczyć.",feedback:"To rozróżnienie jest zapisane w ChPL."},
      {label:"Szczepienie należy wykonać niezależnie od ciężkości choroby i gorączki.",feedback:"ChPL zaleca odroczenie w przypadku ciężkiej ostrej choroby gorączkowej."}
    ], correctOption:1,
    explanation:"Podobnie jak w przypadku innych szczepionek, podanie Bexsero należy odroczyć u osób z ciężką ostrą chorobą gorączkową. Obecność łagodnej infekcji, np. przeziębienia, nie powinna jednak skutkować odroczeniem. Źródło: ChPL Bexsero, pkt 4.4.",
    takeaway:"Łagodny katar bez ciężkiego stanu ogólnego sam w sobie nie jest powodem odroczenia według ChPL.",
    boundary:"To nie zastępuje oceny stanu pacjenta i kwalifikacji przed szczepieniem."
  },
  {
    id:"chpl-nimenrix-adult-dose", title:"Nimenrix — dawka podstawowa u dorosłego", competency:"ChPL · Nimenrix", estimatedMinutes:2,
    brief:"Dorosły pacjent chce otrzymać szczepionkę Nimenrix przeciw meningokokom A, C, W i Y. Pyta, ile dawek obejmuje podstawowe szczepienie.",
    task:"Co przewiduje ChPL?",
    options:[
      {label:"Jedną dawkę 0,5 ml.",feedback:"Prawidłowo. Dla osób od 6. miesiąca życia ChPL przewiduje pojedynczą dawkę podstawową."},
      {label:"Dwie dawki po 0,5 ml w odstępie 2 miesięcy.",feedback:"Dwie dawki w odstępie 2 miesięcy dotyczą niemowląt od 6 tygodni do poniżej 6 miesięcy."},
      {label:"Cztery dawki po 0,5 ml.",feedback:"ChPL nie przewiduje takiego schematu dla dorosłych."}
    ], correctOption:0,
    explanation:"Dla niemowląt od 6. miesiąca życia, dzieci, młodzieży i dorosłych ChPL Nimenrix przewiduje jedną dawkę 0,5 ml. Dwie dawki w odstępie 2 miesięcy dotyczą niemowląt od 6 tygodni do poniżej 6 miesięcy. Źródło: ChPL Nimenrix, pkt 4.2.",
    takeaway:"Nimenrix u dorosłych: jedna dawka 0,5 ml.",
    boundary:"Dodatkowa dawka może być rozważana w określonych sytuacjach; sprawdź czynniki ryzyka i oficjalne zalecenia."
  },
  {
    id:"chpl-nimenrix-tetanus", title:"Nimenrix a szczepienie przeciw tężcowi", competency:"ChPL · zakres ochrony", estimatedMinutes:2,
    brief:"Pacjent twierdzi, że skoro Nimenrix zawiera toksoid tężcowy jako białko nośnikowe, to może zastąpić dawkę przypominającą przeciw tężcowi.",
    task:"Jak odpowiada ChPL?",
    options:[
      {label:"Tak. Nimenrix zastępuje szczepienie przeciw tężcowi.",feedback:"ChPL wyraźnie zaznacza, że Nimenrix nie zastępuje szczepienia przeciw tężcowi."},
      {label:"Nie. Obecność toksoidu tężcowego jako nośnika nie oznacza, że Nimenrix zastępuje szczepienie przeciw tężcowi.",feedback:"Dokładnie tak brzmi istotne zastrzeżenie ChPL."},
      {label:"Nimenrix chroni przed tężcem tylko przez pierwsze 12 miesięcy.",feedback:"ChPL nie określa takiego wskazania ani schematu."}
    ], correctOption:1,
    explanation:"Nimenrix zawiera polisacharydy meningokokowe skoniugowane z toksoidem tężcowym jako nośnikiem. ChPL podkreśla, że produkt nie zastępuje szczepienia przeciw tężcowi. Źródło: ChPL Nimenrix, pkt 4.4.",
    takeaway:"Toksoid tężcowy jako nośnik ≠ szczepionka przeciw tężcowi.",
    boundary:"Nie zaliczaj dawki Nimenrix jako dawki w schemacie szczepienia przeciw tężcowi."
  },
  {
    id:"chpl-nimenrix-booster-prior-meningococcal", title:"Nimenrix po wcześniejszej szczepionce meningokokowej", competency:"ChPL · dawka przypominająca", estimatedMinutes:2,
    brief:"Pacjent w wieku 24 lat był wcześniej szczepiony inną szczepionką meningokokową. Pyta, czy Nimenrix może być zastosowany jako dawka przypominająca.",
    task:"Co dopuszcza ChPL?",
    options:[
      {label:"Nimenrix może być podany jako dawka przypominająca osobom od 12. miesiąca życia, które wcześniej otrzymały szczepionkę meningokokową skoniugowaną lub polisacharydową.",feedback:"Prawidłowo. ChPL opisuje takie zastosowanie."},
      {label:"Nimenrix może być użyty wyłącznie u osób, które nigdy wcześniej nie były szczepione przeciw meningokokom.",feedback:"ChPL dopuszcza użycie jako dawki przypominającej po wcześniejszym szczepieniu."},
      {label:"Po wcześniejszej szczepionce meningokokowej Nimenrix jest bezwzględnie przeciwwskazany.",feedback:"To nie jest przeciwwskazanie wymienione w ChPL."}
    ], correctOption:0,
    explanation:"U osób w wieku 12 miesięcy i starszych Nimenrix może być podany jako dawka przypominająca, jeśli wcześniej otrzymały szczepienie pierwotne szczepionką meningokokową skoniugowaną lub nieskoniugowaną polisacharydową. Źródło: ChPL Nimenrix, pkt 4.2.",
    takeaway:"Nimenrix może pełnić rolę dawki przypominającej po wcześniejszym szczepieniu meningokokowym.",
    boundary:"Dobór preparatu i termin zależą od wcześniejszego produktu, wieku, ryzyka i oficjalnych zaleceń."
  },
  {
    id:"chpl-nimenrix-groups", title:"Nimenrix — przed jakimi grupami meningokoków chroni?", competency:"ChPL · zakres wskazania", estimatedMinutes:2,
    brief:"Pacjent pyta, czy Nimenrix chroni również przed meningokokami grupy B.",
    task:"Która odpowiedź jest prawidłowa?",
    options:[
      {label:"Przed grupami A, C, W-135 i Y, ale nie jest szczepionką przeciw meningokokom grupy B.",feedback:"Prawidłowo. Zakres wskazania obejmuje cztery wymienione grupy."},
      {label:"Przed grupami B, C i Y.",feedback:"Grupa B nie jest objęta składem Nimenrix."},
      {label:"Przed wszystkimi grupami meningokoków.",feedback:"Żadna szczepionka nie powinna być opisywana jako ochrona przed wszystkimi grupami na podstawie tej ChPL."}
    ], correctOption:0,
    explanation:"Nimenrix jest wskazany do czynnego uodparniania przeciw inwazyjnej chorobie meningokokowej wywoływanej przez grupy A, C, W-135 i Y. Nie obejmuje grupy B. Źródło: ChPL Nimenrix, pkt 2 i 4.1.",
    takeaway:"Nimenrix = MenACWY; Bexsero = MenB.",
    boundary:"Ochrona przed określonymi grupami nie oznacza ochrony przed wszystkimi meningokokami."
  },
  {
    id:"chpl-engerixb-adult-standard", title:"Engerix B — standardowy schemat dorosłego", competency:"ChPL · Engerix B 20 µg", estimatedMinutes:2,
    brief:"Dorosły pacjent rozpoczyna szczepienie przeciw WZW B preparatem Engerix B 20 µg/1 ml. Nie wymaga przyspieszonego uodpornienia.",
    task:"Jaki standardowy schemat opisuje ChPL?",
    options:[
      {label:"0, 1 i 6 miesięcy.",feedback:"Prawidłowo. Ten schemat zapewnia optymalną ochronę w 7. miesiącu."},
      {label:"0, 7 i 21 dni, bez kolejnej dawki.",feedback:"To schemat przyspieszony stosowany w wyjątkowych sytuacjach; wymaga czwartej dawki po 12 miesiącach."},
      {label:"Jedna dawka co 5 lat.",feedback:"To nie jest schemat podstawowy Engerix B."}
    ], correctOption:0,
    explanation:"U osób od 16. roku życia ChPL Engerix B 20 µg/1 ml opisuje standardowy schemat 0, 1 i 6 miesięcy, zapewniający optymalną ochronę w 7. miesiącu. Źródło: ChPL Engerix B 20 µg/1 ml, pkt 4.2.",
    takeaway:"Engerix B 20 µg u dorosłych: 0–1–6 miesięcy.",
    boundary:"To schemat dla konkretnej mocy i postaci produktu. Nie przenoś go automatycznie na inne preparaty lub dawki."
  },
  {
    id:"chpl-engerixb-rapid", title:"Engerix B — przyspieszony schemat przed podróżą", competency:"ChPL · schemat przyspieszony", estimatedMinutes:2,
    brief:"Dorosły rozpoczyna szczepienie przeciw WZW B na krótko przed wyjazdem do obszaru o wysokiej endemiczności. Potrzebuje szybszego uzyskania ochrony.",
    task:"Jaki wyjątkowy schemat dopuszcza ChPL Engerix B u dorosłych?",
    options:[
      {label:"0, 7 i 21 dni, a następnie czwarta dawka po 12 miesiącach od pierwszej.",feedback:"Prawidłowo. Czwarta dawka jest zalecana dla zapewnienia długotrwałej ochrony."},
      {label:"0, 1 i 6 miesięcy, a następnie dawka po 7 miesiącach.",feedback:"To standardowy schemat, a nie opisany przyspieszony schemat 0–7–21."},
      {label:"0 i 7 dni, bez dalszych dawek.",feedback:"Schemat jest niekompletny."}
    ], correctOption:0,
    explanation:"W wyjątkowych okolicznościach u dorosłych, gdy potrzebne jest szybsze uzyskanie ochrony, np. przed podróżą do obszaru o wysokiej endemiczności, ChPL dopuszcza trzy dawki domięśniowe w dniach 0, 7 i 21. Zaleca się czwartą dawkę 12 miesięcy po pierwszej. Źródło: ChPL Engerix B 20 µg/1 ml, pkt 4.2.",
    takeaway:"Schemat 0–7–21 dni wymaga czwartej dawki po 12 miesiącach.",
    boundary:"To schemat wyjątkowy, nie rutynowy zamiennik 0–1–6 miesięcy."
  },
  {
    id:"chpl-engerixb-immunocompetent-booster", title:"Engerix B — dawka przypominająca u zdrowego respondenta", competency:"ChPL · dawki przypominające", estimatedMinutes:2,
    brief:"Immunokompetentny dorosły ukończył pełny cykl Engerix B i uzyskał odpowiedź serologiczną. Pyta, czy musi rutynowo przyjmować dawkę przypominającą.",
    task:"Co wskazuje ChPL?",
    options:[
      {label:"Dawka przypominająca jest obowiązkowa co 5 lat u każdego.",feedback:"ChPL nie popiera rutynowego boostera u immunokompetentnych osób, które odpowiedziały na pełny cykl."},
      {label:"Dostępne dane nie potwierdzają potrzeby dawki przypominającej u immunokompetentnych osób, które odpowiedziały na pełny cykl.",feedback:"To prawidłowy sens zapisu ChPL."},
      {label:"Dawkę przypominającą należy podawać co roku.",feedback:"ChPL nie ustanawia takiego schematu."}
    ], correctOption:1,
    explanation:"Dostępne dane nie potwierdzają potrzeby szczepienia przypominającego u osób immunokompetentnych, które odpowiedziały na pełny cykl szczepienia podstawowego. Inne zasady dotyczą osób z obniżoną odpornością. Źródło: ChPL Engerix B 20 µg/1 ml, pkt 4.2.",
    takeaway:"U immunokompetentnego respondenta rutynowa dawka przypominająca nie jest automatycznie wymagana.",
    boundary:"Nie przenoś tego wniosku na pacjentów dializowanych, z niewydolnością nerek ani innych osób z obniżoną odpornością."
  },
  {
    id:"chpl-engerixb-dialysis", title:"Engerix B — pacjent hemodializowany", competency:"ChPL · szczególne grupy pacjentów", estimatedMinutes:2,
    brief:"Pacjent w wieku 64 lat jest dializowany i rozpoczyna szczepienie przeciw WZW B preparatem Engerix B. Pyta, czy otrzyma taki sam schemat jak zdrowy dorosły.",
    task:"Jaki schemat opisuje ChPL dla osób od 16 lat z niewydolnością nerek, w tym dializowanych?",
    options:[
      {label:"Cztery podwójne dawki (2 × 20 µg) w miesiącach 0, 1, 2 i 6.",feedback:"Prawidłowo. ChPL opisuje zwiększoną dawkę antygenu i czterodawkowy schemat."},
      {label:"Jedna dawka 20 µg co 6 miesięcy.",feedback:"To nie jest schemat opisany dla pacjentów dializowanych."},
      {label:"Standardowe trzy dawki 20 µg w miesiącach 0, 1 i 6, bez kontroli odpowiedzi.",feedback:"ChPL opisuje dla tej grupy cztery podwójne dawki i monitorowanie anti-HBs."}
    ], correctOption:0,
    explanation:"U pacjentów od 16 lat z niewydolnością nerek, w tym hemodializowanych, ChPL opisuje cztery podwójne dawki (2 × 20 µg) w terminach 0, 1, 2 i 6 miesięcy. Schemat należy dostosować tak, aby stężenie anti-HBs pozostawało na poziomie co najmniej 10 IU/l; zaleca się badanie co 6–12 miesięcy. Źródło: ChPL Engerix B 20 µg/1 ml, pkt 4.2.",
    takeaway:"Dializa: 4 × (2 × 20 µg), kontrola anti-HBs co 6–12 miesięcy.",
    boundary:"To schemat szczególny z ChPL. Wymaga prowadzenia i monitorowania zgodnie z zaleceniami dla pacjenta dializowanego."
  }
];
