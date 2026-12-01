# Audyt kliniczny — profilaktyka poekspozycyjna HBV (PEP)

**Data:** 2026-12-01  
**Repozytorium:** `PawelBelczyk/APS`, gałąź `main`  
**Zakres:** rejestr algorytmów, istniejąca ścieżka PEP tężca, PSO 2027 oraz polskie zalecenia PGE HBV 2026.  
**Status:** audyt dokumentacyjny i specyfikacja wymagań. Nie jest to protokół do samodzielnego wdrażania PEP ani zatwierdzenie kliniczne.

## 1. Wynik audytu

**DECYZJA: BRAK ALGORYTMU PEP HBV — wdrożenie wymagane, obecny rejestr nie obsługuje tej ścieżki.**

W `src/data/qualificationAlgorithms.ts` `postExposureQualificationAlgorithms` zawiera obecnie wyłącznie `tetanusPostExposureAlgorithms`. Nie ma algorytmu HBV PEP. Komentarz w rejestrze wskazuje, że moduły PEP dodaje się po opracowaniu i weryfikacji protokołu.

Istniejąca ścieżka tężca pokazuje architekturę osobnego pathway, ale nie może być kopiowana klinicznie: HBV PEP zależy od statusu HBsAg źródła, statusu uodpornienia, udokumentowanego anty-HBs, historii pełnych serii szczepień oraz czasu i rodzaju ekspozycji.

## 2. Źródła nadrzędne i ważna aktualizacja

### PSO 2027 — źródło krajowe
Komunikat GIS z 28.10.2026 r., opublikowany w Dzienniku Urzędowym Ministra Zdrowia 30.10.2026 r., poz. 77. Część II.G zawiera tabelę PEP HBV, a część II.F zaleca rozpoczęcie serii szczepień jak najszybciej, optymalnie w 12–24 h, maksymalnie do 7 dni od ekspozycji.

Źródło: https://www.gov.pl/attachment/f5e1ac73-5b24-41dc-b281-1160c8db8f6d

### Polska Grupa Ekspertów HBV 2026
PGE HBV 2026 zaleca ocenę serologii źródła i osoby eksponowanej; profilaktykę czynno-bierną u osoby wcześniej nieszczepionej najlepiej rozpocząć do 24 h, maksymalnie do 7 dni; u szczepionej z anty-HBs <10 mIU/ml podać dawkę szczepionki i rozważyć HBIG; przy anty-HBs >10 mIU/ml PEP nie jest wymagana, ale należy dokończyć niepełny cykl.

Źródło: https://www.pteilchz.org.pl/wp-content/uploads/2026/09/PGE-HBV-2026.pdf

**Uwaga dotycząca różnic:** PSO 2027 jest źródłem krajowym i jego tabela powinna stanowić bazę reguł APS. PGE HBV 2026 dostarcza dodatkowego kontekstu diagnostycznego i klinicznego. W miejscach, w których zalecenia różnią się szczegółami (np. postępowanie przy nieudokumentowanej odpowiedzi), aplikacja nie może samodzielnie scalać ich w jedną regułę — wymaga to jawnej decyzji eksperckiej i udokumentowania źródła.

## 3. Tabela decyzyjna PSO 2027

| Status osoby eksponowanej | Źródło HBsAg dodatnie | Źródło HBsAg ujemne | Źródło nieznane |
|---|---|---|---|
| Nieszczepiona | 1 dawka HBIG + pełny cykl szczepienia HBV | Pełny cykl szczepienia HBV | Pełny cykl; rozważyć HBIG, jeśli dane kliniczne/epidemiologiczne wskazują wysokie ryzyko |
| Szczepiona, udokumentowana odpowiedź (anty-HBs ≥10 mIU/ml) | Bez dawki przypominającej | Bez dawki przypominającej | Bez dawki przypominającej |
| Szczepiona, odpowiedź nieudokumentowana lub anty-HBs <10 | Jeśli anty-HBs <10: 1 dawka HBIG + dawka przypominająca szczepionki; jeśli odpowiedź nie była oceniana — oznaczyć anty-HBs | Dawka przypominająca; jeśli odpowiedź nie była oceniana — oznaczyć anty-HBs | Jeśli anty-HBs <10: dawka przypominająca; jeśli nie badano — oznaczyć anty-HBs; przy dużym ryzyku postępować jak przy źródle HBsAg(+) |
| Wielokrotnie szczepiona z potwierdzonym brakiem odpowiedzi | 2 dawki HBIG w odstępie 1 miesiąca | Dodatkowa profilaktyka swoista niepotrzebna | Brak dawki przypominającej; przy dużym ryzyku jak przy źródle HBsAg(+) |
| Ozdrowieniec po przebytym HBV | Bez swoistej PEP HBV | Bez swoistej PEP HBV | Bez swoistej PEP HBV |

