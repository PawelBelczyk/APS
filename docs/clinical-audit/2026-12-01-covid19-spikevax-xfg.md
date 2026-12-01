# APS — audyt szczegółowy COVID-19: Spikevax XFG 2026/2027

Data: 2026-12-01  
Repozytorium i ref: `PawelBelczyk/APS`, `main`  
Audytowany moduł: `src/data/qualification/algorithms/covid19.ts`  
Zakres: apteczna ścieżka wstępnego przesiewu osób pełnoletnich; polski program sezonu 2026/2027; aktualna formulacja Spikevax XFG.  
Status: **NIE ZATWIERDZAĆ** — audyt dokumentacyjny, nie niezależne zatwierdzenie kliniczne.

## 1. Źródła

1. Ministerstwo Zdrowia, Komunikat nr 39 z 07.09.2026, COVID-19 2026/2027:  
   https://www.gov.pl/web/zdrowie/komunikat-nr-39-ministra-zdrowia-w-sprawie-realizacji-szczepien-przeciw-covid-19-w-sezonie-20262028
2. NIZP PZH, Szczepionka przeciw COVID-19 — sezon 2026/2027:  
   https://szczepienia.pzh.gov.pl/szczepionki/covid-19-2/
3. NIZP PZH, lista aktualnych ChPL (Spikevax XFG, sezon 2026/2027):  
   https://szczepienia.pzh.gov.pl/dla-lekarzy/lista-szczepionek-oraz-chpl-do-pobrania-2/
4. Spikevax XFG 50 µg w ampułko-strzykawce, ChPL (SmPC):  
   https://www.medicines.org.uk/emc/product/15915/smpc
5. Spikevax XFG 0,1 mg/ml, ChPL — postać wielodawkowa (pomocniczo, nie przenosić zasad przygotowania na PFS):  
   https://www.medicines.org.uk/emc/product/101925/smpc
6. RARS, COVID-19 — dystrybucja, dostępne postaci i zasady przechowywania w sezonie 2026/2027:  
   https://www.gov.pl/web/rars/covid-19

**Ważne:** polski komunikat MZ opisuje zasady realizacji programu w Polsce. ChPL opisuje warunki stosowania produktu. Algorytm musi rozróżniać: wskazanie rejestracyjne, schemat ChPL, krajowy program, zakres świadczenia aptecznego i finansowanie. Nie wolno uznawać jednego z tych dokumentów za zamiennik pozostałych.

## 2. Ustalenia zgodne

- Wybór Spikevax XFG jako preparatu programu w sezonie 2026/2027 jest zgodny z MZ/PZH.
- Dla osób ≥12 lat MZ wskazuje jedną dawkę 50 µg/0,5 ml.
- MZ przewiduje dodatkową dawkę dla osób z ciężkim niedoborem odporności, z minimalnym odstępem 2 miesięcy i każdorazową decyzją lekarza.
- Zakres modułu ograniczony do osób pełnoletnich jest właściwym ograniczeniem ścieżki aptecznej: MZ dopuszcza szczepienia dorosłych w aptekach mających umowę z NFZ; dzieci i młodzież są obsługiwane w POZ.
- Pytanie o ciężki niedobór odporności nie traktuje go jako automatycznego przeciwwskazania i kieruje dodatkową dawkę do decyzji lekarskiej.
- Pytanie o zapalenie mięśnia sercowego/osierdzia po poprzedniej dawce i wynik `medical_review` są kierunkowo właściwe.
- Zasada, że zakażenie SARS-CoV-2 samo w sobie nie stanowi przeciwwskazania, jest prawidłowa. MZ/PZH w sezonie 2026/2027 podaje jedną dawkę dla osób ≥12 lat niezależnie od historii szczepień i zakażeń.
- Koadministracja: MZ dopuszcza podanie szczepionki COVID-19 w dowolnym czasie przed/po innych szczepionkach; jednoczesne podanie z grypą jest zalecane. Nie mieszaj preparatów w jednej strzykawce.
- Pytanie o potwierdzenie produktu, serii, terminu ważności i przechowywania jest zasadne.

