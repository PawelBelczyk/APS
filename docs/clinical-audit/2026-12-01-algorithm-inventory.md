# APS — audyt algorytmów kwalifikacji
Data audytu: 2026-12-01
Zakres: gałąź `main` repozytorium `PawelBelczyk/APS`
Status: audyt kodu i kompletności źródeł; NIE jest to zatwierdzenie kliniczne ani dopuszczenie do użycia w opiece nad pacjentem.

## 1. Inwentaryzacja

Rejestr `src/data/qualificationAlgorithms.ts` składa się z:
- 21 algorytmów rutynowych / modułów szczepień (w tym 10 modułów wygenerowanych przez wspólną funkcję szablonową);
- 1 odrębnego algorytmu profilaktyki poekspozycyjnej tężca (PEP), który nie jest rutynową ścieżką apteczną.

Moduły:
1. Półpasiec — Shingrix (`shingles.ts`).
2. MMR — Priorix (`live-vaccines.ts`).
3. HPV — Gardasil 9 i Cervarix (`hpv.ts`).
4. RSV — Abrysvo i Arexvy (`rsv.ts`).
5. Pneumokoki — wspólny algorytm historii PCV/PPSV (PCV13/15/20/21, PPSV23) (`pneumococci.ts`).
6. KZM — FSME-IMMUN i Encepur (`kzm.ts`).
7. Grypa — rodzina preparatów sezonowych, m.in. Influvac/Vaxigrip/Efluelda (`influenza.ts`).
8. COVID-19 — Spikevax XFG 2026/2027 (`covid19.ts`).
9. Krztusiec / Tdap — produkt zależny od wyboru (`pertussis.ts`).
10. WZW A (`additional-vaccines.ts`).
11. WZW B (`additional-vaccines.ts`).
12. Ospa wietrzna (`additional-vaccines.ts`).
13. Td — dawka przypominająca (`additional-vaccines.ts`).
14. Dur brzuszny — moduł deklaruje wyłącznie preparat iniekcyjny (`additional-vaccines.ts`).
15. Żółta gorączka (`additional-vaccines.ts`).
16. Polio IPV (`additional-vaccines.ts`).
17. Meningokoki B (`additional-vaccines.ts`).
18. Meningokoki ACWY (`additional-vaccines.ts`).
19. Tdap-IPV (`additional-vaccines.ts`).
20. Tężec PEP po zranieniu — odrębna ścieżka medyczna (`tetanus-post-exposure.ts`).

Uwaga: licznik 21 modułów rutynowych wynika z rejestru (Shingrix 1, MMR 1, HPV 2, RSV 2, pneumokoki 1, KZM 1, grypa 1, COVID 1, krztusiec 1, dodatkowe 10). PEP jest liczony osobno.

## 2. Ustalenia krytyczne

### KRYTYCZNE — silnik wspólny
- `commonRules` są dołączane do większości algorytmów. Wspólna reguła `known-severe-product-hypersensitivity` ustawia `do_not_vaccinate` przy odpowiedzi „tak”. To jest poprawne tylko dla potwierdzonego przeciwwskazania odnoszącego się do konkretnego produktu/składnika; nie może utożsamiać każdej ciężkiej reakcji po poprzednim szczepieniu z udowodnioną alergią na składnik.
- Wspólny model pytania `severe-allergy-to-product` nie rozdziela: anafilaksji po konkretnej dawce, reakcji niealergicznej, reakcji o nieustalonej etiologii oraz potwierdzonej nadwrażliwości na składnik. Wymaga rozdzielenia na „nie podawać podejrzanego produktu do czasu wyjaśnienia” i „potwierdzone przeciwwskazanie z ChPL”.
- Wynik `proceed_to_full_assessment` nie oznacza zgody na podanie. Komentarz w evaluatorze to zaznacza; interfejs i testy muszą zachować tę granicę.
- Reguły o ostrej chorobie, krwawieniu i alergii są wspólne, ale ich zastosowanie musi uwzględniać drogę podania i konkretną ChPL. Nie wolno automatycznie kopiować tej samej konsekwencji dla wszystkich produktów.
- Walidacja strukturalna i testy jednostkowe nie potwierdzają poprawności medycznej treści.

