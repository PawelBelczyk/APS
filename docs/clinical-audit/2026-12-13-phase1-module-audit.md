# Audyt źródeł i pokrycia 25 modułów algorytmicznych — etap 1

**Data przeglądu:** 13 grudnia 2026  
**Zakres:** 25 plików w `src/data/qualification/algorithms/`  
**Status:** inwentaryzacja źródeł, mapowanie produktów i kontrola pokrycia. To nie jest niezależna walidacja kliniczna ani zatwierdzenie algorytmów do kwalifikowania pacjentów.

## Zasady oceny

- ChPL konkretnego produktu i konkretnej prezentacji jest źródłem podstawowym dla wskazań rejestracyjnych, dawkowania, przeciwwskazań, ostrzeżeń, interakcji, ciąży/laktacji i przygotowania.
- PSO 2027 i aktualne komunikaty MZ/GIS określają polskie zalecenia i organizację programu; nie zastępują ChPL.
- NIZP PZH jest ważnym źródłem polskiego kontekstu i katalogu ChPL, ale wpis na liście nie potwierdza bieżącej dostępności hurtowej.
- Refundacja, rejestracja, dopuszczenie UE i faktyczna dostępność w aptece to różne stany. Nie wolno ich utożsamiać.
- Data `checkedAt`, test automatyczny lub link w polu `sources` nie dowodzi, że każda reguła została porównana z aktualnym punktem źródła.

## Wyniki na poziomie repozytorium

1. Zidentyfikowano wszystkie 25 plików modułów.
2. Większość modułów ma bezpośrednie źródła ChPL URPL/EMA/producenta; w kilku rodzinach są też źródła programowe i eksperckie.
3. Potwierdzono jeden błąd adresu źródła w module COVID-19: adres komunikatu MZ miał sezon `20262028` zamiast `20262027`. Poprawka oraz test regresyjny są w tym PR.
4. W module COVID-19 zastąpiono angielską wersję PDF ChPL polską wersją EMA.
5. Wykryto luki w pokryciu katalogu: mRESVIA (RSV), NeisVac-C (MenC) i Vaxneuvance/PCV15 wymagają decyzji po sprawdzeniu polskiej dostępności, wskazań dorosłych i zgodności z zakresem aptecznym.
6. Status każdego algorytmu pozostaje `draft_requires_pharmacist_review`. Żaden moduł nie jest zatwierdzony klinicznie.

## Rejestr modułów — etap 1

