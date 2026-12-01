# Audyt kliniczny: profilaktyka poekspozycyjna WZW A (HAV)

**Data:** 2026-12-01  
**Repozytorium:** `PawelBelczyk/APS`, gałąź `main`  
**Zakres:** obecny algorytm rutynowy WZW A, brakująca ścieżka PEP, polski PSO 2027 i porównanie z aktualnymi zaleceniami CDC.  
**Status:** NIE ZATWIERDZONO. Audyt dokumentacyjny; nie jest niezależną walidacją kliniczną ani zgodą na użycie aplikacji u pacjentów.

## 1. Werdykt

W repozytorium nie ma odrębnej ścieżki PEP WZW A. Istniejący `hepatitis-a-adults` jest ogólnym szkieletem rutynowego szczepienia i nie może być używany do podejmowania decyzji po kontakcie z HAV.

Polski PSO 2027 opisuje PEP po bliskim kontakcie: pojedyncza dawka szczepionki przeciw HAV w ciągu 14 dni, dawka uzupełniająca po co najmniej 6 miesiącach dla długotrwałej odporności, możliwość stosowania zamiennie inaktywowanych szczepionek różnych producentów. U niemowląt, osób z przewlekłą chorobą wątroby, immunosupresją lub przeciwwskazaniami do szczepienia wskazuje możliwość profilaktyki biernej immunoglobuliną, podawaną jak najszybciej, maksymalnie do 14 dni. PSO nie podaje w tym miejscu dawki immunoglobuliny ani kompletnego algorytmu doboru preparatu — nie wolno dopisywać ich na podstawie zagranicznych zaleceń jako polskiego standardu.

## 2. Stan kodu

Plik: `src/data/qualification/algorithms/additional-vaccines.ts`

Obecny moduł:
- `pathway: routine`;
- `productId: product-to-be-confirmed-hepatitis-a-adults`;
- pyta ogólnie o wskazanie (podróż, ekspozycja lub ryzyko);
- pyta o historię dawek, ale nie zbiera danych niezbędnych do PEP;
- nie ma odrębnych reguł dla kontaktu z potwierdzonym HAV, daty ostatniej ekspozycji, okna 14 dni, statusu odporności, grup szczególnego ryzyka ani immunoglobuliny.

**Konsekwencja:** odpowiedź „ekspozycja” może zostać potraktowana jak zwykłe wskazanie do rutynowego szczepienia, bez rozpoznania pilności i potrzeby oceny lekarskiej/sanitarno-epidemiologicznej.

## 3. Wymagania wynikające z PSO 2027

Źródło: PSO 2027, część I.F, tabela „Szczepienia poekspozycyjne”, strony 32–33 Dziennika Urzędowego MZ, poz. 77.

1. PEP dotyczy osób, które miały **bliską styczność** z osobą chorą na WZW A. Nie należy rozszerzać automatycznie na dowolny kontakt społeczny ani uznawać samego podejrzenia ekspozycji za potwierdzone wskazanie bez oceny.
2. Szczepienie przeciw HAV: 1 dawka w ciągu 14 dni od kontaktu.
3. Dla długotrwałej odporności zalecana dawka uzupełniająca po co najmniej 6 miesiącach.
4. Inaktywowane szczepionki przeciw HAV różnych producentów można stosować zamiennie.
5. Przy przeciwwskazaniach do szczepienia (PSO wymienia niemowlęta, przewlekłe choroby wątroby, immunosupresję i inne przeciwwskazania) możliwa jest profilaktyka bierna immunoglobuliną.
6. Immunoglobulinę podać jak najszybciej, maksymalnie do 14 dni od ekspozycji.
7. PSO nie określa dawki immunoglobuliny, konkretnego produktu ani pełnych kryteriów jednoczesnego podania szczepionki i immunoglobuliny. Te elementy wymagają odrębnego, aktualnego polskiego źródła i decyzji medycznej.

## 4. Porównanie z CDC — różnice, których nie wolno bezrefleksyjnie przenosić

CDC zaleca monowalentną szczepionkę HAV w ciągu 14 dni osobom od 12. miesiąca życia bez pełnego cyklu. Wskazuje jednoczesne podanie immunoglobuliny i szczepionki u osób z immunosupresją lub przewlekłą chorobą wątroby, a u osób >40 lat rozważenie immunoglobuliny na podstawie oceny ryzyka. CDC podaje dawkę IG 0,1 ml/kg. CDC odradza Twinrix w PEP, ponieważ zawiera połowę dawki antygenu HAV w porównaniu ze szczepionką monowalentną.

**Ważne ograniczenie:** są to zalecenia amerykańskie i dawka/produkt IG nie mogą być przedstawiane jako polski standard bez potwierdzenia dostępności, rejestracji i polskich wytycznych. Dla polskiej implementacji punktem wyjścia jest PSO 2027 i polska ChPL konkretnego preparatu. Twinrix Adult ChPL również wyłącza zastosowanie w profilaktyce poekspozycyjnej.

## 5. Minimalne dane wymagane przed decyzją

