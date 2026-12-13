# Wstępny audyt źródeł i zakresu — 25 modułów algorytmicznych

Data: 2026-12-13  
Zakres: inwentaryzacja repozytorium, mapowanie produktów i źródeł oraz punktowa kontrola aktualnych dokumentów urzędowych/ChPL.  
Status: **audyt źródeł i zakresu w toku — nie jest to walidacja kliniczna**.

## Co zostało sprawdzone

- Inwentaryzacja 25 plików w `src/data/qualification/algorithms/`.
- Identyfikacja nazw produktów, wersji modułów, dat `checkedAt`, pytań, reguł i deklarowanych źródeł.
- Weryfikacja zakresu aptecznego względem wykazu GIS obowiązującego od 2026 r.
- Weryfikacja sezonowych źródeł grypy 2026/2027, PSO 2027 oraz wybranych aktualnych ChPL EMA/GSK.
- Kontrola, czy algorytmy wieloproduktowe mają oddzielne źródła i nie przenoszą schematów ani instrukcji między produktami.

**Nie sprawdzono jeszcze każdej reguły każdej ścieżki z niezależnym recenzentem.** Sam fakt obecności źródła w kodzie nie potwierdza, że reguła jest poprawna, aktualna ani właściwie zaimplementowana. Wszystkie moduły pozostają `draft_requires_pharmacist_review`.

## Ustalenia przekrojowe

1. GIS wskazuje szczepienia realizowane w aptekach dla osób od 18 lat; wykaz rozszerzono od 1 lutego 2026 r. To źródło określa zakres organizacyjny i finansowania, a nie zastępuje ChPL produktu.
2. PSO 2027 jest aktualnym krajowym punktem odniesienia dla zalecanych szczepień dorosłych i schematów. Nie wolno utożsamiać zalecenia PSO, wskazania rejestracyjnego ChPL i kryteriów finansowania — to trzy różne warstwy.
3. NIZP PZH wymienia w sezonie grypowym 2026/2027 Influvac, Vaxigrip i Efluelda. Fluarix Tetra nie figuruje na tej liście; powinien pozostać co najwyżej ścieżką historyczno-edukacyjną, a nie aktywnym wyborem bieżącego sezonu.
4. Polska ChPL Shingrix obejmuje prezentację fiolkową oraz ampułko-strzykawkę. W prezentacji fiolkowej proszek i zawiesina są łączone; w prezentacji PFS instrukcja jest odrębna. Nie wolno twierdzić, że PFS jest wyłącznie prezentacją spoza UE.
5. Polska ChPL Arexvy opisuje dwie prezentacje: fiolka/fiolka oraz fiolka/ampułko-strzykawka. W obu przypadkach zawiesina służy do rekonstytucji proszku; PFS nie jest gotową dawką do bezpośredniego wstrzyknięcia.
6. Komunikat MZ nr 39 dla COVID-19 dotyczy sezonu 2026/2027 i produktu Spikevax XFG. MZ wskazuje również, że formalny kwestionariusz wstępnego wywiadu przesiewowego COVID-19 nie obowiązuje. Wywiad edukacyjny APS nie może być opisywany jako obowiązkowy urzędowy formularz.

## Rejestr modułów

Legenda:
- **A — źródło produktowe dostępne:** w repozytorium jest bezpośrednia ChPL/produktowy dokument regulatora dla głównego produktu; reguły nadal wymagają audytu.
- **B — źródła częściowe:** jest źródło ogólne lub dla części produktów, ale nie dla każdego produktu/postaci.
- **C — istotna luka źródłowa:** brak bezpośredniej ChPL dla części kluczowych produktów lub ścieżek.

