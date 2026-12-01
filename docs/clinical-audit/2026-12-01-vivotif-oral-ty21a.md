# Audyt kliniczny — dur brzuszny, doustna żywa szczepionka Vivotif (Ty21a)

Data: 2026-12-01  
Repozytorium: `PawelBelczyk/APS`, gałąź `main`  
Zakres kodu: `src/data/qualification/algorithms/additional-vaccines.ts`, `src/data/qualification/shared.ts`, `src/data/qualificationAlgorithms.ts`.  
Produkt: Vivotif, kapsułki dojelitowe, żywy atenuowany szczep *Salmonella Typhi* Ty21a.  
Status: audyt dokumentacyjny; nie jest to zatwierdzenie kliniczne ani dopuszczenie do wykorzystania w rzeczywistej kwalifikacji pacjentów.

## Decyzja

**NIE ZATWIERDZAĆ — algorytm Vivotif nie istnieje w aplikacji.** W rejestrze `qualificationAlgorithms.ts` jest tylko ogólny moduł `typhoid-adults`, który w opisie deklaruje wyłącznie szczepionkę iniekcyjną. Ma `vaccineType: "inactivated"`, placeholder produktu i nie zawiera Vivotif. To nie jest brak kilku pytań, lecz brak odrębnej ścieżki dla żywej szczepionki doustnej.

Vivotif nie może być dopisany jako wariant produktu do Typhim Vi. Różnią się mechanizmem, drogą, schematem, przeciwwskazaniami, interakcjami i przygotowaniem pacjenta.

## Źródła i wersja dokumentu

1. **Polski Rejestr Produktów Leczniczych (RPL), ChPL Vivotif**, dokument pod identyfikatorem produktu 38609: https://rejestry.ezdrowie.gov.pl/api/rpl/medicinal-products/38609/characteristic
2. GdziePoLek — kopia dokumentu pochodzącego z RPL, wskazuje ChPL z 08.11.2026: https://www.gdziepolek.pl/produkty/99759/vivotif-kapsulki/charakterystyka-produktu
3. NIZP PZH, Szczepienia.Info — dur brzuszny i rodzaje szczepionek: https://szczepienia.pzh.gov.pl/szczepionki/dur-brzuszny/
4. WHO — Typhoid: https://www.who.int/news-room/fact-sheets/detail/typhoid

Uwaga źródłowa: otwarta wersja tekstowa oficjalnego API RPL jest starszą kopią dokumentu. Strona GdziePoLek wskazuje nowszy dokument RPL z 08.11.2026, ale podgląd tekstowy na stronie jest skrócony. Przed wdrożeniem algorytmu należy pobrać i porównać pełny PDF z 08.11.2026 z tekstem API RPL. Nie należy traktować daty crawlowania starego endpointu jako daty aktualizacji ChPL.

## Ustalenia

### 1. Krytyczne — brak algorytmu i błędny typ szczepionki

W aktualnym kodzie:
- `typhoidVaccineAlgorithms` zawiera wyłącznie `typhoid-adults`;
- `vaccineType` ustawiono na `inactivated`;
- `productId` jest placeholderem `product-to-be-confirmed-typhoid-adults`;
- opis wprost stwierdza, że moduł obejmuje wyłącznie preparat iniekcyjny;
- rejestr algorytmów importuje ten moduł, ale nie istnieje osobny eksport/rejestr Vivotif.

**Wymagana zmiana:** utworzyć osobny identyfikator, np. `typhoid-vivotif-adults`, z typem `live_attenuated`, konkretnym `productId`, oddzielnymi pytaniami i regułami. Nie zmieniać typu istniejącego Typhim Vi na żywy ani nie łączyć obu produktów w jeden algorytm.

### 2. Krytyczne — schemat trzydawkowy i sposób przyjmowania

ChPL pkt 4.2:
- 1 kapsułka w dniu 1, 3 i 5;
- pełny cykl to wszystkie trzy kapsułki; optymalna odpowiedź może nie wystąpić bez ukończenia cyklu;
- kapsułkę przyjąć na czczo, co najmniej godzinę przed kolejnym posiłkiem;
- popić zimną lub letnią wodą o temperaturze nieprzekraczającej 37°C;
- nie żuć; połknąć możliwie szybko po umieszczeniu w ustach;
- ochronę uzyskuje się około 7–10 dni po trzeciej dawce;
- cały cykl zakończyć co najmniej tydzień przed podróżą do obszaru endemicznego;
- dawka przypominająca: pełne 3 kapsułki w dniach 1, 3 i 5 po 3 latach od ostatniego szczepienia.

