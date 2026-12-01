# Audyt kliniczny — Twinrix Adult (WZW A + WZW B)

**Data:** 2026-12-01  
**Repozytorium:** `PawelBelczyk/APS`, gałąź `main`  
**Zakres:** obecny rejestr algorytmów oraz aktualna polska ChPL Twinrix Adult (EMA, aktualizacja 04.08.2026; polska wersja dokumentu).  
**Status:** audyt dokumentacyjny i specyfikacja braków; nie stanowi zatwierdzenia klinicznego ani dopuszczenia aplikacji do pracy z pacjentami.

## 1. Wynik audytu

**DECYZJA: NIE ZATWIERDZAĆ — osobny algorytm Twinrix Adult nie istnieje.**

W `src/data/qualification/algorithms/additional-vaccines.ts` istnieją generyczne szkielety WZW A i WZW B generowane przez `createDraft()`. Nie ma odrębnej definicji Twinrix Adult. Nie wolno traktować go jako automatycznego wariantu Havrix/Avaxim ani monowalentnych szczepionek HBV: jest to produkt skojarzony z własnym wskazaniem, dawką, schematami, ograniczeniami i wymaganiami serologicznymi.

ChPL: https://www.ema.europa.eu/pl/documents/product-information/twinrix-adult-epar-product-information_pl.pdf  
Strona producenta (polska ChPL, aktualizacja 04.08.2026): https://pl.gsk.com/pl-pl/produkty/szczepionki/twinrix-adult/

## 2. Produkt i wskazanie

- Twinrix Adult, zawiesina do wstrzykiwań w ampułko-strzykawce.
- Jedna dawka 1,0 ml zawiera 720 jednostek ELISA inaktywowanego HAV oraz 20 µg antygenu powierzchniowego HBV (HBsAg).
- Wskazanie rejestracyjne: czynne uodpornianie wcześniej nieuodpornionych dorosłych i młodzieży od ukończenia 16. roku życia, narażonych na zakażenie zarówno HAV, jak i HBV.
- To istotna rozbieżność względem generycznych szablonów APS, które ograniczają się do pacjentów po ukończeniu 18 lat. Nie należy jednak automatycznie rozszerzać aptecznej ścieżki na osoby 16–17 lat bez potwierdzenia aktualnych polskich przepisów, uprawnień, organizacji świadczenia i właściwego zakresu odpowiedzialności.

## 3. Schematy dawkowania — krytyczne

### Standardowy
- 1 ml domięśniowo w dniu 0, po 1 miesiącu i po 6 miesiącach od pierwszej dawki.

### Przyspieszony — wyłącznie wyjątkowo u dorosłych
- 1 ml IM w dniach 0, 7 i 21.
- Zalecana czwarta dawka po 12 miesiącach od pierwszej dawki.
- ChPL wiąże ten schemat z wyjątkową potrzebą szybkiego szczepienia, np. przed podróżą, gdy nie można zastosować 0–1–6. Nie wolno prezentować go jako równorzędnego schematu rutynowego.

### Kontynuacja cyklu
- Rozpoczęty cykl podstawowy należy dokończyć tym samym preparatem.
- Algorytm musi przechowywać daty i produkt każdej dawki, rozpoznawać wybrany schemat oraz obliczać należne terminy. Nie może automatycznie restartować cyklu ani dowolnie łączyć Twinrix z monowalentnymi szczepionkami.

## 4. Droga podania i bezpieczeństwo

- Preferowana droga: IM, najlepiej w mięsień naramienny.
- Wyjątkowo SC u pacjentów z trombocytopenią lub zaburzeniami krzepnięcia; ChPL ostrzega, że odpowiedź immunologiczna może być wtedy nieoptymalna.
- Nie podawać śródskórnie, w mięsień pośladkowy ani donaczyniowo.
- Wymagane: udokumentowanie nazwy produktu i numeru serii.
- Przed podaniem należy zapewnić możliwość natychmiastowego leczenia anafilaksji.
- ChPL wymienia przeciwwskazania: nadwrażliwość na substancję czynną/składniki pomocnicze/neomycynę oraz nadwrażliwość po wcześniejszym podaniu szczepionek przeciw HAV i/lub HBV.
- Szczepienie odroczyć podczas ostrej, ciężkiej choroby przebiegającej z gorączką; nie należy przenosić na ten produkt ogólnego automatycznego odroczenia przy każdej łagodnej infekcji.

## 5. Szczególne grupy — krytyczne luki do zaimplementowania

### Dializa i zaburzenia odporności
- Twinrix Adult nie był badany klinicznie u pacjentów z zaburzoną odpornością.
- U dializowanych i osób z zaburzoną czynnością układu immunologicznego standardowy cykl może nie zapewnić odpowiednich mian anty-HAV i anty-HBs; mogą być potrzebne dodatkowe dawki.
- ChPL wskazuje na szczególną uwagę, aby u grup ryzyka zapewnić anty-HBs ≥10 j.m./l.
- Rozważyć serologię po cyklu i dodatkowe dawki u osób z brakiem odpowiedzi lub odpowiedzią słabą.
- Nie kopiować bezpośrednio schematów wysokodawkowych Engerix B/Fendrix/HBVaxPro do Twinrix — wymagają osobnej podstawy i decyzji klinicznej.

