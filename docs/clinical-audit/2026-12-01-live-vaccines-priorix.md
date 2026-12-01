# Audyt kliniczny — Priorix (MMR), szczepionka żywa

Data: 2026-12-01  
Repozytorium: `PawelBelczyk/APS`, gałąź `main`  
Zakres: `src/data/qualification/algorithms/live-vaccines.ts` oraz wspólne reguły `src/data/qualification/shared.ts`.  
Produkt: Priorix, polska ChPL GSK z 20.08.2026.  
Status: audyt dokumentacyjny; nie stanowi zatwierdzenia klinicznego ani zgody na wykorzystanie aplikacji do samodzielnej kwalifikacji pacjentów.

## Decyzja

**NIE ZATWIERDZAĆ obecnego algorytmu Priorix.** Algorytm uwzględnia najważniejsze przeciwwskazania (ciąża, ciężki niedobór odporności, nadwrażliwość), odroczenie przy ostrej chorobie z gorączką, ciążę planowaną w ciągu miesiąca i podstawowy schemat MMR. Nie zapewnia jednak wystarczającego zebrania danych o preparatach krwiopochodnych/immunoglobulinach, nie rozróżnia pełnego zakresu przeciwwskazań immunologicznych z ChPL, a ogólna reguła odstępu od innych szczepionek żywych może być interpretowana zbyt luźno.

## Źródła odniesienia

1. GSK, polska ChPL Priorix, wersja 20.08.2026: https://pl.gsk.com/media/i3kdbokq/priorix-chpl-ii-1757-onepfs-20_08_2026.pdf
2. GIS, PSO 2027: https://www.gov.pl/attachment/1ec378a8-e24d-4b17-a3a3-d9f2bba01d60
3. GIS, szczepienia kobiet planujących ciążę, ciężarnych i karmiących: https://www.gov.pl/web/gis/szczepienia-dla-kobiet-planujacych-ciaze-kobiet-w-ciazy-i-matek-karmiacych-piersia
4. NIZP PZH, szczepienia w ciąży i przed ciążą: https://szczepienia.pzh.gov.pl/wszystko-o-szczepieniach/jakie-szczepienia-zaleca-sie-kobietom-w-ciazy/

## Ustalenia

### 1. Krytyczne — brak danych do obliczenia odstępu po immunoglobulinach i transfuzji

Algorytm importuje wspólne pytanie `blood-products`, a wspólna reguła kieruje do `medical_review`. Nie zbiera jednak konkretnego produktu, dawki, daty ani wskazania. `alwaysVerify` mówi o „rodzaju i terminie”, ale nie wymusza ich zapisania i nie daje kontrolowanego wyniku.

ChPL Priorix, pkt 4.5: po ludzkiej immunoglobulinie lub transfuzji krwi należy odczekać 3 miesiące lub dłużej — nawet do 11 miesięcy — zależnie od dawki immunoglobuliny, z uwagi na możliwość neutralizacji szczepionkowych wirusów przez biernie nabyte przeciwciała.

**Wymagana zmiana:** ustrukturyzowany wywiad obejmujący rodzaj preparatu (konkretny produkt krwiopochodny/immunoglobulina), datę, dawkę/ilość i liczbę podań. Nie wolno kodować jednego stałego odstępu dla wszystkich produktów. Wynik powinien wymagać sprawdzenia aktualnej tabeli ChPL i wyliczać najwcześniejszą datę dopiero po uzyskaniu danych.

### 2. Krytyczne — immunosupresja i niedobory odporności są opisane zbyt wąsko

Wspólne pytanie `severe-immunodeficiency` łączy ciężki niedobór odporności z aktualnym leczeniem immunosupresyjnym. Dodatkowe pytanie Priorix pokazuje się tylko po odpowiedzi „tak” i pyta wyłącznie o ciężki niedobór odporności komórkowej lub złożony. Nie obejmuje jawnie ciężkiego niedoboru humoralnego, agammaglobulinemii, AIDS/objawowego HIV ani bieżącej lub niedawnej terapii immunosupresyjnej, w tym wysokich dawek kortykosteroidów.

ChPL pkt 4.3 wymienia przeciwwskazania: bieżącą lub niedawną terapię immunosupresyjną oraz ciężki humoralny lub komórkowy niedobór odporności (pierwotny lub nabyty), z wymienionymi przykładami. Jednocześnie pkt 4.4 dopuszcza rozważenie szczepienia w wybranych rodzajach niedoborów, jeżeli korzyść przewyższa ryzyko.

