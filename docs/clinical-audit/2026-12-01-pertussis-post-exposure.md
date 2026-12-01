# Audyt kliniczny APS — krztusiec: profilaktyka poekspozycyjna (PEP)

Data: 2026-12-01  
Repozytorium: `PawelBelczyk/APS`, gałąź `main`  
Zakres: przegląd algorytmu rutynowego Tdap, rejestru PEP oraz źródeł polskich i CDC.  
Status: audyt dokumentacyjny; nie jest niezależnym zatwierdzeniem klinicznym.

## Werdykt

**NIE ZATWIERDZAĆ — APS nie ma odrębnej ścieżki PEP krztuśca.** Istniejący `pertussis.ts` jest wyłącznie rutynowym algorytmem szczepienia przypominającego Tdap u dorosłych (`pathway: "routine"`). Rejestr `postExposureQualificationAlgorithms` zawiera wyłącznie PEP tężca.

Krztusiec wymaga odrębnej oceny kontaktu i potencjalnej antybiotykowej chemioprofilaktyki. Szczepienie Tdap jest profilaktyką przedekspozycyjną / przypominającą i nie zastępuje antybiotyku po ekspozycji. Osoba szczepiona lub po przebytym krztuścu nadal może zachorować i przenosić zakażenie.

## 1. Stan kodu

Sprawdzone pliki:
- `src/data/qualification/algorithms/pertussis.ts`
- `src/data/qualificationAlgorithms.ts`

Ustalenia:
1. `pertussis.ts` ma `pathway: "routine"` i pytania o dorosłość, ciążę, historię szczepień podstawowych, booster co 10 lat, kontakt z niemowlęciem, pracę w ochronie zdrowia, przeciwwskazania i produkt.
2. Nie pyta, czy doszło do kontaktu z potwierdzonym/podejrzanym przypadkiem krztuśca, kiedy była ostatnia ekspozycja ani czy osoba ma objawy.
3. Nie definiuje bliskiego kontaktu, zakaźności źródła, kontaktów domowych ani ekspozycji w placówkach wysokiego ryzyka.
4. Nie zbiera danych o niemowlętach, ciężarnych w III trymestrze ani innych osobach wysokiego ryzyka, z którymi eksponowany pacjent ma kontakt.
5. Nie ma decyzji o pilnym skierowaniu do lekarza/PSSE, antybiotykowej PEP, monitorowaniu przez 21 dni ani ocenie ograniczeń zawodowych.
6. Rejestr `postExposureQualificationAlgorithms` zawiera wyłącznie `tetanusPostExposureAlgorithms`. PEP krztuśca nie jest zarejestrowana.

## 2. Źródła i polska ścieżka

### PSO 2027 — rozdzielenie szczepienia od PEP

PSO 2027, część II.B, zaleca dorosłym pojedynczą dawkę przypominającą Tdap lub Tdap-IPV co 10 lat, szczególnie personelowi medycznemu, osobom z otoczenia niemowląt i kobietom w ciąży. Część II.D zaleca personelowi medycznemu dawkę przypominającą co 10 lat. Część II.C zaleca Tdap w każdej ciąży w 27.–36. tygodniu, z możliwością wcześniejszego podania po 20. tygodniu przy zagrożeniu porodem przedwczesnym.

**PSO 2027 nie ustanawia w tabeli II.F osobnej szczepionkowej PEP krztuśca.** Tabela II.F wymienia PEP odry, ospy wietrznej i WZW A. Zatem nie wolno interpretować rutynowego boostera Tdap co 10 lat jako odpowiednika chemioprofilaktyki po kontakcie.

### Polskie źródła kliniczne — chemioprofilaktyka

Polski podręcznik Medycyny Praktycznej (aktualizacja 2019) zaleca chemioprofilaktykę u wszystkich domowników i innych bliskich kontaktów chorego, niezależnie od wcześniejszego szczepienia/przechorowania. Definicja bliskiego kontaktu obejmuje:
- kontakt twarzą w twarz w odległości <1 m;
- bezpośredni kontakt z wydzieliną dróg oddechowych lub śliną;
- przebywanie w bezpośredniej bliskości zakażonego przez ≥1 godzinę.