## 3. Niezgodności i luki

### WYSOKI — brak kontroli minimalnego odstępu ChPL od poprzedniej dawki
Aktualna ChPL Spikevax XFG dla PFS 50 µg wymaga, aby dawka dla osób ≥12 lat była podana co najmniej 3 miesiące po ostatniej dawce szczepionki przeciw COVID-19. ChPL przewiduje też odrębne dodatkowe dawki u osób ≥65 lat oraz osób z immunosupresją, z odmiennymi zasadami.

Moduł pyta jedynie, czy pacjent otrzymał dawkę w bieżącym sezonie. Nie zbiera daty ostatniej dawki i nie egzekwuje 3-miesięcznego minimum z ChPL. Obecne wyjaśnienie przy zakażeniu słusznie nie tworzy automatycznego 3-miesięcznego odstępu od samego zakażenia, ale nie może prowadzić do pominięcia odstępu od poprzedniej szczepionki.

**Działanie:** zbierać datę i nazwę ostatniej szczepionki przeciw COVID-19. Rozdzielić warunek odstępu od ostatniej dawki od historii zakażenia. Jeśli nie można potwierdzić daty, wynik musi pozostać `verify_eligibility`, a nie przejście do pełnej oceny bez zastrzeżenia.

### WYSOKI — konflikt zakresu programu MZ z dodatkowymi dawkami ChPL
MZ dla programu 2026/2027 opisuje standardową dawkę sezonową oraz dodatkową dawkę przy ciężkim niedoborze odporności, po decyzji lekarza. ChPL Spikevax XFG opisuje również dodatkową dawkę u osób ≥65 lat oraz dodatkowe dawki u osób z ciężką immunosupresją. Algorytm nie rozróżnia tych warstw.

**Działanie:** w UI i logice oddzielić dawkę realizowaną w programie MZ od dodatkowych możliwości wynikających z ChPL. Nie obiecywać finansowania ani realizacji aptecznej dodatkowej dawki tylko na podstawie ChPL. Dla dawki poza standardowym schematem programu — `medical_review` i weryfikacja uprawnień/finansowania.

### WYSOKI — brak rozróżnienia daty poprzedniej dawki od dawki w sezonie
Pytanie `covid-current-season-dose` oparte na odpowiedzi tak/nie nie wystarcza do wyznaczenia odstępu. Pacjent mógł otrzymać dawkę tuż przed rozpoczęciem sezonu. Z kolei pacjent mógł otrzymać dawkę sezonową i wymagać oceny z powodu ciężkiego niedoboru odporności.

**Działanie:** zastąpić binarne pytanie zestawem danych: data ostatniej dawki, nazwa/formulacja, liczba dawek w sezonie, źródło dokumentacji. Nieznana data ma blokować automatyczne przejście.

### WYSOKI — brak pytania o zespół przesiąkania włośniczek (CLS)
ChPL ostrzega o zaostrzeniach zespołu przesiąkania włośniczek; u pacjentów z wywiadem CLS planowanie szczepienia powinno odbywać się we współpracy z odpowiednimi specjalistami. Moduł nie pyta o taki wywiad.

**Działanie:** dodać pytanie o rozpoznany zespół przesiąkania włośniczek i regułę `medical_review`; nie traktować go automatycznie jako przeciwwskazania.

### ŚREDNI — obserwacja po szczepieniu
ChPL zaleca ścisłą obserwację przez co najmniej 15 minut. Moduł wymienia obserwację w `alwaysVerify`, ale nie ma jej w wyraźnej checklistcie wykonawczej ani jako elementu zakończenia ścieżki.

**Działanie:** przenieść do obowiązkowej checklisty po podaniu; zapewnić gotowość do leczenia anafilaksji.

