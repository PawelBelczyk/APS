# Audyt kliniczny: meningokoki — profilaktyka poekspozycyjna i szczepienia

**Data:** 2026-12-01  
**Repozytorium:** `PawelBelczyk/APS`, gałąź `main`  
**Zakres:** algorytmy MenB i MenACWY, rozróżnienie chemioprofilaktyki antybiotykowej od szczepienia po kontakcie, polski PSO 2027 i źródła sanitarne.  
**Status:** NIE ZATWIERDZONO. Audyt dokumentacyjny; nie jest indywidualną decyzją medyczną ani zgodą na użycie aplikacji klinicznie.

## 1. Werdykt

**APS nie ma odrębnej ścieżki PEP meningokokowej.** Istnieją dwa ogólne szkielety rutynowego szczepienia: MenB i MenACWY, oba generowane przez `createDraft()` w `src/data/qualification/algorithms/additional-vaccines.ts`. Nie zbierają danych potrzebnych do oceny bliskiego kontaktu z przypadkiem inwazyjnej choroby meningokokowej (IChM), nie identyfikują pilności chemioprofilaktyki i nie rozdzielają jej od długoterminowej immunizacji.

Najważniejsza zasada: **szczepienie MenB/MenACWY nie zastępuje antybiotykowej chemioprofilaktyki po bliskim kontakcie z przypadkiem IChM.** PSO 2027 doprecyzowuje to wprost w części dotyczącej szczepień przeciw meningokokom. Szczepienie nie jest elementem postępowania poekspozycyjnego w znaczeniu zastąpienia antybiotyku.

## 2. Stan kodu

Plik: `src/data/qualification/algorithms/additional-vaccines.ts`

Obecne algorytmy:
- `meningococcal-b-adults` — `pathway: routine`, `productId: product-to-be-confirmed-meningococcal-b-adults`;
- `meningococcal-acwy-adults` — `pathway: routine`, `productId: product-to-be-confirmed-meningococcal-acwy-adults`;
- oba używają ogólnego `createDraft()`, pytania o wskazanie i historii dawek;
- brak pytań o datę początku objawów u przypadku, rodzaj i czas kontaktu, ekspozycję na wydzieliny dróg oddechowych, status potwierdzenia IChM, serogrupę, chemioprofilaktykę i jej termin;
- brak wyraźnego alarmu: pilny kontakt z lekarzem/inspekcją sanitarną w celu oceny antybiotykowej PEP;
- brak rozdzielenia szczepienia rutynowego, szczepienia z powodu zwiększonego ryzyka oraz szczepienia w odpowiedzi na ognisko.

**Ryzyko:** użytkownik może błędnie uznać, że wystarczy wybrać szczepionkę MenB lub MenACWY. To niebezpieczne, ponieważ nie zapobiega to wtórnemu zachorowaniu w grupie bliskich kontaktów tak, jak antybiotykowa eradykacja nosicielstwa.

## 3. Kryteria bliskiego kontaktu — źródła polskie

WSSE Szczecin opisuje chemioprofilaktykę dla osób, które w ciągu 7 dni przed zachorowaniem miały bliski kontakt z chorym:
- domownicy;
- osoby pozostające w kontakcie intymnym (np. głębokie pocałunki, wspólne spanie);
- osoby śpiące w tej samej sali sypialnej (np. internat, akademik, koszary);
- osoby z bezpośrednim kontaktem z wydzieliną dróg oddechowych chorego, zwłaszcza w okresie przed i w trakcie przyjęcia do szpitala;
- osoby wykonujące resuscytację usta-usta, intubację lub odsysanie.

Chemioprofilaktykę należy wdrożyć jak najszybciej, najlepiej w ciągu pierwszych 24 godzin od wystąpienia zachorowania. Przy opóźnionym zgłoszeniu może być zasadna do 2 tygodni od początku zachorowania.

Nie jest rutynowo zalecana przy zwykłym kontakcie społecznym, krótkiej rozmowie, mijaniu na korytarzu czy podaniu ręki. Samo korzystanie ze wspólnych sztućców/butelki nie jest w przytoczonym materiale wystarczającym kryterium, o ile nie ma dodatkowego bliskiego kontaktu.

**Ograniczenie:** ostateczną listę kontaktów ustala właściwy organ/zespoł epidemiologiczny; aplikacja nie może samodzielnie przesądzać o kwalifikacji ekspozycji.