Publikacja podkreśla priorytet, gdy kontakt może przenieść zakażenie na osoby z grup ryzyka ciężkiego przebiegu (niemowlęta, kobiety w III trymestrze ciąży, osoby z niedoborem odporności lub przewlekłą chorobą płuc). Po 21 dniach skuteczność PEP jest ograniczona; rozważenie w szczególnych okolicznościach należy do lekarza/epidemiologa. Wskazane leki i czas profilaktyki odpowiadają leczeniu krztuśca.

Polska publikacja w repozytorium Uniwersytetu Medycznego we Wrocławiu (Kucharska, 2020) opisuje schematy makrolidów lub kotrimoksazolu. To źródło starsze; nie powinno być jedyną podstawą kodowania dawek w APS.

### CDC — aktualne kryteria priorytetyzacji

CDC (02.12.2025) kieruje PEP przede wszystkim do:
- wszystkich bezobjawowych kontaktów domowych w ciągu 21 dni od początku kaszlu u przypadku indeksowego;
- osób o wysokim ryzyku ciężkiego przebiegu (zwłaszcza niemowląt <12 miesięcy i osób z chorobami mogącymi pogorszyć przebieg);
- osób, które będą miały kontakt z osobami wysokiego ryzyka, w tym ciężarnych w III trymestrze i personelu w środowiskach wysokiego ryzyka.

CDC zaleca ograniczać nieuzasadnione użycie antybiotyków. Przy utrzymującej się transmisji i szerokim ognisku powtarzane, masowe rundy PEP mogą nie być właściwe; zamiast tego prowadzi się nadzór objawów przez 21 dni. Są to wytyczne amerykańskie i nie mogą zastępować lokalnej decyzji PPIS/lekarza.

## 3. Wymagania dla przyszłej ścieżki APS

### A. Triage objawów — pierwsza bramka
- Ustalić, czy osoba eksponowana ma kaszel, napady kaszlu, wymioty po kaszlu, świst wdechowy, bezdechy (u niemowląt), duszność lub sinicę.
- Osoba objawowa nie jest ścieżką profilaktyki bezobjawowego kontaktu. Wymaga oceny lekarskiej i diagnostyki; przy duszności, sinicy, bezdechach lub ciężkim stanie — pilna pomoc medyczna.
- Osoby z objawami nie powinny przechodzić przez rutynową kwalifikację do szczepienia Tdap w ramach tego modułu.

### B. Charakterystyka ekspozycji
Zebrać:
- datę ostatniej ekspozycji i datę początku kaszlu u przypadku indeksowego;
- status źródła: potwierdzony, prawdopodobny/podejrzany, niepotwierdzony;
- czy kontakt był domowy, twarzą w twarz <1 m, z wydzieliną/ślina, czy ≥1 h w bliskiej odległości w zamkniętym pomieszczeniu;
- okres kontaktu względem początku objawów i zakaźności przypadku;
- czy ekspozycja była jednorazowa, ciągła lub powtarzana;
- czy lokalny PPIS/epidemiolog potwierdził kwalifikację do działań.

Nie klasyfikować krótkiego, przypadkowego mijania się ani samego przebywania w dużym budynku jako bliskiego kontaktu bez oceny ekspozycji.

### C. Ryzyko ciężkiego przebiegu i transmisji do grup ryzyka
Zebrać osobno:
- czy eksponowany jest niemowlęciem, zwłaszcza <4 miesięcy / <12 miesięcy;
- ciąża i tydzień ciąży, zwłaszcza III trymestr;
- niedobór odporności;
- przewlekłe choroby płuc/astma umiarkowana-ciężka lub inne choroby mogące nasilić przebieg;
- praca lub regularny kontakt z niemowlętami, oddziałem noworodkowym, położnictwem, żłobkiem lub innym środowiskiem wysokiego ryzyka;
- czy pacjent ma kontakt domowy/opiekuńczy z niemowlęciem lub ciężarną w III trymestrze.

