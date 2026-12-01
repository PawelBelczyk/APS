# Audyt kliniczny — WZW A u dorosłych: Havrix Adult i Avaxim 160 U

Data: 2026-12-01  
Repozytorium: `PawelBelczyk/APS`, gałąź `main`  
Zakres kodu: `src/data/qualification/algorithms/additional-vaccines.ts`, definicja `hepatitis-a-adults` generowana przez `createDraft`.  
Produkty odniesienia: Havrix Adult 1440 j. ELISA/1 ml oraz Avaxim 160 U/0,5 ml.  
Status: audyt dokumentacyjny; nie jest zatwierdzeniem klinicznym ani zgodą na wykorzystanie do rzeczywistej kwalifikacji pacjentów.

## Decyzja

**NIE ZATWIERDZAĆ obecnego algorytmu.** Obecna definicja jest ogólnym szkieletem z placeholderem produktu. Nie zbiera informacji o konkretnym preparacie, wieku zgodnym z ChPL, terminie ekspozycji, dawkach i datach, immunosupresji, chorobach wątroby, alergiach produktowych, ciąży/laktacji ani interakcjach. Co najważniejsze, Havrix Adult i Avaxim 160 U nie mają identycznego schematu uzupełniającego ani identycznych szczegółów podania i koadministracji. Nie można zbudować jednego „uniwersalnego” algorytmu z jedną dawką i jednym terminem dawki przypominającej.

## Źródła

1. RPL — ChPL Havrix (Havrix Adult 1 ml i Havrix 720 Junior): https://rejestrymedyczne.ezdrowie.gov.pl/api/rpl/medicinal-products/22429/characteristic
2. RPL — ChPL Avaxim 160 U: https://rejestrymedyczne.ezdrowie.gov.pl/api/rpl/medicinal-products/19567/characteristic
3. NIZP PZH, Przewodnik po szczepieniach dorosłych, wyd. 3 (2025): https://szczepienia.pzh.gov.pl/wp-content/uploads/2026/01/szczepienia_ochrona-zdrowia_wyd_3_-poprawiony.pdf
4. Sanofi Polska — Avaxim 160 U: https://www.sanofi.com/pl/polska/produkty/avaxim-160-u

## Ustalenia

### 1. Krytyczne — brak identyfikacji konkretnego produktu

Kod `hepatitis-a-adults` używa:
- `productId: product-to-be-confirmed-hepatitis-a-adults`;
- `product: "Szczepionka przeciw WZW A — produkt do wyboru"`;
- jednego schematu dla wszystkich produktów;
- wyłącznie ogólnych pytań i reguł wspólnych.

**Wymagana zmiana:** albo dwa osobne algorytmy `havrix-adult` i `avaxim-160`, albo jawny wybór produktu przed oceną schematu z regułami zależnymi od produktu. Nie wolno wyliczać dawki objętościowej na podstawie samego określenia „szczepionka WZW A”.

### 2. Krytyczne — różna dawka i objętość

- Havrix Adult: 1440 j. ELISA w 1 ml.
- Avaxim 160 U: 160 jednostek antygenowych ELISA w 0,5 ml.

Oba preparaty są inaktywowane, ale różnią się jednostkami i objętością. Użycie 0,5 ml dla Havrix Adult albo 1 ml dla Avaxim byłoby błędem dawkowania.

**Wymagana zmiana:** walidacja produktu, mocy, postaci i objętości w ekranie podania oraz testy uniemożliwiające zamianę objętości.

### 3. Krytyczne — różne okna dawki uzupełniającej

**Havrix Adult:** pojedyncza dawka pierwotna 1 ml; dawka uzupełniająca najlepiej po 6–12 miesiącach, dopuszczalna do 5 lat po pierwszej dawce.

**Avaxim 160 U:** pojedyncza dawka pierwotna 0,5 ml; dawka uzupełniająca najlepiej po 6–12 miesiącach, dopuszczalna do 36 miesięcy po pierwszej dawce.

Nie wolno używać reguły „booster do 5 lat” dla Avaxim. PZH opisuje ogólny schemat dorosłych jako dwie dawki 0 i 6–12 miesięcy, ale szczegółowe maksymalne okna należy egzekwować według ChPL konkretnego produktu.

**Wymagana zmiana:** daty, nazwa i dawka każdego wcześniejszego preparatu; wyliczenie okna zależne od produktu. Po przekroczeniu okna nie restartować automatycznie cyklu — skierować do weryfikacji ChPL i aktualnych zaleceń.