| Plik | Produkty / zakres | Źródła i pokrycie | Otwarte punkty audytu |
|---|---|---|---|
| `additional-vaccines.ts` | Havrix Adult, Engerix B 20, Twinrix Adult, Typhim Vi, Vivotif | Bezpośrednie ChPL URPL/GSK/EMA dla poszczególnych produktów oraz PZH | Moduł agreguje pięć odmiennych produktów i drogi podania; audytować każdy algorytm osobno. Szczególnie: wymienność HAV/HBV, serologia, PEP, antybiotyki i profilaktyka malarii przy Vivotif. |
| `avaxim.ts` | Avaxim 160 U | Bezpośrednia ChPL URPL | Oddzielić schemat i dawkę przypominającą Avaxim od Havrix; zweryfikować wymienność produktów HAV i termin dawki uzupełniającej. |
| `covid19.ts` | Spikevax XFG 50 µg/0,5 ml, sezon 2026/2027 | Komunikat MZ nr 39, PSO/ PZH, EMA | Błędny adres komunikatu MZ i angielski PDF ChPL poprawione w tym PR. Nadal wymagana kontrola produktu sezonowego, dawki, przechowywania po rozmrożeniu i zakresu dorosłego APS. |
| `engerix-renal.ts` | Engerix B 20 µg — ścieżka PChN/dializa | Bezpośrednia ChPL URPL, PZH, rekomendacje HBV | Sprawdzić podwójną dawkę, liczbę i odstępy dawek, progi/terminy anty-HBs i zależność od stadium PChN. Nie traktować jako zwykłego schematu dla każdego dorosłego. |
| `fendrix.ts` | Fendrix | Polska ChPL EMA | Zweryfikować ścisłe wskazanie nerkowe, wiek, schemat 0–1–2–6, dawki po wcześniejszych produktach i monitorowanie odpowiedzi. Nie utożsamiać z wysokodawkowym Engerix B. |
| `hepatitis-b-variants.ts` | Euvax B 20 µg, HBVaxPro 10 µg/ml, HBVaxPro 40 µg/ml | Bezpośrednie ChPL URPL/EMA | Rozdzielić schematy standardowe i nerkowe; sprawdzić, czy HBVaxPro 40 ma właściwie ograniczone wskazanie i nie dziedziczy reguł z HBVaxPro 10. |
| `hpv.ts` | Gardasil 9, Cervarix | Polskie ChPL EMA, komunikaty GIS/MZ | Zweryfikować wiek przy pierwszej dawce, minimalne odstępy, immunosupresję, ciążę, brak wymienności i aktualne zasady programu 19–26 lat. |
| `influenza.ts` | Influvac, Vaxigrip, Efluelda 2026/2027; Fluarix Tetra oznaczony jako archiwalny | Aktualne sezonowe materiały PZH i ChPL | Sprawdzić osobno skład/postać, wiek, dawkę, alergie/składniki, ciążę, GBS i kryteria Efluelda. Nie przywracać archiwalnego Fluarix jako produktu bieżącego bez nowego potwierdzenia. |
| `kzm.ts` | FSME-IMMUN, Encepur Adults | Bezpośrednie ChPL URPL i PZH | Zweryfikować osobno schematy podstawowe, przyspieszone i przypominające; wymienność tylko w zakresie wyraźnie wspartym źródłami. |
| `live-vaccines.ts` | Priorix | Bezpośrednia polska ChPL GSK/URPL, PZH, PSO | Nie przenosić automatycznie reguł Priorix na wszystkie szczepionki żywe. Sprawdzić ciążę, immunosupresję, preparaty krwi, odstępy i przygotowanie. |
| `meningococcal.ts` | Bexsero, Trumenba, MenQuadfi, Menveo, Nimenrix | Bezpośrednie ChPL EMA dla produktów oraz PZH | Schematy MenB są różne i nie wolno ich zamieniać. PZH wymienia także NeisVac-C, którego nie ma w module; wymaga decyzji o pokryciu dorosłych. PZH opisuje Menveo jako aktualnie niedostępne, mimo że lista ChPL zawiera link — rozbieżność dostępności do wyjaśnienia. |
| `mmr-vaxpro.ts` | M-M-RVAXPRO | Bezpośrednia polska ChPL EMA i PZH | Porównać wyłącznie z ChPL tego produktu; nie kopiować szczegółów przygotowania, przeciwwskazań ani składu z Priorix. |
| `pertussis.ts` | Adacel, Boostrix (Tdap) | PSO 2027, PZH i bezpośrednie ChPL produktów | Zweryfikować dawki przypominające, niepełny cykl, ciążę i różnice ChPL; nie przenosić automatycznie zasad na Tdap-IPV. |
| `pneumococci.ts` | PCV20, PCV21, PCV13, PPSV23; PCV15 jako historia szczepienia | PSO 2027, polskie ChPL EMA/URPL, rekomendacje eksperckie | Najwyższa złożoność sekwencji. PCV15/Vaxneuvance jest w katalogu PZH i pytaniu o historię, ale brak odrębnej ścieżki produktu; dodać bezpośrednią ChPL do mapowania. Oddzielić polskie zalecenia od źródeł ACIP/USA. Zweryfikować wiek 18 vs 19, HSCT, immunosupresję i odstępy. |
| `polio.ts` | Dultavax, Imovax Polio | Bezpośrednie ChPL URPL i PZH | Rozdzielić dawki przypominające i wskazania produktów; nie traktować IPV jako automatycznego substytutu Tdap-IPV. |
| `rsv.ts` | Abrysvo, Arexvy | Bezpośrednie polskie ChPL EMA, PSO 2027, PZH | Abrysvo ma odrębną ścieżkę ciążową; Arexvy jej nie ma. mRESVIA ma aktualną polską ChPL EMA i pozwolenie UE, ale nie występuje na liście produktów RSV PZH z 24.11.2026. Zweryfikować polski obrót/dostępność i wskazanie krajowe przed decyzją o dodaniu; nie utożsamiać rejestracji z dostępnością/refundacją. |
| `shingles.ts` | Shingrix | Polska dokumentacja GSK z 18.12.2025, EMA, PSO 2027 | PR #94 poprawił prezentacje zgodnie z polską dokumentacją: fiolka proszku + fiolka zawiesiny oraz ampułko-strzykawka. Każda ma osobną instrukcję 6.6. Dalsza niezależna weryfikacja: wskazanie <50 lat, ryzyko, schemat 2–6 mies. i skrócenie 1–2 mies. |
| `td.ts` | Clodivac (Td) | Bezpośrednia ChPL URPL i PZH | Sprawdzić, czy zakres produktu Td jest kompletny wobec pozostałych preparatów z katalogu PZH; oddzielić rutynowy booster od PEP. |
| `tdap-ipv.ts` | Adacel Polio, Boostrix Polio | Bezpośrednie ChPL URPL i PZH | Zachować odrębne różnice schematów i boosterów między produktami; PEP kierować do osobnej ścieżki. |
| `tetana.ts` | Tetana | Bezpośrednia ChPL URPL i PZH | Sprawdzić wskazania dorosłych, drogę podania i różnicę między dawką przypominającą a profilaktyką po zranieniu. |
| `tetanus-post-exposure.ts` | Algorytm PEP: szczepionki T/Td/Tdap i ludzka immunoglobulina przeciwtężcowa | PSO 2027, MZ/GIS, źródła kliniczne | Wymaga odrębnej recenzji klinicznej: klasyfikacja rany, historia szczepień, czas od urazu, wskazania do immunoglobuliny i produkt/ChPL. Nie scalać z rutynową ścieżką i nie traktować jako automatycznej decyzji aptecznej. |
| `typhoid-whole-cell.ts` | Ty, TyT | Bezpośrednie ChPL URPL i PZH | Zweryfikować aktualny obrót, ograniczenia wieku, schemat 0–1–12, dawki przypominające, przygotowanie i różnice Ty vs TyT. Nie przenosić schematów Typhim Vi/Vivotif. |
| `varicella.ts` | Varilrix | Bezpośrednie ChPL URPL/GSK i PZH | Zweryfikować dwie dawki, odstępy, serologię/historię, ciążę, immunosupresję i odstępy po preparatach krwi. |
| `varivax.ts` | Varivax | Bezpośrednia ChPL URPL i PZH | Odrębnie zweryfikować schemat i przygotowanie Varivax; nie kopiować automatycznie treści Varilrix. |
| `yellow-fever.ts` | Stamaril | Bezpośrednia ChPL Sanofi/URPL, GIS, WHO | Najważniejszy warunek organizacyjny: szczepienie przeciw żółtej gorączce jest realizowane w uprawnionych punktach szczepień; aplikacja nie może sugerować, że zwykła apteka może je wykonać. Sprawdzić aktualną listę GIS, certyfikat ICVP, podróż i przeciwwskazania do żywej szczepionki. |