### ŚREDNI — anafilaksja po dowolnej dawce Spikevax
Wspólna reguła alergiczna zatrzymuje podanie i kieruje do lekarza, co jest bezpieczne. ChPL mówi wprost, że kolejnych dawek Spikevax nie należy podawać osobom, u których wystąpiła anafilaksja po wcześniejszej dawce jakiejkolwiek szczepionki Spikevax. Pytanie obecnie odnosi się do ciężkiej reakcji po wcześniejszej dawce tego preparatu lub jego składniku, a opis nie uwzględnia wprost wszystkich formulacji Spikevax.

**Działanie:** doprecyzować wywiad o anafilaksję po dowolnej formulacji Spikevax; zachować zatrzymanie i konsultację, bez automatycznego uznawania każdej nieanafilaktycznej reakcji za przeciwwskazanie.

### ŚREDNI — ciąża i laktacja
Moduł wymienia ciążę jako grupę szczególnie wskazaną, co jest zgodne z MZ. Nie ma jawnej informacji o laktacji. ChPL Spikevax XFG dopuszcza stosowanie w ciąży i podczas karmienia piersią.

**Działanie:** dodać krótką informację edukacyjną, że ciąża i karmienie piersią nie są automatycznymi przeciwwskazaniami; nie zamieniać tego w dodatkowy warunek kwalifikacji.

### ŚREDNI — zaburzenia krzepnięcia
Moduł zawiera wspólne pytanie o małopłytkowość/antykoagulanty. ChPL wskazuje ostrożność z uwagi na domięśniową drogę podania i ryzyko krwawienia/siniaka. Nie jest to samo w sobie przeciwwskazanie.

**Działanie:** zachować `medical_review` lub odpowiednią ocenę zgodnie z kompetencjami i procedurą, ale komunikat nie może nazywać tego bezwzględnym przeciwwskazaniem. Nie proponować drogi SC — ChPL wymaga IM.

### ŚREDNI — wywiad po zakażeniu
Obecna logika słusznie nie nakłada sztywnego odstępu od samego zakażenia bez źródła. PZH/MZ wskazuje schemat sezonowy niezależny od historii zakażenia. Nie należy jednak pytać o zakażenie jako o kryterium odstępu, jeśli algorytm nie zbiera danych i nie odróżnia go od odstępu od szczepienia.

**Działanie:** pozostawić wywiad zakażenia jako kontekst kliniczny, ale nie używać go do automatycznego blokowania ani wyznaczania daty kolejnej dawki.

### ŚREDNI — przechowywanie i postać produktu
MZ/RARS wskazują, że w sezonie 2026/2027 szczepionka jest dostarczana w ampułko-strzykawkach; po rozmrożeniu termin ważności wynosi do 30 dni zgodnie z etykietą. Algorytm mówi ogólnie o instrukcji producenta, etykiecie i RARS, ale nie przypomina o obowiązku odczytania daty/godziny ważności na etykiecie po rozmrożeniu. Nie wolno przenosić zasad rozmrażania i obsługi z fiolki wielodawkowej na PFS.

**Działanie:** w checklistcie dla PFS wymagać weryfikacji etykiety, terminu po rozmrożeniu, temperatury 2–8°C i integralności zimnego łańcucha; postępować według dokładnej ChPL/etykiety danej postaci.

### NISKI — wiek i priorytety
MZ zaleca szczepienie przede wszystkim osobom >60 lat (szczególnie ≥75) i grupom ryzyka, ale osoby spoza tych grup również mogą być szczepione zgodnie z kwalifikacją. Pytanie `covid-risk-group` jest pomocne, jednak nie może być używane jako warunek wykluczający pozostałych dorosłych.

**Działanie:** upewnić się, że brak czynnika ryzyka nie kończy ścieżki wynikiem negatywnym.

## 4. Ocena pól i reguł modułu

