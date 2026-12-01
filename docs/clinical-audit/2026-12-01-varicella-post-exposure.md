# Audyt kliniczny: ospa wietrzna — profilaktyka poekspozycyjna (PEP)

**Data:** 2026-12-01  
**Repozytorium:** `PawelBelczyk/APS`, gałąź `main`  
**Zakres:** obecność algorytmu PEP, PSO 2027, ChPL Varilrix, immunoglobulina VZV, grupy wysokiego ryzyka, ekspozycja na ospę i półpasiec.  
**Status:** NIE ZATWIERDZONO. Audyt dokumentacyjny; nie jest indywidualną kwalifikacją kliniczną.

## 1. Werdykt

W repozytorium istnieje wyłącznie rutynowy, ogólny szkielet `varicella-adults` w `src/data/qualification/algorithms/additional-vaccines.ts`. Nie ma odrębnej ścieżki PEP. Obecny algorytm:
- ma ograniczenie do osób ≥18 lat;
- pyta ogólnie o przebycie ospy, szczepienie i kontakt;
- nie określa czasu ekspozycji ani jej intensywności;
- nie rozpoznaje grup wysokiego ryzyka;
- nie rozdziela szczepienia żywą szczepionką od biernej immunoprofilaktyki;
- nie rozpoznaje noworodków po ekspozycji okołoporodowej;
- nie obsługuje odrębnych zaleceń dla niemowląt, ciężarnych i osób z niedoborem odporności.

**Werdykt: NIE ZATWIERDZONO.** Nie wolno używać obecnego szkicu jako algorytmu PEP.

## 2. Krajowe zalecenia — PSO 2027

Program Szczepień Ochronnych na rok 2027 (Dziennik Urzędowy MZ, poz. 77) wskazuje:
- PEP szczepionką przeciw ospie wietrznej u osób po bliskim kontakcie z chorym, które nie chorowały na ospę i/lub półpasiec, nie mają udokumentowanego szczepienia albo laboratoryjnego potwierdzenia swoistych przeciwciał;
- szczepienie zalecane do 72 godzin od kontaktu, jednak nie później niż do 5 dni po ostatnim kontakcie;
- w PSO jest to dawka poekspozycyjna 1-dawkowa; u osób dotychczas nieszczepionych zalecana jest druga dawka po co najmniej 6 tygodniach;
- u osób z przeciwwskazaniami do szczepienia (noworodki, kobiety ciężarne, pacjenci z niedoborem odporności) można zastosować swoistą immunoglobulinę, podaną do 96 godzin od kontaktu.

PSO 2027 jest źródłem krajowym dla tej ścieżki. Nie należy zastępować go amerykańskim terminem 10 dni dla VariZIG ani automatycznie przenosić amerykańskich dawek i kryteriów na polskie postępowanie.

## 3. ChPL Varilrix — granica 72 godzin

Aktualna polska ChPL Varilrix (GSK, dokument z 27.02.2026) wymienia profilaktykę poekspozycyjną u zdrowych, podatnych osób, jeśli szczepienie zostanie wykonane w ciągu 72 godzin od kontaktu. Jednocześnie schematy mają być zgodne z oficjalnymi zaleceniami.

To wymaga rozdzielenia:
- krajowego okna PSO: preferowane do 72 h, możliwe do 5 dni po ostatnim kontakcie;
- wskazania produktowego Varilrix: PEP u osób zdrowych podatnych w ciągu 72 h;
- biernej immunoprofilaktyki: odrębna ścieżka dla osób z przeciwwskazaniami/wysokim ryzykiem, do 96 h według PSO 2027.

Nie należy wyświetlać „72 h” jako bezwzględnego powodu odmowy pilnej konsultacji po upływie tego czasu. Pacjent nadal wymaga oceny; dawka szczepionki może być wskazana dla ochrony przed przyszłymi ekspozycjami zgodnie z zaleceniami lekarza.

## 4. Ocena ekspozycji

Przed kwalifikacją specjalistyczną trzeba ustalić:
- rozpoznanie u źródła: ospa wietrzna czy półpasiec;
- początek wysypki, stan zmian (pęcherzyki/strupy) i okres zakaźności;
- bliskość i czas kontaktu: domownicy, wspólne pomieszczenie, kontakt twarzą w twarz, kontakt z płynem z pęcherzyków;
- czy kontakt był pojedynczy, ciągły czy powtarzany oraz datę ostatniej ekspozycji;
- czy źródło ma odporność prawidłową czy upośledzoną — okres zakaźności przy immunosupresji może być dłuższy, do przyschnięcia wszystkich zmian.

