# Audyt kliniczny — szczepienia przeciw pneumokokom u dorosłych

Data: 2026-12-01  
Repozytorium: `PawelBelczyk/APS`, gałąź `main`  
Zakres: `src/data/qualification/algorithms/pneumococci.ts`; ścieżka rutynowa dla dorosłych, PCV13/PCV20/PCV21/PCV15/PPSV23.  
Status: audyt dokumentacyjny; nie stanowi zatwierdzenia klinicznego ani zgody na wykorzystanie aplikacji do samodzielnej kwalifikacji pacjentów.

## Decyzja

**NIE ZATWIERDZAĆ obecnego algorytmu pneumokokowego.** Ogólny kierunek wskazań i podstawowe odstępy w PSO 2027 są w większości odwzorowane, ale algorytm nie zbiera danych potrzebnych do bezpiecznego odtworzenia złożonej historii szczepień i nie rozdziela wystarczająco profili produktowych. Szczególnie ważne są: brak dat dla każdej dawki, niewystarczająca obsługa historii PCV13 + PPSV23, brak jednoznacznego wyboru preparatu przed oceną drogi podania i interakcji oraz niepełna obsługa schematów po HSCT.

## Źródła odniesienia

1. GIS / Dziennik Urzędowy Ministra Zdrowia, PSO 2027, część II.B i III.H: https://www.gov.pl/attachment/1ec378a8-e24d-4b17-a3a3-d9f2bba01d60
2. EMA, polska ChPL Prevenar 20: https://www.ema.europa.eu/pl/documents/product-information/prevenar-20-epar-product-information_pl.pdf
3. EMA, polska ChPL Capvaxive: https://www.ema.europa.eu/pl/documents/product-information/capvaxive-epar-product-information_pl.pdf
4. NIZP PZH, szczepionka przeciw pneumokokom: https://szczepienia.pzh.gov.pl/szczepionki/pneumokoki/
5. Medycyna Praktyczna, tabela schematów dorosłych wg historii szczepień: https://www.mp.pl/interna/table/016_9647

## Ustalenia

### 1. Krytyczne — brak dat i sekwencji dla każdej dawki

Algorytm pyta osobno o wcześniejsze PCV13, PCV15, PPSV23, PCV20 i PCV21, ale nie zbiera osobnej daty każdej dawki ani nie przechowuje kolejności. Pytanie `interval-12m-pneumo` dotyczy ogólnie „ostatniej dawki pneumokokowej”, a następnie jest wykorzystywane do reguł zależnych od konkretnego produktu. To nie wystarcza w historii mieszanej: odstęp musi być liczony od właściwej dawki, a w części schematów znaczenie ma również odstęp od poprzedniego PPSV23.

**Wymagana zmiana:** ustrukturyzowana historia: produkt, data, liczba dawek, kolejność i wiek w chwili podania. Wyliczanie odstępów musi odnosić się do właściwego produktu, a nie do jednej odpowiedzi „minęło 12 miesięcy”.

### 2. Krytyczne — PCV13 + PPSV23 nie ma kompletnej ścieżki

Reguła `pneumo-combined-history` kieruje każdą osobę z PCV13 i PPSV23 do `medical_review`, bez rozróżnienia wieku przy dawkach, liczby dawek PPSV23, odstępu od ostatniej dawki i szczególnych grup ryzyka. Tymczasem zalecenia dla osób z wcześniejszym PCV13 i PPSV23 mogą zależeć od tego, czy PPSV23 podano przed czy po 65. r.ż. oraz od czasu od ostatniego szczepienia. W wybranych sytuacjach rozważa się kolejną dawkę PCV20/PCV21 po co najmniej 5 latach; nie jest to rutynowa reguła dla każdego pacjenta.

**Wymagana zmiana:** jawne rozróżnienie: PCV13 + jedna dawka PPSV23, PCV13 + dwie dawki PPSV23, wiek w chwili PPSV23, odstęp od ostatniej dawki i grupa ryzyka. Do czasu pełnego modelu zachować bezpieczne skierowanie do indywidualnej oceny, ale nie przedstawiać tego jako kompletnej obsługi schematu.