| Element | Ocena | Komentarz |
|---|---|---|
| `covid-adult-18-plus` | Zgodny z zakresem aptecznym | Dorośli w aptece; nieletni do POZ. |
| `covid-current-season-dose` | Niekompletny | Brak daty i odstępu od ostatniej dawki. |
| `covid-severe-immunodeficiency` | Częściowo zgodny | Prawidłowe skierowanie do lekarza; rozdzielić schemat ChPL od programu. |
| `covid-risk-group` | Zgodny kierunkowo | Nie może być warunkiem koniecznym szczepienia. |
| `covid-pregnancy` | Zgodny | Ciąża jest grupą szczególnie wskazaną. |
| `covid-healthcare-worker`, `covid-long-term-care` | Zgodne | Zgodne z komunikatem MZ. |
| `covid-myocarditis-history` | Zgodny kierunkowo | Dodać precyzyjne odniesienie do ChPL i rozdzielić objawy/rozpoznanie. |
| `covid-recent-infection` | Zgodny z zastrzeżeniem | Nie tworzyć automatycznego odstępu od zakażenia. |
| `covid-product-confirmed` | Częściowo zgodny | Uzupełnić o postać PFS, etykietę po rozmrożeniu i kontrolę terminu. |
| `alwaysVerify` | Niekompletny | Dodać CLS, 3-miesięczny odstęp ChPL, obserwację 15 min i rozróżnienie programu/ChPL. |

## 5. Wymagane testy po poprawkach

1. Dorosły bez wcześniejszego szczepienia — standardowa dawka programu, po pełnej kwalifikacji.
2. Dawka poprzednia <3 miesiące temu — brak automatycznego przejścia; wyjaśnić zgodność z ChPL i programem.
3. Data poprzedniej dawki nieznana — `verify_eligibility`.
4. Dawka w bieżącym sezonie — brak rutynowego powtórzenia; jeśli ciężki niedobór odporności, skierowanie do lekarza.
5. Ciężki niedobór odporności — brak automatycznego przeciwwskazania; dodatkowa dawka tylko po decyzji lekarza.
6. Wiek ≥65 lat i pytanie o dodatkową dawkę z ChPL — odróżnić od schematu/finansowania programu MZ.
7. Anafilaksja po dowolnej wcześniejszej formulacji Spikevax — zatrzymanie i konsultacja; bez dopuszczenia kolejnej dawki Spikevax.
8. Nieanafilaktyczna reakcja poszczepienna — nie kwalifikować automatycznie jako przeciwwskazania.
9. Rozpoznany CLS — `medical_review`.
10. Przebyte zapalenie mięśnia sercowego/osierdzia po dawce — `medical_review`.
11. Łagodna infekcja bez ciężkiej gorączki — nie blokować automatycznie.
12. Ostra ciężka choroba gorączkowa — odroczyć.
13. Ciąża i karmienie piersią — nie traktować jako przeciwwskazania.
14. Antykoagulant/małopłytkowość — ostrożność przy IM, bez przedstawiania jako automatycznego zakazu.
15. Jednoczesna szczepionka przeciw grypie — dopuszczona, różne miejsca wkłucia.
16. Brak potwierdzenia terminu po rozmrożeniu/łańcucha chłodniczego — wstrzymać podanie.

## 6. Decyzja audytowa

**NIE ZATWIERDZAĆ obecnego algorytmu COVID-19.**

Najważniejsza luka: moduł nie zbiera daty ostatniej dawki i nie egzekwuje 3-miesięcznego odstępu z ChPL. Kolejne istotne braki: niewyjaśnione rozdzielenie ChPL od programu MZ (zwłaszcza dodatkowa dawka u ≥65 lat), brak wywiadu CLS oraz zbyt mało konkretna kontrola postaci PFS i terminu po rozmrożeniu.

Nie zmieniono kodu algorytmu. Nie wykonano testów, ponieważ ten etap wprowadza wyłącznie wyniki audytu i specyfikację poprawek. Status pozostaje `draft_requires_pharmacist_review`.

