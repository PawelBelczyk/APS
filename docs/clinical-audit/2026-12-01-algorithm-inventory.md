# APS — audyt algorytmów kwalifikacji
Data audytu: 2026-12-01
Zakres: gałąź `main` repozytorium `PawelBelczyk/APS`
Status: historyczny audyt bazowy; NIE jest to zatwierdzenie kliniczne ani dopuszczenie do użycia w opiece nad pacjentem.

> **Aktualizacja stanu kodu — 2026-12-13:** ten dokument jest historycznym audytem bazowym, a nie opisem bieżącej implementacji. W szczególności stwierdzenie, że 10 modułów w `additional-vaccines.ts` jest wyłącznie szablonowymi szkieletami, jest nieaktualne. Aktualny kod zawiera osobne ścieżki produktowe, m.in. Havrix Adult, Engerix B, Varilrix, Varivax, M-M-RVAXPRO, Euvax B, HBVaxPro, Clodivac, Typhim Vi, Vivotif, Stamaril, Imovax Polio, Dultavax, Bexsero, Trumenba, MenQuadfi, Menveo, Nimenrix, Adacel Polio, Boostrix Polio i Twinrix Adult. Testy `tests/additional-vaccine-algorithms.test.mjs` sprawdzają rejestrację i wybrane zachowania tych ścieżek.
>
> Ta aktualizacja potwierdza wyłącznie obecność bardziej szczegółowej implementacji i testów automatycznych. **Nie potwierdza**, że każda reguła jest zgodna z najnowszą ChPL, że wszystkie kombinacje dawek i odstępów są poprawne ani że algorytmy zostały niezależnie zweryfikowane klinicznie. Każdy produkt wymaga odrębnego przeglądu źródeł i testów przypadków granicznych. Nie używać tej dokumentacji jako zgody na kwalifikację pacjentów.
>
> Wnioski dotyczące wspólnej warstwy bezpieczeństwa również należy odczytywać według aktualnego kodu: zgłoszona ciężka reakcja po produkcie prowadzi obecnie do `medical_review` i wstrzymania podania w aptece do wyjaśnienia, a nie do automatycznego rozpoznania potwierdzonego przeciwwskazania. Chroni to rozróżnienie między podejrzeniem reakcji a potwierdzoną nadwrażliwością na składnik.
>
> Dalszy audyt powinien zaczynać się od bieżącego `main`, nie od historycznego stanu z 2026-12-01.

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


## 7. Szczegółowa walidacja ChPL — Priorix (MMR)

Źródło pierwotne: polska ChPL w Rejestrze Produktów Leczniczych, karta Priorix:
https://rejestry.ezdrowie.gov.pl/api/rpl/medicinal-products/22425/characteristic

Sprawdzone punkty:
- **4.1 — wskazanie:** czynne uodparnianie przeciw odrze, śwince i różyczce od ukończenia 9. miesiąca życia, także młodzieży i dorosłych. Moduł aplikacji ograniczony do dorosłych jest ograniczeniem zakresu APS, a nie ograniczeniem wskazania rejestracyjnego.
- **4.2 — dawkowanie i droga:** dla osób ≥12 miesięcy pojedyncza dawka 0,5 ml, druga zgodnie z oficjalnymi zaleceniami. Możliwe podanie podskórne lub domięśniowe; przy trombocytopenii/zaburzeniach krzepnięcia ChPL wskazuje drogę podskórną. Moduł nie powinien sprowadzać każdego ryzyka krwawienia do ogólnego skierowania lekarskiego bez uwzględnienia drogi podania i możliwości realizacji w punkcie.
- **4.3 — przeciwwskazania:** nadwrażliwość na substancje czynne/składniki/neomycynę; bieżąca lub niedawna terapia immunosupresyjna; ciężki humoralny lub komórkowy niedobór odporności; ciąża. Kontaktowe zapalenie skóry po neomycynie wyraźnie nie jest przeciwwskazaniem.
- **4.4 — ostrzeżenia:** po natychmiastowych reakcjach po spożyciu jaj (anafilaktycznych/anafilaktoidalnych lub innych natychmiastowych, np. uogólniona pokrzywka, obrzęk, duszność, hipotensja/wstrząs) wymagana jest szczególna ostrożność i dostęp do leczenia reakcji nadwrażliwości; to nie jest zapisane jako automatyczne przeciwwskazanie. Wymagana identyfikowalność: nazwa i numer serii.
- **4.5 — interakcje:** jednoczesne podanie jest dopuszczone z określonymi szczepionkami; w razie niejednoczesnego podania różnych żywych szczepionek atenuowanych należy zachować co najmniej miesiąc. Po immunoglobulinie/transfuzji krwi wymagany odstęp zależny od produktu/dawki, od 3 do 11 miesięcy.
- **4.6 — ciąża/laktacja:** nie szczepić w ciąży; unikać zajścia w ciążę przez 1 miesiąc po szczepieniu.
- **6.6 — przygotowanie:** wymaga rekonstytucji zgodnie z ChPL; instrukcja przygotowania musi być dostępna w procedurze wykonawczej.

### Ocena implementacji Priorix

| Obszar | Wynik | Uzasadnienie / działanie |
|---|---|---|
| Wiek i zakres modułu | Zgodny z zakresem treningowym | Moduł jest dla dorosłych; nie wolno sugerować, że sama ChPL ogranicza wskazanie do dorosłych. |
| Ciąża | Zgodny | Reguła `do_not_vaccinate` odpowiada pkt 4.3; odroczenie starań o ciążę przez 1 miesiąc zgodne z 4.6. |
| Ciężki niedobór odporności | Częściowo zgodny | Reguła blokująca jest zasadna, ale trzeba rozróżnić ciężki niedobór od wybranych niedoborów, w których ChPL dopuszcza rozważenie szczepienia po ocenie korzyści/ryzyka. |
| Immunosupresja | Wymaga doprecyzowania | Pytanie/reguła musi odróżniać bieżącą/niedawną terapię i wysokie dawki od miejscowych/niskich dawek kortykosteroidów, które ChPL wymienia jako niebędące przeciwwskazaniem. |
| Neomycyna | Zgodny z zastrzeżeniem | Reguła poprawnie odróżnia nadwrażliwość od kontaktowego zapalenia skóry. |
| Alergia na białko jaja | Zgodny, zachować ostrożność | `medical_review` jest konserwatywne; nie zmieniać na automatyczne przeciwwskazanie. |
| Krwawienie/trombocytopenia | Wymaga poprawy ścieżki | ChPL wskazuje podanie podskórne; wynik nie powinien automatycznie kończyć się konsultacją, jeśli punkt może zapewnić właściwą drogę i pozostałe warunki. |
| Inne szczepionki żywe | Zgodny, ale niekompletny | Reguła wymaga sprawdzenia; trzeba wyświetlić konkretny odstęp ≥1 miesiąca, gdy nie podano jednocześnie. |
| Immunoglobuliny/transfuzja | Niekompletny | Wspólne pytanie zatrzymuje ścieżkę, ale nie zapisuje rodzaju preparatu, dawki i daty, potrzebnych do wyznaczenia odstępu 3–11 miesięcy. |
| Seria i identyfikowalność | Niekompletny | Dodać obowiązkową kontrolę nazwy, numeru serii i dokumentacji dawki. |

**Wynik walidacji Priorix: częściowo zgodny; nie zatwierdzać jeszcze jako kompletny.** Najważniejsze poprawki: immunosupresja zależna od rodzaju/dawki terapii, trombocytopenia i droga podania, precyzyjny odstęp po preparatach krwi/immunoglobulinach oraz rozróżnienie ciężkiej reakcji po wcześniejszej dawce od potwierdzonej nadwrażliwości na składnik.


## 8. Szczegółowa walidacja ChPL — KZM: FSME-IMMUN 0,5 ml vs Encepur Adults

Źródła pierwotne:
- FSME-IMMUN 0,5 ml: https://rejestry.ezdrowie.gov.pl/api/rpl/medicinal-products/16072/characteristic
- Encepur Adults: https://rejestry.ezdrowie.gov.pl/api/rpl/medicinal-products/19267/characteristic

### Różnice, których algorytm musi pilnować

| Obszar | FSME-IMMUN 0,5 ml | Encepur Adults |
|---|---|---|
| Wiek z ChPL | ≥16 lat | ≥12 lat |
| Schemat podstawowy standardowy | 0; 1–3 mies.; 5–12 mies. po dawce 2 | 0; 14 dni–3 mies.; 9–12 mies. po dawce 2 |
| Schemat przyspieszony | dawka 2 po 14 dniach; dawka 3 po 5–12 mies. od dawki 2 | ekspresowy: 0, 7, 21 dni |
| Booster | <60 lat: 3 lata po dawce 3, potem co 5 lat; ≥60 lat: co 3 lata | zależy od zastosowanego schematu i wieku; dla schematu ekspresowego pierwsza dawka przypominająca 12–18 mies. po cyklu, następne odstępy zależne od wieku; dla klasycznego/szybkiego pierwsza po 3 latach; dokładną tabelę trzeba kodować z ChPL |
| Ciężka alergia na białko jaja/kurze | ciężka nadwrażliwość/anafilaksja jest przeciwwskazaniem | ChPL wymienia alergię na albuminę jaja kurzego jako przeciwwskazanie; dodatni test/ankietowe określenie „uczulony na białko kurze” bez klinicznej alergii samo w sobie nie oznacza zwiększonego ryzyka |
| Łagodniejsza alergia na jajo | zwykle nie jest przeciwwskazaniem; wymagana gotowość do pomocy | nie należy utożsamiać samego dodatniego testu z kliniczną alergią; konieczne rozróżnienie |
| Ostra choroba | odroczyć przy umiarkowanej lub ostrej chorobie, z gorączką lub bez | nie podawać w ostrej fazie choroby wymagającej leczenia ani przez co najmniej 2 tygodnie po wyleczeniu |
| Krzepnięcie | preferowane IM; SC może być rozważone, ale dane ograniczone, zwłaszcza dla szczepienia podstawowego i ≥60 lat | standardowo IM; SC może być zastosowane w uzasadnionych przypadkach, np. skaza krwotoczna |
| Immunosupresja | odpowiedź może być niewystarczająca | odpowiedź może być niewystarczająca; ChPL wspomina ocenę serologiczną i ewentualną dawkę dodatkową |
| Ciąża/laktacja | tylko gdy ochrona jest niezbędna i po starannej ocenie ryzyka/korzyści | tylko po dokładnym rozważeniu ryzyka/korzyści; brak badań bezpieczeństwa |
| Interakcje | koadministracja zgodnie z oficjalnymi zaleceniami, różne miejsca wkłucia | brak wymaganego odstępu od innych szczepień; przy kilku iniekcjach różne miejsca; po immunoglobulinie przeciw KZM odczekać ≥4 tygodnie |

