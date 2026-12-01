# Audyt kliniczny APS — poliomyelitis: postępowanie po kontakcie / profilaktyka poekspozycyjna

Data: 2026-12-01  
Repozytorium: `PawelBelczyk/APS`, gałąź `main`  
Zakres: przegląd modułów IPV/Tdap-IPV, rejestru PEP oraz polskich i międzynarodowych źródeł zdrowia publicznego.  
Status: audyt dokumentacyjny; nie jest niezależnym zatwierdzeniem klinicznym.

## Werdykt

**NIE ZATWIERDZAĆ — APS nie ma odrębnej ścieżki postępowania po kontakcie z przypadkiem poliomyelitis.** Moduł `polio-ipv-adults` jest rutynowym, ogólnym szkieletem szczepienia IPV, a `tdap-ipv-adults` to odrębny szkielet szczepionki skojarzonej. Rejestr PEP zawiera tylko tężec.

W polskich źródłach nie znaleziono prostego, ogólnokrajowego schematu „szczepienie IPV w X godzin po kontakcie” analogicznego do PEP wścieklizny czy WZW B. Kontakt z potwierdzonym/podejrzanym przypadkiem wymaga pilnego postępowania epidemiologicznego i indywidualnej oceny odporności, a nie samodzielnej kwalifikacji w aptece. Dla osoby nieuodpornionej lub nie w pełni zaszczepionej należy pilnie uzgodnić uzupełnienie IPV z lekarzem i PPIS. Nie ma swoistego leczenia przeciwwirusowego ani rutynowej immunoglobulinowej PEP.

## 1. Stan kodu

Sprawdzone pliki:
- `src/data/qualification/algorithms/additional-vaccines.ts`
- `src/data/qualificationAlgorithms.ts`

Ustalenia:
1. `polio-ipv-adults` jest generowany przez generyczne `createDraft()`, z `pathway: "routine"`; ma tylko ogólne pytanie o wskazanie do dawki przypominającej z powodu podróży, ekspozycji lub niepełnego szczepienia.
2. Nie rozróżnia kontaktu z potwierdzonym/podejrzanym przypadkiem, kontaktu domowego, ekspozycji na wydzieliny ani daty ostatniego kontaktu.
3. Nie pyta o objawy alarmowe, w szczególności nagłe osłabienie/niedowład kończyn, objawy oponowe, gorączkę lub objawy żołądkowo-jelitowe.
4. Nie wymusza natychmiastowego skierowania do lekarza/szpitala i powiadomienia PPIS.
5. Nie zawiera oceny historii IPV/OPV, wieku i liczby udokumentowanych dawek w kontekście kontaktu.
6. `tdap-ipv-adults` jest osobnym generycznym modułem rutynowym i nie może zastępować monowalentnego IPV ani PEP.
7. `postExposureQualificationAlgorithms` obejmuje wyłącznie PEP tężca.

## 2. Polska podstawa i interpretacja

### GIS — poliomyelitis

GIS opisuje transmisję drogą pokarmową i kropelkową, przez kontakt z osobą zakażoną, wydzielinami gardła i kałem oraz skażoną wodą/żywnością. Objawy mogą być nieswoiste lub nie występować; postać porażenna może powodować zwykle niesymetryczne, trwałe niedowłady. Nie istnieje swoiste leczenie; profilaktyka opiera się na szczepieniach.

W Polsce stosuje się IPV; rutynowy cykl dziecięcy obejmuje cztery dawki (trzy podstawowe i dawkę w 6. roku życia). GIS wskazuje, że osoby dorosłe niezaszczepione lub nie w pełni zaszczepione powinny uzupełnić cykl trzema dawkami IPV, a osoby dorosłe z podwyższonym ryzykiem mogą otrzymywać dawkę przypominającą co 10 lat. Wśród grup ryzyka GIS wymienia m.in. pracowników ochrony zdrowia/opiekunów mających bliski kontakt z osobą, która może być zakażona wirusem polio, oraz pracowników laboratoriów i oczyszczalni ścieków.

### NIZP PZH — dorośli i historia szczepień

NIZP PZH wskazuje:
- osoba dorosła z udokumentowanym pełnym szczepieniem (4 dawki w dzieciństwie lub 3 dawki podane w dorosłości) zwykle nie wymaga rutynowych dawek przypominających;
- dodatkową dawkę można rozważyć w szczególnych sytuacjach, m.in. u pracowników ochrony zdrowia, którzy zetknęli się z chorym lub podejrzanym o polio;
- dorosły niezaszczepiony lub z niepełną/nieudokumentowaną historią powinien otrzymać 3 dawki: dwie w odstępie 1–2 miesięcy, trzecią 6–12 miesięcy po drugiej;
- ostateczną decyzję o dawce przypominającej podejmuje lekarz kwalifikujący.