Nie każdy przypadkowy kontakt oznacza istotną ekspozycję. Wytyczne kliniczne MP opisują m.in. wspólne małe pomieszczenie przez ≥15 minut lub kontakt twarzą w twarz; jednak kryteria te są elementem oceny klinicznej, nie powinny być zakodowane jako jedyny sztywny próg dla wszystkich sytuacji.

## 5. Odporność — nie utożsamiać braku pamięci z brakiem odporności

Należy zebrać:
- udokumentowane dawki szczepionki i daty;
- potwierdzone przebycie ospy wietrznej/półpaśca;
- wynik laboratoryjny anty-VZV IgG, jeśli dostępny;
- wcześniejsze leczenie immunoglobulinami/IVIG i daty;
- status immunologiczny i leczenie immunosupresyjne.

U osób z prawidłową odpornością udokumentowane dwie dawki szczepionki, wiarygodne potwierdzenie przebycia choroby lub dodatni wynik IgG przemawiają za odpornością. W wybranych grupach ryzyka potrzebna może być pilna serologia, ale nie może ona opóźniać skierowania do specjalisty.

## 6. Grupy wysokiego ryzyka — pilna ścieżka specjalistyczna

Szczególnej, pilnej oceny wymagają:
- kobiety ciężarne bez dowodów odporności;
- osoby z ciężkim niedoborem odporności lub istotną immunosupresją;
- noworodki, zwłaszcza gdy matka zachorowała w okresie okołoporodowym;
- wcześniaki i niemowlęta hospitalizowane z określonymi czynnikami ryzyka.

PSO 2027 wskazuje swoistą immunoglobulinę do 96 h dla osób z przeciwwskazaniami do szczepienia. Szczegółowe postępowanie w noworodkach i wcześniakach jest bardziej złożone i obejmuje decyzje neonatologa/specjalisty chorób zakaźnych; nie może być sprowadzone do prostego pytania „czy podać VZIG?”.

Wytyczne MP opisują m.in. szczególną sytuację noworodków, których matka zachorowała na ospę wietrzną od 7 dni przed do 7 dni po porodzie, oraz wybrane grupy hospitalizowanych wcześniaków. W tych przypadkach możliwe są immunoglobulina/IVIG i profilaktyka przeciwwirusowa według specjalistycznego protokołu. To nie jest schemat do samodzielnego wdrożenia przez APS.

## 7. Szczepienie żywe — przeciwwskazania pozostają aktualne

Szczepionki przeciw ospie wietrznej są żywe, atenuowane. Nie wolno proponować ich automatycznie:
- w ciąży;
- przy ciężkim niedoborze odporności lub istotnej immunosupresji;
- przy nadwrażliwości na składniki/przebytej reakcji anafilaktycznej;
- bez oceny terapii immunosupresyjnej i innych przeciwwskazań z aktualnej ChPL.

Po szczepieniu należy unikać zajścia w ciążę przez okres wskazany w ChPL (dla Varilrix co najmniej 1 miesiąc). Karmienie piersią wymaga oceny zgodnej z ChPL i sytuacją kliniczną; nie wolno utożsamiać laktacji z ciążą.

## 8. Immunoglobulina i leki przeciwwirusowe — nie kodować dawkowania bez protokołu

PSO 2027 wskazuje swoistą immunoglobulinę do 96 godzin u osób z przeciwwskazaniami do szczepienia. Preparat Varitect CP jest produktem stosowanym w lecznictwie zamkniętym/importowanym docelowo; jego dostępność i kwalifikacja wymagają weryfikacji przez ośrodek prowadzący.

Nie wpisywać do APS dawek, schematów ani zamienników IVIG/acyklowiru na podstawie zagranicznych wytycznych lub wtórnych tabel. Wysokiego ryzyka noworodki i pacjenci z ciężką immunosupresją wymagają specjalistycznego protokołu. Nie opóźniać konsultacji z powodu oczekiwania na wynik serologii lub dostępność konkretnego preparatu.

## 9. Minimalny zakres przyszłej ścieżki APS

