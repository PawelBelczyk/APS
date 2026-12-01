# Audyt kliniczny: odra — profilaktyka poekspozycyjna (PEP)

**Data:** 2026-12-01  
**Repozytorium:** `PawelBelczyk/APS`, gałąź `main`  
**Zakres:** istniejący algorytm MMR/Priorix, PSO 2027, dowody odporności, okna PEP, immunoglobulina, grupy szczególnego ryzyka, ograniczenia i skierowanie.  
**Status:** NIE ZATWIERDZONO. Audyt dokumentacyjny; nie jest indywidualną kwalifikacją kliniczną.

## 1. Werdykt

W repozytorium jest algorytm `priorix-mmr` w `src/data/qualification/algorithms/live-vaccines.ts`, ale jego `pathway` ma wartość `routine`. Jest to przesiew rutynowego szczepienia dorosłych, nie PEP. Nie ma oddzielnej ścieżki odry po kontakcie.

Algorytm rutynowy ma część przydatnych elementów (ciąża, immunosupresja, dwie dawki, alergia na neomycynę/jajo, niedawna szczepionka żywa), lecz nie zbiera danych o ekspozycji, czasie od kontaktu, zakaźności źródła, statusie odporności w kontekście PEP, immunoglobulinie ani pilnym postępowaniu epidemiologicznym.

**Werdykt: NIE ZATWIERDZONO.** Nie wolno używać `priorix-mmr` jako algorytmu PEP.

## 2. Krajowe zalecenia — PSO 2027

PSO 2027, część II.F „Szczepienia poekspozycyjne”, wskazuje:
- MMR po kontakcie z osobą chorą lub podejrzaną o odrę — w ciągu 72 godzin;
- szczepienie poekspozycyjne jest 1-dawkowe;
- u osoby dotychczas nieszczepionej zaleca się drugą dawkę po co najmniej 4 tygodniach;
- w przypadku przeciwwskazań do szczepienia (dzieci <9. miesiąca życia, kobiety ciężarne, pacjenci z niedoborem odporności) możliwa jest profilaktyka bierna gammaglobuliną/immunoglobuliną;
- immunoglobulinę należy podać jak najszybciej, nie później niż 6 dni od ekspozycji.

**Korekta ważna dla projektu:** PSO 2027 nie ustanawia 10-dniowego okna dla immunoglobuliny. Poprawne krajowe okno w tym dokumencie to maksymalnie 6 dni. Wcześniejsze robocze sformułowanie „do 6 dni (maksymalnie 10 dni według PSO)” było błędne i nie powinno trafić do kodu ani dokumentacji.

## 3. Dowody odporności i zakres kwalifikacji

NIZP PZH wymienia jako dowody odporności:
- dwie udokumentowane dawki szczepionki przeciw odrze/MMR;
- swoiste przeciwciała IgG przeciw odrze;
- przebyte zachorowanie potwierdzone serologicznie lub PCR.

PSO 2027 w kontekście PEP wskazuje osoby bez szczepienia/udokumentowanego przechorowania oraz osoby z jedną udokumentowaną dawką narażone na kontakt. Nie należy jednak automatycznie uznawać deklaracji „chyba chorowałem” lub nieudokumentowanej historii za potwierdzoną odporność.

Dwie udokumentowane dawki lub wiarygodny dowód odporności zwykle wykluczają potrzebę rutynowej PEP, ale istotny niedobór odporności może wymagać specjalistycznej oceny nawet u osoby wcześniej szczepionej.

## 4. Ocena ekspozycji

Należy zebrać:
- datę i godzinę kontaktu, czas trwania oraz czy kontakt był powtarzany;
- bezpośredni kontakt twarzą w twarz;
- wspólne przebywanie w pomieszczeniu, jego wielkość i wentylację;
- datę początku wysypki u źródła, rozpoznanie potwierdzone/prawdopodobne/podejrzane oraz okres zakaźności;
- środki ochrony osobistej (szczególnie w placówce ochrony zdrowia);
- ostatni kontakt — potrzebny do oceny okna 72 h i 6 dni;
- miejsce kontaktu (dom, szkoła, placówka medyczna, transport, miejsce pracy).

GIS podaje, że zakażony może być zakaźny od około 5 dni przed wysypką do 4 dni po jej wystąpieniu. W placówkach medycznych ocena kontaktów i postępowanie epidemiologiczne powinny być prowadzone przez właściwe służby i zespół kontroli zakażeń; nie należy stosować prostego, sztywnego progu czasu bez oceny sytuacji.

