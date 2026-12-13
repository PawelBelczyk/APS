import type { LearningCase } from "./learningCases";

/** Partia 4: Havrix Adult, Twinrix Adult i Varilrix — przypadki oparte na ChPL. */
export const productSmPCCasesBatch04: LearningCase[] = [
  {
    id:"chpl-havrix-adult-age-dose", title:"Havrix Adult — od jakiego wieku?", competency:"ChPL · Havrix Adult", estimatedMinutes:2,
    brief:"Pacjent ma 17 lat i pyta o szczepionkę Havrix Adult przeciw WZW A. Farmaceuta sprawdza, czy wybrał właściwą moc preparatu.",
    task:"Jaki zakres wieku i dawkę wskazuje ChPL Havrix Adult?",
    options:[
      {label:"Od ukończenia 16 lat; pojedyncza dawka 1 ml.",feedback:"Prawidłowo. Havrix Adult jest przeznaczony dla osób od 16. roku życia."},
      {label:"Od ukończenia 18 lat; pojedyncza dawka 0,5 ml.",feedback:"Granica wieku w ChPL to 16 lat, a dawka wynosi 1 ml."},
      {label:"Od ukończenia 12 lat; dwie dawki po 0,5 ml.",feedback:"To nie jest schemat opisany dla Havrix Adult."}
    ], correctOption:0,
    explanation:"Havrix Adult (1 ml) jest wskazany u osób w wieku 16 lat i starszych. Szczepienie pierwotne obejmuje pojedynczą dawkę 1 ml. Źródło: ChPL Havrix, pkt 4.1–4.2.",
    takeaway:"Havrix Adult: od 16 lat, dawka pierwotna 1 ml.",
    boundary:"Nie myl Havrix Adult z preparatem Havrix 720 Junior. Wiek i moc muszą odpowiadać konkretnej postaci."
  },
  {
    id:"chpl-havrix-booster-window", title:"Havrix — kiedy dawka uzupełniająca?", competency:"ChPL · schemat szczepienia", estimatedMinutes:2,
    brief:"Pacjent otrzymał pierwszą dawkę Havrix Adult 8 miesięcy temu. Pyta, czy jest już za późno na dawkę uzupełniającą.",
    task:"Co przewiduje ChPL?",
    options:[
      {label:"Dawka uzupełniająca jest zalecana po 6–12 miesiącach, ale może być podana do 5 lat po dawce pierwotnej.",feedback:"Prawidłowo. Ośmiomiesięczny odstęp mieści się w zalecanym przedziale."},
      {label:"Dawka uzupełniająca musi być podana dokładnie po 6 miesiącach; później cykl trzeba rozpocząć od nowa.",feedback:"ChPL nie wymaga dokładnie sześciomiesięcznego terminu i dopuszcza podanie do 5 lat."},
      {label:"Dawka uzupełniająca nie jest przewidziana dla Havrix.",feedback:"ChPL zaleca dawkę uzupełniającą w celu zapewnienia długotrwałej ochrony."}
    ], correctOption:0,
    explanation:"Po dawce pierwotnej Havrix 720 Junior lub Havrix Adult zaleca się dawkę uzupełniającą między 6. a 12. miesiącem. Można ją jednak podać do 5 lat po dawce pierwotnej. Źródło: ChPL Havrix, pkt 4.2.",
    takeaway:"Havrix: booster zalecany po 6–12 miesiącach; możliwy do 5 lat.",
    boundary:"To zapis ChPL dotyczący Havrix. Nie przenoś terminów automatycznie na inne szczepionki przeciw WZW A."
  },
  {
    id:"chpl-havrix-travel-timing", title:"Havrix — szczepienie przed podróżą", competency:"ChPL · czas do ekspozycji", estimatedMinutes:2,
    brief:"Pacjent planuje podróż do regionu, w którym występuje WZW A. Wyjazd zaplanowano za trzy tygodnie.",
    task:"Kiedy według ChPL najlepiej wykonać szczepienie pierwotne Havrix Adult?",
    options:[
      {label:"Co najmniej 2 tygodnie, a najlepiej 4 tygodnie przed spodziewaną ekspozycją.",feedback:"Prawidłowo. Trzy tygodnie spełniają minimum z ChPL, choć optymalnie zalecane są cztery."},
      {label:"Wyłącznie w dniu wyjazdu.",feedback:"ChPL zaleca podanie z wyprzedzeniem, aby uzyskać optymalny poziom przeciwciał."},
      {label:"Co najmniej 6 miesięcy przed wyjazdem.",feedback:"ChPL nie wymaga tak długiego wyprzedzenia dla dawki pierwotnej."}
    ], correctOption:0,
    explanation:"Aby uzyskać optymalny poziom przeciwciał, szczepienie pierwotne Havrix Adult należy wykonać co najmniej 2, a najlepiej 4 tygodnie przed spodziewaną ekspozycją na wirusa WZW A. Źródło: ChPL Havrix, pkt 4.2.",
    takeaway:"Przed ekspozycją: minimum 2 tygodnie, optymalnie 4 tygodnie.",
    boundary:"Szczepienie tuż przed podróżą nie daje gwarancji ochrony. Nie jest to profilaktyka poekspozycyjna."
  },
  {
    id:"chpl-havrix-mild-infection", title:"Havrix — łagodna infekcja", competency:"ChPL · środki ostrożności", estimatedMinutes:2,
    brief:"Pacjent zgłasza lekki katar, nie ma gorączki i czuje się dobrze. Ma zaplanowane szczepienie Havrix Adult.",
    task:"Jakie rozróżnienie zawiera ChPL?",
    options:[
      {label:"Łagodne przeziębienie nie powinno przesuwać szczepienia; ostrą, ciężką chorobę z gorączką należy odroczyć.",feedback:"Prawidłowo. ChPL wyraźnie rozróżnia łagodne zakażenie i ciężką chorobę gorączkową."},
      {label:"Każda infekcja jest przeciwwskazaniem do podania Havrix.",feedback:"ChPL wskazuje, że łagodne zakażenie, takie jak przeziębienie, nie powinno prowadzić do przesunięcia terminu."},
      {label:"Gorączka i ciężka choroba nie mają znaczenia dla terminu szczepienia.",feedback:"ChPL zaleca odroczenie w przypadku ostrej, ciężkiej choroby przebiegającej z gorączką."}
    ], correctOption:0,
    explanation:"Podanie Havrix należy odroczyć u osób z ostrą, ciężką chorobą przebiegającą z gorączką. Łagodne zakażenie, takie jak przeziębienie, nie powinno prowadzić do przesunięcia terminu szczepienia. Źródło: ChPL Havrix, pkt 4.4.",
    takeaway:"Łagodny katar to nie to samo co ostra, ciężka choroba gorączkowa.",
    boundary:"Ocena kliniczna pacjenta nadal jest konieczna; pytanie odzwierciedla wyłącznie zapis ChPL."
  },
  {
    id:"chpl-twinrix-adult-indication", title:"Twinrix Adult — dla kogo?", competency:"ChPL · Twinrix Adult", estimatedMinutes:2,
    brief:"Pacjent w wieku 16 lat chce rozpocząć szczepienie preparatem Twinrix Adult. Nie był wcześniej uodporniony przeciw WZW A ani WZW B.",
    task:"Jak określono wskazanie w ChPL?",
    options:[
      {label:"Dla wcześniej nieuodpornionych osób od ukończenia 16 lat, narażonych na WZW A i WZW B.",feedback:"Prawidłowo. To dokładny zakres wieku i wskazania Twinrix Adult."},
      {label:"Wyłącznie dla osób od 18 lat, które przebyły WZW A.",feedback:"ChPL wskazuje osoby od 16 lat, wcześniej nieuodpornione i narażone na oba zakażenia."},
      {label:"Dla wszystkich dzieci od ukończenia 1. roku życia.",feedback:"To nie jest wskazanie dla postaci Twinrix Adult."}
    ], correctOption:0,
    explanation:"Twinrix Adult jest przeznaczony do uodparniania wcześniej nieuodpornionych dorosłych i młodzieży od ukończenia 16. roku życia, narażonych na zakażenie wirusami WZW A i WZW B. Źródło: ChPL Twinrix Adult, pkt 4.1.",
    takeaway:"Twinrix Adult: wcześniej nieuodpornieni, od 16 lat, ryzyko WZW A i B.",
    boundary:"Nie utożsamiaj Twinrix Adult z postacią pediatryczną. Ustal wcześniejsze szczepienia i status uodpornienia."
  },
  {
    id:"chpl-twinrix-standard-schedule", title:"Twinrix Adult — schemat standardowy", competency:"ChPL · schemat szczepienia", estimatedMinutes:2,
    brief:"Dorosły rozpoczyna szczepienie Twinrix Adult bez potrzeby przyspieszonego uodpornienia.",
    task:"Jaki standardowy schemat podstawowy podaje ChPL?",
    options:[
      {label:"Trzy dawki: 0, 1 i 6 miesięcy.",feedback:"Prawidłowo. Druga dawka po miesiącu, trzecia po sześciu miesiącach od pierwszej."},
      {label:"Dwie dawki: 0 i 6 miesięcy.",feedback:"To nie jest standardowy schemat podstawowy Twinrix Adult."},
      {label:"Trzy dawki: 0, 7 i 21 dni, bez dawki późniejszej.",feedback:"To wyjątkowy schemat przyspieszony; zaleca się po nim czwartą dawkę po 12 miesiącach."}
    ], correctOption:0,
    explanation:"Standardowy schemat Twinrix Adult składa się z trzech dawek: pierwsza w dowolnym terminie, druga po miesiącu, trzecia po 6 miesiącach od pierwszej. Źródło: ChPL Twinrix Adult, pkt 4.2.",
    takeaway:"Twinrix Adult standardowo: 0–1–6 miesięcy.",
    boundary:"Rozpoczęty cykl szczepienia podstawowego powinien być dokończony przy użyciu tej samej szczepionki."
  },
  {
    id:"chpl-twinrix-accelerated", title:"Twinrix Adult — schemat przyspieszony", competency:"ChPL · schemat wyjątkowy", estimatedMinutes:2,
    brief:"Dorosły wyjeżdża za granicę i nie ma możliwości zastosowania standardowego schematu Twinrix Adult 0–1–6 miesięcy. Potrzebuje szybszego szczepienia podstawowego.",
    task:"Jaki wyjątkowy schemat dopuszcza ChPL?",
    options:[
      {label:"Dawki w dniach 0, 7 i 21 oraz zalecana czwarta dawka po 12 miesiącach od pierwszej.",feedback:"Prawidłowo. Schemat jest wyjątkowy i obejmuje późniejszą czwartą dawkę."},
      {label:"Dawki w dniach 0, 7 i 21; cykl jest zawsze zakończony po trzeciej dawce.",feedback:"ChPL zaleca czwartą dawkę po 12 miesiącach od pierwszej."},
      {label:"Dawki w miesiącach 0, 1 i 2; bez dawki uzupełniającej.",feedback:"To nie jest przyspieszony schemat opisany w ChPL Twinrix Adult."}
    ], correctOption:0,
    explanation:"W wyjątkowych przypadkach u dorosłych, np. przed podróżą, można zastosować trzy dawki w dniach 0, 7 i 21. W takim przypadku zaleca się czwartą dawkę po 12 miesiącach od podania pierwszej. Źródło: ChPL Twinrix Adult, pkt 4.2.",
    takeaway:"Twinrix przyspieszony: 0–7–21 dni + dawka po 12 miesiącach.",
    boundary:"To schemat wyjątkowy dla dorosłych, gdy nie można zastosować 0–1–6 miesięcy."
  },
  {
    id:"chpl-twinrix-postexposure", title:"Twinrix Adult — po zakłuciu igłą", competency:"ChPL · profilaktyka poekspozycyjna", estimatedMinutes:2,
    brief:"Pracownik ochrony zdrowia zgłasza zakłucie igłą i pyta, czy może rozpocząć Twinrix Adult jako profilaktykę poekspozycyjną przeciw WZW A i B.",
    task:"Co mówi ChPL o takim zastosowaniu?",
    options:[
      {label:"Nie zaleca się stosowania Twinrix Adult w ramach profilaktyki poekspozycyjnej, np. po zakłuciu igłą.",feedback:"Prawidłowo. ChPL wprost nie zaleca takiego zastosowania."},
      {label:"Twinrix Adult jest preferowaną i wystarczającą profilaktyką po każdym zakłuciu.",feedback:"ChPL nie zaleca Twinrix Adult do profilaktyki poekspozycyjnej."},
      {label:"Twinrix Adult można zastosować wyłącznie po ekspozycji na WZW A.",feedback:"ChPL nie określa takiego wyjątku."}
    ], correctOption:0,
    explanation:"ChPL Twinrix Adult stwierdza, że nie zaleca się podawania szczepionki w ramach profilaktyki poekspozycyjnej, np. po zakłuciu igłą. Źródło: ChPL Twinrix Adult, pkt 4.4.",
    takeaway:"Twinrix Adult nie jest zalecany jako PEP po zakłuciu igłą.",
    boundary:"Ekspozycja zawodowa wymaga pilnej oceny i postępowania zgodnego z właściwym protokołem; nie opóźniaj konsultacji."
  },
  {
    id:"chpl-varilrix-adult-doses", title:"Varilrix — schemat u dorosłego", competency:"ChPL · Varilrix", estimatedMinutes:2,
    brief:"Dorosły bez udokumentowanego szczepienia przeciw ospie wietrznej rozważa szczepienie preparatem Varilrix.",
    task:"Jaki schemat dla młodzieży i dorosłych opisuje ChPL?",
    options:[
      {label:"Jedna dawka 0,5 ml wystarcza każdemu dorosłemu.",feedback:"Dla optymalnej ochrony ChPL opisuje schemat dwudawkowy."},
      {label:"Dwie dawki; drugą podaje się po co najmniej 6 tygodniach, a odstęp nigdy nie może być krótszy niż 4 tygodnie.",feedback:"Prawidłowo. ChPL zaleca co najmniej 6 tygodni, ustanawiając 4 tygodnie jako bezwzględne minimum."},
      {label:"Dwie dawki w odstępie dokładnie 7 dni.",feedback:"To odstęp krótszy niż minimalne 4 tygodnie określone w ChPL."}
    ], correctOption:1,
    explanation:"Dzieci od 12. miesiąca życia, młodzież i dorośli powinni otrzymać dwie dawki Varilrix. Drugą dawkę należy podać po co najmniej 6 tygodniach; w żadnym wypadku odstęp nie powinien być krótszy niż 4 tygodnie. Źródło: ChPL Varilrix, pkt 4.2.",
    takeaway:"Varilrix: 2 dawki; zalecane minimum 6 tygodni, nigdy poniżej 4 tygodni.",
    boundary:"Schematy powinny być zgodne z oficjalnymi zaleceniami. Nie skracaj odstępu poniżej minimum z ChPL.",
    sources:[{label:"ChPL Varilrix, pkt 4.2 (GSK, wersja 20.08.2026)",url:"https://pl.gsk.com/media/3lfjnyrp/varilrix-chpl-ii-1757-one-pfs-20_08_2026.pdf"}]
  },
  {
    id:"chpl-varilrix-pregnancy", title:"Varilrix — ciąża", competency:"ChPL · przeciwwskazania", estimatedMinutes:2,
    brief:"Pacjentka zgłasza, że jest w ciąży i pyta o szczepienie Varilrix przeciw ospie wietrznej.",
    task:"Jakie stanowisko zawiera ChPL?",
    options:[
      {label:"Szczepienie jest zalecane w każdym trymestrze.",feedback:"ChPL wymienia ciążę jako przeciwwskazanie do podania Varilrix."},
      {label:"Szczepienie jest dopuszczalne, jeśli podano połowę dawki.",feedback:"ChPL nie przewiduje zmniejszonej dawki w ciąży."},
      {label:"Ciąża jest przeciwwskazaniem; należy również unikać zajścia w ciążę przez miesiąc po szczepieniu.",feedback:"Prawidłowo. To żywa szczepionka, a ChPL wymienia ciążę jako przeciwwskazanie."}
    ], correctOption:2,
    explanation:"Ciąża jest przeciwwskazaniem do podania Varilrix. Ponadto należy unikać zajścia w ciążę przez miesiąc po zaszczepieniu. Źródło: ChPL Varilrix, pkt 4.3 i 4.6.",
    takeaway:"Varilrix: nie podawać w ciąży; unikać ciąży przez miesiąc po szczepieniu.",
    boundary:"To produktowa informacja ChPL. W razie ciąży lub jej planowania potrzebna jest indywidualna ocena i postępowanie zgodne z zaleceniami.",
    sources:[{label:"ChPL Varilrix, pkt 4.3 i 4.6 (GSK, wersja 20.08.2026)",url:"https://pl.gsk.com/media/3lfjnyrp/varilrix-chpl-ii-1757-one-pfs-20_08_2026.pdf"}]
  },
  {
    id:"chpl-varilrix-immunodeficiency", title:"Varilrix — ciężki niedobór odporności", competency:"ChPL · przeciwwskazania", estimatedMinutes:2,
    brief:"Pacjent otrzymuje obecnie ogólnoustrojowe leczenie immunosupresyjne i pyta o szczepienie żywą szczepionką Varilrix.",
    task:"Który zapis ChPL ma tu kluczowe znaczenie?",
    options:[
      {label:"Varilrix jest szczepionką inaktywowaną, więc można go podawać bez względu na immunosupresję.",feedback:"Varilrix zawiera żywy, atenuowany wirus ospy wietrznej."},
      {label:"Wystarczy podać połowę dawki i nie ma potrzeby dalszej oceny.",feedback:"ChPL nie przewiduje takiego rozwiązania."},
      {label:"Ciężki niedobór odporności oraz trwające lub niedawne leczenie ogólnoustrojowe o działaniu immunosupresyjnym, w tym duże dawki kortykosteroidów, mogą stanowić przeciwwskazanie.",feedback:"Prawidłowo. ChPL wymienia te sytuacje, ale rozróżnia je od stosowania miejscowych lub małych dawek kortykosteroidów."}
    ], correctOption:2,
    explanation:"Varilrix jest żywą szczepionką. ChPL wymienia ciężki humoralny lub komórkowy niedobór odporności oraz trwające lub niedawne leczenie immunosupresyjne, w tym duże dawki kortykosteroidów. Jednocześnie wskazuje, że leczenie miejscowe lub małe dawki pozajelitowe kortykosteroidów (np. w profilaktyce astmy lub terapii zastępczej) nie stanowią same w sobie przeciwwskazania. Źródło: ChPL Varilrix, pkt 4.3.",
    takeaway:"Varilrix jest żywy — ciężki niedobór odporności i określone terapie immunosupresyjne mogą stanowić przeciwwskazanie; nie każda ekspozycja na kortykosteroidy oznacza to samo.",
    boundary:"Nie oceniaj samodzielnie stopnia immunosupresji na podstawie samej nazwy leku. Zweryfikuj rodzaj, dawkę i czas terapii; przy wątpliwościach potrzebna jest konsultacja.",
    sources:[{label:"ChPL Varilrix, pkt 4.3 (GSK, wersja 20.08.2026)",url:"https://pl.gsk.com/media/3lfjnyrp/varilrix-chpl-ii-1757-one-pfs-20_08_2026.pdf"}]
  },
  {
    id:"chpl-varilrix-postexposure", title:"Varilrix — po kontakcie z ospą", competency:"ChPL · profilaktyka poekspozycyjna", estimatedMinutes:2,
    brief:"Zdrowa, podatna na ospę wietrzną osoba dorosła zgłasza kontakt z osobą chorą. Kontakt miał miejsce dwa dni temu.",
    task:"Jakie okno czasowe profilaktyki poekspozycyjnej wymienia ChPL Varilrix?",
    options:[
      {label:"Do 72 godzin od kontaktu.",feedback:"Prawidłowo. ChPL wskazuje profilaktykę poekspozycyjną u zdrowych, podatnych osób w ciągu 72 godzin."},
      {label:"Wyłącznie do 12 godzin od kontaktu.",feedback:"ChPL wskazuje okno do 72 godzin."},
      {label:"Do 14 dni od kontaktu, bez względu na stan odporności.",feedback:"Takiego okna ChPL Varilrix nie podaje."}
    ], correctOption:0,
    explanation:"ChPL wskazuje zastosowanie Varilrix w ramach profilaktyki poekspozycyjnej u zdrowych, podatnych na ospę wietrzną osób, jeśli szczepienie zostanie zastosowane w ciągu 72 godzin od kontaktu. ChPL zaznacza jednak, że odporność uzyskana po szczepieniu w tym oknie może być ograniczona. Źródło: ChPL Varilrix, pkt 4.1 i 4.4.",
    takeaway:"Varilrix: ChPL wymienia okno do 72 godzin po kontakcie.",
    boundary:"Nie oznacza to, że każda osoba po ekspozycji kwalifikuje się do szczepienia ani że ochrona będzie pełna. Uwzględnij przeciwwskazania, status odporności i oficjalne zalecenia.",
    sources:[{label:"ChPL Varilrix, pkt 4.1 i 4.4 (GSK, wersja 20.08.2026)",url:"https://pl.gsk.com/media/3lfjnyrp/varilrix-chpl-ii-1757-one-pfs-20_08_2026.pdf"}]
  }
];