| # | Moduł | Produkty / zakres | Ocena źródeł i konkretne zadanie |
|---:|---|---|---|
| 1 | `additional-vaccines.ts` | Havrix, Engerix B, Twinrix, Typhim Vi, Vivotif | **A.** Są bezpośrednie źródła produktowe RPL dla Havrix, Engerix B, Typhim Vi i Vivotif oraz dokumentacja GSK/EMA dla Twinrix. Zachować rozdział preparatu iniekcyjnego i doustnego żywego; zweryfikować aktualność wersji, pełne schematy, interakcje antybiotyków/leków przeciwmalarycznych i mapowanie każdej reguły do odpowiedniego punktu ChPL. |
| 2 | `avaxim.ts` | Avaxim 160 | **A.** Bezpośredni wpis RPL/ChPL i materiały PZH. Zweryfikować schemat podstawowy/przypominający, serologię, ciążę i postępowanie po niekompletnym cyklu punkt po punkcie względem aktualnej ChPL. |
| 3 | `covid19.ts` | Spikevax XFG 50 µg/0,5 ml, sezon 2026/2027 | **A-/B.** Aktualny komunikat MZ nr 39 i bezpośrednia aktualna angielska EMA product information dla Spikevax XFG są podpięte. Przed zmianą na polski PDF potwierdzić, że dokument obejmuje wariant XFG (nie tylko starszy JN.1). Rozdzielić warstwę programu MZ od ChPL i od zaleceń klinicznych. Moduł prawidłowo zaznacza, że formalny kwestionariusz przesiewowy nie obowiązuje; nie przedstawiać wywiadu APS jako obowiązkowego formularza MZ. |
| 4 | `engerix-renal.ts` | Engerix B 20 µg — wariant dla PChN/dializoterapii | **A-/B.** Bezpośrednia ChPL Engerix B oraz źródła specjalistyczne. To nakładka dawkowania, nie samodzielny algorytm kwalifikacji — wymaga jawnego połączenia z bazową ścieżką Engerix B i niezależnej weryfikacji dokładnego schematu oraz kontroli odpowiedzi serologicznej. |
| 5 | `fendrix.ts` | Fendrix | **A.** Polska i angielska ChPL EMA. Zweryfikować populację docelową, schemat 4 dawek, wskazanie w niewydolności nerek i ograniczenia dowodów poza grupą docelową. |
| 6 | `hepatitis-b-variants.ts` | Euvax B 20 µg, HBVaxPro 10 µg/ml, HBVaxPro 40 µg/ml | **A.** Każdy produkt ma osobne źródło ChPL: Euvax B w RPL, HBVaxPro 10 i 40 µg/ml w polskiej dokumentacji EMA. Zweryfikować aktualność wersji, schematy, dawki, wiek i grupy szczególne; nie przenosić dawkowania między produktami. |
| 7 | `hpv.ts` | Gardasil 9, Cervarix | **A-/B.** Gardasil 9 ma polską ChPL EMA; Cervarix był wskazany przez angielską ChPL, a PR #99 dodaje aktualną polską wersję EMA z 09.07.2026. Osobno mapować wskazanie, schemat i program finansowania Cervarix 19–26 lat; PR #101 zmienia wynik zainteresowania finansowaniem na `verify_eligibility`, aby nie sugerować automatycznego przyznania świadczenia. Finansowanie nie może być utożsamiane z rejestracją Gardasil 9. |
| 8 | `influenza.ts` | Influvac, Vaxigrip, Efluelda 2026/2027; Fluarix Tetra historycznie | **A-/B.** Aktywne trzy produkty mają bezpośrednie sezonowe PDF ChPL PZH. Usunąć stare/pośrednie źródła z części wspólnej. Fluarix Tetra nie figuruje w wykazie PZH na 2026/2027 — oznaczyć wyłącznie jako historyczny materiał, usunąć z aktywnego katalogu aptecznego i dodać jawny test regresyjny. |
| 9 | `kzm.ts` | FSME-IMMUN, Encepur | **A-/B.** Są bezpośrednie wpisy RPL dla obu produktów i źródła PZH. Audytować oddzielnie wiek, dawki, schematy przyspieszone, przypominające i zasady kontynuacji po zmianie produktu. |
| 10 | `live-vaccines.ts` | Priorix + wspólna warstwa szczepionek żywych | **A-/B.** Priorix ma aktualną ChPL GSK i RPL; PR #105 doprecyzowuje, że PFS w aktualnej polskiej prezentacji zawiera rozpuszczalnik, a nie gotową szczepionkę. Wspólne reguły dotyczące ciąży, immunosupresji, preparatów krwi i odstępów muszą być sprawdzone osobno dla każdego produktu żywego; nie zakładać, że wspólna reguła jest identyczna dla wszystkich szczepionek. |
| 11 | `meningococcal.ts` | Bexsero, Trumenba, MenQuadfi, Menveo, Nimenrix | **A.** Kod zawiera odrębne bezpośrednie odnośniki do ChPL dla Bexsero, Trumenba, MenQuadfi, Menveo i Nimenrix oraz ogólny indeks PZH. PR #106 dodaje widoczne w wywiadzie rozróżnienie prezentacji Menveo (fiolka/fiolka i fiolka/PFS — obie wymagają rekonstytucji) oraz Nimenrix (PFS zawiera rozpuszczalnik). Nadal trzeba niezależnie audytować MenB i MenACWY, wiek, dawki, boostery, grupy ryzyka i postępowanie po niepełnym cyklu. |
| 12 | `mmr-vaxpro.ts` | M-M-RVAXPRO | **A.** Polska ChPL EMA i źródło PZH. PR #104 doprecyzowuje, że PFS w jednej z prezentacji zawiera rozpuszczalnik, a nie gotową szczepionkę. Zweryfikować produktowo wszystkie reguły szczepionki żywej, zwłaszcza preparaty krwi/immunoglobuliny, ciążę, ciężki niedobór odporności i reakcje alergiczne. |
| 13 | `pertussis.ts` | Dorosłe szczepienia przeciw krztuścowi/Tdap | **A.** Moduł ma osobne ścieżki produktowe Adacel i Boostrix, bezpośrednią ChPL producenta Adacel (11.2025), ChPL RPL Boostrix oraz PSO/PZH. Zweryfikować aktualność wersji, rozdzielenie produktów przypominających od Tdap-IPV, dawkowanie przy niepełnym cyklu, ciążę i booster co 10 lat. |
| 14 | `pneumococci.ts` | PCV20, PCV21, PCV13, PPSV23 | **A-/B.** Po PR #98 wszystkie cztery produkty mają bezpośrednie polskie dokumenty produktowe: PCV20/PCV21/PCV13 EMA oraz PPSV23 RPL. Punktowy cross-check z PSO 2027 potwierdza rozdzielenie odstępu PCV13→PPSV23 (≥8 tygodni dla grup ryzyka dorosłych i ≥1 rok dla osób >50 lat) oraz alternatywę PCV20/PCV21. Wykryto jednak granicę wieku: wcześniejsza bramka 19+ kierowała 18-latków do ścieżki dziecięcej, mimo że katalog apteczny i ChPL PCV20/PCV21 obejmują 18+. PR #100 dodaje ostrożną ścieżkę weryfikacji dla 18-latków bez automatycznego stosowania wyjątków 19–49. Nadal konieczna jest niezależna weryfikacja wszystkich odstępów i kombinacji historii dawek. |
| 15 | `polio.ts` | Dultavax, Imovax Polio | **A.** Bezpośrednie wpisy RPL/ChPL dla obu produktów i źródła PZH. Sprawdzić różnice między IPV monowalentną i produktem skojarzonym Td-IPV, w tym dawki, historię szczepień i wskazania podróżne. |
| 16 | `rsv.ts` | Abrysvo, Arexvy | **A.** Abrysvo ma polską ChPL EMA; PR #96 dodaje polską ChPL Arexvy i opis dwóch odrębnych prezentacji, obie wymagające rekonstytucji. PR #103 wyjaśnia, że PFS Abrysvo zawiera rozpuszczalnik, a nie gotową szczepionkę, i linkuje wykaz wszystkich prezentacji. Zweryfikować osobno wskazanie ciążowe Abrysvo, wskazania dorosłych, brak wskazania ciążowego Arexvy i brak rutynowego boostera. |
| 17 | `shingles.ts` | Shingrix | **A.** PR #94 koryguje prezentacje: fiolka/fiolka wymaga rekonstytucji, natomiast prezentacja PFS zawiera gotową zawiesinę i nie wymaga rekonstytucji. Nie przenosić instrukcji między prezentacjami. Nadal wymaga niezależnego audytu wskazania 18–49 lat, grup ryzyka PSO, schematu dawek, ciąży i historii półpaśca. |
| 18 | `td.ts` | Clodivac (dT) | **A.** Bezpośrednia ChPL RPL i źródło PZH. Zweryfikować dawki przypominające, historię szczepień, ciążę, reakcje neurologiczne i rozdzielenie rutynowego boostera od PEP. |
| 19 | `tdap-ipv.ts` | Adacel Polio, Boostrix Polio | **A.** Oba produkty mają osobne bezpośrednie linki RPL do ChPL (Adacel Polio i Boostrix Polio). Zweryfikować aktualność dokumentów, różnice w dawkowaniu, wieku, przeciwwskazaniach, ciąży i składzie. |
| 20 | `tetana.ts` | Tetana | **A.** Bezpośrednia ChPL RPL i PZH. Sprawdzić, czy zakres produktu i jego wskazania są rozdzielone od rutynowego dT/Tdap i od profilaktyki poekspozycyjnej. |
| 21 | `tetanus-post-exposure.ts` | Profilaktyka poekspozycyjna tężca — szczepionki i LIT | **B/C.** Źródła obejmują PSO i artykuł specjalistyczny, ale nie tworzą kompletnego mapowania na ChPL konkretnych preparatów i immunoglobuliny. Trzymać poza rutynową ścieżką apteczną; nie rozszerzać bez osobnego audytu eksperckiego. |
| 22 | `typhoid-whole-cell.ts` | Ty, TyT | **A.** Ty i TyT mają osobne bezpośrednie linki RPL do ChPL. Zweryfikować aktualność rejestracji i dostępność handlową, dokładne schematy i miejsce w katalogu aptecznym. Nie przenosić schematów między Ty, TyT, Typhim Vi i Vivotif. |
| 23 | `varicella.ts` | Varilrix | **A.** Bezpośrednia ChPL RPL i aktualny dokument GSK. PR #104 doprecyzowuje, że PFS w aktualnej polskiej prezentacji zawiera rozpuszczalnik i musi służyć do rekonstytucji proszku. Zweryfikować produktowo żywe szczepienie, preparaty krwi, ciążę, salicylany, niedobór odporności i schemat dwóch dawek. |
| 24 | `varivax.ts` | Varivax | **A.** Bezpośrednia ChPL RPL. PR #104 doprecyzowuje, że PFS zawiera rozpuszczalnik, a nie gotową szczepionkę. Sprawdzić oddzielnie preparaty krwi, salicylany, ciążę i rodzinne niedobory odporności. |
| 25 | `yellow-fever.ts` | Stamaril | **A.** Bezpośrednia ChPL RPL, aktualna ChPL Sanofi 12.2024, lista ośrodków GIS, PZH i WHO. PR #104 doprecyzowuje, że w prezentacji PFS strzykawka zawiera rozpuszczalnik; nasadka może zawierać pochodną naturalnej gumy lateksowej, co wymaga sprawdzenia konkretnego opakowania. Zweryfikować produktowo przeciwwskazania, wiek ≥60 lat, choroby grasicy, alergię na jajo, podróż, termin 10 dni i wymagania ośrodka uprawnionego do wydania ICVP. |