### D. Decyzja o antybiotykowej PEP
- Rozważać pilną konsultację lekarską, szczególnie dla kontaktów domowych i osób wysokiego ryzyka / kontaktujących się z grupami wysokiego ryzyka.
- Wcześniejsze szczepienie przeciw krztuścowi nie wyklucza PEP, jeśli spełnione są kryteria kontaktu.
- W polskich materiałach opisano makrolidy (np. azytromycynę, klarytromycynę, erytromycynę) lub kotrimoksazol w określonych sytuacjach; wybór leku, dawki, czasu, przeciwwskazań i interakcji należy do lekarza.
- Wymagane uwzględnienie wieku, ciąży, alergii, interakcji, ryzyka wydłużenia QT i innych przeciwwskazań do makrolidów oraz ograniczeń kotrimoksazolu.
- APS nie może przepisywać ani automatycznie wybierać antybiotyku ani prezentować schematu dawkowania jako samodzielnej rekomendacji farmaceuty.

### E. Diagnostyka i nadzór
- Osoba objawowa wymaga diagnostyki; u chorego materiałem jest zwykle wymaz/aspirat z nosogardła do PCR i/lub hodowli zależnie od czasu trwania objawów i lokalnego protokołu.
- Bezobjawowy kontakt nie powinien być automatycznie kierowany na PCR jako warunek PEP; decyzja o testowaniu należy do lekarza/epidemiologa.
- CDC zaleca monitorowanie objawów przez 21 dni od ostatniej ekspozycji w określonych scenariuszach, zwłaszcza przy ograniczaniu szerokiej PEP w ognisku.
- Ograniczenia pracy, wyłączenie z kontaktu z pacjentami wysokiego ryzyka i ewentualne środki kontroli zakażeń muszą być zgodne z decyzją lekarza/PPIS i zasadami placówki.

### F. Szczepienie Tdap
- Zweryfikować status szczepienia Tdap/Tdap-IPV i datę ostatniej dawki.
- Rutynowy booster co 10 lat według PSO 2027 jest odrębnym działaniem i nie zastępuje antybiotykowej PEP.
- Nie obiecywać, że dawka Tdap podana po ekspozycji zapobiegnie zakażeniu z aktualnego kontaktu.
- Po kontakcie można równolegle zweryfikować, czy pacjent ma zaległe szczepienie zalecane, ale decyzję i termin podania należy skoordynować z lekarzem oraz konkretną ChPL.
- Szczepienie nie daje trwałej odporności; przechorowanie również nie wyklucza reinfekcji.

## 4. Krytyczne pułapki kliniczne

1. **Nie utożsamiać PEP z boosterem Tdap.** Szczepienie co 10 lat nie jest antybiotykową profilaktyką po ekspozycji.
2. **Nie wykluczać PEP z powodu szczepienia.** Wcześniejsze szczepienie nie daje pełnej, trwałej ochrony przed zakażeniem/transmisją.
3. **Nie podawać antybiotyku każdemu, kto był w tym samym budynku.** Wymagana ocena rodzaju, czasu i bliskości kontaktu oraz kontekstu epidemiologicznego.
4. **Nie przegapić kontaktów z niemowlętami i ciężarnymi w III trymestrze.** To ważne grupy ryzyka ciężkiego przebiegu lub transmisji do noworodka.
5. **Nie traktować objawowego pacjenta jak bezobjawowego kontaktu.** Potrzebuje diagnostyki i leczenia.
6. **Nie stosować masowej PEP automatycznie w czasie szerokiej transmisji.** Priorytetyzacja i decyzje powinny uwzględniać PPIS/epidemiologa.
7. **Nie kodować sztywnego polskiego schematu antybiotyków wyłącznie na podstawie starszych publikacji lub CDC.** Wymagana aktualna weryfikacja lokalnych zaleceń i ChPL.