## Luki katalogu wymagające rozstrzygnięcia

1. **mRESVIA (RSV):** istnieje polska ChPL EMA i aktualne pozwolenie UE; lista PZH z 24.11.2026 nadal wymienia tylko Abrysvo i Arexvy. Potwierdzić, czy produkt jest faktycznie wprowadzony do obrotu i dostępny w Polsce oraz jak odnosi się do PSO 2027. Do czasu potwierdzenia nie dodawać go jako produktu dostępnego w aptece.
2. **NeisVac-C (MenC):** występuje w aktualnej liście PZH, ale nie ma osobnego algorytmu w katalogu meningokokowym. Sprawdzić wskazanie dla dorosłych, dostępność i przydatność dla docelowego zakresu APS.
3. **Vaxneuvance (PCV15):** występuje w liście PZH i jest uwzględniony w historii szczepień, ale nie ma odrębnej ścieżki produktowej. Dodać ChPL do mapowania reguł i zdecydować, czy produkt ma być opcją bieżącą czy wyłącznie historyczną.
4. **Menveo:** rozbieżne informacje PZH o obecności dokumentacji i niedostępności rynkowej. Wymaga sprawdzenia przed oznaczeniem jako aktywna opcja.
5. **Td/DT:** porównać Clodivac z innymi preparatami z aktualnej listy PZH i jasno określić, które są przeznaczone dla dorosłych oraz dostępne.

## Kolejność dalszej weryfikacji klinicznej

1. Moduły o aktualności sezonowej i największym wpływie na bezpieczeństwo/wybór produktu: COVID-19, grypa, RSV, pneumokoki.
2. Schematy wieloproduktowe i niepełne historie: WZW B, HPV, meningokoki, KZM.
3. Szczepionki żywe i szczególne populacje: MMR, ospa wietrzna, żółta gorączka.
4. Rutynowe boostery i odrębne protokoły: Td/Tdap/Tdap-IPV, polio, tężec PEP.
5. Szczepienia podróżne i rzadziej stosowane produkty: WZW A, dur brzuszny.

## Kryterium zamknięcia audytu

Każda reguła kliniczna musi mieć:
- konkretny produkt, prezentację i wersję ChPL;
- mapowanie do numeru punktu i treści źródła;
- test pozytywny, negatywny, graniczny, brak danych i konflikt wieloczynnikowy;
- jawne rozróżnienie ChPL, PSO, rekomendacji, refundacji i dostępności rynkowej;
- niezależną recenzję farmaceutyczną z datą i zakresem;
- jawne ograniczenia oraz procedurę aktualizacji po zmianie źródła.

Do zakończenia tych czynności wszystkie algorytmy pozostają wersjami edukacyjnymi wymagającymi przeglądu farmaceuty. Nie używać ich do kwalifikowania rzeczywistych pacjentów.