### 4. Wysokie — wiek rejestracyjny i odrębna ścieżka pediatryczna

Havrix Adult i Avaxim 160 U są wskazane od ukończenia 16. roku życia. Havrix 720 Junior ma odrębną moc 720 j. ELISA/0,5 ml i wskazanie pediatryczne od ukończenia 1. roku życia do 15 lat włącznie; ChPL dopuszcza określone użycie u młodzieży 16–18 lat.

**Wymagana zmiana:** algorytm dorosłych nie powinien obejmować osób <16 lat. Nie podmieniać produktu Adult na Junior bez odrębnej ścieżki, dawkowania i weryfikacji wskazania.

### 5. Wysokie — czas do spodziewanej ekspozycji

ChPL Havrix wskazuje, że szczepienie pierwotne należy wykonać co najmniej 2, najlepiej 4 tygodnie przed spodziewaną ekspozycją. ChPL Avaxim opisuje pierwotną ochronę po jednej dawce, ale nie daje identycznego sformułowania harmonogramu przed ekspozycją. Odpowiedź nie jest natychmiastowa; Havrix osiąga serokonwersję u większości osób w ciągu 2–4 tygodni.

**Wymagana zmiana:** zebrać datę i rodzaj ekspozycji, datę wyjazdu/kontaktu oraz ryzyko natychmiastowe. Nie obiecywać pełnej ochrony w dniu szczepienia. Przy ekspozycji poekspozycyjnej uruchomić odrębny protokół PEP — ocena wieku, czasu od kontaktu, statusu odporności i potrzeby immunoglobuliny; nie używać zwykłej ścieżki podróżnej.

### 6. Wysokie — nadwrażliwość i substancje pomocnicze różnią się między produktami

Havrix: przeciwwskazanie przy nadwrażliwości na składniki, neomycynę lub formaldehyd; zawiera śladowe ilości neomycyny/formaldehydu, fenyloalaninę i polisorbat 20.  
Avaxim: przeciwwskazanie przy nadwrażliwości na substancję czynną/składniki lub po wcześniejszej dawce; zawiera śladowe ilości neomycyny, formaldehyd, polisorbat 80, etanol i fenyloalaninę; przy nadwrażliwości na neomycynę wymagana ostrożność według ChPL.

**Wymagana zmiana:** odrębne listy składników i przeciwwskazań dla każdego preparatu. Nie kopiować listy alergenów Havrix do Avaxim ani odwrotnie. Zbierać charakter i ciężkość reakcji, nie tylko obecność wpisu „alergia”.

### 7. Wysokie — immunosupresja i niedobory odporności

Oba produkty mogą wywołać słabszą odpowiedź u osób z niedoborami odporności lub podczas leczenia immunosupresyjnego. ChPL Avaxim zaleca rozważenie przesunięcia szczepienia do zakończenia terapii lub upewnienie się, że pacjent jest odpowiednio chroniony; jednocześnie wskazuje, że szczepienie osób z przewlekłym niedoborem odporności, np. HIV, może być zalecane, jeśli stan pozwala na odpowiedź. ChPL Havrix stwierdza, że u osób z obniżoną odpornością wymagane są zawsze dwie dawki Havrix.

**Wymagana zmiana:** odrębne pola: rozpoznanie niedoboru odporności, leczenie immunosupresyjne, nazwa/dawka/termin terapii. Nie używać reguł dla szczepionek żywych. Dla Havrix wymusić pełny dwudawkowy cykl u osoby z obniżoną odpornością; dla Avaxim nie przenosić automatycznie tej konkretnej instrukcji bez potwierdzenia w aktualnej ChPL i zaleceniach.

### 8. Wysokie — choroby wątroby i ryzyko zakażenia

ChPL Avaxim wymaga ostrożnego rozważenia u pacjentów z chorobami wątroby, ponieważ nie przeprowadzono badań z ich udziałem. Havrix ma dane immunogenności u osób z przewlekłymi chorobami wątroby, ale odpowiedź i plan ochrony wymagają oceny klinicznej. Przewlekła choroba wątroby może jednocześnie zwiększać znaczenie ochrony przed HAV.