### Ocena implementacji `kzm.ts`

1. **Dobrze:** moduł pyta o konkretny produkt i warunkowo rozdziela alergię na jajo dla FSME-IMMUN i Encepur.
2. **Dobrze:** ciężka reakcja anafilaktyczna na białko jaja jest rozpoznawana odrębnie dla FSME-IMMUN; reguła dla Encepur blokuje produkt przy zgłoszonej alergii na białko jaja/albuminę.
3. **Do poprawy — wysoki priorytet:** pytanie o ostrą chorobę jest wspólne. Brakuje jawnego warunku Encepur: co najmniej 2 tygodnie od wyleczenia choroby wymagającej leczenia.
4. **Do poprawy — wysoki priorytet:** algorytm pyta o wcześniejsze dawki, ale nie koduje pełnej tabeli dawek podstawowych i przypominających osobno dla obu produktów. Samo `verify_eligibility` nie zapewnia treningu schematów.
5. **Do poprawy — wysoki priorytet:** brak jawnego pola wieku ≥60 lat potrzebnego do prawidłowego wyznaczenia boosterów FSME-IMMUN.
6. **Do poprawy:** pytanie o krwawienie kieruje ogólnie do `medical_review`; powinno pokazywać różnice IM/SC między produktami oraz ograniczenia dowodów dla FSME-IMMUN.
7. **Do poprawy:** dla Encepur należy zebrać rodzaj/ciężkość reakcji na jajo, a nie używać pojedynczego pytania „alergia na białko jaja” jako równoznacznego z potwierdzoną alergią na albuminę.
8. **Do poprawy:** brak szczegółowego pola dla immunoglobuliny przeciw KZM i daty jej podania; Encepur wymaga odstępu co najmniej 4 tygodni.
9. **Do poprawy:** dla FSME-IMMUN immunoglobuliny/transfuzje nie są opisane tym samym odstępem co Encepur — nie wolno kopiować reguły 4 tygodni.
10. **Do poprawy:** ChPL obu produktów wymaga zapisania nazwy i numeru serii; kontrola identyfikowalności powinna być częścią checklisty wykonawczej.

**Wynik walidacji KZM: częściowo zgodny; nie zatwierdzać.** Algorytm prawidłowo rozpoznaje konieczność wyboru produktu, ale nie ma jeszcze wystarczająco kompletnej logiki schematów, boosterów, okresu po ostrej chorobie, serologii/immunosupresji i różnic w drogach podania.


## 9. Szczegółowa walidacja ChPL — Gardasil 9 (HPV)

Źródło pierwotne: EMA, polska informacja o produkcie Gardasil 9 (ChPL w Aneksie I):
https://www.ema.europa.eu/pl/documents/product-information/gardasil-9-epar-product-information_pl.pdf
Wersja produktu na stronie EMA: aktualizacja 08.09.2026.

Sprawdzone punkty:
- **4.1:** wskazanie do czynnego uodparniania osób od 9. roku życia przeciw chorobom wywoływanym przez 9 typów HPV.
- **4.2:** jeżeli pierwsza dawka podana w wieku 9–14 lat: schemat 2-dawkowy 0 i 6–12 miesięcy (druga dawka nie wcześniej niż 5 miesięcy po pierwszej); jeśli odstęp krótszy niż 5 miesięcy — trzecia dawka. Dopuszczalny jest również schemat 3-dawkowy 0, 2, 6 miesięcy. Jeśli pierwsza dawka w wieku ≥15 lat: schemat 3-dawkowy 0, 2, 6 miesięcy; minimalne odstępy 1 miesiąc między dawką 1 i 2 oraz 3 miesiące między dawką 2 i 3, cykl w ciągu roku.
- **4.2:** zaleca się dokończenie cyklu Gardasil 9 tym samym produktem; nie przeprowadzono badań dla mieszanego schematu z innymi szczepionkami HPV. Brak ustalonej potrzeby dawki przypominającej.
- **4.2:** podanie wyłącznie domięśniowe; nie podawać donaczyniowo, podskórnie ani śródskórnie.
- **4.3:** przeciwwskazanie to nadwrażliwość na substancję czynną/składniki; osoby z nadwrażliwością po wcześniejszym Gardasil 9 lub Gardasil/Silgard nie powinny otrzymać Gardasil 9.
- **4.4:** ciężka choroba z wysoką gorączką — odroczyć; łagodne zakażenie/stan podgorączkowy nie jest przeciwwskazaniem. Szczepionka profilaktyczna, nie leczy istniejącej infekcji HPV. Przy immunosupresji odpowiedź może być słabsza. Trombocytopenia/zaburzenia krzepnięcia wymagają ostrożności z uwagi na IM. Obserwacja po szczepieniu około 15 minut z uwagi na omdlenia.
- **4.5:** koadministracja dopuszczona m.in. z dTap, dT-IPV, dTap-IPV; nie ma danych bezpieczeństwa/immunogenności u osób, które otrzymały immunoglobuliny lub produkty krwiopochodne w ciągu 3 miesięcy przed szczepieniem.
- **4.6:** w ciąży odroczyć pozostałe dawki do zakończenia ciąży; karmienie piersią jest dopuszczone.

### Ocena implementacji HPV

| Obszar | Wynik | Uzasadnienie / działanie |
|---|---|---|
| Oddzielenie Gardasil 9 i Cervarix | Dobre | Dwa osobne algorytmy i productId; zachować rozdzielenie. |
| Wiek pierwszej dawki i schemat 2/3 dawek | Zgodny dla Gardasil 9 | Kod rozróżnia wiek przy pierwszej dawce i podaje schemat 0–2–6 dla ≥15 lat. Dla 9–14 lat trzeba w regule/UX pokazać minimum 5 miesięcy między dawkami. |
| Kontynuacja tym samym produktem | Zgodny | Nie zakładać wymienności Gardasil 9 i Cervarix; ChPL Gardasil 9 nie potwierdza schematu mieszanego. |
| Ciąża | Zgodny | Odroczenie pozostałych dawek do zakończenia ciąży. |
| Istniejące zakażenie HPV | Zgodny | Nie jest przeciwwskazaniem, ale szczepionka nie leczy istniejącej infekcji. |
| Immunosupresja | Wymaga doprecyzowania | ChPL mówi o możliwej słabszej odpowiedzi; nie jest to automatyczne przeciwwskazanie. Nie należy przedstawiać samej immunosupresji jako zakazu. |
| Krzepnięcie | Wymaga doprecyzowania | ChPL wskazuje ostrożność przy IM; automatyczne `medical_review` może być nadmierne bez opisu ryzyka i procedury. |
| Omdlenia | Zgodny | Należy zachować pozycję bezpieczną i obserwację około 15 minut. |
| Koadministracja | Niepełny | Dodać jawne dopuszczenie z dTap/dT-IPV/dTap-IPV, różne miejsca wkłucia oraz ograniczenie dotyczące niedawnych immunoglobulin/produktów krwiopochodnych. |
| Identyfikowalność | Niepełny | Dodać zapis nazwy i numeru serii. |

**Wynik Gardasil 9: częściowo zgodny.** Schematy wieku i kontynuacja tym samym produktem są zasadniczo odzwierciedlone. Do poprawy: wyświetlenie minimalnych odstępów, koadministracja, okres po produktach krwiopochodnych, nieprzesadne blokowanie immunosupresji/krzepnięcia oraz identyfikowalność. Cervarix pozostaje osobnym zadaniem walidacyjnym — nie przenosić automatycznie ustaleń Gardasil 9 na Cervarix.


## 10. Szczegółowa walidacja ChPL — RSV: Abrysvo i Arexvy

Źródła pierwotne:
- Abrysvo: https://www.ema.europa.eu/pl/medicines/human/EPAR/abrysvo (informacja produktowa zaktualizowana 14.09.2026)
- Arexvy: https://www.ema.europa.eu/en/medicines/human/EPAR/arexvy (informacja produktowa zaktualizowana 20.08.2026)
- Abrysvo ChPL, pełny tekst: https://www.ema.europa.eu/en/documents/product-information/abrysvo-epar-product-information_en.pdf

### Abrysvo — punkty ChPL

