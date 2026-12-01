# Audyt kliniczny: wścieklizna — profilaktyka poekspozycyjna (PEP)

**Data:** 2026-12-01  
**Repozytorium:** `PawelBelczyk/APS`, gałąź `main`  
**Zakres:** obecność algorytmu, kategorie ekspozycji WHO, polskie wytyczne PSO, ChPL szczepionki Verorab, immunoglobulina, obserwacja zwierzęcia i granice kompetencji APS.  
**Status:** NIE ZATWIERDZONO. Audyt dokumentacyjny; nie stanowi indywidualnej kwalifikacji ani zgody na kliniczne użycie aplikacji.

## 1. Werdykt

**W repozytorium nie ma algorytmu PEP wścieklizny.** Lista algorytmów obejmuje m.in. `tetanus-post-exposure.ts`, ale nie ma odpowiednika dla wścieklizny. To luka o krytycznym znaczeniu bezpieczeństwa.

Kwalifikację do szczepienia przeciw wściekliźnie w Polsce prowadzi lekarz specjalistycznej poradni chorób zakaźnych. APS może jedynie rozpoznać możliwe narażenie, przekazać natychmiastowe instrukcje pierwszej pomocy i skierować do pilnej oceny — nie może samodzielnie rozstrzygać o rozpoczęciu, wstrzymaniu lub przerwaniu PEP.

## 2. Kategorie ekspozycji

Polska ChPL Verorab przytacza kategorie WHO dla kontaktu ze zwierzęciem podejrzanym o wściekliznę, potwierdzonym lub niedostępnym do badania:

| Kategoria | Przykładowy kontakt | Ogólna ścieżka |
|---|---|---|
| I | Dotykanie/karmienie; oślinienie skóry nieuszkodzonej | Brak PEP, jeśli wywiad wiarygodny |
| II | Niewielkie ugryzienie odsłoniętej skóry; drobne zadrapanie/otarcie bez krwawienia | Natychmiastowa ocena i szczepienie |
| III | Ugryzienie/zadrapanie przez całą grubość skóry; ślina na błonie śluzowej lub uszkodzonej skórze; kontakt z nietoperzem | Natychmiastowa ocena, szczepienie i immunoglobulina, jeśli wskazana |

Kontakt z nietoperzem należy traktować jako kategorię III. Ugryzienia w głowę, twarz, szyję, dłonie i okolice genitaliów są szczególnie niebezpieczne. Ostateczną klasyfikację i decyzję podejmuje lekarz, nie ankieta APS.

## 3. Pierwsza pomoc — niezwłocznie

WHO zaleca natychmiastowe, obfite płukanie i mycie rany wodą z mydłem przez co najmniej 15 minut; następnie zastosowanie środka wirusobójczego/antyseptycznego, jeśli jest dostępny. Nie należy opóźniać mycia rany w oczekiwaniu na konsultację, właściciela zwierzęcia ani dokumentację szczepienia zwierzęcia.

Jeśli konieczne jest chirurgiczne opracowanie lub szycie rany, decyzję podejmuje zespół medyczny; WHO zaleca, jeśli szycia nie da się uniknąć, wcześniejsze miejscowe podanie immunoglobuliny i opóźnienie szycia o kilka godzin.

Dodatkowo wymagana jest ocena rany, ryzyka zakażenia bakteryjnego i profilaktyki tężca — są to odrębne decyzje.

## 4. Polska ścieżka — PSO i lekarz chorób zakaźnych

PSO 2025 (Dziennik Urzędowy MZ, poz. 85) określa, że:
- kwalifikację do szczepienia po ekspozycji przeprowadza lekarz specjalistycznej poradni chorób zakaźnych;
- szczepienie czynne prowadzi się według skróconego schematu poekspozycyjnego zgodnego z ChPL wybranego preparatu;
- przy wskazaniu do immunoprofilaktyki czynno-biernej podaje się ludzką immunoglobulinę przeciw wściekliźnie 20 j.m./kg mc. wraz z pierwszą dawką szczepionki;
- immunoglobulinę można podać do 7. dnia od pierwszej dawki szczepionki;
- u osoby wcześniej szczepionej przeciw wściekliźnie (PrEP lub PEP) stosuje się dawki przypominające zgodnie z ChPL; nie podaje się immunoglobuliny.