**Wymagana zmiana:** pytanie o przewlekłe choroby wątroby, marskość, przebyte WZW i stan kliniczny. Nie traktować choroby wątroby jako automatycznego przeciwwskazania; skierować do oceny wskazania, ryzyka i możliwej słabszej odpowiedzi.

### 9. Wysokie — droga podania różni się w szczegółach

Havrix Adult: wyłącznie IM w mięsień naramienny; ChPL nie zaleca podania SC ani śródskórnego. Przy trombocytopenii/zaburzeniach krzepnięcia można wyjątkowo rozważyć SC, jeśli zgodne z oficjalnymi zaleceniami, z ryzykiem słabszej odpowiedzi; uciskać miejsce co najmniej 2 minuty bez masowania.

Avaxim: zalecane IM w mięsień naramienny; wyjątkowo SC przy trombocytopenii lub ryzyku krwawienia. Nie podawać w pośladek, śródskórnie ani donaczyniowo.

**Wymagana zmiana:** produktowa reguła drogi podania i krwawienia. Nie stosować ogólnej reguły „SC dla każdej szczepionki inaktywowanej”.

### 10. Wysokie — koadministracja i immunoglobuliny

Havrix może być podany jednocześnie z: szczepionką przeciw durowi brzusznemu, żółtej gorączce, cholerze iniekcyjnej, tężcowi oraz szczepionkami MMR i przeciw ospie wietrznej; może być podany z immunoglobulinami. Różne produkty należy podawać osobnymi strzykawkami i w różne miejsca.

Avaxim ma bardziej szczegółowo wymienione dane: Typhim Vi, rekombinowana szczepionka WZW B, żółta gorączka oraz inne inaktywowane szczepionki (w różne miejsca); immunoglobuliny również mogą być podawane równocześnie w inne miejsce, przy możliwie niższych mianach przeciwciał.

**Wymagana zmiana:** listy koadministracji zależne od ChPL produktu; różne miejsca i strzykawki; nie mieszać w jednej strzykawce. Nie ekstrapolować listy Havrix na Avaxim bez podstawy.

### 11. Wysokie — ciąża i karmienie piersią

Havrix: w razie konieczności można rozważyć podanie w ciąży; podczas laktacji tylko wtedy, gdy jest to wyraźnie konieczne.  
Avaxim: nie jest zalecany w ciąży; w ciąży lub laktacji decyzja po ocenie ryzyka/korzyści; nie zaleca się stosowania podczas laktacji z powodu braku badań.

**Wymagana zmiana:** osobne pytania i produktowe komunikaty. Nie blokować automatycznie wszystkich inaktywowanych szczepionek w ciąży, ale zatrzymać automatyczną ścieżkę i wymagać oceny konieczności/korzyści.

### 12. Średnie — profilaktyka poekspozycyjna to osobna ścieżka

WZW A może wymagać pilnej profilaktyki po kontakcie z osobą zakażoną, a postępowanie zależy od czasu od ekspozycji, wieku, chorób współistniejących i statusu odporności; w wybranych sytuacjach uwzględnia się immunoglobulinę. Zwykłe pytanie o „wskazanie, np. podróż, ekspozycja” jest niewystarczające.

**Wymagana zmiana:** oddzielić profilaktykę przed podróżą od PEP. W kontakcie z potwierdzonym HAV skierować do pilnej oceny lekarskiej/sanitarnej według aktualnych wytycznych, bez automatycznego wyznaczania schematu.

### 13. Średnie — przechowywanie, przygotowanie i identyfikowalność

Oba produkty: przechowywać w 2–8°C, nie zamrażać, chronić przed światłem. Havrix może zachować stabilność do 25°C przez 3 doby w określonych warunkach krótkotrwałych wahań — nie wolno przenosić tej informacji na Avaxim. Avaxim należy wstrząsnąć do uzyskania jednorodnej zawiesiny. Nazwa i numer serii powinny być zapisane.

**Wymagana zmiana:** produktowa procedura łańcucha chłodniczego; oddzielna obsługa odchyleń temperatury; nie używać po zamrożeniu; kontrola wyglądu, daty ważności, nazwy i serii.

### 14. Średnie — ograniczony zakres ochrony

Szczepionki HAV nie chronią przed WZW B, C, E ani innymi przyczynami zapalenia wątroby. Nie należy przedstawiać szczepienia monowalentnego HAV jako ochrony przed wszystkimi wirusowymi zapaleniami wątroby. Osobną opcją jest szczepionka skojarzona HAV/HBV (np. Twinrix), która wymaga odrębnego algorytmu i schematu.

