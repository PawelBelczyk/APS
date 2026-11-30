# Audyt kliniczny APS — ChPL szczepionek

**Data przeglądu:** 2026-11-30  
**Gałąź:** `audit/fix-vaccination-history-sync`  
**Status dokumentu:** audyt wstępny; nie stanowi walidacji klinicznej ani zgody na użycie aplikacji w opiece nad pacjentem.

## Zasady audytu

1. Źródłem podstawowym dla konkretnego produktu jest aktualna polska Charakterystyka Produktu Leczniczego (ChPL), w szczególności punkty 4.1–4.6, 4.8, 6.1 i — gdy istotne — punkt 2.
2. Zalecenia NIZP PZH, GIS, PSO i towarzystw naukowych są rejestrowane oddzielnie od ChPL. Nie wolno przedstawiać zalecenia eksperckiego jako treści ChPL.
3. Nie przenosimy przeciwwskazań, schematów ani odstępów między produktami tej samej grupy.
4. Brak danych, nieznany produkt lub nierozstrzygnięta rozbieżność oznaczają w APS konieczność weryfikacji przez farmaceutę/lekarza — nie automatyczną zgodę na szczepienie.
5. Każdy wpis wymaga ponownego sprawdzenia po aktualizacji ChPL lub zaleceń.

## Rejestr źródeł nadrzędnych