Tabela powyżej jest streszczeniem PSO 2027; implementacja musi zachować pełne warunki i ograniczenia źródłowe. Nie należy utożsamiać „nieoznaczone anty-HBs” z potwierdzonym brakiem odpowiedzi.

## 4. Pilność i rodzaj ekspozycji

Moduł musi natychmiast rozpoznać ekspozycję potencjalnie zakaźną:
- przezskórną: zakłucie, skaleczenie ostrym narzędziem;
- błon śluzowych: oczy, usta, nos;
- uszkodzonej skóry;
- seksualną lub inną ekspozycję pozazawodową na krew/płyny zawierające krew.

Wymagane dane: dokładna data i godzina, rodzaj ekspozycji, miejsce kontaktu, materiał biologiczny, głębokość urazu/obecność krwi, źródło i możliwość pilnego oznaczenia HBsAg. Dla ekspozycji zawodowej należy uruchomić również zakładową procedurę poekspozycyjną, zgłoszenie zdarzenia i ocenę HIV/HCV — algorytm HBV nie zastępuje całościowej opieki po ekspozycji.

**Nie wolno opóźniać pilnej oceny lekarskiej ani podania wskazanej PEP w oczekiwaniu na wyniki badań.** PSO 2027 wskazuje rozpoczęcie szczepienia optymalnie w 12–24 h, maksymalnie do 7 dni; PGE HBV 2026 wskazuje dla czynno-biernej profilaktyki najlepiej do 24 h, maksymalnie do 7 dni. Nie traktować 7 dni jako bezpiecznego czasu oczekiwania.

## 5. Serologia i status źródła

W PGE HBV 2026 zaleca się:
- u źródła, po uzyskaniu zgody: HBsAg i anty-HBc total;
- u osoby eksponowanej: HBsAg i anty-HBc total, a jeżeli była szczepiona — również anty-HBs;
- dodatni HBsAg lub nieznany status źródła: po wykluczeniu zakażenia HBV u eksponowanego wdrożyć PEP;
- źródło HBsAg(-) i anty-HBc total(-): można wstrzymać dalszą swoistą profilaktykę;
- źródło anty-HBc total(+) przy ekspozycji osoby w immunosupresji: PGE zaleca wdrożenie PEP mimo niskiego ryzyka.

Aplikacja powinna przechowywać daty i wartości badań, nie tylko odpowiedzi „dodatni/ujemny”. Nie może sama interpretować złożonych profili serologicznych jako rozpoznania ani wykluczać zakażenia bez oceny klinicznej.

## 6. HBIG i szczepionka — bezpieczeństwo wdrożenia

- HBIG jest produktem leczniczym o odrębnej ChPL, dawkowaniu, drodze podania, dostępności i ograniczeniach. APS nie może wpisywać jednej uniwersalnej dawki bez wskazania konkretnego preparatu i sprawdzenia aktualnej ChPL.
- Przy wskazaniu do jednoczesnej profilaktyki czynno-biernej szczepionkę i HBIG podaje się w różne miejsca anatomiczne; nie wolno mieszać w jednej strzykawce.
- Wymagane są: dokładna nazwa preparatu HBIG, dawka/jednostki, droga podania, data/godzina, numer serii, miejsce podania oraz osoba wykonująca.
- Należy odnotować, że HBIG może wpływać na interpretację późniejszego anty-HBs. Termin kontroli serologicznej musi być ustalany zgodnie z protokołem klinicznym i ChPL, nie według jednego domyślnego terminu dla wszystkich.
- Ciąża i karmienie piersią nie są według PGE HBV 2026 przeciwwskazaniem do profilaktyki czynno-biernej.

## 7. Braki w aktualnym APS