## 4. Chemioprofilaktyka — wymagane zachowanie

- Osoby spełniające kryteria bliskiego kontaktu wymagają pilnego skierowania do lekarza / właściwej służby sanitarnej w celu zastosowania antybiotykowej chemioprofilaktyki.
- Nie należy czekać na wynik wymazu z nosogardła u kontaktu. CDC wyraźnie wskazuje, że posiewy kontaktów nie są przydatne do ustalania wskazania i mogą niepotrzebnie opóźnić profilaktykę.
- Chemioprofilaktyka jest wskazana niezależnie od wcześniejszego szczepienia przeciw meningokokom.
- Dobór leku zależy m.in. od wieku, ciąży, przeciwwskazań, oporności i lokalnych zaleceń. Nie kodować samodzielnego doboru antybiotyku ani dawek w APS bez aktualnego, polskiego protokołu.
- CDC opisuje rifampicynę, ceftriakson i cyprofloksacynę jako typowe opcje; wybór cyprofloksacyny wymaga uwzględnienia aktualnych danych o oporności. To źródło amerykańskie, nie polska receptura.
- Chemioprofilaktyka powinna być wdrożona możliwie szybko; CDC wskazuje ograniczoną korzyść po upływie 14 dni od początku zachorowania u przypadku indeksowego.

## 5. Szczepienie po kontakcie — odrębna decyzja

Szczepienie może mieć rolę w kontroli ogniska lub długoterminowej ochronie grupy, ale nie jest automatycznym zamiennikiem antybiotyku. Decyzja o szczepieniu po kontakcie zależy od:
- serogrupy przypadku (B, C, W, Y lub A);
- czy zachorowanie jest sporadyczne, czy występuje ognisko;
- utrzymującej się ekspozycji w grupie;
- wieku i wcześniejszej historii szczepień;
- rodzaju szczepionki, jej zakresu serogrupowego i schematu;
- zaleceń Państwowej Inspekcji Sanitarnej / zespołu zdrowia publicznego.

MenB i MenACWY nie są zamienne. MenACWY nie chroni przed serogrupą B; szczepionka MenB nie zastępuje ochrony przed A/C/W/Y. Nie należy automatycznie podawać obu szczepionek wszystkim kontaktom — decyzja zależy od serogrupy i oceny epidemiologicznej.

PSO 2027 zaznacza, że szczepienie przeciw meningokokom nie zastępuje chemioprofilaktyki poekspozycyjnej. W brytyjskich wytycznych UKHSA szczepienie po pojedynczym przypadku potwierdzonej/probable IChM jest co do zasady niezalecane jako rutynowe działanie dla kontaktów, podczas gdy w określonych sytuacjach (np. serogrupa A/C/W/Y w kontekście krajowych kryteriów) może być rekomendowane. To pokazuje, dlaczego APS nie może uogólniać jednego zagranicznego schematu na polskie postępowanie.

## 6. Minimalne dane do przyszłej ścieżki

- Czy przypadek indeksowy ma potwierdzoną lub prawdopodobną inwazyjną chorobę meningokokową?
- Data początku objawów u przypadku indeksowego.
- Data i rodzaj kontaktu; czy kontakt przypadał na 7 dni przed początkiem objawów.
- Wspólne gospodarstwo domowe / wspólna sypialnia / kontakt intymny / bezpośrednia ekspozycja na wydzieliny / procedura przy drogach oddechowych.
- Czy właściwy organ uznał osobę za bliski kontakt.
- Czy chemioprofilaktyka została już podana, kiedy i jaki lek (bez automatycznego rekomendowania powtórzenia).
- Czy znana jest serogrupa przypadku.
- Wcześniejsze szczepienia MenB i MenACWY — produkt, daty i dawki.
- Objawy u osoby kontaktowej. Gorączka, silny ból głowy, sztywność karku, zaburzenia świadomości, wysypka wybroczynowa lub szybkie pogorszenie stanu wymagają natychmiastowej pomocy ratunkowej, nie ścieżki profilaktycznej.

## 7. Wymagane zachowanie przyszłego algorytmu