**Wymagana zmiana:** informacja edukacyjna o zakresie ochrony oraz osobna ścieżka HAV/HBV, bez automatycznego zastępowania preparatu monowalentnego preparatem skojarzonym.

## Testy wymagane przed zatwierdzeniem

1. Havrix Adult, pacjent ≥16 lat, bez wcześniejszych dawek — 1 ml IM.
2. Avaxim 160 U, pacjent ≥16 lat — 0,5 ml IM.
3. Próba podania 0,5 ml Havrix Adult — błąd produktu/objętości.
4. Próba podania 1 ml Avaxim — błąd produktu/objętości.
5. Havrix booster po 8 miesiącach — w preferowanym oknie.
6. Havrix booster po 4 latach — nadal w oknie ChPL do 5 lat.
7. Havrix booster po 5 latach i 1 miesiącu — poza oknem ChPL; weryfikacja, bez automatycznego restartu.
8. Avaxim booster po 8 miesiącach — w preferowanym oknie.
9. Avaxim booster po 2,5 roku — w dopuszczalnym oknie do 36 miesięcy.
10. Avaxim booster po 3 latach i 1 miesiącu — poza oknem ChPL; weryfikacja.
11. Pacjent 15 lat — nie używać preparatów Adult; odrębna ścieżka pediatryczna.
12. Pacjent 16 lat — wiek wskazania Adult spełniony.
13. Alergia na neomycynę — sprawdzić produktową regułę, nie pomijać śladowej zawartości.
14. Nadwrażliwość na formaldehyd — blokada zgodnie z ChPL Havrix; weryfikacja składników i ChPL Avaxim.
15. Immunosupresja — ocenić osłabioną odpowiedź, nie stosować przeciwwskazań dla szczepionek żywych.
16. HIV/przewlekły niedobór odporności — nie blokować automatycznie; wymagana ocena kliniczna i schemat odpowiedni dla produktu.
17. Havrix u pacjenta z obniżoną odpornością — wymagać dwóch dawek.
18. Avaxim u pacjenta z chorobą wątroby — indywidualna ocena.
19. Trombocytopenia i Havrix — nie stosować automatycznie SC; ocena zgodności z oficjalnymi zaleceniami.
20. Trombocytopenia i Avaxim — SC może być rozważone wyjątkowo.
21. Ciąża i Havrix — ocena konieczności; nie blokować jako szczepionki żywej.
22. Ciąża i Avaxim — nie zalecać rutynowo; ocena ryzyka/korzyści.
23. Laktacja — komunikat różny dla Havrix i Avaxim.
24. Jednoczesne immunoglobuliny — dopuszczalne w oddzielne miejsca, z informacją o możliwym niższym mianie przeciwciał.
25. Jednoczesny Typhim Vi — koadministracja zgodna z ChPL obu produktów, osobne miejsca.
26. Jednoczesna żółta gorączka — sprawdzić produktową zgodność i oddzielne miejsca.
27. Próba zmieszania z inną szczepionką w jednej strzykawce — blokada.
28. Pacjent z ostrą ciężką chorobą gorączkową — odroczyć; łagodne przeziębienie bez ciężkiego stanu nie jest automatycznym powodem odroczenia według ChPL Havrix.
29. Ekspozycja HAV w gospodarstwie domowym — skierować do osobnej ścieżki PEP.
30. Pacjent oczekuje ochrony przed WZW B/C/E — wyjaśnić brak takiej ochrony po monowalentnej szczepionce HAV.
31. Produkt zamrożony — nie podawać.
32. Brak identyfikacji produktu i serii — nie kontynuować etapu podania.

## Zakres zmian

**Nie zmieniono kodu.** Zapisano audyt dokumentacyjny i wymagania dla późniejszej implementacji. Nie uruchamiano testów ani builda. Status: `draft_requires_pharmacist_review`.

Przed wdrożeniem należy sprawdzić aktualne wersje ChPL bezpośrednio w RPL oraz rozstrzygnąć, czy aplikacja będzie miała osobne algorytmy Havrix Adult i Avaxim 160 U, czy wspólną ścieżkę z twardym wyborem produktu przed obliczeniem dawkowania. Preparat skojarzony HAV/HBV (Twinrix) i ścieżka poekspozycyjna HAV muszą pozostać odrębne.