- **4.1:** dwa odrębne wskazania: aktywne uodparnianie osób ≥18 lat oraz szczepienie ciężarnych w celu biernej ochrony niemowląt od urodzenia do 6. miesiąca życia.
- **4.2:** ciężarna — pojedyncza dawka 0,5 ml między 24. a 36. tygodniem ciąży; dorosły ≥18 lat — pojedyncza dawka 0,5 ml; potrzeba ponownego szczepienia nie została ustalona. Także osoby z immunosupresją otrzymują pojedynczą dawkę; potrzeba drugiej dawki nie została ustalona.
- **4.2:** wyłącznie domięśniowo w mięsień naramienny; nie mieszać z innymi szczepionkami/produktami.
- **4.3:** przeciwwskazaniem jest nadwrażliwość na substancję czynną lub składniki.
- **4.4:** odroczyć przy ostrej chorobie gorączkowej; łagodne przeziębienie nie wymaga odroczenia. Ostrożność przy trombocytopenii/zaburzeniach krzepnięcia z powodu IM. Skuteczność może być niższa przy immunosupresji. Wymagana identyfikowalność: nazwa i numer serii.
- **4.5:** można podawać jednocześnie ze szczepionkami przeciw grypie sezonowej i szczepionkami mRNA przeciw COVID-19. Zalecany minimalny odstęp 2 tygodni od Tdap; odpowiedź na komponenty krztuścowe była niższa przy koadministracji, a kryterium non-inferiority nie zostało spełnione.
- **4.6:** ciąża jest wskazaniem do stosowania w oknie 24–36 tygodni; karmienie piersią — brak pewności, czy szczepionka przenika do mleka, ale brak wykazanych niekorzystnych skutków u karmionych niemowląt.

### Arexvy — istotna zmiana wskazania

EMA zatwierdziła rozszerzenie wskazania Arexvy na osoby dorosłe ≥18 lat ze zwiększonym ryzykiem choroby RSV (zmiana informacji produktowej w 2026 r.). Nie wolno utrzymywać uproszczonej reguły „Arexvy tylko ≥50 lat”. Dla osób 18–49 lat wymagane jest jednak udokumentowanie zwiększonego ryzyka i zgodność z oficjalnymi zaleceniami. Arexvy nie jest preparatem do szczepienia ciężarnych w celu biernej ochrony niemowląt — tę ścieżkę ma Abrysvo.

### Ocena implementacji `rsv.ts`

| Obszar | Wynik | Uzasadnienie / działanie |
|---|---|---|
| Oddzielenie Abrysvo i Arexvy | Dobre | Dwa osobne algorytmy i productId; zachować rozdzielenie. |
| Abrysvo — ciąża 24–36 tyg. | Zasadniczo zgodny | Sprawdzić granice tygodni i sposób liczenia ukończonych tygodni; nie przenosić tej ścieżki do Arexvy. |
| Abrysvo — dorośli ≥18 | Wymaga rozdzielenia | ChPL obejmuje dorosłych ≥18 lat, ale polskie rekomendacje/finansowanie mogą zawężać grupę. Interfejs musi osobno pokazać „wskazanie rejestracyjne” i „kryteria krajowe/finansowanie”. |
| Abrysvo — immunosupresja | Zgodny | Nie jest automatycznym przeciwwskazaniem; ChPL dopuszcza pojedynczą dawkę, ale skuteczność może być niższa. |
| Abrysvo — Tdap | Zgodny, doprecyzować | Zachować zalecany odstęp ≥2 tygodni i ostrzeżenie o niższej odpowiedzi na komponenty krztuścowe przy jednoczesnym podaniu. |
| Abrysvo — ponowna dawka | Zgodny | ChPL nie ustala potrzeby ponownego szczepienia; historia poprzedniej dawki wymaga weryfikacji, nie automatycznego boostera. |
| Arexvy — wiek 18–49 | Wymaga kontroli wersji | Kod ma ścieżkę dla zwiększonego ryzyka; potwierdzić, że aktualna ChPL i krajowe rekomendacje są odzwierciedlone i źródło nie jest starsze niż rozszerzenie wskazania. |
| Arexvy — ciąża | Zgodny kierunkowo | Nie przenosić wskazania Abrysvo dla ciężarnych na Arexvy. |
| Oba produkty — krzepnięcie | Wymaga doprecyzowania | ChPL wymaga ostrożności przy IM; samo zaburzenie krzepnięcia nie jest automatycznym przeciwwskazaniem. |
| Oba produkty — identyfikowalność | Niepełny | Dodać obowiązkowy zapis nazwy i numeru serii. |

**Wynik RSV: częściowo zgodny.** Struktura dwóch odrębnych produktów jest prawidłowa, a kluczowa różnica wskazań jest uchwycona. Do poprawy: wyraźne rozdzielenie wskazania rejestracyjnego od polskich rekomendacji/refundacji, kontrola granic wieku/tygodnia ciąży, szczegółowe warunki koadministracji Abrysvo z Tdap i identyfikowalność. Dla Arexvy obowiązkowo utrzymywać aktualność po rozszerzeniu wskazania na osoby ≥18 lat ze zwiększonym ryzykiem.


## 11. Wstępna walidacja ChPL — pneumokoki (PCV20 / PCV21)

Źródła pierwotne:
- Prevenar 20 (PCV20): https://www.ema.europa.eu/en/medicines/human/EPAR/prevenar-20
- Capvaxive (PCV21): https://www.ema.europa.eu/pl/medicines/human/EPAR/capvaxive
- PSO 2027: https://www.gov.pl/attachment/1ec378a8-e24d-4b17-a3a3-d9f2bba01d60

### Potwierdzone dla Capvaxive
- EMA podaje wskazanie do aktywnego uodparniania przeciw inwazyjnej chorobie pneumokokowej i zapaleniu płuc u osób dorosłych ≥18 lat.
- Produkt jest 21-walentną szczepionką skoniugowaną; nie jest tym samym produktem co PCV20.
- Zalecana dawka w dokumentacji EMA: pojedyncze wstrzyknięcie domięśniowe.
- Dokumentacja produktowa Capvaxive została zaktualizowana 19.10.2026.
- Wskazanie rejestracyjne ≥18 lat trzeba odróżniać od polskich rekomendacji i kryteriów realizacji/finansowania, które mogą wskazywać węższe grupy.

### Ocena implementacji `pneumococci.ts`
1. **Dobrze:** pytania o PCV13, PCV15, PCV20, PCV21 i PPSV23 są rozdzielone; algorytm nie traktuje PCV20 i PCV21 jako tego samego preparatu.
2. **Dobrze:** nieznana lub mieszana historia szczepień nie jest automatycznie uznawana za brak wcześniejszych dawek.
3. **Do poprawy — krytyczne:** algorytm używa wspólnego product family, a nie wyboru konkretnego preparatu przed oceną schematu. Należy wymagać wyboru planowanego produktu (PCV20 vs PCV21 vs PPSV23) przed podaniem konkretnej rekomendacji.
4. **Do poprawy — krytyczne:** algorytm łączy wskazanie rejestracyjne z krajowym kryterium wieku/ryzyka. UI musi osobno pokazać: wskazanie ChPL, rekomendację PSO/ekspercką, uprawnienie do szczepienia w aptece oraz finansowanie.
5. **Do poprawy — wysoki priorytet:** PCV13/PCV15/PCV20/PCV21/PPSV23 i ich sekwencje wymagają odrębnych tabel odstępów. Nie wolno wyprowadzać odstępu z samego faktu „otrzymał PCV”.
6. **Do poprawy:** po PCV20/PCV21 nie planować automatycznej kolejnej dawki; sprawdzić szczególne sytuacje, w tym HSCT i immunosupresję, zgodnie z aktualnymi zaleceniami.
7. **Do poprawy:** trzeba rozdzielić schematy dla osób dotychczas nieszczepionych, po PCV13, po PCV15, po PPSV23, po PCV20, po PCV21 oraz po kombinacji PCV+PPSV.
8. **Do poprawy:** zweryfikować osobno wskazania, przeciwwskazania, drogę podania, koadministrację i identyfikowalność PCV20 i PCV21 z aktualnymi pełnymi polskimi ChPL.

**Wynik pneumokoki: częściowo zgodny na poziomie rozróżnienia produktów i historii, niezatwierdzony na poziomie kompletności schematów.** Pełna walidacja wymaga weryfikacji pełnych, aktualnych ChPL PCV20, PCV21, PCV13, PCV15 i PPSV23 oraz odrębnego zestawu testów dla każdej sekwencji.


## 12. Aktualizacja po scaleniu PR #17 — 2026-12-01, 11:45 UTC

Scalono do `main` PR #17: https://github.com/PawelBelczyk/APS/pull/17

Zakres:
- wspólna reguła udokumentowanej ciężkiej nadwrażliwości kieruje teraz do `medical_review`, a nie do bezpośredniego wyniku `do_not_vaccinate`;
- komunikat wyraźnie zatrzymuje podanie podejrzanego preparatu w aptece i kieruje pacjenta do lekarza POZ z dokumentacją reakcji;
- zachowano, że konsultacja nie znosi automatycznie przeciwwskazania z ChPL dla preparatu podejrzanego o wywołanie reakcji;
- dodano scenariusze E2E obejmujące ciężką reakcję po szczepieniu, przeciwwskazanie produktowe i inne krytyczne ścieżki.

Commit na `main`: `bcd0676b47745054fd7b4e2d7cc699415857781c`.

Walidacja:
- GitHub Actions dla commita PR przed scaleniem: `test-and-build` zakończony sukcesem.
- Po scaleniu uruchomił się nowy workflow `test-and-build`; jego wynik należy sprawdzić przed uznaniem commita za zweryfikowany.

## 13. Stan końcowy audytu — zakres nadal otwarty