1. Kontakt spełniający możliwe kryteria bliskiego kontaktu → natychmiastowy komunikat o pilnej ocenie lekarskiej/sanitarnej w kierunku chemioprofilaktyki; nie kontynuować zwykłego formularza szczepienia jako jedynej interwencji.
2. Wcześniejsze szczepienie MenB/MenACWY → nie wyłącza potrzeby antybiotykowej PEP, jeśli osoba spełnia kryteria bliskiego kontaktu.
3. Brak bliskiego kontaktu → nie sugerować antybiotyku ani szczepienia PEP; rutynową profilaktykę ocenić osobno według wskazań.
4. Serogrupa nieznana → nie zgadywać preparatu; decyzję o szczepieniu odroczyć do wskazania przez właściwe służby, bez opóźniania chemioprofilaktyki, jeśli jest wskazana.
5. Ognisko / utrzymująca się transmisja → ścieżka zdrowia publicznego, nie indywidualna automatyczna decyzja APS.
6. Objawy sugerujące IChM → natychmiastowa pomoc ratunkowa.
7. Nie wyliczać ani nie przepisywać dawek antybiotyków w algorytmie aptecznym bez zatwierdzonego polskiego protokołu i odpowiednich uprawnień.
8. Pytania o MenB i MenACWY pozostają osobnymi ścieżkami produktowymi; nie utożsamiać serogrup.

## 8. Testy wymagane przed wdrożeniem

- domownik przypadku potwierdzonego;
- partner intymny;
- wspólna sypialnia w internacie/akademiku;
- ekspozycja na wydzieliny podczas intubacji/resuscytacji;
- rutynowy kontakt w pracy / krótka rozmowa / mijanie się na korytarzu;
- kontakt z osobą jedynie z dodatnim wymazem z gardła bez inwazyjnej choroby;
- przypadek potwierdzony vs podejrzany vs wykluczony;
- kontakt w przedziale 7 dni przed początkiem objawów;
- zgłoszenie opóźnione: 1, 7, 14 i >14 dni od początku zachorowania;
- osoba wcześniej zaszczepiona MenB lub MenACWY;
- serogrupa B, C, W, Y i nieznana;
- chemioprofilaktyka już podana;
- ciąża / przeciwwskazania do wybranych antybiotyków — przekazanie do lekarza;
- pojawienie się objawów u kontaktu — natychmiastowa ścieżka ratunkowa.

## 9. Źródła

1. **PSO 2027**, Dziennik Urzędowy Ministra Zdrowia, poz. 77, część II.A i II.D — doprecyzowanie, że szczepienie meningokokowe nie zastępuje chemioprofilaktyki poekspozycyjnej: https://www.gov.pl/attachment/1ec378a8-e24d-4b17-a3a3-d9f2bba01d60
2. GIS — PSO 2027 i struktura programu: https://www.gov.pl/web/gis/program-szczepien-ochronnych-na-2027-rok
3. WSSE Szczecin — Inwazyjna choroba meningokokowa, kryteria bliskich kontaktów i pilność chemioprofilaktyki: https://www.gov.pl/web/wsse-szczecin/oddzial-epidemiologii-inwazyjna-choroba-meningokokowa
4. CDC — Clinical Overview of Meningococcal Disease (30.03.2026): https://www.cdc.gov/meningococcal/hcp/clinical/index.html
5. CDC — Manual for the Surveillance of Vaccine-Preventable Diseases, Chapter 8: https://www.cdc.gov/surv-manual/php/table-of-contents/chapter-8-meningococcal-disease.html
6. UKHSA — Guidance for public health management of meningococcal disease in the UK (December 2025): https://assets.publishing.service.gov.uk/media/69c25a5bbb0dfe55b83e4c2a/UKHSA-meningo-disease-guidelines-dec2025.pdf

## 10. Decyzja audytowa

**NIE ZATWIERDZONO — brak odrębnej ścieżki PEP meningokokowej i brak rozdzielenia antybiotykowej chemioprofilaktyki od szczepienia.**

Nie zmieniono kodu aplikacji i nie uruchamiano testów ani buildu. Przed implementacją należy zatwierdzić polską ścieżkę z udziałem lekarza / epidemiologa i oprzeć kryteria bliskiego kontaktu oraz wskazania do szczepienia na aktualnych zaleceniach GIS/PSSE. APS ma rozpoznawać pilność i bezpiecznie kierować dalej, a nie samodzielnie kwalifikować kontaktów do antybiotyku.