**Wymagana zmiana:** zapisywać datę każdej kapsułki, kompletność cyklu, datę wyjazdu i datę ostatniego pełnego cyklu. Nie przedstawiać jednej lub dwóch kapsułek jako pełnego szczepienia. Nie proponować rozpoczęcia cyklu, jeżeli nie da się go ukończyć w terminie zgodnym z ChPL. Booster jest pełnym trzydawkowym cyklem, a nie pojedynczą kapsułką.

### 3. Krytyczne — żywy preparat: niedobór odporności jest przeciwwskazaniem

ChPL pkt 4.3 wymienia wrodzony lub nabyty niedobór odporności, w tym pacjentów otrzymujących leki immunosupresyjne lub antymitotyczne. To obejmuje znacznie szerszą grupę niż wspólne pytanie o „ciężki niedobór odporności albo aktualne leczenie immunosupresyjne”. Nie można stosować reguł dla inaktywowanego Typhim Vi.

**Wymagana zmiana:** produktowa reguła blokująca przy rozpoznanym wrodzonym/nabytym niedoborze odporności oraz terapii immunosupresyjnej/antymitotycznej. Wywiad musi zbierać konkretną diagnozę, leki, dawkę i okres terapii; nieznana odpowiedź oznacza wstrzymanie decyzji, a nie zgodę. Nie próbować „obejść” przeciwwskazania oceną odpowiedzi immunologicznej.

### 4. Krytyczne — antybiotyki i sulfonamidy przeciwbakteryjne

ChPL pkt 4.5: nie stosować Vivotif w trakcie leczenia antybiotykiem lub sulfonamidem o działaniu przeciwbakteryjnym oraz zachować co najmniej 3 dni odstępu przed rozpoczęciem takiego leczenia i po jego zakończeniu. Dla antybiotyków o długim działaniu, np. azytromycyny, rozważyć dłuższy odstęp.

**Wymagana zmiana:** zebrać nazwę leku, datę ostatniej dawki, planowany początek kolejnego leczenia i czas działania. Reguła 3 dni nie może być sztywno stosowana do każdego antybiotyku — dla długo działających wymaga indywidualnej weryfikacji. Nie ograniczać pytania do antybiotyków przyjmowanych „dzisiaj”.

### 5. Krytyczne — profilaktyka malarii

ChPL zaleca ukończenie cyklu Vivotif przed rozpoczęciem profilaktyki malarii i zachowanie co najmniej 3 dni między ostatnią kapsułką a rozpoczęciem profilaktyki. To ważne przy planowaniu podróży; nie wystarczy ogólne pytanie o inne leki.

**Wymagana zmiana:** zebrać nazwę leku przeciwmalarycznego i planowaną datę rozpoczęcia. Sprawdzić również jego interakcje i właściwe odstępy w aktualnej ChPL/wytycznych — nie zakładać, że każdy lek przeciwmalaryczny jest równoważny. Harmonogram musi uwzględniać zakończenie trzech kapsułek oraz odstęp ≥3 dni przed profilaktyką.

### 6. Wysokie — ostre choroby gorączkowe i żołądkowo-jelitowe

ChPL pkt 4.3: przeciwwskazana w ostrej chorobie z gorączką lub ostrej chorobie żołądkowo-jelitowej; szczepienie odroczyć do powrotu do zdrowia. Wspólna reguła pyta o ostrą chorobę z gorączką lub znacznym pogorszeniem stanu, ale może nie wychwycić ostrej biegunki/wymiotów bez gorączki.

**Wymagana zmiana:** osobne pytanie o aktualną ostrą biegunkę, wymioty lub inną ostrą chorobę przewodu pokarmowego, nawet bez gorączki. Odroczyć do wyzdrowienia. Łagodna, stabilna dolegliwość przewlekła nie powinna automatycznie być utożsamiana z ostrą chorobą.

### 7. Wysokie — wiek: od ukończenia 5 lat

ChPL pkt 4.1: wskazanie obejmuje dorosłych i dzieci w wieku 5 lat i powyżej. Bezpieczeństwo i skuteczność poniżej 5 lat nie zostały ustalone. Obecny szablon ma pytanie „ukończył 18 lat?”, co jest ograniczeniem modułu dorosłych, ale nie odzwierciedla granicy wieku produktu.

**Wymagana zmiana:** zachować oddzielny moduł dorosłych, a przy projektowaniu ścieżki pediatrycznej wymagać ukończonych 5 lat. Dzieci <5 lat nie mogą być kwalifikowane Vivotif na podstawie tego algorytmu.

### 8. Wysokie — ciąża i karmienie piersią