To zalecenie dotyczy ogólnego uzupełniania szczepień dorosłych i szczególnych grup ryzyka, a nie kompletnego protokołu natychmiastowego postępowania po ekspozycji. Nie należy przenosić automatycznie schematu 0, 1–2, 7–14 miesięcy do sytuacji kontaktu z przypadkiem.

### PSO 2027

PSO 2027 wymienia IPV w szczepieniach dzieci i zaleceniach przed podróżą. Nie ustanawia w tabeli odrębnego, szczegółowego schematu PEP dla kontaktów z przypadkiem poliomyelitis. W związku z tym nie ma podstaw, aby APS generował samodzielnie termin, liczbę dawek lub rodzaj preparatu po kontakcie.

## 3. Wymagania dla przyszłej ścieżki APS

### A. Natychmiastowy triage — objawy
- Nagłe osłabienie lub wiotki niedowład kończyny, szczególnie asymetryczny, wymaga natychmiastowej pomocy szpitalnej.
- Pilne objawy to także zaburzenia połykania/mowy, osłabienie mięśni oddechowych, duszność, sztywność karku lub szybko narastające objawy neurologiczne.
- Gorączka, ból głowy, ból gardła, nudności/biegunka po ekspozycji mogą być nieswoiste, ale w połączeniu z wiarygodnym kontaktem wymagają pilnej oceny lekarskiej.
- Nie wykonywać w aptece badania neurologicznego ani nie opóźniać skierowania w celu uzupełnienia kwestionariusza.

### B. Ocena ekspozycji
Zebrać dla lekarza/PPIS:
- datę ostatniego kontaktu i czas trwania ekspozycji;
- czy źródło jest przypadkiem potwierdzonym, podejrzanym, czy wykryto poliowirusa w próbce środowiskowej;
- rodzaj wirusa/serotyp i informację o WPV, cVDPV lub innym szczepie, jeśli dostępne;
- kontakt domowy/bliski, bezpośredni kontakt z wydzieliną gardłową lub kałem, wspólne sanitariaty/opieka nad osobą chorą;
- podróż do obszaru transmisji lub kontakt z osobą przybyłą z takiego obszaru;
- decyzję PPIS o uznaniu kontaktu za wymagający działań.

Nie próbować samodzielnie ustalać okresu zakaźności, kwarantanny ani definicji kontaktu — decyzja zależy od danych epidemiologicznych i szczepu.

### C. Status szczepienia
- Zebrać wszystkie udokumentowane dawki IPV/OPV i szczepionek skojarzonych zawierających IPV: daty, preparat, liczba dawek i dokumentacja.
- Odróżnić pełny cykl dziecięcy IPV od niepełnej lub nieudokumentowanej historii.
- Nie zakładać odporności na podstawie samego wieku lub wspomnienia „byłem szczepiony”.
- Uwzględnić immunosupresję i możliwie słabszą odpowiedź poszczepienną; skierować do lekarza.
- Decyzja o uzupełnieniu IPV/dawce przypominającej po kontakcie musi być skoordynowana z lekarzem i PPIS.

### D. Co jest, a czego nie ma w profilaktyce
- Szczepienie IPV jest podstawowym narzędziem zapobiegania porażennej chorobie i powinno być uzupełnione u osób nieuodpornionych zgodnie z decyzją lekarza/zdrowia publicznego.
- IPV wywołuje odporność ogólnoustrojową i chroni przed porażenną postacią choroby, ale nie zapewnia tak silnej odporności jelitowej jak OPV; nie wolno obiecywać, że pojedyncza dawka IPV natychmiast przerwie transmisję.
- Nie ma swoistego leku przeciwwirusowego na polio.
- Nie należy podawać rutynowo immunoglobuliny ani antybiotyku jako PEP polio; brak podstaw do takiego postępowania.
- W Polsce nie stosuje się doustnej żywej szczepionki OPV w rutynowym programie od 2016 r. APS nie może proponować OPV ani importować schematów odpowiedzi na ognisko z innych państw bez decyzji władz zdrowia publicznego.

### E. Diagnostyka i działania epidemiologiczne
- Podejrzenie poliomyelitis jest sytuacją pilną: hospitalizacja/ocena specjalistyczna, badania wirusologiczne i natychmiastowe powiadomienie właściwej inspekcji sanitarnej zgodnie z krajowym trybem.
- W dochodzeniu CDC zaleca materiał kałowy i wymaz z gardła; szczegółowy dobór, liczbę i terminy próbek ustalają laboratorium referencyjne i służby epidemiologiczne. Nie pobierać materiału w aptece.
- Wykrycie poliowirusa, zwłaszcza WPV/VDPV, wymaga działań zdrowia publicznego, dochodzenia kontaktów i ewentualnej kampanii szczepień. Szczegóły zależą od serotypu i lokalnej sytuacji.
- Kwarantanna, izolacja, higiena sanitarna, ograniczenia w pracy/szkole i nadzór nad kontaktami są decyzjami PPIS/lekarza, nie algorytmu aptecznego.