To nie jest zamknięty audyt wszystkich 21 modułów. Pełne porównanie wszystkich reguł z aktualnymi ChPL nie zostało zakończone. W szczególności nie zatwierdzono klinicznie:
- Cervarix;
- Influvac, Vaxigrip i Efluelda — osobno dla wersji sezonowych i populacji;
- aktualnej formulacji Spikevax XFG 2026/2027;
- Shingrix;
- PCV13, PCV15, PCV20, PCV21 i PPSV23 — pełnych sekwencji dla wszystkich historii szczepień;
- Boostrix, Boostrix Polio, Clodivac i pozostałych preparatów Td/Tdap/Tdap-IPV;
- dziesięciu szkiców z `additional-vaccines.ts`, dla których trzeba wybrać konkretne produkty i pobrać ich aktualne ChPL;
- ścieżki PEP tężca — osobno od rutynowej kwalifikacji aptecznej.

Weryfikacja ma przebiegać na podstawie aktualnego Rejestru Produktów Leczniczych URPL / EMA, nie ogólnych opisów. URPL wskazuje publiczny rejestr jako źródło aktualnych informacji o bezpieczeństwie; portal Szczepienia.Info udostępnia listę nazw handlowych i odnośników do ChPL:
- https://rejestrymedyczne.ezdrowie.gov.pl/rpl/search/public
- https://www.ema.europa.eu/
- https://szczepienia.pzh.gov.pl/dla-lekarzy/lista-szczepionek-oraz-chpl-do-pobrania-2/

**Status repozytorium:** kod nadal oznaczony jako `draft_requires_pharmacist_review`. Nie zmieniono statusów algorytmów na „zweryfikowane”. Raport jest dokumentacją postępu i listą blokad, nie klinicznym zatwierdzeniem aplikacji.


## 14. Audyt szczegółowy — grypa, sezon 2026/2027

**Zakres:** `src/data/qualification/algorithms/influenza.ts`; aktualne polskie ChPL Influvac, Vaxigrip i Efluelda na sezon 2026/2027; materiały NIZP PZH. Data: 2026-12-01.

### Źródła pierwotne
Lista NIZP PZH (aktualizacja 24.11.2026) i sezonowe ChPL:
- Influvac 2026/2027: https://szczepienia.pzh.gov.pl/wp-content/uploads/2026/08/Influvac-2026-2027.pdf
- Vaxigrip 2026/2027: https://szczepienia.pzh.gov.pl/wp-content/uploads/2026/08/Vaxigrip-2026-2027.pdf
- Efluelda 2026/2027: https://szczepienia.pzh.gov.pl/wp-content/uploads/2026/08/Efluelda-2026-2027.pdf
- Lista ChPL: https://szczepienia.pzh.gov.pl/dla-lekarzy/lista-szczepionek-oraz-chpl-do-pobrania-2/
- PZH — alergia na białko jaja: https://szczepienia.pzh.gov.pl/szczepionki/grypa/?strona=10

### Porównanie ChPL

| Cecha | Influvac 2026/27 | Vaxigrip 2026/27 | Efluelda 2026/27 |
|---|---|---|---|
| Typ | inaktywowana, podjednostkowa, 3-walentna | inaktywowana, split, 3-walentna | inaktywowana, split, wysokodawkowa, 3-walentna |
| Wskazanie wiekowe | od ukończenia 6 mies. | od ukończenia 6 mies. | dorośli ≥60 lat |
| Dawka dorosłych | 0,5 ml | 0,5 ml | 0,5 ml |
| Droga | IM lub głęboko SC | preferowana IM, możliwa SC | preferowana IM, możliwa SC |
| Ciąża | inaktywowana szczepionka może być stosowana w każdym trymestrze | wskazanie obejmuje kobiety w ciąży; także bierna ochrona niemowląt <6 mies. | wskazanie wyłącznie dla dorosłych ≥60 lat; brak oceny klinicznej w ciąży, ograniczone dane dla wysokiej dawki |
| GBS do 6 tyg. po wcześniejszej szczepionce przeciw grypie | w sprawdzonym punkcie ChPL nie stwierdzono odrębnego zapisu analogicznego do Vaxigrip/Efluelda | rozważyć korzyści i ryzyko | rozważyć korzyści i ryzyko |
| Małopłytkowość / koagulopatia | ostrożność przy IM; dopuszczona głęboka SC | ostrożność przy IM; dopuszczona SC | ostrożność przy IM; dopuszczona SC |
| Przechowywanie | 2–8°C, nie zamrażać, ochrona przed światłem | 2–8°C, nie zamrażać, ochrona przed światłem; ChPL podaje dane o czasowym odchyleniu temperatury | 2–8°C, nie zamrażać, ochrona przed światłem |

Wszystkie trzy preparaty sezonowe są 3-walentne i zawierają antygeny sezonu 2026/2027, ale mają różne pozostałości procesowe i różne punkty ChPL. Nie wolno traktować ich jako jednego produktu w regułach klinicznych.

### Niezgodności i luki w aktualnym algorytmie

1. **Brak rzeczywistego wyboru preparatu — krytyczne.** Algorytm używa `productId: influenza-seasonal-product-family` i zbiorczej nazwy trzech produktów. Pytanie `flu-product-confirmed` pyta tylko, czy preparat i ChPL sprawdzono, ale nie zapisuje wyboru Influvac/Vaxigrip/Efluelda. Nie da się więc wiarygodnie egzekwować ograniczeń wieku, ciąży, GBS, alergenów i drogi podania.

2. **Alergia na białko jaja — krytyczne.** Aktualna reguła dla każdego „tak” daje `proceed_to_full_assessment` i mówi „niezależnie od stopnia nasilenia”. PZH wskazuje, że osoby z ciężką reakcją po spożyciu jaja powinny być szczepione w warunkach ambulatoryjnych lub szpitalnych, a nie zwyczajnie kierowane do standardowej ścieżki aptecznej. Jednocześnie punkty 4.3 aktualnych ChPL wymieniają nadwrażliwość na pozostałości jaja jako przeciwwskazanie produktowe. Trzeba odróżnić wywiad alergii pokarmowej od potwierdzonej nadwrażliwości na składnik szczepionki, rozpoznać ciężkość reakcji i kierować ciężkie przypadki do właściwego miejsca/oceny. Nie blokować automatycznie każdej alergii na jajo, ale też nie przepuszczać wszystkich bez różnicowania.

3. **Droga podania i zaburzenia krzepnięcia — wysoka.** Reguła `flu-bleeding-risk` kieruje wszystkie przypadki do `medical_review` i opisuje wyłącznie IM. Wszystkie trzy ChPL dopuszczają SC (Influvac — głęboko SC; Vaxigrip i Efluelda — SC jako alternatywę). Algorytm powinien pytać o konkretny produkt i uwzględniać drogę dopuszczoną przez ChPL oraz procedurę punktu, zamiast zakładać IM jako jedyną możliwość. Nadal wymagana jest indywidualna ocena ryzyka.

4. **Ciąża i Efluelda — wysoka.** Ogólna reguła ciąży dopuszcza przejście do pełnej oceny, ale nie rozróżnia produktu. Efluelda jest wskazana wyłącznie u dorosłych ≥60 lat, a jej ChPL zaznacza brak klinicznej oceny w ciąży i ograniczone dane dla wysokiej dawki. Po wyborze Efluelda ciąża wymaga odrębnej weryfikacji, a nie odziedziczenia ogólnej reguły dla standardowych dawek. Vaxigrip ma osobne wskazanie w ciąży, a Influvac dopuszcza stosowanie inaktywowanej szczepionki w każdym trymestrze.

5. **GBS — wysoka.** Reguła jest poprawna kierunkowo dla Vaxigrip i Efluelda, których ChPL wymagają oceny korzyści/ryzyka przy GBS do 6 tygodni po wcześniejszym szczepieniu. Nie należy bez potwierdzenia przypisywać identycznego sformułowania Influvac; trzeba rozdzielić warunki według produktu i zamknąć weryfikację całego punktu 4.4.

6. **Koadministracja — średnia.** Algorytm podaje ogólną możliwość podania z innymi szczepionkami, ale ChPL różnią się opisem danych. Influvac wymaga różnych kończyn; Vaxigrip podaje konkretne dane o jednoczesnym stosowaniu z wybranymi szczepionkami i różne miejsca/strzykawki; Efluelda zaleca oddzielne kończyny i wskazuje ograniczone dane dotyczące jednoczesnego podania z określoną szczepionką COVID-19. Reguła powinna być zależna od wybranego produktu i współpodawanego preparatu.

7. **Ostra choroba — średnia.** ChPL Influvac mówi o chorobie przebiegającej z gorączką lub ostrym zakażeniu; Vaxigrip i Efluelda o ostrej chorobie z gorączką. Doprecyzować regułę produktu, nie stosować jednego skrótu dla wszystkich.

8. **Zakres pediatryczny — informacyjna.** Algorytm jest dla dorosłych, więc nie musi implementować pediatrycznych schematów. Powinien jednak jasno oznaczać, że dziecko jest poza zakresem modułu; obecny opis nie zastępuje pełnego schematu pediatrycznego.

9. **Źródła w kodzie — wysoka.** Moduł wskazuje starszą ChPL Influvac oraz nieoficjalne strony jako źródła Vaxigrip i Efluelda. Zastąpić je oficjalnymi sezonowymi PDF z listy NIZP PZH/URPL i przechowywać datę wersji sezonowej.

10. **Dawka w tym sezonie — niska/średnia.** Obecna reguła odpowiedzi „tak” bezpiecznie kieruje do weryfikacji. Doprecyzować, że rutynowe zalecenie dla dorosłych to jedna dawka na sezon, ale nie wyciągać automatycznego wniosku o kolejnym podaniu bez weryfikacji dokumentacji i szczególnego wskazania.

### Decyzja audytowa

**Status: NIE ZATWIERDZAĆ algorytmu grypy w obecnej postaci.** Główny problem to brak rozdzielonych ścieżek produktowych oraz zbyt szerokie reguły dla alergii na jajo, ciąży i zaburzeń krzepnięcia.

