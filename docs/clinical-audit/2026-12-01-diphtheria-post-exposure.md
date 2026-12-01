# Audyt kliniczny APS — błonica: profilaktyka poekspozycyjna (PEP)

Data: 2026-12-01  
Repozytorium: `PawelBelczyk/APS`, gałąź `main`  
Zakres: przegląd rejestru algorytmów i dostępnych modułów oraz porównanie z PSO 2027, materiałami GIS/WSSE, polską publikacją epidemiologiczną i wytycznymi CDC.  
Status: audyt dokumentacyjny; nie jest niezależnym zatwierdzeniem klinicznym.

## Werdykt

**NIE ZATWIERDZAĆ — APS nie ma odrębnego algorytmu PEP błonicy.** Rejestr `src/data/qualificationAlgorithms.ts` zawiera rutynowy szkielet `td-adult-booster` oraz odrębny rejestr PEP, w którym znajduje się wyłącznie `tetanusPostExposureAlgorithms`. Nie ma ścieżki kontaktu z chorym na błonicę, oceny bliskości/rodzaju ekspozycji, pobrania wymazów, profilaktyki antybiotykowej ani obowiązkowego szczepienia po kontakcie.

To istotna luka: PSO 2027 wymienia błonicę w części I.C „Szczepienia poekspozycyjne” i stanowi, że obowiązek szczepienia dotyczy osób narażonych, które miały styczność z chorym na błonicę. Wskazuje szczepionkę Td, a przy indywidualnych wskazaniach klinicznych monowalentną szczepionkę przeciw błonicy; schemat ma wynikać z ChPL i zaleceń lekarza.

## 1. Stan kodu

Sprawdzone pliki:
- `src/data/qualificationAlgorithms.ts`
- `src/data/qualification/algorithms/additional-vaccines.ts`
- `src/data/qualification/algorithms/live-vaccines.ts`

Ustalenia:
1. `tetanusDiphtheriaVaccineAlgorithms` eksportuje `td-adult-booster`, ale jest to `pathway: "routine"`, nie PEP.
2. Moduł jest tworzony przez generyczne `createDraft()`; ma pytanie o rutynowe szczepienie przypominające/uzupełniające i ogólne pytanie o historię dawek.
3. Nie pyta o kontakt z przypadkiem błonicy, czas ostatniej ekspozycji, typ kontaktu, potwierdzenie/ podejrzenie przypadku ani objawy u osoby eksponowanej.
4. Nie zbiera historii szczepień przeciw błonicy w formie pozwalającej ocenić dawki i daty w kontekście PEP.
5. Nie ma ścieżki wymazów z nosa/gardła, antybiotykowej chemioprofilaktyki ani monitorowania objawów.
6. Rejestr `postExposureQualificationAlgorithms` zawiera tylko PEP tężca. Brak PEP błonicy jest potwierdzony na poziomie rejestru, a nie tylko brakiem osobnego pliku.

## 2. Polska podstawa i najważniejsze wymagania

### PSO 2027 — źródło nadrzędne dla krajowej ścieżki szczepienia

GIS, PSO 2027, część I.C:
- osoby narażone na zakażenie, które miały styczność z chorym na błonicę, podlegają obowiązkowi szczepienia poekspozycyjnego;
- standardowo wskazana jest szczepionka skojarzona Td;
- w indywidualnych wskazaniach klinicznych dopuszczona jest szczepionka monowalentna przeciw błonicy;
- liczba dawek i schemat mają być zgodne z ChPL i zaleceniami lekarza.

PSO nie podaje w tabeli PEP kompletnej reguły „booster po X latach” ani antybiotykowego schematu kontaktowego. Nie wolno więc zastępować indywidualnej oceny lekarza uproszczoną regułą zapożyczoną z CDC.

### Polska publikacja epidemiologiczna

Artykuł „Błonica – sytuacja epidemiologiczna, patogeneza, diagnostyka, metody leczenia i zapobiegania” (Przegląd Epidemiologiczny 2025;79(2):215–226) opisuje profilaktykę bliskich kontaktów jako obejmującą:
- domowników, osoby pozostające w bliskim kontakcie, pracowników ochrony zdrowia i osoby opiekujące się dziećmi;
- pobranie wymazów z nosa i gardła w kierunku `C. diphtheriae`;
- profilaktykę antybiotykową: pojedynczą dawkę penicyliny benzatynowej domięśniowo albo erytromycynę doustnie przez 7–10 dni;
- uzupełnienie szczepienia podstawowego przy mniej niż 3 dawkach lub dawkę przypominającą, jeżeli od ostatniej dawki minęło ponad 5 lat.

To źródło naukowe, a nie indywidualna decyzja dla konkretnego kontaktu. Nie kodować dawek leków, przeciwwskazań ani automatycznego wyboru antybiotyku bez aktualnego, zaakceptowanego protokołu krajowego i decyzji lekarza/inspekcji sanitarnej.

### GIS / WSSE