### 3. Wysokie — brak wyboru produktu przed regułami bezpieczeństwa

`productId` jest wspólną rodziną, a pole `product` wymienia PCV20/PCV21/PCV13/PPSV23. Nie ma wymaganego wyboru konkretnego preparatu przed rozstrzygnięciem drogi podania, przeciwwskazań i koadministracji. Tymczasem:
- Prevenar 20: pojedyncza dawka 0,5 ml u dorosłych; ChPL przewiduje wyłącznie IM, ale przy zaburzeniach krzepnięcia po ocenie ryzyka można rozważyć SC.
- Capvaxive: pojedyncza dawka 0,5 ml; ChPL dopuszcza wyłącznie IM, bez analogicznej alternatywy SC.
- PPSV23 ma własną ChPL i nie wolno przenosić na nią zasad PCV20/PCV21.

**Wymagana zmiana:** wybór dokładnego produktu i jego aktualnej wersji ChPL musi poprzedzać produktowe reguły bezpieczeństwa. Przy ryzyku krwawienia algorytm nie może sugerować SC dla Capvaxive.

### 4. Wysokie — ryzyko krwawienia bez produktowego rozstrzygnięcia

Wspólne pytanie `bleeding-risk` nie ma reguły w tym algorytmie. W `alwaysVerify` jest ogólne polecenie sprawdzenia drogi podania, ale nie gwarantuje zatrzymania decyzji ani właściwej różnicy między produktami. Prevenar 20 dopuszcza rozważenie SC przy odpowiednio ocenionym ryzyku, natomiast Capvaxive jest wyłącznie IM.

**Wymagana zmiana:** odpowiedź „tak” ma wymagać oceny rodzaju zaburzenia, leczenia przeciwkrzepliwego i wybranego produktu. Produktowa reguła ma wyraźnie odróżniać „IM z ostrożnością”, „SC można rozważyć zgodnie z ChPL” i „SC niedopuszczone w ChPL”.

### 5. Wysokie — HSCT potraktowany zbyt ogólnie

Pytanie o przeszczepienie komórek krwiotwórczych kończy się skierowaniem do specjalisty, co jest bezpiecznym zatrzymaniem. Jednak opis `alwaysVerify` mówi tylko o „odrębnym schemacie wielodawkowym”, bez zaznaczenia, że planowanie zależy od czasu od HSCT, poprzednich dawek, odpowiedzi immunologicznej i zaleceń zespołu transplantacyjnego. ChPL Prevenar 20 przywołuje doświadczenie z PCV13 i nie daje podstaw do automatycznego przeniesienia całego schematu na PCV20.

**Wymagana zmiana:** utrzymać twarde skierowanie do zespołu transplantacyjnego; nie obliczać dawek po HSCT na podstawie rutynowego schematu dorosłych. W danych zbierać datę HSCT i historię dawek, ale nie generować automatycznego planu bez zatwierdzonego protokołu.

### 6. Wysokie — PCV21 i kolejność względem PPSV23

ChPL Capvaxive wskazuje, że jeśli zastosowanie PPSV23 jest uznane za właściwe, Capvaxive należy podać jako pierwsze. Analogiczny zapis występuje w ChPL Prevenar 20. Algorytm wspomina o PCV20/PCV21 i PPSV23 w tych samych opisach, ale nie pokazuje jawnie kolejności, gdy planowane są oba preparaty.

**Wymagana zmiana:** jeżeli wybrany schemat obejmuje PCV20 lub PCV21 oraz PPSV23, jawnie sprawdzać kolejność i nie sugerować PPSV23 jako pierwszej dawki. Zachować rozdział ChPL od zaleceń PSO i wytycznych klinicznych.

### 7. Średnie — czynniki ryzyka i granica wieku wymagają walidacji danych