ChPL pkt 4.6: nie podawać w ciąży ani podczas karmienia piersią, chyba że jest to bezwzględnie konieczne, np. przy zwiększonym ryzyku zakażenia. Brak danych dotyczących stosowania u kobiet karmiących; szczep Ty21a nie jest wchłaniany ogólnoustrojowo i nie oczekuje się przenikania do mleka, ale ChPL nadal ogranicza stosowanie.

**Wymagana zmiana:** osobne pytania o ciążę i laktację. Nie używać ogólnej reguły „wszystkie żywe szczepionki są bezwzględnie zakazane” bez odnotowania dokładnego brzmienia ChPL. W obu sytuacjach zatrzymać automatyczną ścieżkę i wymagać indywidualnej oceny konieczności oraz ryzyka.

### 9. Wysokie — interakcje i koadministracja z innymi szczepionkami

ChPL pkt 4.5 dopuszcza jednoczesne stosowanie Vivotif ze szczepionką przeciw żółtej gorączce, doustną szczepionką przeciw cholerze CVD 103-HgR oraz doustną szczepionką przeciw polio. Brak danych o interakcji z innymi żywymi szczepionkami atenuowanymi.

**Wymagana zmiana:** jawna lista dopuszczonych koadministracji. Nie ekstrapolować danych z Typhim Vi ani z innych szczepionek. Dla innych żywych szczepionek wstrzymać decyzję i zweryfikować aktualne zalecenia/ChPL; brak danych nie oznacza potwierdzonego bezpieczeństwa ani automatycznego zakazu.

### 10. Wysokie — skład i zaburzenia metabolizmu cukrów

ChPL pkt 2 i 6.1: kapsułka zawiera laktozę i sacharozę; substancje pomocnicze obejmują m.in. hydrolizat kazeiny. Pkt 4.4: produktu nie należy stosować u osób z rzadkimi dziedzicznymi zaburzeniami: nietolerancją galaktozy, wrodzonym niedoborem laktazy, zespołem złego wchłaniania glukozy-galaktozy, nietolerancją fruktozy lub niedoborem sacharazy-izomaltazy.

**Wymagana zmiana:** zebrać wymienione zaburzenia metaboliczne i alergię/nadwrażliwość na składniki. Nie utożsamiać powszechnej nietolerancji laktozy z każdym z wymienionych rzadkich zaburzeń dziedzicznych; ocenić dokładne rozpoznanie. Wymienić hydrolizat kazeiny w danych składu.

### 11. Wysokie — ograniczony zakres ochrony

ChPL pkt 5.1: nie wykazano klinicznej ochrony przed innymi czynnikami gorączki jelitowej, w tym *S. Paratyphi*. Szczepionka nie daje całkowitej ochrony przed durem brzusznym (pkt 4.4).

**Wymagana zmiana:** edukacja o ograniczonej ochronie: brak gwarancji ochrony nawet przed *S. Typhi*, brak wykazanej ochrony przed paratyfusem i konieczność przestrzegania zasad higieny żywności i wody. Nie przedstawiać jako ochrony przed biegunką podróżnych.

### 12. Średnie — działania niepożądane i ostrzeżenia po przyjęciu

ChPL pkt 4.8 wymienia jako częste m.in. ból brzucha, nudności, wymioty, biegunkę, ból głowy, wysypkę i gorączkę; po wprowadzeniu do obrotu raportowano reakcje nadwrażliwości, w tym anafilaksję. Pacjent powinien wiedzieć, kiedy szukać pilnej pomocy.

**Wymagana zmiana:** edukacja o spodziewanych objawach żołądkowo-jelitowych i ogólnych oraz alarmowych objawach ciężkiej reakcji alergicznej. Nie sugerować, że brak objawów oznacza brak odpowiedzi immunologicznej.

### 13. Średnie — przechowywanie i kompletność opakowania

ChPL pkt 6.4: przechowywać w lodówce 2–8°C; blister trzymać w opakowaniu zewnętrznym w celu ochrony przed światłem. Opakowanie zawiera blister z trzema kapsułkami.

**Wymagana zmiana:** kontrola ciągłości chłodniczej, zakaz użycia po zamrożeniu/nieprawidłowym przechowywaniu do czasu oceny jakościowej, ochrona przed światłem, termin ważności i komplet trzech kapsułek. Nie dzielić opakowania bez sprawdzenia wymagań prawnych i farmaceutycznych.

### 14. Średnie — brak ochrony po ekspozycji i leczenie zakażenia

Vivotif jest szczepionką do czynnego uodparniania przed ryzykiem podróży, a nie leczeniem duru brzusznego ani doraźną profilaktyką po ekspozycji. W razie gorączki po podróży lub podejrzenia duru brzusznego potrzebna jest pilna diagnostyka lekarska.