### Plan poprawek
- pozostawić wspólny przesiew dorosłego, ale dodać obowiązkowy wybór dokładnego produktu i sezonu;
- zdefiniować osobne profile: Influvac, Vaxigrip, Efluelda;
- uzależnić wskazania wiekowe, ciążę, GBS, alergeny, drogę podania i koadministrację od produktu;
- rozdzielić alergię pokarmową na jajo, potwierdzoną alergię na składnik szczepionki i anafilaksję po poprzedniej dawce;
- dla ryzyka krwawienia rozważać SC tylko wtedy, gdy dopuszcza ją ChPL wybranego produktu i procedura punktu;
- zaktualizować źródła i dodać testy dla wszystkich trzech wariantów.

**Nie wprowadzono jeszcze zmian w kodzie algorytmu grypy.** To etap audytu i specyfikacji poprawek. Status pozostaje `draft_requires_pharmacist_review`.


## 15. Szczegółowy audyt COVID-19 — Spikevax XFG 2026/2027

Pełny raport: [2026-12-01-covid19-spikevax-xfg.md](./2026-12-01-covid19-spikevax-xfg.md).

**Decyzja: NIE ZATWIERDZAĆ obecnego algorytmu COVID-19.** Najważniejsze luki: brak zbierania daty ostatniej dawki i kontroli 3-miesięcznego odstępu z ChPL; brak rozdzielenia schematu ChPL od programu MZ (w tym dodatkowej dawki dla osób ≥65 lat); brak wywiadu CLS; niedostatecznie konkretna kontrola postaci PFS i terminu ważności po rozmrożeniu. Nie zmieniono kodu — zapisano audyt i wymagania poprawek.


## 16. Szczegółowy audyt Shingrix — półpasiec

Pełny raport: [2026-12-01-shingrix.md](./2026-12-01-shingrix.md).

**Decyzja: NIE ZATWIERDZAĆ obecnego algorytmu Shingrix.** Wykryto krytyczną niejednoznaczność przygotowania produktu: moduł wymaga rekonstytucji dwóch składników, nie rozróżniając fiolki od dostępnej w polskiej ChPL ampułko-strzykawki (PFS). Pozostałe istotne luki: brak pytania o przebyte pierwotne zakażenie VZV, uproszczona obsługa dat i rodzaju wcześniejszych dawek oraz zbyt kategoryczne przypisanie zasady dotyczącej aktywnego półpaśca do ChPL. Kod nie został zmieniony.


## 17. Szczegółowy audyt Tdap — Adacel i Boostrix

Pełny raport: [2026-12-01-pertussis-tdap.md](./2026-12-01-pertussis-tdap.md).

**Decyzja: NIE ZATWIERDZAĆ obecnego algorytmu Tdap.** Wykryto brak rozróżnienia kilku ostrzeżeń i przeciwwskazań produktowych (w tym dodatkowego przeciwwskazania Boostrix po przejściowej trombocytopenii/powikłaniach neurologicznych po szczepieniu D/T), niepełną obsługę alternatywnej drogi SC przy ryzyku krwawienia oraz brak kontroli odstępu Tdap–RSV w ciąży (PSO 2027: standardowo ≥2 tygodnie, wyjątek po decyzji lekarza). Koadministracja i schemat uzupełniania niepełnej historii wymagają rozdzielenia dla Adacel i Boostrix.

**Nie zmieniono kodu i nie uruchamiano testów/builda.** Status pozostaje `draft_requires_pharmacist_review`.


## 18. Szczegółowy audyt HPV — Cervarix

Pełny raport: [2026-12-01-cervarix.md](./2026-12-01-cervarix.md).

**Decyzja: NIE ZATWIERDZAĆ ścieżki Cervarix w obecnej postaci.** Schematy wieku i dawek są zasadniczo odzwierciedlone, ale algorytm nie uwzględnia elastycznych okien 3-dawkowych, prezentacji fiolki wielodawkowej i limitu 6 godzin od otwarcia, szczegółowej koadministracji oraz informacji dotyczącej karmienia piersią. Trzeba też rozdzielić wskazanie rejestracyjne od ograniczeń ścieżki aptecznej i programu finansowania.

**Nie zmieniono kodu i nie uruchamiano testów/builda.** Status pozostaje `draft_requires_pharmacist_review`.


## 19. Audyt wspólnej warstwy bezpieczeństwa kwalifikacji

Pełny raport: [2026-12-01-shared-qualification-engine.md](./2026-12-01-shared-qualification-engine.md).

**Decyzja: NIE ZATWIERDZAĆ wspólnej warstwy jako uniwersalnego zestawu reguł.** Najważniejsze ryzyka: automatyczne odraczanie przy każdej gorączce (bez rozróżnienia łagodnej infekcji od umiarkowanej/ciężkiej choroby), pytanie o ostatnią szczepionkę żywą bez wspólnej reguły, zbyt mało danych o immunoglobulinach i produktach krwi, niejednoznaczny przepływ alergii oraz brak potwierdzonej polityki dla odpowiedzi `unknown` i priorytetyzacji reguł.

**Nie zmieniono kodu i nie uruchamiano testów/builda.** Raport definiuje wymagany kontrakt przed refaktoryzacją. Status pozostaje `draft_requires_pharmacist_review`.



## 20. Szczegółowy audyt pneumokoków — dorośli

Pełny raport: [2026-12-01-pneumococci.md](./2026-12-01-pneumococci.md).

**Decyzja: NIE ZATWIERDZAĆ obecnego algorytmu pneumokokowego.** Podstawowe wskazania i odstępy PSO 2027 są w większości odwzorowane, ale algorytm nie zbiera osobnych dat i kolejności każdej dawki, nie obsługuje wystarczająco historii PCV13 + PPSV23 (w tym potencjalnych odstępów ≥5 lat), nie wymusza wyboru produktu przed regułami bezpieczeństwa i nie rozdziela drogi podania przy ryzyku krwawienia: Prevenar 20 pozwala rozważyć SC po ocenie ryzyka, Capvaxive jest wyłącznie IM. Brakuje też jawnej kontroli kolejności PCV20/PCV21 przed PPSV23 oraz szczegółowego kontraktu dla pacjentów po HSCT.

**Nie zmieniono kodu i nie uruchamiano testów/builda.** Status pozostaje `draft_requires_pharmacist_review`.



## 21. Szczegółowy audyt KZM — FSME-IMMUN i Encepur Adults

Pełny raport: [2026-12-01-tbe.md](./2026-12-01-tbe.md).

**Decyzja: NIE ZATWIERDZAĆ obecnego algorytmu KZM.** Podstawowe schematy są w większości odwzorowane, ale wykryto brak kontroli odstępu ≥2 tygodni po wyleczeniu ostrej choroby dla Encepur Adults, brak pytania o immunoglobulinę przeciw KZM (odstęp ≥4 tygodni przed rozpoczęciem szczepienia Encepur), brak wywiadu powikłań po wcześniejszej dawce, brak kontroli lateksu w określonych prezentacjach Encepur oraz brak pytania o chorobę autoimmunologiczną istotną dla FSME-IMMUN. Wymaga doprecyzowania historia dawek, zamiana produktów i produktowe reguły drogi SC.

**Nie zmieniono kodu i nie uruchamiano testów/builda.** Status pozostaje `draft_requires_pharmacist_review`.



## 22. Szczegółowy audyt Priorix (MMR) — szczepionka żywa

Pełny raport: [2026-12-01-live-vaccines-priorix.md](./2026-12-01-live-vaccines-priorix.md).

**Decyzja: NIE ZATWIERDZAĆ obecnego algorytmu Priorix.** Wspólne pytanie o preparaty krwiopochodne/immunoglobuliny nie zbiera danych do zastosowania odstępu zależnego od produktu i dawki (ChPL Priorix: 3 do 11 miesięcy). Pytania o immunosupresję nie pokrywają pełnego zakresu przeciwwskazań z pkt 4.3. Reguła odstępu po innych żywych szczepionkach używa nieprecyzyjnego „zwykle 4 tygodnie” zamiast co najmniej jednego miesiąca. Do dopracowania pozostają: wywiad trombocytopenii po MMR, alergia na białko jaja, koadministracja zgodna z listą ChPL, laktacja i historia dawek.

**Nie zmieniono kodu i nie uruchamiano testów/builda.** Status pozostaje `draft_requires_pharmacist_review`.



## 23. Szczegółowy audyt ospy wietrznej — Varilrix

Pełny raport: [2026-12-01-varicella-varilrix.md](./2026-12-01-varicella-varilrix.md).

**Decyzja: NIE ZATWIERDZAĆ obecnego algorytmu ospy wietrznej.** Moduł jest generycznym szkieletem z placeholderem produktu, bez reguł ChPL Varilrix. Nie zbiera danych do odstępu po immunoglobulinach/transfuzji (minimum 3 miesiące), nie egzekwuje dwudawkowego schematu dla dorosłych (standardowo ≥6 tygodni; nigdy <4 tygodni), nie ma odrębnej obsługi laktacji, PEP do 72 godzin, koadministracji, pacjentów wysokiego ryzyka, kontaktów z osobami podatnymi ani ostrzeżeń o salicylanach i próbie tuberkulinowej. Brak danych o odporności jest mylony z podatnością.

**Nie zmieniono kodu i nie uruchamiano testów/builda.** Status pozostaje `draft_requires_pharmacist_review`.


## 24. Szczegółowy audyt żółtej gorączki — Stamaril

Pełny raport: [2026-12-01-yellow-fever-stamaril.md](./2026-12-01-yellow-fever-stamaril.md).