### Czynniki osłabiające odpowiedź
ChPL wymienia m.in. starszy wiek, płeć męską, otyłość (BMI ≥30 kg/m²), nikotynizm, drogę podania i niektóre choroby przewlekłe. Nie są to automatyczne przeciwwskazania, ale powinny wpływać na plan oceny odpowiedzi i ewentualną konsultację.

### Serologia i zakażenie
- Algorytm powinien zbierać wyniki HBsAg, anty-HBc i anty-HBs, jeśli są dostępne, wraz z datami i kontekstem.
- Dodatni HBsAg lub podejrzenie aktywnego/przebytego zakażenia wymaga oceny lekarskiej; szczepienie nie leczy zakażenia i nie może opóźniać diagnostyki.
- Dla osób z grup ryzyka należy zdefiniować plan kontroli anty-HBs oraz dalszego postępowania zgodny z aktualnymi zaleceniami klinicznymi. Nie wstawiać jednej uniwersalnej daty badania dla wszystkich bez weryfikacji wskazania.

## 6. PEP — osobna ścieżka, nie Twinrix

ChPL wyraźnie nie zaleca stosowania Twinrix Adult jako profilaktyki poekspozycyjnej, np. po zakłuciu igłą. Algorytm rutynowy musi wykrywać niedawną ekspozycję i kierować do pilnej, odrębnej ścieżki PEP HBV/HAV. Nie może proponować Twinrix jako zamiennika odpowiedniego postępowania poekspozycyjnego, w tym oceny wskazań do HBIG i szczepionki monowalentnej przeciw HBV.

## 7. Interakcje i koadministracja

- Brak danych o jednoczesnym podawaniu Twinrix Adult ze swoistymi immunoglobulinami anty-HAV lub anty-HBV. Dla preparatów monowalentnych nie obserwowano utraty serokonwersji, ale możliwe są niższe stężenia przeciwciał; nie należy automatycznie uznawać tej obserwacji za pełne potwierdzenie dla Twinrix.
- Brak specjalnych badań koadministracji z innymi szczepionkami. ChPL dopuszcza założenie braku interakcji, jeśli używa się różnych strzykawek i różnych miejsc podania.
- Leczenie immunosupresyjne/niedobory odporności mogą skutkować niewystarczającą odpowiedzią.

## 8. Ciąża i laktacja

- Ciąża: dane kliniczne są ograniczone; ChPL zaleca odłożenie szczepienia do czasu po porodzie, chyba że występuje pilna potrzeba uodpornienia matki przeciw HBV. Algorytm nie może automatycznie zatwierdzać ani automatycznie blokować — wymaga oceny pilności i decyzji klinicznej.
- Karmienie piersią: brak danych o wydzielaniu szczepionki do mleka; decyzja powinna uwzględniać korzyści karmienia dla dziecka i korzyści szczepienia dla matki.

## 9. Wymagane zmiany w APS

1. Dodać oddzielny identyfikator algorytmu, np. `twinrix-adult`, z produktem i źródłem ChPL.
2. Dodać jawny zakres wieku z ChPL (≥16 lat) oraz niezależną bramkę realizacji świadczenia zgodnie z polskimi przepisami i kompetencjami.
3. Dodać wybór wskazania: jednoczesne ryzyko HAV i HBV; jeśli wskazanie dotyczy tylko jednego wirusa, rozważyć właściwy produkt monowalentny zamiast automatycznego wyboru Twinrix.
4. Zaimplementować standard 0–1–6 i wyjątkowy schemat 0–7–21–12, z walidacją dat i zakazem automatycznego przełączania schematów.
5. Wymusić kontynuację rozpoczętego cyklu tym samym preparatem i zebrać dokumentację dawek.
6. Dodać pytania o dializę, immunosupresję/niedobór odporności, otyłość i choroby przewlekłe; określić kiedy potrzebna jest serologia i konsultacja.
7. Dodać kontrolę HBsAg/anty-HBc/anty-HBs oraz pilne przekierowanie podejrzenia zakażenia i każdej świeżej ekspozycji do odrębnej ścieżki.
8. Wdrożyć produktowe przeciwwskazania, neomycynę, wcześniejsze reakcje na HAV/HBV, drogę podania i zakaz podania IV/ID/gluteal.
9. Dodać osobne decyzje dla ciąży i laktacji.
10. Koadministrację i immunoglobuliny opisać zgodnie z pkt 4.5 ChPL, bez nadmiernego uogólniania.
11. Dodać testy przypadków granicznych: wiek 16–17 lat, niepełny cykl, spóźniona dawka, próba zmiany produktu, schemat przyspieszony bez czwartej dawki, dializa, immunosupresja, dodatni HBsAg, świeża ekspozycja, ciąża, laktacja, alergia na neomycynę, trombocytopenia, błędna droga podania.

## 10. Konkluzja

Obecny rejestr APS nie zawiera algorytmu Twinrix Adult. Produkt ma własne schematy, szczególne wymagania dla grup ryzyka i wyraźne ograniczenie dotyczące PEP. Wdrożenie wymaga odrębnej ścieżki, testów oraz klinicznej walidacji przez uprawnionego specjalistę.

**Kod aplikacji nie został zmieniony. Nie uruchamiano testów ani buildu. Status kliniczny pozostaje niezatwierdzony.**