GIS opisuje transmisję drogą kropelkową oraz przez bezpośredni kontakt z wydzielinami i przedmiotami osobistymi chorego lub nosiciela. Wskazuje też, że błonica wymaga hospitalizacji; leczenie chorego obejmuje antybiotyki i antytoksynę. WSSE Warszawa opisuje decyzję o szczepieniu poekspozycyjnym jako zależną od statusu szczepienia (liczby dawek i daty ostatniej dawki) oraz rodzaju i długości kontaktu. To przemawia za oceną ekspozycji przez organy zdrowia publicznego i lekarza, a nie automatycznym przypisywaniem PEP każdemu kontaktowi towarzyskiemu.

## 3. Elementy, które musi obejmować przyszła ścieżka APS

### A. Najpierw bezpieczeństwo i triage
- Ustalić, czy osoba eksponowana ma objawy (ból gardła, gorączka, trudności w połykaniu/oddychaniu, naloty/pseudobłony, obrzęk szyi, zmiany skórne).
- Objawy sugerujące błonicę oznaczają natychmiastowe skierowanie do pilnej pomocy medycznej / szpitala oraz kontakt z właściwą inspekcją sanitarną. Nie prowadzić zwykłej kwalifikacji szczepiennej w aptece.
- Nie pozwalać na samodzielne zdejmowanie nalotów ani badanie gardła w warunkach aptecznych.
- Każde podejrzenie przypadku wymaga pilnego kontaktu z lekarzem i organami Państwowej Inspekcji Sanitarnej.

### B. Ocena ekspozycji
Zebrać:
- datę ostatniego kontaktu i czas od ekspozycji;
- czy źródło jest przypadkiem potwierdzonym, podejrzanym, czy nosicielem; czy wiadomo, czy szczep jest toksynotwórczy;
- postać choroby u źródła: oddechowa czy skórna/inne miejsce;
- domownicy, bliski/habitualny kontakt, kontakt intymny, bezpośredni kontakt z wydzieliną z miejsca zakażenia, opieka nad chorym, procedury medyczne narażające na aerozol/wydzieliny;
- zastosowane środki ochrony indywidualnej i ewentualne naruszenie PPE;
- kontakt z przedmiotami zanieczyszczonymi wydzieliną/zmianą skórną;
- decyzję PPIS/zespołu epidemiologicznego co do uznania osoby za kontakt wymagający działań.

Nie kwalifikować automatycznie krótkiego, przypadkowego kontaktu lub samego przebywania w tym samym budynku jako bliskiej ekspozycji bez oceny epidemiologicznej.

### C. Diagnostyka mikrobiologiczna i antybiotykowa profilaktyka
- W bliskim kontakcie rozważyć/pobrać wymazy z nosa i gardła zgodnie z instrukcją laboratorium i decyzją epidemiologiczną; w ekspozycji na błonicę skórną może być potrzebna próbka z odpowiedniej lokalizacji.
- Pobranie materiału, jeśli jest wskazane, nie może opóźniać pilnej profilaktyki zaleconej przez lekarza/PPIS.
- Profilaktyka antybiotykowa jest odrębna od szczepienia. Polska publikacja opisuje penicylinę benzatynową lub erytromycynę 7–10 dni; CDC również rekomenduje antybiotykową PEP u bliskich kontaktów niezależnie od statusu szczepienia.
- APS nie może samodzielnie przepisywać/wybierać antybiotyku, dawki, drogi ani czasu terapii. Uwzględnić alergie, ciążę, wiek, interakcje i lokalną oporność wyłącznie w ścieżce lekarskiej.
- Wynik dodatni wymaga oceny toksynotwórczości szczepu i postępowania sanitarnego; sama identyfikacja gatunku nie jest równoznaczna z potwierdzeniem toksynotwórczej błonicy.

### D. Szczepienie poekspozycyjne
- PSO 2027 ustanawia obowiązek szczepienia osób narażonych, które miały styczność z chorym na błonicę.
- Preferowany produkt wskazany w PSO: Td; monowalentna szczepionka przeciw błonicy może być rozważona przy indywidualnych wskazaniach klinicznych.
- Należy zebrać pełną, udokumentowaną historię dawek przeciw błonicy: daty, preparaty, liczba dawek podstawowych, ostatnia dawka i źródło dokumentacji.
- Ocena potrzeby i schematu ma być zgodna z ChPL i zaleceniami lekarza. Nie zakładać, że standardowy booster co 10 lat jest równoważny PEP.
- Szczepienie nie zastępuje antybiotykowej profilaktyki kontaktowej ani diagnostyki.
- Przebycie błonicy również nie gwarantuje odporności; po chorobie należy zweryfikować szczepienia i uzupełnić je zgodnie z zaleceniami.

### E. Monitorowanie i ograniczenia
- CDC zaleca nadzór nad bliskimi kontaktami i monitorowanie objawów przez 7–10 dni od ostatniej ekspozycji; lokalny okres i ewentualne ograniczenia pracy/kontaktów muszą wynikać z decyzji PPIS/lekarza.
- Antytoksyna błonicza jest leczeniem chorego z podejrzeniem/rozpoznaniem błonicy oddechowej, a nie rutynową profilaktyką dla bezobjawowego kontaktu.
- APS nie może samodzielnie ustalać kwarantanny, wyłączenia z pracy, izolacji ani kończyć nadzoru mikrobiologicznego.