| Źródło | Zakres | Data / uwagi |
|---|---|---|
| [NIZP PZH — Lista szczepionek i ChPL do pobrania](https://szczepienia.pzh.gov.pl/dla-lekarzy/lista-szczepionek-oraz-chpl-do-pobrania-2/) | Oficjalny katalog nazw handlowych; link przy nazwie prowadzi do aktualnej ChPL | Strona wskazuje aktualizację 24.11.2026 |
| [NIZP PZH — Program Szczepień Ochronnych 2026](https://szczepienia.pzh.gov.pl/kalendarz-szczepien-2026/) | Zalecenia i organizacja szczepień w Polsce | Aktualizacja strony 27.11.2026 |
| [NIZP PZH — informacje o składzie szczepionek](https://szczepienia.pzh.gov.pl/faq/gdzie-mozna-znalezc-aktualne-informacje-dotyczace-skladu-szczepionek-w-tym-wszystkich-substancji-pomocniczych-rowniez-tych-wystepujacych-w-sladowych-ilosciach/) | Interpretacja punktów ChPL dotyczących substancji pomocniczych i pozostałości procesu produkcji | Punkt 6.1 oraz 4.3 / punkt 2 |

## Ustalenia potwierdzone w pierwszym etapie

### 1. Grypa — Influvac, Vaxigrip, Efluelda (sezon 2026/2027)

**Zweryfikowane obszary:** wskazanie wiekowe i przeciwwskazania związane z nadwrażliwością / pozostałościami procesu produkcji.

- Efluelda 2026/2027 jest preparatem wysokodawkowym wskazanym dla dorosłych od 60. roku życia.
- ChPL Efluelda wymienia nadwrażliwość na substancje czynne, składniki pomocnicze lub śladowe pozostałości, w tym białka jaja kurzego / albuminę jaja i formaldehyd.
- ChPL Influvac wymienia m.in. pozostałości jaja kurzego, formaldehyd, bromek trimetylocetyloamoniowy, polisorbat 80 i gentamycynę.
- ChPL Vaxigrip wymienia m.in. pozostałości jaja kurzego, neomycynę, formaldehyd i octoxynol-9.
- Zalecenia eksperckie NIZP PZH / Forum Wakcynologów dotyczące alergii na białko jaja mogą być szersze niż literalny zapis przeciwwskazań w ChPL. Tych dwóch poziomów informacji nie należy scalać w jedną regułę.

**Wykryta rozbieżność w APS:** reguła `flu-egg-allergy` w `src/data/qualification/algorithms/influenza.ts` kieruje każdą alergię na białko jaja bezpośrednio do `proceed_to_full_assessment`, bez rozróżnienia produktu, rodzaju/nasilenia reakcji i bez jawnego odnotowania rozbieżności z ChPL.

**Rekomendacja:** nie zmieniać tej reguły na automatyczne `do_not_vaccinate` — byłoby to nadmiernym uproszczeniem zaleceń eksperckich. Najpierw należy rozszerzyć model wywiadu o dokładny produkt oraz charakter wcześniejszej reakcji i wymusić `medical_review` / ręczną weryfikację, gdy alergia jest zgłoszona, a produkt i dokumentacja nie zostały jednoznacznie ocenione. Do czasu takiej zmiany reguła wymaga oznaczenia jako nierozstrzygnięta klinicznie.

### 2. KZM — FSME-IMMUN 0,5 ml i Encepur Adults

**Zweryfikowane obszary:** punkty 4.3–4.4 ChPL oraz rozróżnienie produktu.

- Encepur Adults: ChPL wymienia pozostałości albuminy jaja kurzego i wskazuje alergię na białka jaja / kurze wśród sytuacji przeciwwskazanych lub niewskazanych do stosowania zgodnie z literalnym brzmieniem ChPL.
- FSME-IMMUN 0,5 ml: ChPL rozróżnia ciężką nadwrażliwość na białka jaja / kurze od łagodniejszego uczulenia. Ciężka reakcja może stanowić przeciwwskazanie; przy łagodniejszym uczuleniu ChPL przewiduje środki ostrożności i gotowość do natychmiastowego leczenia reakcji alergicznej.
- Zasady dotyczące ostrej choroby i terminu wznowienia szczepienia również nie są identyczne dla obu produktów.
- Schematy dawkowania i dawek przypominających muszą pozostać przypisane do konkretnego preparatu.

**Ocena APS:** algorytm KZM już rozdziela FSME-IMMUN i Encepur oraz zawiera osobne pytania i reguły dotyczące alergii na jajo. To dobry kierunek architektoniczny. W dalszym audycie trzeba sprawdzić pełną zgodność każdego odstępu, schematu przyspieszonego, dawki przypominającej i wyjątku z aktualną ChPL danego produktu.

### 3. Krztusiec — Adacel i Boostrix

**Zweryfikowane obszary:** punkty 4.3–4.4 oraz wskazania / ciąża.

- Obie ChPL wymieniają encefalopatię o nieznanej etiologii w ciągu 7 dni po wcześniejszej szczepionce zawierającej antygeny krztuśca jako przeciwwskazanie.
- Obie wymagają odroczenia szczepienia w przypadku ostrej ciężkiej choroby gorączkowej; łagodna infekcja nie jest automatycznie przeciwwskazaniem.
- ChPL zawierają dodatkowe zapisy dotyczące wcześniejszych reakcji i składników. Nie należy zakładać, że Adacel i Boostrix mają identyczne brzmienie wszystkich ostrzeżeń.
- Szczepionki Tdap i Tdap-IPV należy rozróżniać jako konkretne produkty.

**Ocena APS:** pytania o encefalopatię, wcześniejsze dawki i potwierdzenie konkretnego preparatu są obecne. Do dalszej weryfikacji pozostają m.in. wszystkie różnice między Adacel / Boostrix i ich wariantami Polio, zapisy o zaburzeniach neurologicznych, trombocytopenii, wcześniejszych reakcjach oraz dawkowanie w ciąży.

### Uzupełnienie implementacyjne — alergia na białko jaja w algorytmie grypy

- Zalecenia NIZP PZH na sezon 2026/2027 stwierdzają, że sama alergia na białko jaja, niezależnie od stopnia nasilenia, nie jest przeciwwskazaniem do szczepienia przeciw grypie.
- Jednocześnie katalog sezonowy wymienia różne śladowe pozostałości w konkretnych preparatach: Vaxigrip (m.in. albumina jaja, neomycyna, formaldehyd, octoxynol-9), Influvac (m.in. albumina/białka jaja, formaldehyd, CTAB, polisorbat 80 lub gentamycyna), Efluelda (skład i przeciwwskazania zgodnie z jej własną ChPL).
- Dotychczasowy algorytm używał wspólnego identyfikatora rodziny produktów i nie zapisywał dokładnego preparatu ani charakteru reakcji. Automatyczne przejście dalej na podstawie samego faktu alergii nie zapewniało kontroli produktu i pozostałych składników.
- Zmieniono wynik przesiewu na `medical_review` — nie na `do_not_vaccinate`. Jest to zabezpieczenie wynikające z braku identyfikacji preparatu w tym module, a nie stwierdzenie, że alergia na jajo sama w sobie wyklucza szczepienie.
- Docelowa poprawka: przechowywać dokładny produkt sezonowy i charakter reakcji alergicznej, a następnie mapować ostrzeżenia do właściwej ChPL.

Źródła: NIZP PZH — [zasady profilaktyki grypy 2026/2027](https://szczepienia.pzh.gov.pl/podstawowe-zasady-profilaktyki-grypy-za-pomocna-szczepien-w-sezonie-2026-2027/); [informacje o szczepionkach w sezonie 2026/2027](https://szczepienia.pzh.gov.pl/szczepionki/grypa/?strona=9); aktualne ChPL z katalogu NIZP PZH.

### Uzupełnienie — KZM / Encepur Adults: odroczenie po ostrej chorobie

- ChPL Encepur Adults, pkt 4.3: nie podawać w ostrej fazie choroby wymagającej leczenia ani przez co najmniej 2 tygodnie po wyleczeniu.
- ChPL FSME-IMMUN 0,5 ml, pkt 4.3: szczepienie należy przełożyć w przypadku umiarkowanej lub ostrej choroby, z gorączką lub bez; nie przenosić automatycznie 14-dniowego okresu z Encepur.
- Dodano pytanie kontrolne o zakończenie leczenia ostrej choroby w ostatnich 14 dniach i odrębną regułę odroczenia dla Encepur Adults.
- Źródła: Encepur Adults ChPL pkt 4.3 (https://rejestrymedyczne.ezdrowie.gov.pl/api/rpl/medicinal-products/19267/characteristic); FSME-IMMUN 0,5 ml ChPL pkt 4.3 (https://rejestrymedyczne.ezdrowie.gov.pl/api/rpl/medicinal-products/16072/characteristic).

### Uzupełnienie — Adacel vs Boostrix: odrębne przeciwwskazania po wcześniejszych szczepieniach

- Adacel ChPL 11/2025, pkt 4.3: encefalopatia o nieznanej etiologii w ciągu 7 dni po szczepionce zawierającej antygeny krztuśca wyklucza podanie Adacel. Pkt 4.4 dodatkowo wymaga ostrożnego rozważenia przy poważnych/ciężkich reakcjach w ciągu 48 godzin oraz oceny korzyści i ryzyka przy GBS w ciągu 6 tygodni po toksoidzie tężcowym.
- Boostrix ChPL, pkt 4.3: przy encefalopatii po szczepionce krztuścowej należy zrezygnować ze szczepień przeciw krztuścowi, ale kontynuować cykl szczepień przeciw błonicy i tężcowi preparatami bez komponenty krztuścowej.
- Boostrix ChPL, pkt 4.3: dodatkowo przeciwwskazuje Boostrix u osób z przejściową trombocytopenią lub powikłaniami neurologicznymi po wcześniejszych szczepieniach przeciw błonicy i/lub tężcowi.
- Wspólny algorytm został rozdzielony na poziomie produktu: wyjaśnienie encefalopatii jest teraz właściwe dla wybranego preparatu; pytanie i reguła o udokumentowanej przejściowej małopłytkowości/powikłaniu neurologicznym po D/T występują wyłącznie w ścieżce Boostrix.
- Reguła Boostrix dotyczy zdarzenia po wcześniejszym szczepieniu, nie samej aktualnej małopłytkowości lub nieswoistych objawów. Wynik blokuje konkretny produkt, a nie samodzielnie rozstrzyga całą dalszą profilaktykę.
- Źródła: Adacel ChPL, wersja 11/2025, pkt 4.3–4.4 (https://www.sanofi.com/assets/countries/poland/docs/products/szczepionki/ADACEL_ChPL_-WS-1745-_11.2025.pdf); Boostrix ChPL, pkt 4.3–4.4 (https://rejestrymedyczne.ezdrowie.gov.pl/api/rpl/medicinal-products/21134/characteristic).

### Uzupełnienie — KZM / Encepur Adults: alergia na białko jaja

- Polska ChPL Encepur Adults, pkt 4.3, wymienia nadwrażliwość na składniki produktu, w tym pozostałości albuminy jaja kurzego, jako przeciwwskazanie.
- Jednocześnie pkt 4.4 precyzuje, że u osób uznanych za uczulone na białka kurze wyłącznie na podstawie ankiety lub dodatniego testu skórnego na ogół nie stwierdza się zwiększonego ryzyka.
- Poprzedni algorytm traktował każdą deklarację alergii jako bezwzględne przeciwwskazanie. To nadmierne uproszczenie i konflikt między samym wpisem z wywiadu a klinicznym potwierdzeniem nadwrażliwości.
- Zmieniono ścieżkę: zgłoszona alergia → `medical_review`; klinicznie potwierdzona nadwrażliwość → `do_not_vaccinate` dla Encepur. Sam wynik testu lub historyczny wpis nie jest automatycznie utożsamiany z potwierdzoną alergią.
- Źródło: polska ChPL Encepur Adults, pkt 2, 4.3–4.4, dostępna w Rejestrze Produktów Leczniczych: https://rejestrymedyczne.ezdrowie.gov.pl/api/rpl/medicinal-products/19267/characteristic
- Zastrzeżenie: granicę między wywiadem, wynikiem testu i potwierdzoną alergią musi ocenić klinicysta; ta zmiana nie jest samodzielnym protokołem diagnostyki alergologicznej.

## Zakres do dalszej weryfikacji

| Moduł APS | Produkty / dokumenty do sprawdzenia | Priorytet |
|---|---|---|
| Grypa | Influvac, Vaxigrip, Efluelda — sezon 2026/2027 | Krytyczny: rozbieżność alergia na jajo |
| KZM | FSME-IMMUN 0,5 ml, Encepur Adults | Wysoki: alergie, schematy i dawki przypominające |
| Krztusiec | Adacel, Boostrix oraz warianty Polio | Wysoki: produktowe różnice przeciwwskazań |
| Pneumokoki | Prevenar 20, Pneumovax 23 i produkty objęte algorytmem | Wysoki: historia dawek i odstępy |
| HPV | Gardasil 9, Cervarix | Wysoki: schematy zależne od wieku i kontynuacja produktu |
| RSV | Abrysvo, Arexvy | Wysoki: różne wskazania, ciąża, wiek i odstępy |
| COVID-19 | Spikevax XFG 2026/2027 | Wysoki: sezonowa wersja, dawkowanie i przeciwwskazania |
| Półpasiec | Shingrix | Średni/wysoki: wskazania, odstępy, ciąża i immunosupresja |
| Żywe szczepionki | Priorix, M-M-RVAXPRO | Wysoki: ciąża, immunosupresja, produkty krwiopochodne |

## Wymagany format kolejnych wpisów

Każda szczepionka powinna otrzymać osobny rekord obejmujący: nazwę handlową i wariant, datę/wersję ChPL, źródło, punkt ChPL, treść istotną dla kwalifikacji, identyfikatory pytań i reguł APS, status weryfikacji oraz datę kolejnego przeglądu.

**Status końcowy:** audyt rozpoczęty. Nie oznaczać żadnego algorytmu jako „zweryfikowany klinicznie” na podstawie samego przejścia testów automatycznych. APS pozostaje symulatorem szkoleniowym; nie jest integracją z P1 ani narzędziem do samodzielnego podejmowania decyzji klinicznych.


---

## Drugi etap — audyt produktowy: pneumokoki, HPV i RSV

**Data przeglądu:** 2026-11-30  
**Zakres:** porównanie zapisów algorytmów z dostępnymi ChPL poszczególnych produktów.  
**Status:** przegląd źródłowy w toku; poniższe ustalenia nie są niezależną walidacją kliniczną.

### A. Pneumokoki

#### Prevenar 20 (PCV20)

**Źródło:** [ChPL Prevenar 20 — Pfizer, polska wersja](https://webfiles.pfizer.com/chpl-Prevenar20)  
**Punkty przejrzane:** 2, 4.1–4.6, w szczególności 4.1, 4.2, 4.3, 4.4 i 4.6.  
**Ustalenia źródłowe:**
- Punkt 4.1 obejmuje czynne uodparnianie osób dorosłych od ukończenia 18 lat przeciw chorobie inwazyjnej i zapaleniu płuc wywołanym przez pneumokoki.
- Punkt 4.2: u dorosłych od 18 lat przewidziana jest pojedyncza dawka 0,5 ml. Nie ustalono konieczności ponownego szczepienia kolejną dawką Prevenar 20; brak danych dotyczących kolejnego szczepienia innymi szczepionkami pneumokokowymi lub dawką przypominającą.
- Punkt 4.3: przeciwwskazanie obejmuje nadwrażliwość na substancje czynne, substancje pomocnicze lub toksoid błoniczy.
- Punkt 4.6: brak danych klinicznych w ciąży; podanie rozważa się wyłącznie, gdy potencjalne korzyści przewyższają potencjalne ryzyko.
- Punkt 4.5 wymaga odrębnej kontroli interakcji i jednoczesnego podawania; nie należy automatycznie zakładać możliwości współpodania z dowolną szczepionką.

**Rozbieżność architektoniczna w APS:** `pneumococci-adults` ma obecnie `productId: pneumococci-adult-product-family` i opisuje łącznie PCV20 / PCV21 / PCV13 / PPSV23. To nie spełnia standardu audytu produktowego. Reguły dla PCV20 nie mogą być automatycznie przypisywane PCV21, PCV13 ani PPSV23.

**Wymagana zmiana:** rozdzielić identyfikację produktu i jego źródła. Jeżeli wspólny wywiad pozostaje, wynik musi zależeć od jawnie wybranego preparatu; bez ustalonego produktu silnik ma zwracać weryfikację, a nie interpretować wspólne reguły jako właściwe dla wszystkich preparatów.

#### Pneumovax 23 (PPSV23)

**Źródło:** [Rejestr Produktów Leczniczych — oficjalna ChPL Pneumovax 23](https://rejestrymedyczne.ezdrowie.gov.pl/api/rpl/medicinal-products/21888/characteristic)  
**Punkty przejrzane:** 4.1–4.6 i 6.1.  
**Ustalenia źródłowe:**
- Punkt 4.1: wskazanie do czynnego uodparniania przeciw zakażeniom pneumokokowym u dzieci od 2 lat, młodzieży i dorosłych; wymieniono konkretne grupy ryzyka i osoby powyżej 50 lat.
- Punkt 4.2: pojedyncza dawka 0,5 ml domięśniowo lub podskórnie. Powtórne szczepienie w odstępie krótszym niż 3 lata nie jest zalecane ze względu na ryzyko działań niepożądanych; ponowne szczepienie opisano w określonych sytuacjach i grupach.
- Punkty 4.2 i 4.4: po chemioterapii/radioterapii odpowiedź może być osłabiona; ChPL opisuje odroczenie szczepienia co najmniej 3 miesiące po zakończeniu leczenia immunosupresyjnego, z możliwością dłuższego odstępu po intensywnej/przedłużonej terapii.
- Punkt 4.3: nadwrażliwość na substancję czynną lub składnik pomocniczy.
- Punkt 4.4: odroczenie w przypadku znaczącej choroby przebiegającej z gorączką, innej istniejącej infekcji lub sytuacji, w której odpowiedź układowa mogłaby wiązać się z istotnym ryzykiem.
- Punkt 4.6: w ciąży podanie wyłącznie, gdy jest konieczne i korzyść uzasadnia potencjalne ryzyko dla płodu.

**Ważne rozróżnienie:** odstęp co najmniej 12 miesięcy stosowany w niektórych sekwencjach PCV/PPSV jest elementem określonych zaleceń krajowych/eksperckich, a nie uniwersalną regułą ChPL Pneumovax 23. Nie wolno mylić go z zapisem ChPL o niezalecaniu ponownej dawki PPSV23 przed upływem 3 lat.

**Wymagana zmiana:** historia PPSV23 musi być rozpatrywana osobno od historii PCV. Reguła dotycząca powtórzenia PPSV23 i reguła sekwencji PPSV23 → PCV muszą mieć różne identyfikatory, źródła i testy.

### B. HPV

#### Cervarix

**Źródło:** [Ministerstwo Zdrowia — ChPL Cervarix, oficjalny plik PDF](https://www.gov.pl/attachment/e090d3b6-df5a-4e75-8f6c-30013680f2df)  
**Punkty przejrzane:** 4.1–4.6, w szczególności 4.1–4.4 i 4.6.  
**Ustalenia źródłowe:**
- Punkt 4.1: profilaktyka zmian przednowotworowych narządów płciowych i odbytu oraz raka szyjki macicy i odbytu związanych z określonymi onkogennymi typami HPV; stosowanie od ukończenia 9 lat.
- Punkt 4.2: schemat zależy od wieku w chwili pierwszej dawki. W wieku 9–14 lat włącznie: 2 dawki w odstępie 5–13 miesięcy; jeśli druga dawka została podana przed upływem 5 miesięcy, konieczna jest trzecia. Od 15 lat: 3 dawki w schemacie 0, 1 i 6 miesięcy. Zaleca się dokończenie cyklu produktem Cervarix.
- Punkt 4.3: nadwrażliwość na substancję czynną lub składniki pomocnicze.
- Punkt 4.4: należy zapewnić możliwość leczenia reakcji anafilaktycznej; omdlenie może wystąpić szczególnie u młodzieży.
- Punkt 4.6: w razie ciąży zaleca się odroczenie lub przerwanie cyklu do czasu rozwiązania ciąży.

#### Gardasil 9

**Źródła:** [EMA — polska ChPL Gardasil 9](https://www.ema.europa.eu/pl/documents/product-information/gardasil-9-epar-product-information_pl.pdf); [Ministerstwo Zdrowia — materiały i ChPL HPV](https://www.gov.pl/web/zdrowie/o-szczepionce).  
**Wersja odczytana:** 08.09.2026 (oznaczenie wersji EMA w dostępnym odczycie ChPL).  
**Punkty przejrzane:** 4.1–4.6, 6.1.  
**Ustalenia źródłowe:**
- Punkt 4.1: czynne uodparnianie od 9 lat przeciw chorobom związanym z typami HPV objętymi szczepionką, w tym zmianom przednowotworowym/rakom oraz kłykcinom kończystym.
- Punkt 4.2: wiek w chwili pierwszej dawki decyduje o schemacie. W wieku 9–14 lat: 2 dawki (0, 6–12 miesięcy; druga dawka w oknie 5–13 miesięcy) albo 3 dawki (0, 2, 6 miesięcy). Od 15 lat: 3 dawki (0, 2, 6 miesięcy). Dla schematu 3-dawkowego określono minimalne odstępy. Zaleca się ukończenie cyklu Gardasil 9; nie przeprowadzono badań schematu mieszanego z innymi szczepionkami HPV.
- Punkt 4.3: nadwrażliwość na substancje czynne/składniki pomocnicze; dodatkowo nadwrażliwość po wcześniejszym Gardasil 9 lub Gardasil/Silgard.
- Punkt 4.4: ciężka choroba z wysoką gorączką wymaga odroczenia; łagodna infekcja lub stan podgorączkowy nie stanowią przeciwwskazania. Omdlenie — obserwacja około 15 minut. Szczepionka jest profilaktyczna, nie leczy aktywnego zakażenia ani istniejących zmian. U osób z immunosupresją odpowiedź może być niewystarczająca; przy trombocytopenii/zaburzeniach krzepnięcia zachować ostrożność.
- Punkt 4.6: mimo danych po wprowadzeniu do obrotu nie zaleca się stosowania w ciąży; należy przełożyć termin szczepienia do zakończenia ciąży.

**Rozbieżność wymagająca doprecyzowania w APS:** reguła `hpv-adult-over26` opisuje indywidualizację decyzji u osób powyżej 26 lat. Nie jest to górna granica wskazania rejestracyjnego w punktach 4.1 obu ChPL. W interfejsie i uzasadnieniu trzeba jednoznacznie oznaczyć, że to warstwa zaleceń/oceny korzyści, a nie ograniczenie wieku wynikające z ChPL.

**Wymagana zmiana:** zachować odrębne algorytmy Gardasil 9 i Cervarix. Testy schematów muszą uwzględniać wiek przy pierwszej dawce, minimalne i maksymalne odstępy, dawkę podaną zbyt wcześnie oraz niepotwierdzony lub mieszany cykl.

### C. RSV

#### Abrysvo

**Źródło:** [EMA — polska ChPL Abrysvo](https://www.ema.europa.eu/pl/documents/product-information/abrysvo-epar-product-information_pl.pdf). Odczyt tekstu wersji oznaczonej 14.09.2026 pochodził z kopii tekstowej ChPL; link EMA pozostaje źródłem nadrzędnym.  
**Punkty przejrzane:** 4.1–4.6.  
**Ustalenia źródłowe:**
- Punkt 4.1: dwa odrębne wskazania — czynne uodparnianie kobiet w ciąży w celu ochrony niemowląt od urodzenia do 6. miesiąca życia oraz czynne uodparnianie dorosłych od 18 lat.
- Punkt 4.2: w ciąży pojedyncza dawka 0,5 ml między 24. a 36. tygodniem; u dorosłych od 18 lat pojedyncza dawka 0,5 ml. Nie ustalono, czy konieczne jest ponowne szczepienie.
- Wskazanie w ciąży i wskazanie dla dorosłego są odrębnymi ścieżkami i nie mogą być mieszane w jednym uproszczonym warunku wieku.
- Krajowe zalecenie preferujące węższy okres ciąży należy odróżniać od rejestracyjnego okna ChPL 24.–36. tygodnia.
- Punkt 4.5 wymaga osobnego sprawdzenia zasad jednoczesnego podawania, w tym odstępu od Tdap.

#### Arexvy

**Źródło:** [NIZP PZH — ChPL Arexvy, wersja z 19.01.2026](https://szczepienia.pzh.gov.pl/wp-content/uploads/2026/01/ChPL-Arexvy-19_01_2026.pdf)  
**Punkty przejrzane:** 4.1–4.6.  
**Ustalenia źródłowe:**
- Punkt 4.1: czynne uodparnianie dorosłych od 18 lat przeciw chorobie dolnych dróg oddechowych wywołanej przez RSV.
- Punkt 4.2: pojedyncza dawka 0,5 ml domięśniowo; nie ustalono konieczności kolejnej dawki.
- Punkt 4.3: nadwrażliwość na substancje czynne lub składniki pomocnicze.
- Punkt 4.4: odroczenie przy ostrych objawach ciężkiej choroby gorączkowej; łagodne zakażenie, np. przeziębienie, nie powinno być powodem odroczenia. Ostrożność przy małopłytkowości/zaburzeniach krzepnięcia i możliwa słabsza odpowiedź w immunosupresji.
- Punkt 4.6: szczepionka nie jest zalecana w okresie ciąży ani karmienia piersią.
- Punkt 4.5 wymienia możliwość jednoczesnego podania z określonymi szczepionkami (m.in. mRNA COVID-19, skoniugowana pneumokokowa, rekombinowana przeciw półpaścowi, inaktywowana przeciw grypie) i wymaga różnych miejsc wstrzyknięcia.

**Wymagana zmiana:** nie przenosić wskazania ciążowego Abrysvo na Arexvy. Dla Arexvy ciąża/laktacja wymaga osobnego zatrzymania i sprawdzenia punktu 4.6. Nie przenosić też automatycznie zasad jednoczesnego podawania z punktu 4.5 Arexvy na Abrysvo.

### D. Konkretne zadania dla kodu — przed zmianą reguł klinicznych

1. **Pneumokoki:** zastąpić rodzinny `productId` jawnie wybranym produktem; rozdzielić PCV20, PCV21, PCV13 i PPSV23. Zachować wspólny wywiad tylko jako warstwę zbierania danych, nie jako wspólną regułę produktu.
2. **Pneumokoki:** rozdzielić reguły sekwencji PCV/PPSV od powtórnego podania tego samego PPSV23. Dla każdej reguły zapisać osobno, czy źródłem jest ChPL, PSO czy zalecenie eksperckie.
3. **HPV:** pozostawić algorytmy produktowe; poprawić etykiety źródła dla indywidualizacji wieku >26 lat, aby nie sugerowały ograniczenia ChPL.
4. **HPV:** dodać testy dla wszystkich wariantów schematów Cervarix/Gardasil 9, w tym zbyt krótkiego odstępu, wieku w chwili pierwszej dawki i niepotwierdzonego/mieszanego cyklu.
5. **RSV:** utrzymać odrębne algorytmy Abrysvo i Arexvy; jawnie testować różnicę dotyczącą ciąży, laktacji, wieku, dawki i współpodawania.
6. **Wszystkie produkty:** przed zmianą kodu dodać testy negatywne i graniczne dla nadwrażliwości, ostrej choroby, immunosupresji, zaburzeń krzepnięcia i niekompletnej dokumentacji.

**Ograniczenia źródeł:** w czasie przeglądu bezpośrednie pobranie niektórych plików EMA zwracało błąd 429. W takich przypadkach użyto oficjalnego katalogu NIZP PZH do identyfikacji aktualnej ChPL, a odczyt treści pomocniczo z dostępnej kopii tekstowej; należy ponownie porównać finalne rekordy z plikiem EMA/URPL przed nadaniem statusu „zweryfikowana źródłowo”.

**Status po tym etapie:** rozpoznano konkretne wymagania produktowe i istotne miejsca do poprawy. Żaden z tych algorytmów nie otrzymuje statusu „zweryfikowany klinicznie”. APS nadal pozostaje symulatorem szkoleniowym.


### E. Dodatkowe granice wieku — rozdzielenie ChPL od zaleceń i zakresu APS

W trakcie porównania wykryto dwa punkty, które wymagają jawnego rozdzielenia warstwy rejestracyjnej od rekomendacyjnej:

- **Prevenar 20:** ChPL wskazuje dorosłych od ukończenia 18 lat (punkt 4.1), natomiast algorytm pneumokokowy pyta, czy pacjent ukończył 19 lat. To może wynikać z zakresu krajowych zaleceń lub przyjętej ścieżki dla dorosłych, ale nie może być opisywane jako ograniczenie wieku wynikające z ChPL. Wiek 18 lat wymaga osobnego rozstrzygnięcia w kontekście zakresu świadczenia APS i aktualnych zaleceń.
- **Pneumovax 23:** ChPL w punkcie 4.1 wymienia wśród grup zalecanych osoby w wieku „powyżej 50 lat”. Pytanie APS „ukończył 50 lat?” obejmuje również osobę dokładnie 50-letnią. Należy sprawdzić, czy to rozszerzenie wynika z aktualnego PSO/rekomendacji krajowych; nie przypisywać progu „50+” samej ChPL bez weryfikacji dokładnego brzmienia.
- **Abrysvo i Arexvy:** obie ChPL wskazują dorosłych od 18 lat, ale krajowe zalecenia dla populacji dorosłej mogą używać innych progów wieku i/lub czynników ryzyka. W algorytmie należy przechowywać osobno wiek rejestracyjny produktu oraz kryterium rekomendacji szczepienia.
- **HPV:** obie ChPL obejmują osoby od 9 lat. Próg 26 lat używany w ocenie korzyści nie jest górną granicą rejestracyjną tych produktów.

**Wniosek implementacyjny:** model APS powinien rozróżniać co najmniej `labelAgeEligibility` (wiek zgodny z ChPL), `recommendationEligibility` (wiek/ryzyko według PSO lub zaleceń) oraz `workflowScope` (zakres pacjentów obsługiwanych przez konkretną ścieżkę APS). Nie wolno używać jednego pytania o wiek do reprezentowania wszystkich trzech pojęć.


### Uzupełnienie — wcześniejsze reakcje po szczepieniach Tdap: rozdzielenie ostrzeżeń produktowych

**Adacel — ChPL 11/2025**
- Punkt 4.4: poważne lub ciężkie działania niepożądane w ciągu 48 godzin po szczepionce o podobnych składnikach wymagają ostrożnego rozważenia kolejnej dawki.
- Punkt 4.4: zespół Guillaina-Barrégo w ciągu 6 tygodni po szczepionce zawierającej toksoid tężcowy wymaga indywidualnej oceny korzyści i ryzyka przed kolejną dawką zawierającą toksoid tężcowy.
- W APS dodano osobne pytania i reguły `medical_review` dla obu sytuacji. Nie są one automatycznymi przeciwwskazaniami.

**Boostrix — ChPL, punkty 4.3–4.4**
- Punkt 4.4: po gorączce ≥40°C w ciągu 48 godzin, epizodzie hipotoniczno-hiporeaktywnym/zapaści w ciągu 48 godzin, nieustannym płaczu ≥3 godzin w ciągu 48 godzin lub drgawkach w ciągu 3 dni po szczepionce z komponentą krztuścową należy dokładnie rozważyć kolejną dawkę zawierającą komponentę krztuścową.
- W APS dodano osobne pytanie produktowe i regułę `medical_review`. Nie jest to automatyczne przeciwwskazanie.
- Nie przeniesiono do Boostrix ostrzeżenia Adacel o GBS po toksoidzie tężcowym, ponieważ przejrzana polska ChPL Boostrix nie zawiera analogicznego zapisu w punkcie 4.4. To rozróżnienie wymaga ponownego potwierdzenia po każdej aktualizacji ChPL.

**Granica interpretacji:** pytania o zdarzenia po poprzednim szczepieniu służą wychwyceniu sygnału do oceny, a nie samodzielnemu rozpoznaniu związku przyczynowego. Odpowiedź „tak” kieruje do oceny klinicznej; nie może być automatycznie zamieniana na przeciwwskazanie.

Źródła:
- Adacel ChPL, wersja 11/2025, pkt 4.4: https://www.sanofi.com/assets/countries/poland/docs/products/szczepionki/ADACEL_ChPL_-WS-1745-_11.2025.pdf
- Boostrix ChPL, pkt 4.3–4.4, Rejestr Produktów Leczniczych: https://rejestrymedyczne.ezdrowie.gov.pl/api/rpl/medicinal-products/21134/characteristic


### Dalsze rozdzielenie ostrzeżeń neurologicznych — Adacel vs Boostrix

- Adacel ChPL 11/2025, pkt 4.4: nie należy podawać preparatu osobom z postępującą chorobą neurologiczną, niekontrolowaną padaczką lub postępującą encefalopatią do czasu ustalenia odpowiedniego leczenia i stabilizacji.
- W przejrzanej polskiej ChPL Boostrix, pkt 4.4, zapis o ocenie ryzyka/korzyści przy obecnie rozpoznanym lub postępującym ciężkim zaburzeniu neurologicznym dotyczy dzieci. Algorytm APS jest ścieżką dla dorosłych, dlatego nie powinien bez wyjaśnienia przenosić tego ostrzeżenia do ścieżki Boostrix dla dorosłych.
- Pytanie i regułę o postępującej chorobie neurologicznej pozostawiono zatem wyłącznie w algorytmie Adacel. Dodano test sprawdzający brak tej reguły w Boostrix.
- To nie oznacza, że dorosły z chorobą neurologiczną automatycznie kwalifikuje się do Boostrix; inne ostrzeżenia, przeciwwskazania, aktualny stan kliniczny i ocena osoby kwalifikującej nadal obowiązują.

Źródła:
- Adacel ChPL 11/2025, pkt 4.4: https://www.sanofi.com/assets/countries/poland/docs/products/szczepionki/ADACEL_ChPL_-WS-1745-_11.2025.pdf
- Boostrix ChPL, pkt 4.4: https://rejestrymedyczne.ezdrowie.gov.pl/api/rpl/medicinal-products/21134/characteristic


### Adacel i Boostrix — lateks oraz podanie przy ryzyku krwawienia

**Adacel**
- ChPL 11/2025, pkt 4.4: miękkie nasadki końcówek ampułko-strzykawek 1,5 ml zawierają pochodną naturalnej gumy lateksowej, która może wywołać reakcję u osób wrażliwych.
- Dodano pytanie o nadwrażliwość na lateks wyłącznie w ścieżce Adacel. Odpowiedź dodatnia kieruje do medical_review i sprawdzenia konkretnego opakowania; nie jest automatycznie traktowana jako przeciwwskazanie rejestracyjne.
- Przy leczeniu przeciwzakrzepowym lub zaburzeniach krzepnięcia ChPL zaleca ostrożność przy podaniu domięśniowym; można rozważyć głębokie podanie podskórne mimo ryzyka nasilonych reakcji miejscowych. Nie podawać dożylnie ani śródskórnie.

**Boostrix**
- ChPL 4.4: przy trombocytopenii lub zaburzeniach krzepnięcia podanie podskórne może być rozważone tylko wtedy, gdy jest zgodne z oficjalnymi zaleceniami. Po podaniu należy zastosować zdecydowany ucisk bez rozcierania przez co najmniej 2 minuty.
- Boostrix w żadnym przypadku nie powinien być podawany donaczyniowo.
- W APS opis środka ostrożności dla ryzyka krwawienia jest teraz odrębny dla obu produktów. Sam dodatni wywiad nie wybiera automatycznie drogi podania; wymagana jest ocena zgodności z oficjalnymi zaleceniami.

Źródła:
- Adacel ChPL 11/2025, pkt 4.4: https://www.sanofi.com/assets/countries/poland/docs/products/szczepionki/ADACEL_ChPL_-WS-1745-_11.2025.pdf
- Boostrix ChPL, pkt 4.4: https://rejestrymedyczne.ezdrowie.gov.pl/api/rpl/medicinal-products/21134/characteristic