PSO dopuszcza możliwość wstrzymania rozpoczęcia szczepienia do czasu wyjaśnienia statusu zwierzęcia, jeśli możliwe jest badanie zwierzęcia lub nadzór weterynaryjny trwający do 15 dni. To nie jest decyzja dla APS ani pacjenta. Przy ekspozycji wysokiego ryzyka nie wolno samodzielnie czekać na obserwację.

## 5. Ważna rozbieżność: 10 dni vs 15 dni

Polska ChPL Verorab opisuje 10-dniową obserwację zdrowego psa/kota jako kryterium w tabeli kategorii ekspozycji, natomiast polski PSO 2025 mówi o możliwości obserwacji weterynaryjnej do 15 dni w krajowym postępowaniu. Nie należy scalać tych wartości ani wybierać jednej na podstawie uproszczenia.

To różne konteksty dokumentów (ChPL produktu vs krajowa procedura nadzoru/kwalifikacji). Przed wdrożeniem wymagane jest pisemne uzgodnienie aktualnej praktyki przez specjalistę chorób zakaźnych i właściwą inspekcję sanitarną/weterynaryjną. APS nie może prezentować 10 ani 15 dni jako automatycznego warunku bezpiecznego odroczenia PEP.

## 6. Szczepionka i immunoglobulina — krytyczne zasady

- Szczepionkę podaje się możliwie szybko po decyzji lekarza; dokładny schemat zależy od produktu i ChPL.
- W Polsce dostępne schematy produktowe nie są identyczne. Materiał kliniczny MP zestawia dla Verorab schemat Essen 0, 3, 7, 14, 28 oraz Zagrzeb 0 (dwie dawki), 7, 21; dla Rabipur wskazuje Essen 0, 3, 7, 14. Nie wolno zakodować jednego schematu jako uniwersalnego.
- Wcześniejsze szczepienie PrEP/PEP zmienia postępowanie: zwykle dawki przypominające według ChPL i bez immunoglobuliny, zgodnie z krajowym PSO.
- W kategorii III u osoby bez wcześniejszego szczepienia lekarz ocenia wskazanie do immunoglobuliny. PSO 2025 podaje 20 j.m./kg mc. i granicę 7 dni od pierwszej dawki szczepionki.
- Immunoglobulinę należy podawać miejscowo do i wokół rany zgodnie z ChPL i procedurą medyczną; nie wolno podawać jej w tej samej strzykawce ani w to samo miejsce co szczepionki. Szczegóły techniczne i maksymalną dawkę weryfikuje personel medyczny.
- Ciąża i karmienie piersią nie powinny opóźniać pilnej oceny PEP. Wścieklizna jest chorobą o skrajnie ciężkim rokowaniu.
- Immunosupresja może wymagać zmodyfikowanego schematu i kontroli odpowiedzi poszczepiennej — decyzja specjalisty.

## 7. Zwierzę — dane do zebrania, ale nie warunek rozpoczęcia konsultacji

- gatunek: pies, kot, nietoperz, lis, inne zwierzę;
- zwierzę domowe/dzikie, znane/nieznane, dostępne/niedostępne;
- miejsce ekspozycji i lokalna sytuacja epizootyczna;
- zachowanie i objawy zwierzęcia, data zdarzenia;
- status szczepienia zwierzęcia, jeśli udokumentowany;
- możliwość kontaktu z właścicielem i lekarzem weterynarii;
- czy zwierzę jest objęte formalnym nadzorem weterynaryjnym lub badaniem laboratoryjnym.

Nie wystarczy deklaracja właściciela, że zwierzę „jest szczepione” albo „zachowuje się normalnie”. Formalną obserwację prowadzą właściwe służby weterynaryjne. Nie należy samodzielnie dotykać zwierzęcia podejrzanego ani jego zwłok.

## 8. Minimalny zakres przyszłej ścieżki APS