Zasadnicze grupy ryzyka z PSO 2027 są wymienione, a pytanie jest oznaczone jako wymagające dokumentacji. Należy jednak sprawdzić, czy lista jest kompletna i czy w UI każde rozpoznanie można zaznaczyć osobno, zamiast wymagać ogólnej odpowiedzi „tak”. PSO 2027 podaje zalecenie dla osób powyżej 50. roku życia, a skrócony kalendarz ujmuje grupę 50–64 oraz ≥65; algorytm pyta o ukończenie 50 lat. Ten próg należy utrzymać spójnie z tabelą PSO, a nie zmieniać na 51 lat.

### 8. Średnie — PCV15 w katalogu mimo ograniczonej dostępności

Algorytm uwzględnia PCV15/Vaxneuvance, a jednocześnie opisuje, że może nie być dostępna w standardowej dystrybucji aptecznej. To nie jest błąd kliniczny samo w sobie, ale katalog miesza produkty objęte schematami i aktualnie dostępne opcje. Dostępność powinna być osobnym, datowanym parametrem, a nie częścią reguły klinicznej.

### 9. Średnie — koadministracja nie jest opisana per produkt

`alwaysVerify` nakazuje sprawdzać koadministrację z grypą i COVID-19, ale nie podaje, że Prevenar 20 ma określone dane dotyczące jednoczesnego podania z sezonową szczepionką przeciw grypie i szczepionką mRNA przeciw COVID-19, a brak danych dla innych szczepionek. Capvaxive wymaga osobnego sprawdzenia swojej ChPL. Nie wolno przenosić wyników badań i zaleceń z jednego produktu na drugi.

### 10. Średnie — wskazanie rejestracyjne a zalecenie PSO

Capvaxive i Prevenar 20 mają wskazania rejestracyjne dla osób od 18 lat, natomiast omawiana ścieżka PSO dla dorosłych zaczyna się od 19 lat. Obecny moduł 19+ jest więc ścieżką zgodną z zakresem dorosłych PSO, a nie pełnym odwzorowaniem całego wskazania ChPL. Trzeba to jasno opisać w UI i nie sugerować, że 18-latek nie mieści się w ChPL.

## Testy wymagane przed zatwierdzeniem

1. Osoba dotychczas nieszczepiona w wieku 50 lat i więcej — ścieżka PSO, PCV20/PCV21 albo PCV13 + PPSV23.
2. Osoba 19–49 lat z każdym wymienionym czynnikiem ryzyka — poprawna identyfikacja wskazania.
3. PCV13 wcześniej: osobne daty i odstęp ≥1 roku u osób ≥50 lat; odrębna ścieżka dla grup ryzyka, gdzie PSO dopuszcza ≥8 tygodni.
4. PCV13 wcześniej u osoby z implantem ślimakowym/wyciekiem PMR/niedoborem odporności — poprawny warunek skróconego odstępu.
5. PPSV23 wcześniej — PCV20/PCV21 nie wcześniej niż po wymaganym odstępie.
6. PCV13 + PPSV23 — rozróżnienie liczby dawek PPSV23, wieku w chwili podania i odstępu ≥5 lat, jeśli rozważana jest dodatkowa dawka.
7. PCV20 wcześniej — brak rutynowego automatycznego powtarzania.
8. PCV21 wcześniej — brak automatycznego powtarzania i jawna weryfikacja historii.
9. PCV15 wcześniej — bez automatycznego przejścia do PPSV23 bez sprawdzenia schematu i dostępności.
10. HSCT — zatrzymanie i skierowanie do zespołu transplantacyjnego.
11. Ryzyko krwawienia + Prevenar 20 — ocena IM/rozważenie SC zgodnie z ChPL.
12. Ryzyko krwawienia + Capvaxive — bez proponowania SC; wyłącznie IM według ChPL.
13. Plan PCV20/PCV21 + PPSV23 — kontrola kolejności: PCV jako pierwsza.
14. Łagodna infekcja bez ciężkiego pogorszenia — nie odraczać automatycznie.
15. Nieznana historia szczepień — nie traktować jako „brak wcześniejszych dawek”.

## Zakres zmian

**Nie zmieniono kodu.** Zapisano wyłącznie wynik audytu i wymagania dla późniejszej refaktoryzacji. Nie uruchamiano testów ani builda. Status pozostaje `draft_requires_pharmacist_review`.