Nie czekać na potwierdzenie laboratoryjne źródła, jeśli lekarz/inspekcja sanitarna uznała przypadek za podejrzany lub prawdopodobny i istnieje istotna ekspozycja.

## 5. Szczepienie MMR po ekspozycji

- Podanie MMR do 72 godzin może zapobiec zachorowaniu lub zmniejszyć ryzyko/ciężkość choroby.
- U niemowląt od ukończenia 9. miesiąca życia szczepienie poekspozycyjne może być dopuszczalne; nie zastępuje ono późniejszych dwóch dawek zgodnie z PSO.
- U osoby dotychczas nieszczepionej PSO 2027 zaleca drugą dawkę po ≥4 tygodniach.
- U osoby z jedną udokumentowaną dawką podanie dawki uzupełniającej w ciągu 72 h jest wskazane według PSO.
- Po upływie 72 h nie wyświetlać komunikatu „nie ma już żadnego działania”. Nadal potrzebna jest pilna ocena lekarza/inspekcji sanitarnej; szczepienie może mieć znaczenie dla ochrony przed kolejnymi ekspozycjami i uzupełnienia odporności.

## 6. Immunoglobulina — grupy ryzyka i ograniczenia

PSO 2027 wskazuje możliwość profilaktyki biernej u osób z przeciwwskazaniami do MMR, w szczególności:
- dzieci poniżej 9. miesiąca życia;
- kobiet ciężarnych;
- pacjentów z niedoborem odporności.

Immunoglobulinę należy podać jak najszybciej, nie później niż 6 dni od ekspozycji. Decyzja o rodzaju preparatu, drodze podania, dawce i miejscu realizacji wymaga pilnej oceny lekarskiej i dostępności produktu.

NIZP PZH publikuje schematy edukacyjne IMIG 0,5 ml/kg lub IVIG 400 mg/kg oraz odroczenie MMR odpowiednio o 6 lub 8 miesięcy. Materiał ten jest starszy (ostatnia aktualizacja 02.08.2022), a PSO 2027 nie podaje dawek ani okresów odroczenia. Nie kodować tych dawek i odstępów jako aktualnego polskiego standardu bez potwierdzenia aktualnej procedury, produktu i specjalisty.

Po podaniu immunoglobuliny odpowiedź na późniejszą żywą szczepionkę może być osłabiona; termin MMR należy ustalić według aktualnej ChPL i rodzaju/dawki immunoglobuliny. Nie wolno przyjmować jednego stałego odstępu dla wszystkich preparatów.

## 7. Przeciwwskazania do żywej szczepionki

MMR jest szczepionką żywą atenuowaną. Przed rozważeniem szczepienia trzeba uwzględnić:
- ciążę — przeciwwskazanie;
- ciężki niedobór odporności / istotną immunosupresję — przeciwwskazanie lub konieczność specjalistycznej oceny zgodnie z ChPL;
- ciężką reakcję nadwrażliwości na składnik konkretnego produktu;
- niedawne podanie immunoglobulin lub preparatów krwi;
- inne żywe szczepionki i wymagane odstępy;
- ostrą chorobę i pozostałe ostrzeżenia ChPL.

Nie utożsamiać wszystkich alergii na jajo z automatycznym przeciwwskazaniem; oceniać produkt i charakter wcześniejszej reakcji. Po MMR należy unikać zajścia w ciążę przez okres wskazany w ChPL (dla Priorix co najmniej 1 miesiąc).

## 8. Izolacja, kwarantanna i zdrowie publiczne

Odra jest wysoce zakaźna. APS nie powinien samodzielnie wyznaczać okresu kwarantanny, wyłączenia z pracy/szkoły ani zasad powrotu do placówki. Po istotnym kontakcie:
- pilny kontakt z lekarzem oraz właściwym PPIS/inspekcją sanitarną;
- w placówce medycznej także z zespołem kontroli zakażeń;
- przestrzeganie indywidualnych zaleceń dotyczących monitorowania objawów i ograniczeń kontaktów;
- nie kierować osoby potencjalnie zakaźnej do poczekalni bez uprzedniego kontaktu telefonicznego z placówką.

Jeśli pojawią się gorączka, kaszel, katar, zapalenie spojówek lub wysypka, konieczna jest natychmiastowa izolacja i kontakt z placówką medyczną przed osobistym przybyciem.

## 9. Minimalny zakres przyszłej ścieżki APS