## Powiązane narzędzie audytowe

Szczegóły prezentacji i roli ampułko-strzykawek dla dziesięciu produktów opisano w [macierzy prezentacji i przygotowania](2026-12-13-presentation-preparation-matrix.md). Macierz jest pomocą do niezależnego przeglądu, nie zastępuje ChPL ani oceny konkretnego opakowania.

## Najważniejsze luki do usunięcia

### P0 — mapowanie reguł i źródeł

1. Pneumokoki: po PR #98 potwierdzić cztery bezpośrednie polskie ChPL; po PR #100 niezależnie zweryfikować granicę wieku 18/19 lat oraz wszystkie kombinacje historii szczepień i odstępy.
2. HPV: po PR #99 potwierdzić polską ChPL Cervarix, a po PR #101 sprawdzić, że program finansowania pozostaje osobną weryfikacją i nie daje automatycznej akceptacji.
3. COVID-19: potwierdzić, że używana wersja EMA product information obejmuje XFG i aktualne prezentacje; nie zastępować jej starszym dokumentem wariantowym.
4. Grypa: po PR #95 utrzymać trzy aktywne produkty sezonu 2026/2027; Fluarix Tetra pozostaje wyłącznie materiałem historycznym.

### P1 — mapowanie reguła → źródło

- Każda reguła powinna wskazywać konkretny produkt, punkt ChPL/PSO i wersję dokumentu, a nie ogólne „ChPL/PZH”.
- Każdy produkt z inną postacią/opakowaniem powinien mieć osobny opis przygotowania i test.
- Rozbieżności między ChPL, PSO, zaleceniami i kryteriami finansowania muszą być widoczne jako różne warstwy, nie jako jedna automatyczna decyzja.
- W algorytmach wieloproduktowych schematy i wyjątki nie mogą być współdzielone bez źródłowego uzasadnienia.
- Brak danych, niepotwierdzona historia i deklaracja pacjenta muszą pozostać rozdzielone.