**Decyzja: NIE ZATWIERDZAĆ obecnego algorytmu.** Obecna definicja jest ogólnym szkieletem z placeholderem produktu. Brakuje m.in. oceny ryzyka podróży i kraju tranzytowego, przeciwwskazań specyficznych dla Stamaril (choroby/wycięcie grasicy, HIV, alergia na jaja/białka kurze, immunosupresja), odrębnej ścieżki dla osób ≥60 lat, ciąży i laktacji, oceny ryzyka YEL-AND/YEL-AVD oraz kontroli autoryzacji ośrodka WHO i Międzynarodowego Certyfikatu Szczepień. Dawka podstawowa to 0,5 ml; szczepienie powinno nastąpić ≥10 dni przed wjazdem do obszaru ryzyka; certyfikat IHR jest dożywotni.

**Nie zmieniono kodu i nie uruchamiano testów/builda.** Status pozostaje `draft_requires_pharmacist_review`.


## 25. Szczegółowy audyt duru brzusznego — Typhim Vi (szczepionka iniekcyjna)

Pełny raport: [2026-12-01-typhim-vi.md](./2026-12-01-typhim-vi.md).

**Decyzja: NIE ZATWIERDZAĆ obecnego algorytmu jako algorytmu Typhim Vi.** Obecna definicja jest ogólnym szkieletem z placeholderem produktu. Brakuje jawnego schematu pojedynczej dawki 0,5 ml i dawki przypominającej co 3 lata przy utrzymującym się ryzyku, kontroli terminu wyjazdu (odpowiedź ok. 1–3 tygodni), drogi SC przy trombocytopenii/zaburzeniach krzepnięcia, uwzględnienia formaldehydu i kazeiny, wpływu immunosupresji na immunogenność oraz ostrzeżenia, że preparat nie chroni przed S. Paratyphi A/B. Brakuje też produktowej listy dopuszczonej koadministracji i osobnej obsługi ciąży/laktacji.

**Nie zmieniono kodu i nie uruchamiano testów/builda.** Status pozostaje `draft_requires_pharmacist_review`. Podstawowa ChPL Sanofi 12/2024 oraz dostępny na stronie RPL dokument z 10.11.2026 zostały sprawdzone.


## 26. Szczegółowy audyt duru brzusznego — Vivotif (żywa szczepionka doustna Ty21a)

Pełny raport: [2026-12-01-vivotif-oral-ty21a.md](./2026-12-01-vivotif-oral-ty21a.md).

**Decyzja: NIE ZATWIERDZAĆ — osobny algorytm Vivotif nie istnieje.** W rejestrze znajduje się wyłącznie ogólny moduł `typhoid-adults` dla szczepionki iniekcyjnej, z typem `inactivated` i placeholderem produktu. Vivotif nie może być traktowany jako wariant Typhim Vi.

Kluczowe wymagania: osobny algorytm typu `live_attenuated`; 3 kapsułki w dniach 1, 3 i 5; kapsułka na czczo, ≥1 h przed posiłkiem, popita wodą ≤37°C, bez rozgryzania; pełny cykl zakończony ≥1 tydzień przed podróżą, ochrona po ok. 7–10 dniach od trzeciej dawki; pełny cykl przypominający po 3 latach. Bezwzględnie odrębne reguły dla niedoboru odporności/immunosupresji, ostrej choroby żołądkowo-jelitowej, antybiotyków/sulfonamidów (co najmniej 3 dni przed i po, dłużej dla długo działających), profilaktyki malarii (co najmniej 3 dni po ostatniej kapsułce), ciąży/laktacji oraz rzadkich dziedzicznych zaburzeń metabolizmu cukrów. ChPL dopuszcza koadministrację z żółtą gorączką, doustną szczepionką cholery CVD 103-HgR i doustną szczepionką polio; brak danych dla innych żywych szczepionek.

Źródła: RPL ChPL Vivotif https://rejestry.ezdrowie.gov.pl/api/rpl/medicinal-products/38609/characteristic oraz nowszy dokument RPL z 08.11.2026 wskazany na stronie https://www.gdziepolek.pl/produkty/99759/vivotif-kapsulki/charakterystyka-produktu. Przed implementacją pobrać i porównać pełny PDF z 08.11.2026 z kopią API.

**Nie zmieniono kodu, nie uruchamiano testów/builda.** Status: `not_implemented_requires_clinical_review`.


## 27. Szczegółowy audyt WZW A u dorosłych — Havrix Adult i Avaxim 160 U

Pełny raport: [2026-12-01-hepatitis-a-havrix-avaxim.md](./2026-12-01-hepatitis-a-havrix-avaxim.md).

**Decyzja: NIE ZATWIERDZAĆ obecnego algorytmu.** Obecna definicja jest generycznym szkieletem z placeholderem produktu. Havrix Adult i Avaxim 160 U różnią się objętością (1 ml vs 0,5 ml), dawką antygenu, a przede wszystkim maksymalnym oknem dawki uzupełniającej: Havrix do 5 lat, Avaxim do 36 miesięcy. Różnią się również szczegółami drogi podania, koadministracji, przeciwwskazań i informacji o ciąży/laktacji. Havrix wymaga dwóch dawek u osób z obniżoną odpornością. Wymagane są osobne reguły produktowe, data ekspozycji, dokładna historia dawek, alergie na składniki (m.in. neomycyna/formaldehyd), immunosupresja, choroby wątroby, ciąża/laktacja, immunoglobuliny i rozdzielenie profilaktyki podróżnej od PEP.

Źródła: RPL ChPL Havrix https://rejestry.ezdrowie.gov.pl/api/rpl/medicinal-products/22429/characteristic ; RPL ChPL Avaxim https://rejestry.ezdrowie.gov.pl/api/rpl/medicinal-products/19567/characteristic ; NIZP PZH, Przewodnik po szczepieniach dorosłych, wyd. 3 (2025): https://szczepienia.pzh.gov.pl/wp-content/uploads/2026/01/szczepienia_ochrona-zdrowia_wyd_3_-poprawiony.pdf.

**Nie zmieniono kodu, nie uruchamiano testów/builda.** Status: `draft_requires_pharmacist_review`. Twinrix (HAV/HBV) i profilaktyka poekspozycyjna HAV wymagają osobnych algorytmów.


## 28. Szczegółowy audyt WZW B u dorosłych — Engerix B, Euvax B, HBVaxPro

Pełny raport: [2026-12-01-hepatitis-b.md](./2026-12-01-hepatitis-b.md).

**Decyzja: NIE ZATWIERDZAĆ obecnego algorytmu WZW B.** Moduł w `additional-vaccines.ts` jest generowany przez `createDraft()`, ma placeholder produktu i ogólne pytanie o wskazanie/historię dawek. Nie ma wyboru preparatu, schematów zależnych od produktu, odrębnej obsługi PChN/dializ, monitorowania anty-HBs, rozpoznania aktywnego zakażenia ani ścieżki PEP/HBIG.

Najważniejsze różnice: Engerix B 20 µg ma standard 0-1-6, przyspieszone 0-1-2-12 oraz w wyjątkowych sytuacjach 0-7-21-12; w niewydolności nerek ChPL opisuje 4 podwójne dawki 2×20 µg w 0-1-2-6. Euvax B 20 µg ma standard 0-1-6, a PZH opisuje dla PChN schemat 0-1-2-12. HBVaxPro 10 µg ma 0-1-6 lub 0-1-2-12, z własnymi regułami dawki dodatkowej i serologii. HBVaxPro 40 µg i Fendrix to odrębne ścieżki dla pacjentów przed dializą/dializowanych i nie mogą być automatycznie utożsamiane z dawkami standardowymi.

Krytyczne wymagania: wybór produktu i dokładnej dawki/objętości; pełna historia dawek z datami i źródłem; bezpieczne rozpoznanie HBsAg dodatniego/podejrzenia aktywnego zakażenia; odróżnienie standardowego szczepienia od PEP/HBIG; test anty-HBs w grupach ryzyka (zwykle 4–6 tygodni po cyklu) i monitoring u dializowanych co 6–12 miesięcy; osobne reguły dla immunosupresji/transplantacji, chorób wątroby, alergii, ciąży/laktacji i drogi podania. Nie zakładać zamienności wszystkich preparatów ani przenosić drogi SC z Engerix/HBVaxPro na Euvax.

Źródła: RPL ChPL Engerix B https://rejestrymedyczne.ezdrowie.gov.pl/api/rpl/medicinal-products/19604/characteristic ; EMA HBVaxPro https://www.ema.europa.eu/pl/medicines/human/EPAR/hbvaxpro ; NIZP PZH, Przewodnik po szczepieniach dorosłych, wyd. 3 (2025) https://szczepienia.pzh.gov.pl/wp-content/uploads/2026/01/szczepienia_ochrona-zdrowia_wyd_3_-poprawiony.pdf ; lista szczepionek PZH (aktualizacja 24.11.2026) https://szczepienia.pzh.gov.pl/dla-lekarzy/lista-szczepionek-oraz-chpl-do-pobrania-2/ ; Fendrix ChPL oparta na informacji EMA https://med-ulotka.pl/fendrix-269044/charakterystyka-produktu-leczniczego.

**Nie zmieniono kodu, nie uruchamiano testów/builda.** Status: `draft_requires_pharmacist_review`. Twinrix (HAV/HBV) i PEP HBV wymagają odrębnych algorytmów.


## 29. Szczegółowy audyt Twinrix Adult — szczepionka skojarzona WZW A + WZW B

Pełny raport: [2026-12-01-twinrix-adult.md](./2026-12-01-twinrix-adult.md).