**Wymagana zmiana:** rozdzielić rozpoznany niedobór odporności od leczenia immunosupresyjnego. Zbierać rozpoznanie, lek, dawkę, drogę podania i daty rozpoczęcia/zakończenia. Nie sprowadzać wszystkich stanów do automatycznego zakazu; stany wymienione jako przeciwwskazania muszą jednak blokować rutynową ścieżkę apteczną. Wybrane niedobory wymagają oceny specjalistycznej, nie samodzielnego „odblokowania” przez algorytm.

### 3. Wysokie — odstęp między różnymi żywymi szczepionkami powinien być jednoznaczny

Reguła `priorix-recent-live-vaccine` mówi, że dla różnych żywych szczepionek podawanych w iniekcji „zwykle” potrzeba co najmniej 4 tygodni. ChPL Priorix pkt 4.5 mówi, że jeżeli Priorix nie może być podany w tym samym czasie co inne szczepionki zawierające żywe, atenuowane wirusy, należy zachować odstęp co najmniej jednego miesiąca. „4 tygodnie” i „miesiąc kalendarzowy” nie zawsze oznaczają tę samą datę.

**Wymagana zmiana:** wymagać nazwy i dokładnej daty poprzedniej żywej szczepionki. Obsłużyć osobno podanie tego samego dnia oraz różne dni. Dla Priorix implementować literalnie minimalny odstęp „co najmniej 1 miesiąc” według dat kalendarzowych, nie zamieniać go bez uzasadnienia na 28 dni. Ująć wyjątek szczepionek doustnych i indywidualne reguły produktowe w odpowiednim katalogu, a nie w uniwersalnym uproszczeniu.

### 4. Wysokie — alergia na białko jaja: potrzebna precyzyjna ocena, ale obecna ostrożność jest zasadniczo właściwa

Algorytm nie traktuje alergii na jajo jako automatycznego przeciwwskazania i kieruje do oceny medycznej. To właściwy kierunek. ChPL pkt 4.4 wskazuje jednak konkretne reakcje natychmiastowe po spożyciu jaja (anafilaksja, uogólniona pokrzywka, obrzęk jamy ustnej/gardła, duszność, hipotensja/wstrząs), które mogą zwiększać ryzyko i wymagają szczególnej ostrożności oraz dostępności odpowiednich środków leczniczych.

**Wymagana zmiana:** zachować ścieżkę oceny, ale zebrać konkretną reakcję, czas jej wystąpienia, leczenie i dokumentację. Nie zamieniać samego dodatniego testu ani deklaracji „alergia na jajo” w przeciwwskazanie. W przypadku reakcji natychmiastowej wyraźnie wskazać wymóg oceny i warunków podania.

### 5. Wysokie — krwawienie/trombocytopenia: reguła produktowa powinna uwzględniać historię trombocytopenii po MMR

Algorytm kieruje pacjenta z ryzykiem krwawienia do `medical_review` i poprawnie wskazuje podskórną drogę podania. ChPL pkt 4.2 i 4.4 wskazuje jednak szczególnie na istniejącą trombocytopenię oraz historię trombocytopenii po szczepieniu MMR; u tych pacjentów należy dokładnie ocenić korzyść/ryzyko i podawać SC. Ogólne pytanie o małopłytkowość, zaburzenia krzepnięcia lub antykoagulanty jest szersze i nie odróżnia tych sytuacji.

**Wymagana zmiana:** dodać pytanie o trombocytopenię po wcześniejszej dawce MMR, aktualną liczbę płytek/rozpoznanie (jeśli znane) i historię nawrotów. Nie utożsamiać wszystkich zaburzeń krzepnięcia z trombocytopenią. Nie proponować drogi IM, jeśli ChPL wskazuje SC w tych szczególnych grupach.

### 6. Średnie — podanie Priorix i rekonstytucja

ChPL wskazuje, że Priorix standardowo podaje się SC, ale dopuszcza również IM; u osób z trombocytopenią lub zaburzeniami krzepnięcia należy podać SC. Algorytm wspomina SC w regule, lecz w `alwaysVerify` nie utrwala standardowej drogi i szczególnego wyjątku. Należy też zweryfikować instrukcję rekonstytucji i natychmiastowego użycia z aktualnym pkt 6.6; alkohol/środki dezynfekujące muszą wyparować ze skóry przed podaniem, aby nie unieczynnić atenuowanych wirusów.

**Wymagana zmiana:** wyświetlać właściwą drogę, dawkę 0,5 ml i procedurę rekonstytucji jako instrukcję produktową, oddzielnie od oceny kwalifikacji. Zapewnić pole identyfikacji numeru serii zgodnie z pkt 4.4.

### 7. Średnie — koadministracja: zakres musi być zgodny z aktualną ChPL