1. Brak algorytmu `hepatitis-b-post-exposure` w katalogu PEP.
2. Brak rozpoznania rodzaju ekspozycji i czasu od zdarzenia.
3. Brak pól statusu źródła HBsAg: dodatni, ujemny, nieznany; brak możliwości odnotowania anty-HBc total i zgody na badanie.
4. Brak rozdzielenia: nigdy nieszczepiony, niepełny cykl, pełny cykl z udokumentowaną odpowiedzią, pełny cykl bez oznaczonej odpowiedzi, odpowiedź <10, potwierdzony non-responder po wielu cyklach, ozdrowieniec.
5. Brak reguł dla HBIG: jedna dawka vs dwie dawki w odstępie miesiąca, wskazania i osobna dokumentacja produktu.
6. Brak rozdzielenia ekspozycji zawodowej od pozazawodowej oraz przekierowania do pełnej oceny HIV/HCV.
7. Brak alarmów pilności i zakazu oczekiwania na badania przy wskazaniu do natychmiastowej PEP.
8. Brak walidacji niezgodnych lub brakujących danych; np. nie można uznać pacjenta za chronionego na podstawie samej deklaracji szczepienia.
9. Brak testów dla wszystkich komórek tabeli PSO 2027 i scenariuszy brzegowych.

## 8. Minimalny zestaw testów przed implementacją

- Nieszczepiony + HBsAg(+) → HBIG + rozpoczęcie pełnego cyklu.
- Nieszczepiony + HBsAg(-) → pełny cykl bez automatycznego HBIG.
- Nieszczepiony + źródło nieznane → pełny cykl; decyzja o HBIG wymaga oceny ryzyka.
- Udokumentowany responder anty-HBs ≥10 → brak PEP swoistej niezależnie od źródła.
- Szczepiony, anty-HBs <10 + HBsAg(+) → HBIG + dawka przypominająca.
- Szczepiony, anty-HBs <10 + źródło ujemne → dawka przypominająca.
- Nieznana odpowiedź + źródło dodatnie → oznaczyć anty-HBs; nie opóźniać pilnej oceny.
- Potwierdzony non-responder po wielu cyklach + źródło dodatnie → 2 dawki HBIG w odstępie miesiąca.
- Potwierdzony non-responder + źródło ujemne → brak dodatkowej swoistej PEP.
- Ozdrowieniec po HBV → brak swoistej PEP.
- Źródło anty-HBc total(+) i osoba eksponowana w immunosupresji → pilna ocena PEP.
- Ekspozycja seksualna, błon śluzowych, przezskórna, uszkodzonej skóry.
- Czas ekspozycji 12 h, 24 h, 7 dni i ponad 7 dni — bez traktowania granicy jako automatycznego „braku sensu konsultacji”.
- Ciąża/karmienie piersią — nie blokować automatycznie PEP.
- Brak danych, niezgodna historia szczepień, nieznany wynik serologii — zawsze skierowanie do pilnej oceny, nie automatyczna decyzja.

## 9. Granice kompetencji i UX

To nie może być zwykły ekran kwalifikacji do szczepienia w aptece. PEP HBV jest pilnym postępowaniem klinicznym. Aplikacja powinna:
- wyświetlać wyraźny komunikat „pilna ocena lekarska / procedura poekspozycyjna — nie czekaj na standardową wizytę”;
- umożliwiać zebranie danych i przygotowanie przekazania do lekarza/SOR/medycyny pracy;
- nie wydawać samodzielnej dyspozycji podania HBIG ani szczepionki;
- nie utożsamiać uprawnienia do szczepienia w aptece z kompetencją do prowadzenia całej PEP;
- nie zastępować procedury ekspozycji zawodowej ani oceny HIV/HCV.

## 10. Konkluzja

PSO 2027 zawiera krajową tabelę PEP HBV, a PGE HBV 2026 rozszerza ją o badania źródła i osoby eksponowane oraz szczególne sytuacje kliniczne. APS nie ma obecnie algorytmu HBV PEP. Przed implementacją należy przygotować oddzielną ścieżkę, uzgodnić rozbieżności źródeł z lekarzem chorób zakaźnych/epidemiologiem, sprawdzić ChPL dostępnych preparatów HBIG i szczepionek oraz zbudować pełny zestaw testów.

**Kod aplikacji nie został zmieniony. Nie uruchamiano testów ani buildu.**