## Kolejność kolejnych przeglądów

1. Meningokoki oraz Tdap-IPV.
2. WZW B — Euvax B/HBVaxPro/Engerix B/Fendrix.
3. Pneumokoki — pełna kontrola wszystkich reguł sekwencji i odstępów.
4. Dur brzuszny — osobne produkty iniekcyjne i doustne.
5. HPV i grypa — aktualne dokumenty sezonowe/programowe.
6. Szczepionki żywe i pozostałe produkty podróżne.
7. Odrębny przegląd PEP — poza bieżącą ścieżką rutynowych szczepień aptecznych.

## Źródła nadrzędne do audytu

- GIS — wykaz szczepień wykonywanych w aptekach od 2026 r.: https://www.gov.pl/web/gis/katalog-szczepien-dostepnych-w-aptekach-poszerzony
- GIS — PSO 2027: https://www.gov.pl/web/gis/program-szczepien-ochronnych-na-2027-rok
- NIZP PZH — lista szczepionek i ChPL, w tym sezon 2026/2027: https://szczepienia.pzh.gov.pl/dla-lekarzy/lista-szczepionek-oraz-chpl-do-pobrania-2/
- EMA — product information: https://www.ema.europa.eu/en/medicines
- URPL/RPL — krajowe Charakterystyki Produktów Leczniczych: https://rejestrymedyczne.ezdrowie.gov.pl/

**Wniosek:** inwentaryzacja 25 modułów jest wykonana, ale pełny audyt kliniczny nie jest zakończony. Największe ryzyko nie wynika obecnie z braku testów, lecz z wieloproduktowych modułów bez własnych ChPL i z reguł, których nie da się jeszcze prześledzić od źródła do implementacji. Do czasu niezależnego przeglądu wszystkie algorytmy pozostają wyłącznie edukacyjne.
