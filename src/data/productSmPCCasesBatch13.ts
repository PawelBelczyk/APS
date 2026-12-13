import type { LearningCase } from "./learningCases";

/** Rozszerzenie pytań ChPL dla Varilrix — praktyczne sytuacje apteczne. */
export const productSmPCCasesBatch13: LearningCase[] = [
  {
    id:"chpl-varilrix-immunoglobulin-transfusion", title:"Varilrix — po immunoglobulinie lub transfuzji", competency:"ChPL · Varilrix", estimatedMinutes:2,
    brief:"Pacjent otrzymał immunoglobulinę miesiąc temu i chce rozpocząć szczepienie Varilrix.", task:"Jaki odstęp od immunoglobuliny lub przetoczenia krwi wskazuje ChPL?",
    options:[
      {label:"Co najmniej 3 miesiące.",feedback:"Prawidłowo. Po immunoglobulinie lub transfuzji odczekaj co najmniej 3 miesiące."},
      {label:"Nie trzeba zachowywać odstępu.",feedback:"ChPL wymaga odroczenia szczepienia o co najmniej 3 miesiące, ponieważ przeciwciała biernie nabyte mogą osłabić odpowiedź immunologiczną."},
      {label:"Dokładnie 7 dni.",feedback:"Odstęp 7 dni jest zbyt krótki — wymagane są co najmniej 3 miesiące."}
    ], correctOption:0,
    explanation:"Po otrzymaniu immunoglobuliny lub przetoczeniu krwi szczepienie Varilrix należy odroczyć na co najmniej 3 miesiące. Biernie nabyte przeciwciała mogą osłabić odpowiedź immunologiczną. ChPL, pkt 4.5.", takeaway:"Po immunoglobulinie lub transfuzji odczekaj co najmniej 3 miesiące.", boundary:"W razie wątpliwości trzeba ustalić rodzaj i termin preparatu krwiopochodnego.",
    sources:[{label:"ChPL Varilrix, pkt 4.5. (GSK, wersja 20.08.2026)",url:"https://pl.gsk.com/media/3lfjnyrp/varilrix-chpl-ii-1757-one-pfs-20_08_2026.pdf" }]
  },
  {
    id:"chpl-varilrix-salicylates", title:"Varilrix — salicylany po szczepieniu", competency:"ChPL · Varilrix", estimatedMinutes:2,
    brief:"Pacjent regularnie przyjmuje lek zawierający kwas acetylosalicylowy. Pyta o jego stosowanie po Varilrix.", task:"Jakie zalecenie zawiera ChPL?",
    options:[
      {label:"Ograniczenie dotyczy wyłącznie dnia szczepienia.",feedback:"Zalecenie dotyczy całych 6 tygodni po szczepieniu, a nie tylko dnia podania."},
      {label:"Przez 6 tygodni po szczepieniu należy unikać pochodnych kwasu salicylowego.",feedback:"Prawidłowo. Po Varilrix ChPL zaleca 6 tygodni unikania pochodnych kwasu salicylowego."},
      {label:"ChPL nie zawiera takiego zalecenia.",feedback:"ChPL wyraźnie zaleca unikanie pochodnych kwasu salicylowego przez 6 tygodni po szczepieniu."}
    ], correctOption:1,
    explanation:"Przez 6 tygodni po szczepieniu przeciw ospie wietrznej należy unikać podawania pochodnych kwasu salicylowego. ChPL przywołuje doniesienia o zespole Reye’a podczas naturalnej ospy wietrznej. ChPL, pkt 4.5.", takeaway:"Po Varilrix ChPL zaleca 6 tygodni unikania pochodnych kwasu salicylowego.", boundary:"Pacjent nie powinien samodzielnie odstawiać przewlekle przyjmowanego leku; wymaga to uzgodnienia z lekarzem.",
    sources:[{label:"ChPL Varilrix, pkt 4.5. (GSK, wersja 20.08.2026)",url:"https://pl.gsk.com/media/3lfjnyrp/varilrix-chpl-ii-1757-one-pfs-20_08_2026.pdf" }]
  },
  {
    id:"chpl-varilrix-coadministration", title:"Varilrix — jednocześnie z innymi szczepionkami", competency:"ChPL · Varilrix", estimatedMinutes:2,
    brief:"Zdrowy dorosły chce podczas jednej wizyty otrzymać Varilrix i szczepionkę dTpa.", task:"Co dopuszcza ChPL Varilrix u osób zdrowych?",
    options:[
      {label:"Zawsze trzeba zachować odstęp co najmniej 4 tygodni.",feedback:"ChPL dopuszcza jednoczesne podanie Varilrix z określonymi szczepionkami u osób zdrowych; nie wymaga rutynowego odstępu 4 tygodni."},
      {label:"Należy zmieszać je w jednej strzykawce.",feedback:"Szczepionek nie wolno mieszać w jednej strzykawce; preparaty do wstrzyknięć podaje się w różne miejsca ciała."},
      {label:"Można podać je podczas tej samej wizyty, w różne miejsca ciała.",feedback:"Prawidłowo. Koadministracja może być możliwa; szczepionki podaje się w różne miejsca."}
    ], correctOption:2,
    explanation:"U osób zdrowych Varilrix może być podawany jednocześnie z wymienionymi w ChPL szczepionkami, m.in. MMR, dTpa, HBV i skoniugowaną szczepionką przeciw pneumokokom. Różne szczepionki w postaci wstrzyknięć podaje się w różne miejsca ciała. ChPL, pkt 4.5.", takeaway:"Koadministracja może być możliwa; szczepionki podaje się w różne miejsca.", boundary:"Sprawdź ChPL obu produktów i aktualne zalecenia; nie uogólniaj listy na każdy preparat.",
    sources:[{label:"ChPL Varilrix, pkt 4.5. (GSK, wersja 20.08.2026)",url:"https://pl.gsk.com/media/3lfjnyrp/varilrix-chpl-ii-1757-one-pfs-20_08_2026.pdf" }]
  },
  {
    id:"chpl-varilrix-measles-spacing", title:"Varilrix — odstęp od szczepionki zawierającej odrę", competency:"ChPL · Varilrix", estimatedMinutes:2,
    brief:"Pacjent nie może otrzymać MMR podczas tej samej wizyty co Varilrix.", task:"Jaki odstęp zaleca ChPL, jeśli szczepionek nie podano jednocześnie?",
    options:[
      {label:"Co najmniej 1 miesiąc.",feedback:"Prawidłowo. Varilrix i szczepionka zawierająca wirusa odry: razem albo w odstępie co najmniej miesiąca."},
      {label:"Co najmniej 7 dni.",feedback:"Jeśli nie podaje się ich jednocześnie, ChPL wymaga co najmniej miesiąca przerwy, a nie tygodnia."},
      {label:"Co najmniej 6 miesięcy.",feedback:"ChPL nie wymaga sześciu miesięcy; wskazuje co najmniej jeden miesiąc, jeśli szczepionki nie podano jednocześnie."}
    ], correctOption:0,
    explanation:"Jeżeli szczepionka zawierająca wirusa odry nie może być podana jednocześnie z Varilrix, ChPL zaleca zachowanie co najmniej jednego miesiąca przerwy. ChPL, pkt 4.5.", takeaway:"Varilrix i szczepionka zawierająca wirusa odry: razem albo w odstępie co najmniej miesiąca.", boundary:"To zapis ChPL Varilrix; sprawdź także dokumentację drugiego produktu.",
    sources:[{label:"ChPL Varilrix, pkt 4.5. (GSK, wersja 20.08.2026)",url:"https://pl.gsk.com/media/3lfjnyrp/varilrix-chpl-ii-1757-one-pfs-20_08_2026.pdf" }]
  },
  {
    id:"chpl-varilrix-tuberculin-test", title:"Varilrix — próba tuberkulinowa", competency:"ChPL · Varilrix", estimatedMinutes:2,
    brief:"Pacjent ma zaplanowaną próbę tuberkulinową i tego samego dnia rozważa szczepienie Varilrix.", task:"Jak zaplanować próbę według ChPL?",
    options:[
      {label:"Wykonać wyłącznie 2–3 dni po szczepieniu.",feedback:"Próba powinna być wykonana przed Varilrix lub równocześnie; po szczepieniu trzeba uwzględnić okres do 6 tygodni."},
      {label:"Wykonać przed szczepieniem albo równocześnie; przez 6 tygodni po szczepieniu nie zaleca się jej wykonywania.",feedback:"Prawidłowo. Próba tuberkulinowa: przed Varilrix lub tego samego dnia; nie w kolejnych 6 tygodniach."},
      {label:"Termin nie ma znaczenia.",feedback:"Żywa szczepionka może czasowo zmniejszyć wrażliwość skóry na tuberkulinę i spowodować fałszywie ujemny wynik."}
    ], correctOption:1,
    explanation:"Próbę tuberkulinową należy wykonać przed podaniem Varilrix lub równocześnie z nim. Żywe szczepionki mogą czasowo zmniejszać wrażliwość skóry na tuberkulinę do 6 tygodni, co może dać fałszywie ujemny wynik. ChPL, pkt 4.5.", takeaway:"Próba tuberkulinowa: przed Varilrix lub tego samego dnia; nie w kolejnych 6 tygodniach.", boundary:"Dotyczy próby tuberkulinowej opisanej w ChPL; dalszą diagnostykę prowadzi właściwy personel.",
    sources:[{label:"ChPL Varilrix, pkt 4.5. (GSK, wersja 20.08.2026)",url:"https://pl.gsk.com/media/3lfjnyrp/varilrix-chpl-ii-1757-one-pfs-20_08_2026.pdf" }]
  },
  {
    id:"chpl-varilrix-contact-high-risk", title:"Varilrix — kontakt z osobą z grupy wysokiego ryzyka", competency:"ChPL · Varilrix", estimatedMinutes:2,
    brief:"Pacjent został zaszczepiony Varilrix i nie wystąpiła u niego wysypka. W domu mieszka osoba podatna na ospę wietrzną z ciężkim niedoborem odporności.", task:"Jaką informację o kontaktach po szczepieniu zawiera ChPL?",
    options:[
      {label:"Przeniesienie wirusa szczepionkowego jest niemożliwe.",feedback:"Przeniesienie szczepu Oka jest bardzo rzadkie, ale nie można go wykluczyć — dlatego ChPL zaleca ostrożność przez 6 tygodni."},
      {label:"Wystarczy unikać kontaktu przez 24 godziny.",feedback:"Zalecenie dotyczy także osób bez wysypki; nie ogranicza się wyłącznie do osób z widocznymi zmianami skórnymi."},
      {label:"Osoby zaszczepione powinny starać się unikać kontaktu z podatnymi osobami z grup wysokiego ryzyka przez 6 tygodni, także gdy nie mają wysypki.",feedback:"Prawidłowo. Zalecenie ostrożności dotyczy osób zaszczepionych również bez wysypki."}
    ], correctOption:2,
    explanation:"Przeniesienie szczepu Oka występowało niezwykle rzadko, ale nie można go wykluczyć także od osoby zaszczepionej bez wysypki. Dlatego ChPL zaleca, aby osoby zaszczepione starały się unikać kontaktu z podatnymi osobami z grup wysokiego ryzyka do 6 tygodni po szczepieniu. ChPL, pkt 4.4.", takeaway:"Po Varilrix uwzględnij szczególną ostrożność wobec podatnych osób wysokiego ryzyka przez 6 tygodni.", boundary:"Nie oznacza to automatycznej izolacji od wszystkich domowników; nieunikniony kontakt wymaga indywidualnej oceny ryzyka.",
    sources:[{label:"ChPL Varilrix, pkt 4.4. (GSK, wersja 20.08.2026)",url:"https://pl.gsk.com/media/3lfjnyrp/varilrix-chpl-ii-1757-one-pfs-20_08_2026.pdf" }]
  },
  {
    id:"chpl-varilrix-neomycin-contact-allergy", title:"Varilrix — kontaktowe zapalenie skóry po neomycynie", competency:"ChPL · Varilrix", estimatedMinutes:2,
    brief:"Pacjent miał kontaktowe zapalenie skóry po miejscowym stosowaniu neomycyny. Pyta, czy automatycznie wyklucza to Varilrix.", task:"Jak rozróżnia tę sytuację ChPL?",
    options:[
      {label:"Każdy kontakt z neomycyną w przeszłości jest bezwzględnym przeciwwskazaniem.",feedback:"Kontaktowe zapalenie skóry po neomycynie samo w sobie nie jest przeciwwskazaniem; znaczenie ma rzeczywista nadwrażliwość."},
      {label:"Kontaktowe zapalenie skóry po neomycynie samo w sobie nie stanowi przeciwwskazania.",feedback:"Prawidłowo. Kontaktowe zapalenie skóry po neomycynie nie jest automatycznie przeciwwskazaniem."},
      {label:"Neomycyna nie ma związku z Varilrix.",feedback:"Varilrix zawiera śladowe ilości neomycyny, a nadwrażliwość na nią jest przeciwwskazaniem."}
    ], correctOption:1,
    explanation:"Varilrix zawiera śladowe ilości neomycyny. Nadwrażliwość na neomycynę jest przeciwwskazaniem, jednak kontaktowe zapalenie skóry po neomycynie w wywiadzie nie stanowi przeciwwskazania według ChPL. ChPL, pkt 2 i 4.3.", takeaway:"Kontaktowe zapalenie skóry po neomycynie nie jest automatycznie przeciwwskazaniem.", boundary:"Trzeba ustalić charakter wcześniejszej reakcji; podejrzenie ciężkiej reakcji alergicznej wymaga konsultacji.",
    sources:[{label:"ChPL Varilrix, pkt 2 i 4.3. (GSK, wersja 20.08.2026)",url:"https://pl.gsk.com/media/3lfjnyrp/varilrix-chpl-ii-1757-one-pfs-20_08_2026.pdf" }]
  },
  {
    id:"chpl-varilrix-breastfeeding", title:"Varilrix — karmienie piersią", competency:"ChPL · Varilrix", estimatedMinutes:2,
    brief:"Kobieta karmiąca piersią pyta o Varilrix, ponieważ nie ma potwierdzonej odporności na ospę wietrzną.", task:"Jakie stanowisko przedstawia ChPL?",
    options:[
      {label:"Szczepienie jest bezwzględnie zalecane każdej karmiącej kobiecie.",feedback:"ChPL zasadniczo nie zaleca stosowania Varilrix podczas karmienia piersią ze względu na teoretyczne ryzyko przeniesienia wirusa."},
      {label:"Laktacja jest zawsze równoważna ciężkiej immunosupresji.",feedback:"Laktacja nie jest opisana jako ciężki niedobór odporności; ChPL zasadniczo odradza szczepienie, ale dopuszcza indywidualną ocenę u kobiet narażonych i bez odporności."},
      {label:"Zasadniczo nie zaleca się stosowania; możliwość szczepienia ocenia się indywidualnie u kobiety narażonej i bez potwierdzonej odporności.",feedback:"Prawidłowo. W laktacji Varilrix zasadniczo nie jest zalecany; wyjątkową sytuację ocenia się indywidualnie."}
    ], correctOption:2,
    explanation:"Brak danych dotyczących stosowania Varilrix w laktacji. Ze względu na teoretyczne ryzyko przeniesienia szczepu wirusa z matki na niemowlę zasadniczo nie zaleca się stosowania. Możliwość zaszczepienia kobiety narażonej i bez potwierdzonej odporności należy oceniać indywidualnie. ChPL, pkt 4.6.", takeaway:"W laktacji Varilrix zasadniczo nie jest zalecany; wyjątkową sytuację ocenia się indywidualnie.", boundary:"Nie podejmuj decyzji wyłącznie na podstawie samego faktu karmienia.",
    sources:[{label:"ChPL Varilrix, pkt 4.6. (GSK, wersja 20.08.2026)",url:"https://pl.gsk.com/media/3lfjnyrp/varilrix-chpl-ii-1757-one-pfs-20_08_2026.pdf" }]
  },
  {
    id:"chpl-varilrix-coagulation-route", title:"Varilrix — zaburzenia krzepnięcia i droga podania", competency:"ChPL · Varilrix", estimatedMinutes:2,
    brief:"Pacjent z małopłytkowością ma otrzymać Varilrix. Zespół sprawdza właściwą drogę podania.", task:"Jaką drogę podania wskazuje ChPL u osób z zaburzeniami krzepnięcia?",
    options:[
      {label:"Podskórną.",feedback:"Prawidłowo. Zaburzenia krzepnięcia: dla Varilrix ChPL wskazuje drogę podskórną."},
      {label:"Wyłącznie domięśniową.",feedback:"Przy zaburzeniach krzepnięcia ChPL wskazuje drogę podskórną, aby ograniczyć ryzyko krwawienia po iniekcji."},
      {label:"Doustną po rozpuszczeniu proszku.",feedback:"Varilrix jest szczepionką do wstrzyknięcia; przy zaburzeniach krzepnięcia ChPL wskazuje drogę podskórną."}
    ], correctOption:0,
    explanation:"Varilrix może być podawany podskórnie lub domięśniowo. U osób z zaburzeniami krzepnięcia, np. małopłytkowością, ChPL wskazuje podanie podskórne. ChPL, pkt 4.2.", takeaway:"Zaburzenia krzepnięcia: dla Varilrix ChPL wskazuje drogę podskórną.", boundary:"Indywidualne ryzyko krwawienia i sposób wykonania iniekcji należy ocenić zgodnie z procedurą placówki.",
    sources:[{label:"ChPL Varilrix, pkt 4.2. (GSK, wersja 20.08.2026)",url:"https://pl.gsk.com/media/3lfjnyrp/varilrix-chpl-ii-1757-one-pfs-20_08_2026.pdf" }]
  },
  {
    id:"chpl-varilrix-disinfectant-evaporation", title:"Varilrix — środek dezynfekujący przed podaniem", competency:"ChPL · Varilrix", estimatedMinutes:2,
    brief:"Skóra pacjenta została zdezynfekowana, ale miejsce wkłucia jest jeszcze wilgotne.", task:"Co należy zrobić przed iniekcją?",
    options:[
      {label:"Natychmiast wykonać iniekcję.",feedback:"Przed podaniem trzeba poczekać na odparowanie środka dezynfekującego, który może inaktywować żywe, atenuowane wirusy."},
      {label:"Poczekać, aż alkohol lub inny środek dezynfekujący wyparuje.",feedback:"Prawidłowo. Przed podaniem Varilrix środek dezynfekujący musi wyparować."},
      {label:"Zmyć środek wodą i natychmiast podać szczepionkę.",feedback:"ChPL nie zaleca zmywania środka; należy poczekać, aż alkohol lub inny preparat dezynfekujący wyparuje."}
    ], correctOption:1,
    explanation:"Przed podaniem Varilrix należy poczekać, aż alkohol lub inny środek dezynfekujący wyparuje ze skóry, ponieważ może on inaktywować atenuowane wirusy zawarte w szczepionce. ChPL, pkt 4.4.", takeaway:"Przed podaniem Varilrix środek dezynfekujący musi wyparować.", boundary:"Przygotowanie szczepionki wykonuj zgodnie z aktualną ChPL i procedurą punktu szczepień.",
    sources:[{label:"ChPL Varilrix, pkt 4.4. (GSK, wersja 20.08.2026)",url:"https://pl.gsk.com/media/3lfjnyrp/varilrix-chpl-ii-1757-one-pfs-20_08_2026.pdf" }]
  },
];