1. Alarm PEP przy kontakcie z ospą wietrzną lub zakaźnym półpaścem.
2. Daty początku wysypki źródła, kontaktu i ostatniej ekspozycji.
3. Rodzaj, bliskość, czas trwania i powtarzalność kontaktu.
4. Odporność: szczepienia, przebyta choroba, IgG — osobno oznaczyć dane udokumentowane i deklarowane.
5. Grupa ryzyka: ciąża, immunosupresja/niedobór odporności, noworodek, wcześniactwo, niemowlę hospitalizowane.
6. Wyraźne rozdzielenie szczepienia czynnego (PSO 72 h preferowane, do 5 dni po ostatnim kontakcie) od immunoglobuliny (PSO do 96 h w grupach z przeciwwskazaniami).
7. Natychmiastowe skierowanie do lekarza/oddziału zakaźnego lub neonatologii w grupach wysokiego ryzyka.
8. Nie proponować żywej szczepionki ciężarnej ani osobie z przeciwwskazaniem immunologicznym.
9. Nie kończyć ścieżki komunikatem „za późno” po 72/96 h — pilna ocena nadal może być potrzebna.
10. Odrębnie obsłużyć ekspozycję noworodka, w tym zachorowanie matki w okresie okołoporodowym.
11. Po immunoglobulinie odnotować datę i uwzględnić jej wpływ na termin późniejszego szczepienia żywą szczepionką — do określenia według ChPL i specjalisty.
12. Nie przenosić schematów CDC (VariZIG do 10 dni) jako polskiego standardu.

## 10. Testy graniczne przed implementacją

- brak ekspozycji / kontakt przelotny;
- bliski kontakt domowy i wielokrotne ekspozycje;
- ekspozycja na ospę wietrzną vs półpasiec miejscowy/rozsiany;
- ostatni kontakt <72 h, 72 h–5 dni, >5 dni;
- brak dowodów odporności vs dwie dawki vs potwierdzone IgG;
- jedna wcześniejsza dawka i niekompletny cykl;
- ciąża z brakiem odporności;
- ciężka immunosupresja i terapia biologiczna;
- noworodek, którego matka zachorowała w okresie okołoporodowym;
- wcześniak <28 tygodni lub masa urodzeniowa ≤1000 g;
- niemowlę hospitalizowane z powodu choroby podstawowej;
- immunoglobulina/IVIG podana przed ekspozycją;
- ekspozycja >96 h — nadal pilne skierowanie, bez automatycznej odmowy;
- dodatni wynik IgG uzyskany w dokumentacji;
- brak możliwości uzyskania dokumentacji — nie zakładać odporności ani podatności automatycznie.

## 11. Źródła

1. **PSO 2027**, Dziennik Urzędowy Ministra Zdrowia, poz. 77, sekcja F „Szczepienia poekspozycyjne”: https://www.gov.pl/attachment/1ec378a8-e24d-4b17-a3a3-d9f2bba01d60
2. **ChPL Varilrix**, GSK Polska, dokument 27.02.2026: https://pl.gsk.com/media/0h5n0bno/varilrix-chpl-ia-026-27_02_2026.pdf
3. Medycyna Praktyczna — „Jak przeprowadzić profilaktykę poekspozycyjną ospy wietrznej lub półpaśca?”: https://www.mp.pl/szczepienia/artykuly/wytyczne/ospa-wytyczne/379855,jak-przeprowadzic-profilaktyke-poekspozycyjna-ospy-wietrznej-lub-polpasca
4. CDC — Varicella Vaccine Recommendations: https://www.cdc.gov/chickenpox/hcp/vaccine-considerations/
5. CDC — Clinical Guidance for People at Risk for Severe Varicella: https://www.cdc.gov/chickenpox/hcp/clinical-guidance/

## 12. Decyzja audytowa

**NIE ZATWIERDZONO — brak odrębnego algorytmu PEP.** Obecny `varicella-adults` jest wyłącznie ogólnym szkieletem rutynowego szczepienia dorosłych i nie może obsługiwać PEP.

Nie zmieniono kodu aplikacji; nie uruchamiano testów ani buildu. Przed implementacją konieczna jest walidacja przez specjalistę chorób zakaźnych/pediatrii, szczególnie dla immunoglobuliny, noworodków, wcześniaków i osób z ciężką immunosupresją.