**Decyzja: NIE ZATWIERDZAĆ — osobny algorytm Twinrix Adult nie istnieje.** W rejestrze są jedynie generyczne szkielety WZW A i WZW B. Twinrix Adult jest odrębnym produktem dla wcześniej nieuodpornionych osób od ukończenia 16 lat, narażonych na HAV i HBV; dawka wynosi 1 ml. Schemat standardowy: 0–1–6 miesięcy. Wyjątkowy schemat dla dorosłych wymagających szybkiego szczepienia: 0–7–21 dni, z zalecaną czwartą dawką w 12. miesiącu. Rozpoczęty cykl należy kontynuować tym samym preparatem.

Krytyczne braki: odrębny algorytm produktu i wskazania na oba wirusy; rozdzielenie ChPL wieku ≥16 lat od polskich uprawnień do realizacji; kontrola schematów i dat; brak automatycznego przełączania na preparat monowalentny; dializa i immunosupresja (możliwa niewystarczająca odpowiedź, dodatkowe dawki/serologia, cel anty-HBs ≥10 j.m./l); przeciwwskazania, neomycyna, droga IM/wyjątkowo SC i zakaz IV/ID/gluteal; ciąża/laktacja; koadministracja i immunoglobuliny. ChPL nie zaleca Twinrix jako PEP, np. po zakłuciu igłą — konieczna odrębna pilna ścieżka PEP HBV/HAV.

Źródło pierwotne: EMA, polska ChPL Twinrix Adult, aktualizacja 04.08.2026: https://www.ema.europa.eu/pl/documents/product-information/twinrix-adult-epar-product-information_pl.pdf ; strona GSK Polska: https://pl.gsk.com/pl-pl/produkty/szczepionki/twinrix-adult/.

**Nie zmieniono kodu, nie uruchamiano testów/builda.** Status: brak implementacji, wymaga odrębnego algorytmu i walidacji klinicznej.


## 30. Szczegółowy audyt PEP HBV — profilaktyka poekspozycyjna

Pełny raport: [2026-12-01-hepatitis-b-post-exposure.md](./2026-12-01-hepatitis-b-post-exposure.md).

**Decyzja: BRAK ALGORYTMU PEP HBV.** W `src/data/qualificationAlgorithms.ts` rejestr `postExposureQualificationAlgorithms` zawiera wyłącznie PEP tężca. Brak odrębnej ścieżki HBV, mimo że PSO 2027 (GIS, komunikat z 28.10.2026, Dz. Urz. MZ poz. 77) publikuje krajową tabelę zależną od statusu HBsAg źródła i odporności osoby eksponowanej.

Kluczowe wymagania: rozpoznanie ekspozycji i dokładnego czasu; status źródła HBsAg (+/−/nieznany), badania anty-HBc total; u osoby eksponowanej HBsAg, anty-HBc total i odpowiednio anty-HBs; rozróżnienie osoby nieszczepionej, częściowo/pełnie szczepionej, udokumentowanego respondera (≥10 mIU/ml), osoby z anty-HBs <10 lub nieoznaczonym oraz potwierdzonego non-respondera po wielu cyklach; reguły HBIG 1 dawka lub 2 dawki w odstępie miesiąca; pilne przekierowanie i ocena równoległa HIV/HCV. PSO 2027 wskazuje rozpoczęcie szczepienia optymalnie w 12–24 h, maksymalnie do 7 dni; nie wolno traktować tego jako czasu bezpiecznego oczekiwania. PGE HBV 2026 rozszerza ocenę o HBsAg/anty-HBc u źródła i osoby eksponowanej oraz szczególne sytuacje immunosupresji.

Źródła: PSO 2027 — https://www.gov.pl/attachment/f5e1ac73-5b24-41dc-b281-1160c8db8f6d ; PGE HBV 2026 — https://www.pteilchz.org.pl/wp-content/uploads/2026/09/PGE-HBV-2026.pdf ; CDC occupational guidance — https://www.cdc.gov/hepatitis-b/hcp/infection-control/.

**Kod niezmieniony; testów/builda nie uruchamiano.** Wdrożenie wymaga osobnego algorytmu, przeglądu rozbieżności PSO/PGE i walidacji przez specjalistę.


## 30. Profilaktyka poekspozycyjna WZW A (HAV) — 2026-12-01