ChPL pkt 4.5 wymienia konkretne szczepionki, z którymi Priorix może być podawany jednocześnie, w tym dTpa, Hib, IPV, HBV, HAV, MenB, MenC, MenACWY, VZV i skoniugowaną szczepionkę pneumokokową. Brak danych dla jakichkolwiek innych szczepionek. Gdy szczepionki iniekcyjne są podawane równocześnie, należy używać różnych miejsc. Wspólna reguła odstępu dla żywych szczepionek nie zastępuje listy koadministracji z ChPL.

**Wymagana zmiana:** modelować listę koadministracji per produkt i wersję ChPL. Nie zakładać, że dowolna szczepionka inaktywowana może być automatycznie podana równocześnie z Priorix.

### 8. Średnie — ciąża, planowanie ciąży i laktacja

Algorytm prawidłowo blokuje szczepienie w ciąży i odracza, gdy pacjentka planuje ciążę w ciągu miesiąca. ChPL Priorix mówi o unikaniu zajścia w ciążę przez 1 miesiąc po szczepieniu. GIS/PSO 2027 wskazują, że MMR jest szczepionką żywą i nie podaje się jej kobietom w ciąży. W laktacji ChPL wskazuje ograniczone dane i wymaga oceny korzyści/ryzyka, jeśli dziecko ma potwierdzony lub podejrzewany niedobór odporności.

**Wymagana zmiana:** zachować blokadę w ciąży i miesięczny odstęp przed planowanym zajściem w ciążę. Dodać pytanie o karmienie piersią i odporność dziecka; nie tworzyć automatycznego zakazu dla każdej karmiącej osoby.

### 9. Średnie — dawki i dowody odporności

Algorytm poprawnie rozpoznaje dwie udokumentowane dawki jako zwykle wystarczające i kieruje do uzupełnienia po braku pełnego schematu. Należy jednak przechowywać daty i źródła dokumentacji, a nie tylko odpowiedź „tak/nie”. ChPL wskazuje, że drugą dawkę podaje się zgodnie z oficjalnymi zaleceniami; zasady dla dorosłych wynikają z PSO i zaleceń PZH. Nie należy traktować dodatniego wyniku serologicznego bez interpretacji i kontekstu jako automatycznego substytutu dokumentacji.

**Wymagana zmiana:** historia dawka-po-dawce (produkt, data, numer dawki, źródło dokumentacji) oraz oddzielne pole na udokumentowane przebycie choroby/odporność, jeśli właściwe dla danego antygenu.

## Testy wymagane przed zatwierdzeniem

1. Immunoglobulina podana 2 miesiące wcześniej — nie dopuścić automatycznie; wymagane ustalenie produktu i dawki oraz sprawdzenie tabeli ChPL.
2. Transfuzja krwi 3 miesiące wcześniej — nie dopuścić automatycznie bez oceny rodzaju preparatu i zaleceń ChPL.
3. Preparat immunoglobuliny o dawce wymagającej dłuższego odstępu — wyliczenie dopiero na podstawie właściwej tabeli.
4. Aktualna lub niedawna terapia wysokimi dawkami kortykosteroidów — blokada rutynowej ścieżki i weryfikacja czasu zakończenia.
5. Ciężki niedobór humoralny/agammaglobulinemia — nie pomijać w pytaniach; zatrzymać rutynową ścieżkę.
6. Wybrany niedobór odporności bez przeciwwskazania bezwzględnego — skierowanie do indywidualnej oceny, bez automatycznego zakazu.
7. Inna żywa szczepionka tego samego dnia — możliwość koadministracji po sprawdzeniu obu ChPL.
8. Inna żywa szczepionka podana w poprzednim miesiącu — nie dopuścić przed wymaganym odstępem.
9. Reakcja anafilaktyczna po spożyciu jaja — szczególna ostrożność i ocena, nie automatyczne zaklasyfikowanie jako alergia na składnik Priorix.
10. Kontaktowe zapalenie skóry po neomycynie — nie traktować jako przeciwwskazania.
11. Trombocytopenia po poprzedniej dawce MMR — ocena korzyści/ryzyka i SC.
12. Zaburzenia krzepnięcia bez trombocytopenii — odrębna ocena drogi podania.
13. Ciąża — nie podawać.
14. Planowanie ciąży za 3 tygodnie — odroczyć lub omówić przesunięcie starań; zachować pełny miesiąc po szczepieniu.
15. Karmienie piersią zdrowego dziecka — nie traktować automatycznie jako przeciwwskazania; osobna ocena przy niedoborze odporności u dziecka.
16. Dwie udokumentowane dawki MMR — nie proponować rutynowo kolejnej dawki bez odrębnego wskazania.

## Zakres zmian

**Nie zmieniono kodu.** Zapisano wynik audytu i wymagania dla późniejszej refaktoryzacji. Nie uruchamiano testów ani builda. Status pozostaje `draft_requires_pharmacist_review`.