1. Natychmiastowy ekran: pogryzienie, zadrapanie, oślinienie rany/błon śluzowych, kontakt z nietoperzem.
2. Przy możliwej ekspozycji — natychmiastowa instrukcja mycia rany przez ≥15 minut i pilnego zgłoszenia do lekarza/poradni chorób zakaźnych/SOR zgodnie z lokalną organizacją.
3. Nie blokować skierowania przez brak danych o zwierzęciu, jego szczepieniu, właścicielu ani dokumentacji.
4. Zebrać kategorię kontaktu jako dane pomocnicze, ale nie wydawać samodzielnej decyzji o PEP.
5. Zapytać o wcześniejsze PrEP/PEP, daty i udokumentowane dawki — przekazać do lekarza.
6. Wyraźnie oznaczyć możliwą kategorię III, nietoperza, liczne/głębokie rany oraz głowę/twarz/szyję/dłonie/genitalia jako pilne.
7. Osobno zaznaczyć konieczność oceny tężca i zakażenia bakteryjnego.
8. Nie podawać w aplikacji schematu dawek, decyzji o immunoglobulinie, przerwaniu szczepień ani oczekiwaniu na obserwację zwierzęcia jako samodzielnej porady.
9. Nie tworzyć ścieżki wyłącznie dla dorosłych — ekspozycja dotyczy także dzieci i niemowląt; skierowanie musi być natychmiastowe niezależnie od wieku.
10. Każda zmiana stanu zwierzęcia lub wyniku badania wymaga decyzji lekarza prowadzącego, nie automatycznego przeliczenia przez APS.

## 9. Testy wymagane przed implementacją

- dotknięcie zwierzęcia / karmienie bez uszkodzenia skóry;
- oślinienie skóry nieuszkodzonej;
- drobne otarcie bez krwawienia;
- ugryzienie przez całą grubość skóry;
- ślina na błonie śluzowej lub ranie;
- kontakt z nietoperzem, nawet bez zauważonego ugryzienia;
- rana głowy/twarzy/szyi/dłoni/genitaliów;
- liczne i głębokie rany;
- zwierzę znane, nieznane, dzikie, martwe, niedostępne;
- pies/kot pod formalną obserwacją — bez automatycznego odroczenia PEP;
- zwierzę z ujemnym wynikiem badania — decyzja lekarza;
- osoba wcześniej szczepiona PrEP, PEP lub niekompletnie;
- immunosupresja, ciąża, dziecko/niemowlę;
- immunoglobulina podana lub upłynęło 7 dni od pierwszej dawki;
- równoległa ocena tężca;
- brak właściciela/dokumentów zwierzęcia — skierowanie nadal aktywne.

## 10. Źródła

1. **PSO 2025**, Dziennik Urzędowy Ministra Zdrowia, poz. 85, „Profilaktyka poekspozycyjna przeciw wściekliźnie”: https://dziennikmz.mz.gov.pl/DUM_MZ/2025/85/akt.pdf
2. **ChPL Verorab**, RPL, tabela kategorii ekspozycji i zasady PEP: https://rejestrymedyczne.ezdrowie.gov.pl/api/rpl/medicinal-products/22443/characteristic
3. **WHO — Rabies fact sheet**, 17.09.2026: https://www.who.int/news-room/fact-sheets/detail/rabies
4. WHO — recommendations for post-exposure prophylaxis: https://www.who.int/teams/control-of-neglected-tropical-diseases/rabies/pep-recommendations
5. WSSE Warszawa — postępowanie po narażeniu na wściekliznę: https://www.gov.pl/web/wsse-warszawa/jak-postepowac-w-przypadku-narazenia-na-wscieklizne2
6. Główny Inspektorat Weterynarii — podejrzenie wścieklizny i dalsze postępowanie: https://www.wetgiw.gov.pl/nadzor-weterynaryjny/wscieklizna
7. Medycyna Praktyczna — schematy szczepień przeciw wściekliźnie preparatami dostępnymi w Polsce: https://www.mp.pl/szczepienia/praktyka/przypadki/341134

## 11. Decyzja audytowa

**NIE ZATWIERDZONO — brak algorytmu PEP wścieklizny.**

Nie zmieniono kodu aplikacji i nie uruchamiano testów ani buildu. Przed implementacją konieczne jest uzgodnienie z lekarzem chorób zakaźnych aktualnej polskiej ścieżki, zwłaszcza rozbieżności 10/15 dni, oceny zwierzęcia i wyboru schematu konkretnej szczepionki. W APS należy wdrożyć przede wszystkim bezpieczny alarm i pilne skierowanie, a nie automatyczną kwalifikację do PEP.