## 4. Krytyczne pułapki kliniczne

1. **Nie utożsamiać PEP błonicy z rutynowym Td.** PEP to osobna ścieżka, z ekspozycją, oceną kontaktu i działaniami sanitarnymi.
2. **Nie utożsamiać szczepienia z pełną profilaktyką.** Kontakt może wymagać zarówno antybiotyku, jak i szczepienia.
3. **Nie uzależniać całej decyzji od statusu szczepienia.** Antybiotykowa PEP dla bliskich kontaktów jest zalecana niezależnie od szczepienia (CDC); szczepienie uzupełnia ochronę przeciw toksynie.
4. **Nie podawać antytoksyny kontaktom bezobjawowym.** To leczenie chorego, szczególnie z błonicą oddechową.
5. **Nie pomijać błonicy skórnej.** Ekspozycja może dotyczyć wydzieliny/zmian skórnych, a nie tylko kropelek oddechowych.
6. **Nie czekać na potwierdzenie toksynotwórczości, jeśli służby uznały ekspozycję za pilną.** Decyzję o rozpoczęciu działań podejmują lekarz i organy sanitarne.
7. **Nie kopiować mechanicznie amerykańskiego progu >5 lat.** Jest przydatny jako element porównawczy, ale krajowe PSO 2027 odsyła do ChPL i zaleceń lekarza; dokładna reguła dla konkretnego kontaktu wymaga potwierdzenia.

## 5. Wymagania testowe przed implementacją

- Brak ekspozycji / kontakt przypadkowy / kontakt bliski / bezpośredni kontakt z wydzieliną.
- Przypadek podejrzany vs potwierdzony; postać oddechowa vs skórna; toksynotwórczość potwierdzona, ujemna lub nieznana.
- Kontakt objawowy — natychmiastowe skierowanie, bez przejścia do standardowej kwalifikacji.
- Osoba niezaszczepiona, niepełny cykl (<3 dawek), pełny cykl, dawka >5 lat, dawka <5 lat, brak dokumentacji.
- Ciąża, dziecko, alergia na penicyliny/makrolidy, istotne interakcje — wyłącznie jako przekazanie do decyzji lekarskiej, bez autonomicznego doboru leku.
- Wymaz pobrany / niemożliwy / oczekujący; test nie może blokować pilnej decyzji.
- Zmiana odpowiedzi o typie kontaktu musi usuwać nieaktualne zależne odpowiedzi.
- Oddzielne wyniki: pilne skierowanie, ocena epidemiologiczna, antybiotykowa PEP zalecona przez lekarza, szczepienie PEP według PSO/ChPL.

## 6. Decyzja dla repozytorium

- Nie dodawać jeszcze algorytmu wykonawczego ani dawkowania antybiotyków.
- Utworzyć w przyszłości osobny moduł `diphtheria-post-exposure.ts` z `pathway: "post_exposure"` dopiero po uzgodnieniu polskiego protokołu z lekarzem chorób zakaźnych/epidemiologiem.
- Dodać go do `postExposureQualificationAlgorithms`, nie do rejestru rutynowego.
- Pozostawić `td-adult-booster` jako rutynowy moduł, ale nie prezentować go jako PEP.
- Wymagana niezależna weryfikacja kliniczna i testy przed jakąkolwiek deklaracją gotowości.

**Kod niezmieniony. Testów ani builda nie uruchamiano. Status: brak PEP błonicy; niezatwierdzone.**

## Źródła

1. GIS, Program Szczepień Ochronnych na rok 2027, Dz. Urz. MZ z 30.10.2026, poz. 77 — część I.C (PEP błonicy) i III.E (szczepienia przeciw błonicy, tężcowi i krztuścowi): https://www.gov.pl/attachment/1ec378a8-e24d-4b17-a3a3-d9f2bba01d60
2. GIS, „Błonica – choroba, leczenie i zapobieganie” (18.03.2025): https://www.gov.pl/web/gis/blonica--choroba-leczenie-i-zapobieganie
3. WSSE Warszawa, „Błonica” — decyzja o szczepieniu poekspozycyjnym zależna od statusu szczepień i charakteru kontaktu: https://www.gov.pl/web/wsse-warszawa/blonica
4. Kęder K. i wsp., „Błonica – sytuacja epidemiologiczna, patogeneza, diagnostyka, metody leczenia i zapobiegania”, Przegląd Epidemiologiczny 2025;79(2):215–226: https://www.przeglepidemiol.pzh.gov.pl/pdf-208640-127435
5. CDC, Clinical Guidance for Diphtheria (31.07.2026): https://www.cdc.gov/diphtheria/hcp/clinical-guidance/index.html
6. CDC, Diphtheria — Infection Control in Healthcare Personnel (12.04.2024): https://www.cdc.gov/infection-control/hcp/healthcare-personnel-epidemiology-control/diphtheria.html