## 4. Krytyczne pułapki kliniczne

1. **Nie traktować rutynowego IPV jako gotowego algorytmu PEP.** Brakuje definicji ekspozycji, triage i nadzoru.
2. **Nie obiecywać ochrony po pojedynczej dawce.** Czas i zakres ochrony wymagają oceny historii i ryzyka.
3. **Nie utożsamiać IPV z OPV.** Różnią się wpływem na odporność jelitową i transmisję.
4. **Nie stosować antybiotyku ani immunoglobuliny jako rzekomej PEP.** Nie ma swoistego leczenia/standardowej immunoglobulinowej profilaktyki polio.
5. **Nie przeoczyć nagłego wiotkiego niedowładu.** To pilny stan szpitalny.
6. **Nie opóźniać kontaktu z PPIS.** Decyzje o dochodzeniu epidemiologicznym i działaniach wobec kontaktów wymagają koordynacji public health.
7. **Nie utożsamiać modułu Tdap-IPV z monowalentnym IPV.** Wskazania, skład i ChPL są odrębne.

## 5. Wymagania testowe przed implementacją

- Brak ekspozycji / kontakt przypadkowy / kontakt domowy / bezpośrednia ekspozycja na kał lub wydzielinę gardłową.
- Źródło potwierdzone vs podejrzane vs dodatni wynik środowiskowy; serotyp/szczep znany vs nieznany.
- Objawy nieobecne vs objawy nieswoiste vs nagły wiotki niedowład / objawy oddechowe — pilne skierowanie.
- Pełny, udokumentowany cykl IPV w dzieciństwie; 3 dawki dorosłe; niepełny cykl; brak dokumentacji; OPV historyczne.
- Immunosupresja i stany mogące osłabiać odpowiedź poszczepienną.
- Ekspozycja podróżna / kontakt z podróżnym / pracownik laboratorium / pracownik ochrony zdrowia.
- Nie może wystąpić automatyczne wykluczenie potrzeby kontaktu z lekarzem tylko z powodu pełnego szczepienia.
- Brak automatycznego schematu PEP, antybiotyku, immunoglobuliny, kwarantanny czy zwolnienia z pracy.
- Osobne wyniki: pilne skierowanie, natychmiastowy kontakt z PPIS/lekarzem, weryfikacja szczepień, decyzja o IPV według zaleceń zdrowia publicznego.

## 6. Decyzja dla repozytorium

- Nie dodawać algorytmu wykonawczego PEP ani dawkowania w tej iteracji.
- W przyszłości utworzyć osobny moduł `polio-contact-management.ts` z `pathway: "post_exposure"` wyłącznie po uzgodnieniu lokalnego protokołu z lekarzem chorób zakaźnych/epidemiologiem i PPIS.
- Nazwa „post-exposure” nie powinna sugerować, że istnieje uniwersalny schemat IPV podawany natychmiast po kontakcie; rozważyć `contact_management` jako osobny typ ścieżki, jeśli model typów na to pozwala.
- Pozostawić `polio-ipv-adults` jako rutynowy moduł, ale wymienić go ze szkicu na algorytm produktowy dopiero po osobnej walidacji ChPL i PSO.
- Utrzymać `tdap-ipv-adults` jako osobny, odrębny moduł.
- Wymagana niezależna weryfikacja kliniczna, prawna i testy graniczne.

**Kod niezmieniony. Testów ani builda nie uruchamiano. Status: brak modułu zarządzania kontaktem z polio; niezatwierdzone.**

## Źródła

1. GIS, „POLIOMYELITIS” — transmisja, objawy, szczepienia i grupy ryzyka: https://www.gov.pl/web/gis/poliomyelitis
2. NIZP PZH, „Jak realizować szczepienia przeciw poliomyelitis osób dorosłych?” (aktualizacja 30.08.2023): https://szczepienia.pzh.gov.pl/faq/jak-realizowac-szczepienia-przeciw-poliomyelitis-osob-doroslych/?wersja=dla-lekarzy
3. PSO 2027, GIS/MZ: https://www.gov.pl/attachment/1ec378a8-e24d-4b17-a3a3-d9f2bba01d60
4. ECDC, Factsheet for public health experts on poliomyelitis: https://www.ecdc.europa.eu/en/poliomyelitis/facts
5. CDC, Clinical Guidance for Investigating a Suspected Case of Polio (09.05.2024): https://www.cdc.gov/polio/hcp/reporting-suspected-cases/
6. WHO, Poliomyelitis — surveillance standards, contact tracing and outbreak investigation: https://www.who.int/docs/default-source/immunization/vpd_surveillance/vpd-surveillance-standards-publication/b-w/who-surveillancevaccinepreventable-18-polio-bw-r2.pdf#page=13