## 5. Wymagania testowe przed implementacją

- Brak ekspozycji, kontakt przypadkowy, kontakt domowy, kontakt twarzą w twarz <1 m, bezpośredni kontakt z wydzieliną, ≥1 h w zamkniętym pomieszczeniu.
- Źródło potwierdzone vs podejrzane vs niepotwierdzone; osoba źródłowa z objawami / okres zakaźności.
- Ostatnia ekspozycja <21 dni, dokładnie 21 dni, >21 dni; ekspozycja ciągła/powtarzana.
- Osoba eksponowana bezobjawowa vs objawowa; objawy alarmowe.
- Niemowlę <4 miesięcy, niemowlę <12 miesięcy, ciąża III trymestr, niedobór odporności, przewlekła choroba płuc/astma.
- Kontakt eksponowanego z niemowlęciem, ciężarną w III trymestrze, oddziałem noworodkowym/położniczym/żłobkiem.
- Wcześniejsze szczepienie pełne, niepełne, booster niedawny, brak dokumentacji — żadna z tych odpowiedzi nie może automatycznie wykluczać PEP.
- Alergia na makrolidy, ciąża, interakcje i ryzyko QT — tylko jako dane do pilnej decyzji lekarskiej, bez autonomicznego doboru leku.
- Zmiana odpowiedzi o typie kontaktu musi usuwać nieaktualne odpowiedzi zależne.
- Osobne wyniki: pilna ocena lekarska/PPIS, PEP do decyzji lekarza, nadzór 21 dni, osobna ocena zaległego Tdap.

## 6. Decyzja dla repozytorium

- Nie dodawać jeszcze algorytmu wykonawczego ani dawek antybiotyków.
- Przygotować osobny moduł `pertussis-post-exposure.ts` z `pathway: "post_exposure"` po zatwierdzeniu kryteriów i protokołu przez lekarza chorób zakaźnych/epidemiologa.
- Dodać moduł do `postExposureQualificationAlgorithms`, nie do rutynowego rejestru.
- Pozostawić `pertussis.ts` jako algorytm rutynowy Tdap; wyraźnie oddzielić go w UI od PEP.
- Przed implementacją ustalić, jak aplikacja przekazuje zalecenia do kontaktu z lekarzem/PPIS i jak odnotowuje decyzję o antybiotyku.
- Wymagana niezależna weryfikacja kliniczna i testy graniczne.

**Kod niezmieniony. Testów ani builda nie uruchamiano. Status: brak PEP krztuśca; niezatwierdzone.**

## Źródła

1. GIS, Program Szczepień Ochronnych 2027, Dz. Urz. MZ z 30.10.2026, poz. 77 — części II.B, II.C, II.D i II.F: https://www.gov.pl/attachment/455dc60f-6f4e-4fe7-9b3d-4c67f4e5501c
2. CDC, Postexposure Antimicrobial Prophylaxis, 02.12.2025: https://www.cdc.gov/pertussis/php/postexposure-prophylaxis/
3. CDC, Clinical Overview of Pertussis: https://www.cdc.gov/pertussis/hcp/clinical-overview/
4. CDC, Infection Control in Healthcare Personnel — Pertussis, update 2025: https://www.cdc.gov/infection-control/media/pdfs/HCP-GL-Update-Selected-Infections-2025-12-508.pdf
5. Medycyna Praktyczna, „Krztusiec (koklusz)”, aktualizacja 21.02.2019 — polska definicja bliskiego kontaktu i PEP: https://www.mp.pl/szczepienia/artykuly/podrecznik/99502,krztusiec-koklusz
6. Kucharska M., „Szczepionki, immunoglobuliny, antybiotyki i leki przeciwwirusowe w postępowaniu poekspozycyjnym… Część I… krztusiec”, Szczepienia dorosłych w praktyce, 2020, repozytorium Uniwersytetu Medycznego we Wrocławiu: https://ppm.edu.pl/info/article/UMWffa2b5fd9f964ffda4737569b395b2fc/