1. Oddzielny identyfikator i ścieżka `measles-post-exposure`, niezależne od rutynowego `priorix-mmr`.
2. Rozpoznanie źródła: potwierdzone/prawdopodobne/podejrzane; data początku wysypki i okres zakaźności.
3. Dokładna data/godzina, typ, bliskość, czas i ostatni kontakt.
4. Odporność: 0/1/2 udokumentowane dawki, potwierdzone IgG, laboratoryjnie potwierdzona odra, brak/niepewność dokumentacji.
5. Ciąża, wiek <9 miesięcy, niedobór odporności/immunosupresja, wcześniejsze preparaty krwi/immunoglobuliny.
6. Reguła 72 h dla MMR i 6 dni dla immunoglobuliny — bez „10 dni według PSO”.
7. Natychmiastowe skierowanie do lekarza/PPIS; w placówce medycznej zespół kontroli zakażeń.
8. Nie podawać w aplikacji dawek immunoglobuliny ani nie wybierać IMIG/IVIG bez zatwierdzonego protokołu.
9. Nie kwalifikować automatycznie do MMR ciężarnej ani osoby z ciężką immunosupresją.
10. Po upływie okna nie zamykać ścieżki; nadal pilna ocena i zasady ograniczenia transmisji.
11. Dzieci <9 miesięcy nie są kandydatami do standardowego MMR PEP; wymagają pilnej oceny profilaktyki biernej.
12. Nie ustalać samodzielnie kwarantanny/wyłączenia z pracy lub szkoły.

## 10. Testy graniczne przed implementacją

- brak kontaktu lub kontakt niewystarczający po ocenie epidemiologicznej;
- kontakt w okresie zakaźności, a kontakt poza okresem zakaźności;
- ekspozycja <72 h, 72 h–6 dni, >6 dni;
- źródło potwierdzone, prawdopodobne, podejrzane;
- osoba z 0, 1 lub 2 udokumentowanymi dawkami;
- deklarowane przechorowanie bez dokumentacji vs potwierdzenie laboratoryjne;
- niemowlę <9 miesięcy;
- kobieta ciężarna;
- ciężki niedobór odporności i pacjent po przeszczepieniu/na immunosupresji;
- immunoglobulina IM/IV podana w ostatnich miesiącach;
- wcześniejsza dawka MMR i odstęp od kolejnej;
- kontakt w szpitalu bez właściwej ochrony;
- objawy sugerujące odrę — izolacja i pilny kontakt z placówką przed przybyciem;
- brak danych o źródle — nie blokować pilnego skierowania;
- osoba po 2 dawkach, ale z istotnym niedoborem odporności — specjalistyczna ocena;
- brak możliwości uzyskania natychmiastowego IgG — nie opóźniać skierowania.

## 11. Źródła

1. **PSO 2027**, Dziennik Urzędowy Ministra Zdrowia, poz. 77, część II.F „Szczepienia poekspozycyjne”, str. 32: https://www.gov.pl/attachment/1ec378a8-e24d-4b17-a3a3-d9f2bba01d60
2. **NIZP PZH — Szczepienia.Info**, „Jak powinny być realizowane szczepienia poekspozycyjne przeciw odrze?”: https://szczepienia.pzh.gov.pl/szczepionki/odra/?strona=14
3. **NIZP PZH — Szczepienia poekspozycyjne**, w tym immunoprofilaktyka bierna (materiał aktualizowany 02.08.2022): https://szczepienia.pzh.gov.pl/wszystko-o-szczepieniach/szczepienia-poekspozycyjne/?strona=4
4. **GIS — Odra**, okres zakaźności i zapobieganie: https://www.gov.pl/web/gis/odra
5. **ChPL Priorix**, URPL: https://rejestrymedyczne.ezdrowie.gov.pl/api/rpl/medicinal-products/22425/characteristic
6. Medycyna Praktyczna — profilaktyka w placówkach ochrony zdrowia: https://www.mp.pl/szczepienia/artykuly/wytyczne/mmr-wytyczne/230395,jak-zapobiegac-zakazeniom-wirusem-odry-w-placowkach-opieki-zdrowotnej

## 12. Decyzja audytowa

**NIE ZATWIERDZONO — istnieje wyłącznie rutynowy algorytm Priorix/MMR; brak osobnej ścieżki PEP.**

Korekta do wcześniejszego planu: PSO 2027 określa immunoglobulinę maksymalnie do 6 dni od ekspozycji. Nie potwierdzałem „10 dni” i nie należy używać tej liczby jako krajowego standardu.

Kod bez zmian; testów/builda nie uruchamiano. Przed implementacją wymagana jest walidacja przez specjalistę chorób zakaźnych i uzgodnienie procedury z inspekcją sanitarną.