**Wymagana zmiana:** rozdzielić profilaktykę przed podróżą od podejrzenia zakażenia/objawów po ekspozycji. Nie kwalifikować pacjenta z objawami sugerującymi dur brzuszny jako „szczepienie do wykonania”.

## Testy wymagane przed zatwierdzeniem

1. Dorosły bez przeciwwskazań, wyjazd za 4 tygodnie — schemat 3 kapsułek w dniach 1, 3, 5 i zakończenie co najmniej tydzień przed podróżą.
2. Pacjent przyjął tylko 1 lub 2 kapsułki — cykl nie może być oznaczony jako ukończony.
3. Wyjazd za 5 dni — nie obiecywać ochrony; harmonogram nie spełnia wymogu ukończenia cyklu ≥1 tydzień przed podróżą.
4. Wyjazd za 3 tygodnie — sprawdzić, czy można ukończyć cykl i zachować co najmniej tydzień przed podróżą.
5. Ostatni pełny cykl 2 lata temu — nie wyznaczać automatycznie dawki przypominającej przed upływem 3 lat.
6. Ostatni pełny cykl 3,5 roku temu — przypominający pełny cykl 3 kapsułek.
7. Niedobór odporności wrodzony/nabyty — blokada Vivotif.
8. Leczenie immunosupresyjne/antymitotyczne — blokada Vivotif.
9. Antybiotyk zakończony wczoraj — nie podawać; wymagany odstęp co najmniej 3 dni, z oceną dłuższego odstępu dla długo działających leków.
10. Antybiotyk zaplanowany za 2 dni — nie rozpoczynać szczepienia w taki sposób, by naruszyć odstęp.
11. Azytromycyna zakończona 4 dni temu — nie uznawać automatycznie, że 3 dni wystarczą; wymagana ocena dłuższego działania.
12. Profilaktyka malarii rozpoczyna się 2 dni po trzeciej kapsułce — harmonogram niezgodny z minimalnym odstępem ≥3 dni.
13. Profilaktyka malarii rozpoczyna się 5 dni po trzeciej kapsułce — spełnia minimalny odstęp ChPL, ale należy sprawdzić lek i pozostałe interakcje.
14. Ostra biegunka bez gorączki — odroczyć do wyzdrowienia.
15. Ostra choroba gorączkowa — odroczyć do wyzdrowienia.
16. Ciąża — zatrzymać automatyczną kwalifikację; tylko bezwzględna konieczność po ocenie ryzyka/korzyści.
17. Karmienie piersią — zatrzymać automatyczną kwalifikację; tylko bezwzględna konieczność po ocenie ryzyka/korzyści.
18. Wiek 4 lata i 11 miesięcy — poza wskazaniem.
19. Wiek 5 lat — granica wskazania spełniona; wymaga odrębnej ścieżki pediatrycznej.
20. Dziedziczna nietolerancja fruktozy — nie stosować.
21. Wrodzony niedobór laktazy — nie stosować.
22. Sama zgłoszona nietolerancja laktozy bez rozpoznania dziedzicznego — nie utożsamiać automatycznie z przeciwwskazaniem; zweryfikować dokładny stan.
23. Planowana jednoczesna szczepionka przeciw żółtej gorączce — ChPL dopuszcza koadministrację.
24. Planowana jednoczesna doustna szczepionka przeciw cholerze CVD 103-HgR — ChPL dopuszcza koadministrację.
25. Planowana jednoczesna doustna szczepionka przeciw polio — ChPL dopuszcza koadministrację.
26. Planowana inna żywa szczepionka — brak danych; wymagana weryfikacja, bez automatycznego założenia bezpieczeństwa.
27. Pacjent oczekuje ochrony przed *S. Paratyphi* — wyjaśnić brak wykazanej ochrony.
28. Pacjent z gorączką po podróży i objawami żołądkowo-jelitowymi — nie prowadzić do szczepienia; pilna ocena lekarska.
29. Kapsułki przechowywane poza lodówką — wstrzymać użycie do oceny jakościowej.
30. Blister bez opakowania zewnętrznego/ekspozycja na światło — ocenić zgodność przechowywania; nie zakładać automatycznie zachowanej jakości.

## Zakres zmian

**Nie zmieniono kodu.** Zapisano brak odrębnego algorytmu i wymagania do jego późniejszego zaprojektowania. Nie uruchamiano testów ani builda. Status: `not_implemented_requires_clinical_review`.

Przed wdrożeniem należy pobrać pełną ChPL z 08.11.2026 wskazaną przez RPL i porównać wszystkie punkty 4.1–4.6 oraz 6.4 z dostępną wersją API.