**Raport:** [2026-12-01-hepatitis-a-post-exposure.md](https://github.com/PawelBelczyk/APS/blob/main/docs/clinical-audit/2026-12-01-hepatitis-a-post-exposure.md)

**Werdykt: NIE ZATWIERDZONO.** W repozytorium brak odrębnego algorytmu PEP HAV; obecny `hepatitis-a-adults` jest wyłącznie szkieletem rutynowego szczepienia. PSO 2027 wymaga odrębnej ścieżki: bliski kontakt z chorym, jedna dawka szczepionki w ciągu 14 dni, dawka uzupełniająca po ≥6 miesiącach dla długotrwałej odporności, możliwość stosowania zamiennie inaktywowanych szczepionek różnych producentów oraz rozważenie immunoglobuliny u niemowląt, osób z przewlekłą chorobą wątroby, immunosupresją lub przeciwwskazaniem do szczepienia. PSO nie określa dawki IG — nie wolno przenosić dawki CDC jako polskiego standardu bez potwierdzenia. Twinrix nie powinien być używany jako PEP HAV. Wymagane: osobny model ekspozycji i okna 14 dni, ocena odporności i czynników ryzyka, pilne skierowanie do oceny medycznej oraz testy graniczne. Kod bez zmian; testy/build nieuruchomione.


## 31. Meningokoki — profilaktyka poekspozycyjna i szczepienia — 2026-12-01

**Raport:** [2026-12-01-meningococcal-post-exposure.md](https://github.com/PawelBelczyk/APS/blob/main/docs/clinical-audit/2026-12-01-meningococcal-post-exposure.md)

**Werdykt: NIE ZATWIERDZONO.** W repozytorium są dwa szkielety rutynowe MenB i MenACWY, ale nie ma osobnej ścieżki PEP. Brakuje kryteriów bliskiego kontaktu, okna kontaktu, rozpoznania IChM, pilnego skierowania po antybiotykową chemioprofilaktykę, serogrupy i rozdzielenia szczepienia od PEP. PSO 2027 wyraźnie zaznacza, że szczepienie przeciw meningokokom nie zastępuje chemioprofilaktyki poekspozycyjnej. Polskie materiały sanitarne zalecają chemioprofilaktykę bliskim kontaktom, jak najszybciej, najlepiej w ciągu 24 godzin; przy opóźnieniu może być rozważana do 2 tygodni od początku zachorowania. Szczepienie zależy od serogrupy i decyzji epidemiologicznej; MenB i MenACWY nie są zamienne. Nie należy kodować dawek antybiotyków ani automatycznego wyboru szczepionki bez zatwierdzonego polskiego protokołu. Kod bez zmian; testy/build nieuruchomione.


## 32. Wścieklizna — profilaktyka poekspozycyjna (PEP) — 2026-12-01

**Raport:** [2026-12-01-rabies-post-exposure.md](https://github.com/PawelBelczyk/APS/blob/main/docs/clinical-audit/2026-12-01-rabies-post-exposure.md)

**Werdykt: NIE ZATWIERDZONO — brak algorytmu PEP wścieklizny.** W repozytorium istnieje algorytm PEP tężca, ale nie ma odpowiednika dla wścieklizny. Polska ścieżka wymaga kwalifikacji przez lekarza specjalistycznej poradni chorób zakaźnych. WHO: kategoria I — brak PEP; II — pilne szczepienie; III — pilne szczepienie i immunoglobulina, jeśli wskazana; kontakt z nietoperzem traktować jak kategorię III. Każda rana wymaga natychmiastowego, obfitego mycia wodą z mydłem przez ≥15 minut i pilnej oceny medycznej. PSO 2025 określa HRIG 20 j.m./kg mc. w immunoprofilaktyce czynno-biernej, możliwie z pierwszą dawką i maksymalnie do 7. dnia po pierwszej dawce; osoby wcześniej szczepione otrzymują dawki przypominające i bez immunoglobuliny. Ważna rozbieżność: ChPL Verorab przywołuje 10-dniową obserwację psa/kota, podczas gdy PSO opisuje możliwość nadzoru weterynaryjnego do 15 dni — APS nie może samodzielnie wybierać terminu ani wstrzymywać PEP. Wymagane pilne skierowanie i uzgodnienie ścieżki z lekarzem chorób zakaźnych. Kod bez zmian; testy/build nieuruchomione.


## 33. Ospa wietrzna — profilaktyka poekspozycyjna (PEP) — 2026-12-01

**Raport:** [2026-12-01-varicella-post-exposure.md](https://github.com/PawelBelczyk/APS/blob/main/docs/clinical-audit/2026-12-01-varicella-post-exposure.md)

**Werdykt: NIE ZATWIERDZONO — brak odrębnego algorytmu PEP.** W repozytorium jest tylko rutynowy szkielet `varicella-adults` dla dorosłych; nie modeluje czasu i bliskości ekspozycji, odporności, ciąży, immunosupresji, noworodków ani immunoglobuliny. PSO 2027: szczepienie po bliskim kontakcie preferencyjnie do 72 h, nie później niż do 5 dni po ostatnim kontakcie; dawka poekspozycyjna, a u dotychczas nieszczepionych druga dawka po ≥6 tygodniach. Przy przeciwwskazaniach do szczepienia (noworodki, ciąża, niedobór odporności) PSO dopuszcza swoistą immunoglobulinę do 96 h. ChPL Varilrix opisuje PEP u zdrowych podatnych osób w ciągu 72 h. Nie przenosić do polskiej ścieżki amerykańskiego okna VariZIG do 10 dni ani schematów/dawkowania bez walidacji. Noworodki po ekspozycji okołoporodowej, wcześniaki i ciężko immunosupresyjni wymagają pilnej ścieżki specjalistycznej. Kod bez zmian; testy/build nieuruchomione.


## 34. Odra — profilaktyka poekspozycyjna (PEP) — 2026-12-01

**Raport:** [2026-12-01-measles-post-exposure.md](https://github.com/PawelBelczyk/APS/blob/main/docs/clinical-audit/2026-12-01-measles-post-exposure.md)

**Werdykt: NIE ZATWIERDZONO — brak odrębnej ścieżki PEP.** W repozytorium istnieje `priorix-mmr`, ale jest to algorytm rutynowy dla dorosłych (`pathway: routine`), bez daty/typu ekspozycji, oceny zakaźności źródła, ścieżki immunoglobuliny i pilnego postępowania epidemiologicznego. PSO 2027, część II.F: MMR w ciągu 72 h; jedna dawka poekspozycyjna, a u dotychczas nieszczepionych druga po ≥4 tygodniach. Przy przeciwwskazaniach (dzieci <9 m.ż., ciąża, niedobór odporności) immunoglobulina jak najszybciej, maksymalnie do 6 dni od ekspozycji. **Korekta:** PSO 2027 nie ustanawia 10-dniowego okna; wcześniejsze sformułowanie o 10 dniach było błędne. NIZP PZH wymienia dowody odporności: 2 udokumentowane dawki, swoiste IgG lub laboratoryjnie potwierdzona odra. Nie kodować dawek immunoglobuliny i okresów odroczenia MMR z materiału PZH z 2022 r. jako aktualnego standardu bez walidacji. APS nie powinien samodzielnie ustalać kwarantanny/wyłączenia z pracy. Kod bez zmian; testy/build nieuruchomione.


## 35. Błonica — profilaktyka poekspozycyjna (PEP) — 2026-12-01

**Raport:** [2026-12-01-diphtheria-post-exposure.md](https://github.com/PawelBelczyk/APS/blob/main/docs/clinical-audit/2026-12-01-diphtheria-post-exposure.md)

**Werdykt: NIE ZATWIERDZONO — brak odrębnego algorytmu PEP błonicy.** Rejestr PEP zawiera wyłącznie tężec. Istniejący `td-adult-booster` jest rutynowym szkieletem Td, a nie ścieżką kontaktową. PSO 2027, część I.C, ustanawia obowiązek szczepienia osób narażonych, które miały styczność z chorym na błonicę; wskazuje Td, a przy indywidualnych wskazaniach klinicznych monowalentną szczepionkę przeciw błonicy. Liczbę dawek i schemat należy ustalać według ChPL i zaleceń lekarza.

Polska publikacja epidemiologiczna (Przegląd Epidemiologiczny 2025;79(2)) opisuje dla bliskich kontaktów wymazy z nosa i gardła, antybiotykową profilaktykę penicyliną benzatynową lub erytromycyną 7–10 dni oraz uzupełnienie szczepienia. CDC również zaleca antybiotykową PEP i szczepienie bliskich kontaktów niezależnie od statusu szczepienia; nie należy jednak przenosić automatycznie amerykańskich reguł do polskiego algorytmu. Antytoksyna jest leczeniem chorego, nie rutynową PEP kontaktów. Wymagane: definicja ekspozycji i bliskiego kontaktu, rozróżnienie postaci oddechowej/skórnej, objawy alarmowe i pilne skierowanie, nadzór PPIS, wymazy, udokumentowana historia szczepień oraz osobne ścieżki decyzji o antybiotyku i Td/d. Nie kodować dawkowania antybiotyków ani kwarantanny bez zatwierdzonego polskiego protokołu.

**Kod niezmieniony; testów/builda nie uruchamiano.** Status: brak PEP błonicy; wymagana niezależna walidacja kliniczna.

Źródła: PSO 2027 https://www.gov.pl/attachment/1ec378a8-e24d-4b17-a3a3-d9f2bba01d60 ; GIS https://www.gov.pl/web/gis/blonica--choroba-leczenie-i-zapobieganie ; WSSE Warszawa https://www.gov.pl/web/wsse-warszawa/blonica ; Przegląd Epidemiologiczny 2025 https://www.przeglepidemiol.pzh.gov.pl/pdf-208640-127435 ; CDC https://www.cdc.gov/diphtheria/hcp/clinical-guidance/index.html.


## 36. Krztusiec — profilaktyka poekspozycyjna (PEP) — 2026-12-01

**Raport:** [2026-12-01-pertussis-post-exposure.md](https://github.com/PawelBelczyk/APS/blob/main/docs/clinical-audit/2026-12-01-pertussis-post-exposure.md)

**Werdykt: NIE ZATWIERDZONO — brak odrębnej ścieżki PEP krztuśca.** Istniejący `pertussis.ts` jest rutynowym algorytmem przypominającego Tdap u dorosłych (`pathway: routine`), a rejestr PEP zawiera tylko tężec. PSO 2027 zaleca rutynowy booster Tdap/Tdap-IPV co 10 lat (II.B; także II.D dla personelu medycznego), ale nie wymienia w tabeli II.F krztuśca jako osobnej szczepionkowej PEP. **Nie wolno utożsamiać boostera Tdap z chemioprofilaktyką po kontakcie.**

Polskie źródła kliniczne zalecają antybiotykową chemioprofilaktykę domownikom i innym bliskim kontaktom niezależnie od wcześniejszego szczepienia. Definicja bliskiego kontaktu obejmuje kontakt twarzą w twarz <1 m, kontakt z wydzieliną/śliną lub ≥1 h w bliskiej odległości. CDC (02.12.2025) priorytetyzuje kontakty domowe w ciągu 21 dni od początku kaszlu przypadku indeksowego, osoby wysokiego ryzyka (zwłaszcza niemowlęta <12 m.ż.) i osoby kontaktujące się z grupami wysokiego ryzyka, w tym ciężarnymi w III trymestrze i placówkami noworodkowymi. Szczepienie nie wyklucza PEP; objawowy pacjent wymaga diagnostyki i leczenia, a nie ścieżki bezobjawowego kontaktu. Nie kodować automatycznego wyboru ani dawkowania antybiotyku na podstawie starszych źródeł/wytycznych zagranicznych; potrzebny zatwierdzony polski protokół, decyzja lekarza/PPIS i osobny algorytm `post_exposure`.

**Kod niezmieniony; testów/builda nie uruchamiano.** Wymagana niezależna walidacja kliniczna.

Źródła: PSO 2027 https://www.gov.pl/attachment/455dc60f-6f4e-4fe7-9b3d-4c67f4e5501c ; CDC https://www.cdc.gov/pertussis/php/postexposure-prophylaxis/ ; Medycyna Praktyczna https://www.mp.pl/szczepienia/artykuly/podrecznik/99502,krztusiec-koklusz ; Kucharska 2020 https://ppm.edu.pl/info/article/UMWffa2b5fd9f964ffda4737569b395b2fc/.


## 37. Poliomyelitis — postępowanie po kontakcie / zarządzanie ekspozycją — 2026-12-01

**Raport:** [2026-12-01-polio-post-exposure.md](https://github.com/PawelBelczyk/APS/blob/main/docs/clinical-audit/2026-12-01-polio-post-exposure.md)

**Werdykt: NIE ZATWIERDZONO — brak odrębnej ścieżki zarządzania kontaktem z polio.** `polio-ipv-adults` jest generycznym szkieletem rutynowego IPV (`pathway: routine`), a `tdap-ipv-adults` jest osobnym szkieletem szczepionki skojarzonej. Rejestr PEP zawiera tylko tężec.

GIS opisuje transmisję fekalno-oralną i przez wydzieliny gardłowe; nagły wiotki, często asymetryczny niedowład jest objawem alarmowym wymagającym pilnej pomocy szpitalnej. Nie istnieje swoiste leczenie przeciwwirusowe. W Polsce stosuje się IPV; GIS zaleca uzupełnienie cyklu 3 dawkami u niezaszczepionych/nie w pełni zaszczepionych dorosłych, a dawki przypominające co 10 lat rozważa się w grupach podwyższonego ryzyka, w tym u osób mających bliski kontakt z zakażonym. NIZP PZH wskazuje, że lekarz podejmuje decyzję o dodatkowej dawce u pracowników ochrony zdrowia po kontakcie z przypadkiem/podejrzeniem.

Nie znaleziono w polskich źródłach uniwersalnego schematu „IPV w X godzin po ekspozycji”. Nie należy tworzyć takiego automatu ani proponować antybiotyku/immunoglobuliny jako PEP. Kontakt z potwierdzonym/podejrzanym przypadkiem wymaga pilnego kontaktu z lekarzem i PPIS, ustalenia ekspozycji, historii szczepień, diagnostyki i ewentualnych działań ogniskowych. Decyzje o izolacji, kwarantannie i szczepieniu kontaktów należą do służb zdrowia publicznego. IPV i OPV nie są zamienne pod względem odporności jelitowej/transmisji.

**Kod niezmieniony; testów/builda nie uruchamiano.** Wymagana niezależna walidacja kliniczna.

Źródła: GIS https://www.gov.pl/web/gis/poliomyelitis ; NIZP PZH https://szczepienia.pzh.gov.pl/faq/jak-realizowac-szczepienia-przeciw-poliomyelitis-osob-doroslych/?wersja=dla-lekarzy ; PSO 2027 https://www.gov.pl/attachment/1ec378a8-e24d-4b17-a3a3-d9f2bba01d60 ; ECDC https://www.ecdc.europa.eu/en/poliomyelitis/facts ; CDC https://www.cdc.gov/polio/hcp/reporting-suspected-cases/.