- data i godzina ostatniego bliskiego kontaktu oraz czy ekspozycja nadal trwa;
- rodzaj kontaktu i jego kwalifikacja jako bliskiego przez właściwy personel;
- potwierdzenie rozpoznania HAV u źródła i data początku objawów/okres zakaźności, jeśli dostępne;
- objawy u osoby eksponowanej — objawy sugerujące ostre WZW wymagają diagnostyki, nie profilaktycznego algorytmu szczepienia;
- wiek;
- udokumentowane przebycie WZW A, pełny cykl szczepienia i daty/produkty; nieznana historia nie może być traktowana jak brak szczepienia;
- przewlekła choroba wątroby;
- immunosupresja / niedobór odporności;
- przeciwwskazania lub ciężka reakcja po szczepionce HAV;
- ciąża, jeśli dotyczy, do indywidualnej oceny;
- dostępność i możliwość zastosowania immunoglobuliny według lokalnej procedury.

Serologia anty-HAV nie może opóźniać pilnej oceny ani interwencji w oknie 14 dni. Potrzebę i interpretację badań ustala klinicysta.

## 6. Wymagane zachowanie przyszłego algorytmu

1. Ekspozycja w ciągu ostatnich 14 dni + bliski kontakt z potwierdzonym HAV → oznaczyć jako pilną ścieżkę PEP i skierować do niezwłocznej oceny medycznej; nie przeprowadzać jako rutynowego formularza.
2. Ekspozycja >14 dni → nie obiecywać skuteczności PEP ani nie generować automatycznej decyzji; skierować do oceny klinicznej.
3. Pełny, udokumentowany cykl szczepienia lub wiarygodna odporność po przebytym zakażeniu → nie proponować automatycznie kolejnej dawki; wątpliwości rozstrzyga klinicysta.
4. Niepełny/nieznany cykl → zebrać daty i nazwy preparatów; nie zakładać, że nieznana historia oznacza brak szczepienia.
5. Immunosupresja, przewlekła choroba wątroby, niemowlę lub przeciwwskazanie do szczepienia → pilna ocena możliwości immunoglobuliny i/lub szczepionki; nie kodować dawki IG bez polskiej podstawy.
6. Nie stosować automatycznie Twinrix jako PEP HAV; użyć właściwej monowalentnej szczepionki zgodnie z PSO/ChPL i decyzją osoby uprawnionej.
7. PEP i rutynowe szczepienie przed podróżą muszą pozostać odrębnymi scenariuszami.
8. W każdej ścieżce zachować rozróżnienie „tak / nie / nie wiem” i źródła dokumentacji.

## 7. Braki i ryzyka

- Brak odrębnego PEP HAV w kodzie.
- Brak modelu czasu ekspozycji i okna 14 dni.
- Brak modelu bliskiego kontaktu / potwierdzonego źródła.
- Brak stratyfikacji ryzyka ciężkiego przebiegu i odpowiedzi na szczepienie.
- Brak decyzji o immunoglobulinie opartej na polskich źródłach.
- Brak blokady użycia Twinrix w PEP HAV.
- Brak testów scenariuszy granicznych i integracyjnych.

## 8. Testy wymagane przed wdrożeniem

- bliski kontakt 1, 13, 14 i 15 dni temu;
- źródło potwierdzone / podejrzane / brak potwierdzenia;
- osoba z pełnym cyklem, jedną dawką, brakiem dokumentacji i przebytym HAV;
- przewlekła choroba wątroby;
- immunosupresja;
- niemowlę / małe dziecko — bez kierowania do dorosłego algorytmu;
- przeciwwskazanie do szczepionki;
- jednoczesna kwalifikacja do szczepionki i immunoglobuliny;
- próba wyboru Twinrix;
- objawy sugerujące aktywne WZW;
- zmiana daty ekspozycji po udzieleniu wcześniejszych odpowiedzi.

## 9. Źródła

1. **PSO 2027**, Dziennik Urzędowy Ministra Zdrowia, poz. 77, część I.F, strony 32–33 (oficjalny dokument): https://www.gov.pl/attachment/1ec378a8-e24d-4b17-a3a3-d9f2bba01d60
2. GIS — WZW A: https://www.gov.pl/web/gis/wirusowe-zapalenie-watroby-typu-a-wzw-a
3. CDC — Clinical Care of Hepatitis A, aktualizacja 27.10.2026: https://www.cdc.gov/hepatitis-a/hcp/clinical-care/index.html
4. CDC Pink Book, Chapter 9 — Hepatitis A: https://www.cdc.gov/pinkbook/hcp/table-of-contents/chapter-9-hepatitis-a.html
5. Twinrix Adult — polska informacja produktowa EMA: https://www.ema.europa.eu/pl/documents/product-information/twinrix-adult-epar-product-information_pl.pdf

## 10. Decyzja audytowa

**NIE ZATWIERDZONO — brak odrębnego, kompletnego algorytmu PEP HAV.**

Nie zmieniono kodu aplikacji i nie uruchamiano testów ani buildu. Przed implementacją należy zatwierdzić polską ścieżkę kliniczną, zwłaszcza kryteria immunoglobuliny i sposób postępowania u osób szczególnego ryzyka. Wszystkie decyzje PEP muszą być przedstawione jako pilna ocena medyczna, a nie samodzielna kwalifikacja przez aplikację.