### KRYTYCZNE — 10 modułów dodatkowych
Wszystkie 10 algorytmów z `additional-vaccines.ts` powstaje przez `createDraft()`. Mają ogólne pytanie o wskazanie i historię dawek, ale nie mają reguł produktowo-specyficznych ani identyfikatora konkretnego produktu. `productId` ma wartość `product-to-be-confirmed-...`, a źródła wskazują jedynie ogólny rejestr URPL i portal Szczepienia.Info.
Dotyczy: WZW A, WZW B, ospa wietrzna, Td, dur brzuszny, żółta gorączka, IPV, MenB, MenACWY, Tdap-IPV.
Wniosek: są to szkielety demonstracyjne, nie kompletne algorytmy kwalifikacji. Nie można ich zweryfikować według ChPL do czasu wskazania konkretnego produktu i zbudowania osobnych reguł.

### WYSOKIE — rodziny produktów mieszane w jednym algorytmie
- Grypa: Influvac, Vaxigrip i Efluelda nie mogą dzielić bezwarunkowo jednej tabeli wieku, wskazań, dawkowania, składu i przeciwwskazań.
- KZM: FSME-IMMUN i Encepur mają różne charakterystyki produktu, schematy, grupy wieku i skład. Wspólna ścieżka wymaga jawnego wyboru produktu przed oceną dawek/alergii.
- Pneumokoki: algorytm obejmuje kilka różnych produktów i sekwencji. Każda kombinacja wcześniejszych PCV/PPSV i odstępów musi być walidowana osobno, z odróżnieniem rejestracji, zaleceń krajowych i kryteriów realizacji.
- HPV: Gardasil 9 i Cervarix muszą mieć oddzielne schematy, wiek, wskazania i zasady kontynuacji. Nie wolno zamieniać produktów w rozpoczętym cyklu bez podstawy w ChPL/wytycznych.
- RSV: Abrysvo i Arexvy mają różne wskazania (w tym odrębne zastosowanie w ciąży dla Abrysvo). Nie wolno współdzielić reguł ciążowych ani schematów.
- Krztusiec: konkretny produkt musi być wybierany i sprawdzany przed kwalifikacją; różne preparaty Tdap/Tdap-IPV/Td nie są zamienne.

### WYSOKIE — brak pełnej ścieżki danych
- Pytania o historię dawek wymagają danych: nazwa produktu, data, numer dawki, udokumentowanie źródła i kompletność historii. Odpowiedź „tak” bez tych danych powinna zatrzymać automatyczne przejście.
- Odpowiedź „nie wiem” musi pozostać odrębna od „nie”; sprawdzić to w każdym pytaniu i w mapowaniu profilu pacjenta.
- Pytania warunkowe muszą być testowane przy zmianie odpowiedzi nadrzędnej, aby stare odpowiedzi w ukrytych pytaniach nie wpływały na wynik.
- Dla szczepionek żywych osobno walidować ciążę, niedobory odporności, leki immunosupresyjne, preparaty krwi/immunoglobuliny i odstępy od innych szczepionek żywych.
- PEP tężca jest ścieżką urazową i wymaga pilnej oceny lekarskiej; nie może być prezentowana jako rutynowa usługa apteczna ani jako samodzielna decyzja farmaceuty.

## 3. Wstępne kontrole względem oficjalnych ChPL

Poniższe dokumenty odnaleziono w oficjalnych źródłach. To początek walidacji źródłowej; nie oznacza jeszcze sprawdzenia wszystkich punktów ChPL i wszystkich reguł algorytmu.

| Produkt | Oficjalne źródło | Wstępna uwaga |
|---|---|---|
| Priorix | https://rejestry.ezdrowie.gov.pl/api/rpl/medicinal-products/22425/characteristic | ChPL obejmuje m.in. przeciwwskazania: ciąża, ciężki niedobór odporności, określone leczenie immunosupresyjne i nadwrażliwość na neomycynę/składnik. Wspólna reguła „ciężka alergia” wymaga rozróżnienia alergii na neomycynę od kontaktowego zapalenia skóry. |
| FSME-IMMUN 0,5 ml | https://rejestry.ezdrowie.gov.pl/api/rpl/medicinal-products/16072/characteristic | Wskazanie od 16 lat; schemat 3 dawek, pierwsze dwie standardowo w odstępie 1–3 miesięcy, z możliwością schematu przyspieszonego. |
| Encepur Adults | https://rejestry.ezdrowie.gov.pl/api/rpl/medicinal-products/19267/characteristic | Wskazanie od 12 lat i odrębne schematy klasyczny/przyspieszony; nie można stosować bezwarunkowo schematu FSME-IMMUN. |
| Boostrix | https://rejestry.ezdrowie.gov.pl/api/rpl/medicinal-products/21134/characteristic | Wskazanie booster od 4 lat; ChPL zawiera szczególne przeciwwskazanie po encefalopatii w ciągu 7 dni po szczepionce z komponentem krztuścowym oraz odrębne informacje o ciąży. |
| Boostrix Polio | https://rejestry.ezdrowie.gov.pl/api/rpl/medicinal-products/18230/characteristic | Produkt skojarzony ma własne wskazania i dawkowanie; nie należy traktować go jak samego Tdap lub IPV. |
| Gardasil 9 | https://www.ema.europa.eu/pl/medicines/human/EPAR/gardasil-9 | Oficjalna informacja produktowa EMA zaktualizowana 08.09.2026; osobno sprawdzić punkty 4.1–4.6 i schematy dla wieku. |
| Capvaxive | https://www.ema.europa.eu/pl/medicines/human/EPAR/capvaxive | EMA potwierdza wskazanie od 18 lat; trzeba uwzględnić zaktualizowaną informację produktową 19.10.2026. |
| Prevenar 20 | https://www.ema.europa.eu/en/medicines/human/EPAR/prevenar-20 | Oficjalna dokumentacja EMA; należy sprawdzić aktualną wersję ChPL i nie przenosić schematów na PCV21/PPSV23. |
| Abrysvo | https://www.ema.europa.eu/pl/medicines/human/EPAR/abrysvo | Informacja produktowa EMA zaktualizowana 14.09.2026; oddzielić immunizację matki w ciąży od wskazania dla dorosłych. |
| Arexvy | https://www.ema.europa.eu/en/medicines/human/EPAR/arexvy | Informacja produktowa EMA zaktualizowana 20.08.2026; wskazania nie mogą być kopiowane z Abrysvo. |
| Spikevax | https://www.ema.europa.eu/en/medicines/human/EPAR/spikevax | Spikevax XFG jest aktualną wersją wariantową; każdorazowo trzeba zweryfikować sezon, wiek, dawkę i aktualne krajowe zasady. |

## 4. Źródła, których nie uznajemy za wystarczające do walidacji ChPL
- Ogólny rejestr URPL bez wskazania konkretnego produktu i dokumentu.
- Portal edukacyjny, materiały eksperckie lub PSO jako substytut ChPL.
- ChPL produktu o podobnej nazwie, innej dawce lub innej populacji.
- Nieaktualna wersja sezonowa szczepionki przeciw grypie/COVID-19.
- Informacja o rejestracji jako dowód, że szczepienie może być wykonane w aptece.

## 5. Kolejność dalszej walidacji

1. Silnik wspólny i rozdzielenie reakcji po szczepieniu od potwierdzonego przeciwwskazania.
2. Produkty o wysokim ryzyku błędnego przeniesienia reguł: MMR/Priorix, KZM (FSME-IMMUN vs Encepur), HPV, RSV.
3. Pneumokoki — osobne tabele sekwencji i odstępów dla PCV/PPSV.
4. Grypa i COVID-19 — sezonowa wersja konkretnego preparatu.
5. Krztusiec/Tdap/Tdap-IPV/Td.
6. Dziesięć modułów szablonowych — wybór konkretnych produktów i przebudowa w pełne algorytmy.
7. PEP tężca — osobna walidacja ścieżki urazowej, z wyraźnym przekazaniem do lekarza.

## 6. Reguła akceptacji

Algorytm może uzyskać status „zweryfikowany” dopiero po zapisaniu:
- konkretnego produktu i postaci/dawki;
- wersji i daty ChPL;
- sprawdzonych punktów 4.1, 4.2, 4.3, 4.4, 4.5, 4.6 oraz 6.4/6.6, gdy mają zastosowanie;
- mapowania każdej reguły do konkretnego punktu ChPL lub odrębnego źródła zaleceń;
- testów pozytywnych, negatywnych, granicznych i nieznanych danych;
- daty i osoby dokonującej niezależnej weryfikacji klinicznej.

Do tego czasu wszystkie algorytmy pozostają wersjami szkoleniowymi wymagającymi przeglądu farmaceuty. Nie używać do podejmowania decyzji klinicznych u pacjentów.
