# Audyt kliniczny WZW B u dorosłych — Engerix B, Euvax B, HBVaxPro

Data audytu: 2026-12-01  
Repozytorium: `PawelBelczyk/APS`, gałąź `main`  
Zakres: `src/data/qualification/algorithms/additional-vaccines.ts`, definicja `hepatitis-b-adults`; polskie ChPL i zalecenia PZH dostępne w dniu audytu.  
Status: audyt dokumentacyjny i specyfikacja braków. Nie stanowi zatwierdzenia klinicznego ani zgody na użycie aplikacji przy pacjencie.

## 1. Stan obecnego kodu

Algorytm `hepatitis-b-adults` jest generowany przez wspólną funkcję `createDraft()`. Ma:
- ogólne pytanie o wskazanie lub nieukończony cykl;
- pytanie o udokumentowaną historię dawek;
- wspólne pytania bezpieczeństwa;
- generyczny identyfikator `product-to-be-confirmed-hepatitis-b-adults`;
- ogólne źródła URPL i Szczepienia.Info.

Nie ma obowiązkowego wyboru produktu, konkretnej dawki/objętości, rozróżnienia schematów ani reguł dla niewydolności nerek, dializ, immunosupresji, serologii i ekspozycji. Algorytm nie zbiera też danych potrzebnych do odróżnienia osoby podatnej od osoby z aktywnym lub przebytym zakażeniem HBV. Wniosek: obecna implementacja jest szkieletem demonstracyjnym.

## 2. Produkty i schematy — najważniejsze różnice

### Engerix B 20 µg
- 1 dawka dla dorosłych od 16 lat: 20 µg HBsAg w 1 ml.
- Schemat standardowy: 0, 1, 6 miesięcy.
- Schemat przyspieszony: 0, 1, 2 miesiące; zalecana dawka 4. po 12 miesiącach od pierwszej.
- W wyjątkowych sytuacjach u dorosłych (np. pilna podróż, gdy brak możliwości standardowego schematu): 3 dawki w dniach 0, 7, 21; dawka 4. po 12 miesiącach od pierwszej.
- Niewydolność nerek, w tym hemodializa, od 16 lat: cztery podwójne dawki (2 × 20 µg) w schemacie 0, 1, 2, 6 miesięcy; schemat dostosowywany do uzyskania anty-HBs ≥10 mIU/ml.
- Przy bezpośredniej ekspozycji ChPL opisuje schemat 0, 1, 2, 12 miesięcy i możliwość równoczesnego podania HBIG w innym miejscu ciała. To nie jest zwykła ścieżka rutynowego szczepienia i wymaga pilnego odrębnego protokołu.
- Droga: IM w mięsień naramienny; wyjątkowo SC przy małopłytkowości/zaburzeniach krzepnięcia. Nie podawać dożylnie, śródskórnie ani w pośladek.

### Euvax B 20 µg
- 1 dawka dla dorosłych od 16 lat: 20 µg HBsAg w 1 ml.
- Standardowy schemat: 0, 1, 6 miesięcy.
- PZH wskazuje dla pacjentów z przewlekłą chorobą nerek schemat 4 dawek 0, 1, 2, 12 miesięcy (Euvax B); szczegóły i kwalifikacja muszą być sprawdzone w aktualnej ChPL i PSO.
- Droga IM w mięsień naramienny; nie wolno podawać IV, śródskórnie ani w mięsień pośladkowy.
- Nie przenosić automatycznie na Euvax B schematu przyspieszonego Engerix B ani wyjątkowej drogi SC Engerix B.

### HBVaxPro 10 µg
- 1 dawka dla osób od 16 lat: 10 µg HBsAg w 1 ml.
- Schematy: 0, 1, 6 miesięcy lub 0, 1, 2, 12 miesięcy.
- Dla osób z zaburzoną odpornością (m.in. dializowani, po transplantacji, HIV) ChPL zaleca rozważenie dodatkowej dawki, gdy anty-HBs <10 j.m./l; osoby zdrowe z prawidłową odpowiedzią nie wymagają rutynowej dawki przypominającej.
- Droga IM; w wyjątkowych sytuacjach SC przy trombocytopenii/zaburzeniach krzepnięcia.
- ChPL wymienia możliwe śladowe ilości formaldehydu i tiocyjanianu potasu oraz nadwrażliwość na substancję czynną, składniki lub pozostałości procesowe jako przeciwwskazanie. Wymaga to oddzielnego sprawdzenia alergii, a nie ogólnego pytania o „alergię na szczepionki”.

### HBVaxPro 40 µg
Produkt jest przeznaczony dla dorosłych pacjentów przed dializą i dializowanych. W razie jego użycia musi istnieć odrębna, produktowa ścieżka dawkowania; nie wolno stosować dawki ani schematu HBVaxPro 10 µg jako zamiennika. Pełne wdrożenie wymaga potwierdzenia aktualnej polskiej ChPL, prezentacji i dostępności.

### Fendrix
ChPL opisuje odrębny produkt z adiuwantem AS04C, wskazany u młodzieży i dorosłych powyżej 15 lat z niewydolnością nerek, w tym przygotowywanych do hemodializy i dializowanych: 4 dawki po 0,5 ml w schemacie 0, 1, 2, 6 miesięcy. Cykl rozpoczęty Fendrix należy kontynuować tym samym produktem. Nie traktować go jako automatycznie dostępnego w polskim punkcie ani jako zamiennego z innymi preparatami; przed wdrożeniem potwierdzić aktualną rejestrację, dostępność i lokalne warunki realizacji.

## 3. Serologia i stan zakażenia — krytyczny brak

Algorytm powinien rozróżniać:
- brak danych o zakażeniu/odporności;
- udokumentowane wcześniejsze szczepienie;
- wynik HBsAg dodatni lub rozpoznane aktywne zakażenie;
- anty-HBc dodatni (kontakt/przebyte zakażenie lub inna interpretacja kliniczna);
- anty-HBs dodatni i jego wartość;
- niejednoznaczne albo niekompletne wyniki.

Nie wolno interpretować pojedynczego anty-HBs jako pełnego panelu diagnostycznego ani traktować szczepienia jako leczenia aktywnego HBV. Przy znanym dodatnim HBsAg lub podejrzeniu zakażenia należy przerwać automatyczną kwalifikację do szczepienia i skierować do lekarza/diagnostyki. Rozważenie badań HBsAg, anty-HBc całkowitych i anty-HBs powinno być zgodne z aktualnymi zaleceniami i sytuacją kliniczną; nie należy automatycznie wymagać pełnego panelu u każdej zdrowej osoby przed szczepieniem.

U osób z grup ryzyka, u których trzeba ocenić odpowiedź poszczepienną, anty-HBs oznacza się zwykle 4–6 tygodni (nie wcześniej niż 4 tygodnie) po zakończeniu cyklu. U pacjentów z PChN/dializowanych monitorowanie jest cykliczne: PZH opisuje kontrolę co 6–12 miesięcy; po spadku <10 j.m./l dawka przypominająca i ponowna kontrola po 1–2 miesiącach. U osób z prawidłową odpornością po prawidłowym cyklu nie zaleca się rutynowych dawek przypominających ani rutynowego oznaczania przeciwciał.

## 4. Szczególne grupy i decyzje wymagające odrębnej ścieżki

1. **Przewlekła choroba nerek / dializy:** obowiązkowe pytania o stadium PChN, dializoterapię, planowany termin rozpoczęcia dializ, produkt i dawki. Zastosować właściwy schemat wysokodawkowy/czterodawkowy dla wybranego produktu, monitorować anty-HBs i nie używać standardowego 0-1-6 jako automatycznej reguły.
2. **Immunosupresja, HIV, transplantacja, leczenie onkologiczne:** nie jest to automatyczne przeciwwskazanie dla szczepionki inaktywowanej/rekombinowanej; może osłabiać odpowiedź. Wymagana ocena lekarza prowadzącego, serologia po szczepieniu i ewentualne dawki dodatkowe zgodnie z konkretnymi zaleceniami.
3. **Przewlekła choroba wątroby / HCV:** samo HCV lub przewlekła choroba wątroby nie oznacza przeciwwskazania; PZH zaleca szczepienie osób nie zakażonych HBV. Przy immunosupresji i po transplantacji wątroby stosować cele i monitoring anty-HBs według PZH.
4. **Ciąża i laktacja:** szczepionki są rekombinowane, nieżywe; decyzja o szczepieniu w ciąży zależy od ryzyka ekspozycji i ChPL konkretnego produktu. Nie przenosić jednego sformułowania między produktami.
5. **Alergia:** sprawdzić skład konkretnego produktu i reakcję po poprzedniej dawce; HBVaxPro ma odrębne ostrzeżenie o możliwych śladowych pozostałościach formaldehydu/tiocyjanianu potasu. Nie utożsamiać alergii drożdżowej z automatycznym przeciwwskazaniem bez sprawdzenia ChPL i charakteru reakcji.
6. **Krwawienie/antykoagulanty/trombocytopenia:** produktowa droga podania ma znaczenie. Engerix B i HBVaxPro dopuszczają wyjątkowo SC w określonych sytuacjach; Euvax B wymaga IM. Nie stosować wspólnej reguły SC dla całej klasy.
7. **Ostra choroba:** odroczenie przy ostrej ciężkiej chorobie/przebiegu gorączkowym zgodnie z ChPL; łagodne infekcje nie stanowią automatycznego przeciwwskazania (np. Engerix B).
8. **Wcześniejsze dawki / zmiana produktu:** zapisać dokładny produkt, dawkę, datę, drogę i dokument źródłowy. Nie rozpoczynać cyklu od nowa wyłącznie dlatego, że odstęp został wydłużony. Zamienność i kontynuację między produktami weryfikować według aktualnej ChPL i zaleceń — nie zakładać pełnej zamienności wszystkich preparatów, szczególnie Fendrix i preparatów wysokodawkowych.
9. **Koadministracja:** szczepionki przeciw HBV można zwykle podawać równocześnie z innymi szczepionkami w różne miejsca, ale konkretne zapisy sprawdzić w ChPL wybranego produktu; HBIG podaje się w inne miejsce ciała.
10. **Ekspozycja / PEP:** zakłucie, kontakt seksualny lub ekspozycja na krew to pilna odrębna ścieżka. Nie wolno używać rutynowego algorytmu jako PEP; potrzebna ocena czasu od ekspozycji, statusu źródła, wcześniejszego szczepienia, anty-HBs i wskazania do HBIG. Wymaga pilnego skierowania do właściwego podmiotu/lekarskiej procedury.

## 5. Wymagane zmiany przed implementacją

- Zastąpić szablon `createDraft()` osobnym algorytmem WZW B z wyborem produktu przed oceną dawkowania.
- W rejestrze produktów rozróżnić co najmniej Engerix B 20 µg, Euvax B 20 µg, HBVaxPro 10 µg; rozważyć odrębne, warunkowe ścieżki HBVaxPro 40 µg i Fendrix dopiero po potwierdzeniu aktualnej ChPL i dostępności.
- Dodać datowaną historię wszystkich dawek, produkt, dawkę, źródło dokumentacji i wykrywanie niekompletnej historii.
- Dodać ścieżkę serologiczną oraz bezpieczne zatrzymanie przy HBsAg dodatnim/podejrzeniu aktywnego zakażenia.
- Oddzielić standardowy cykl, przyspieszone schematy Engerix B, schematy 4-dawkowe dla PChN/dializ oraz monitorowanie odpowiedzi.
- Oddzielić rutynowe szczepienie od PEP/HBIG oraz od szczepionki skojarzonej Twinrix (HAV/HBV).
- Dodać reguły produktowe dla drogi podania, alergii, ciąży/laktacji, immunosupresji i koadministracji.
- Dodać testy dla: zdrowy dorosły 0-1-6; Engerix accelerated 0-1-2-12; Engerix 0-7-21-12; PChN/dializy z podwójną dawką Engerix; Euvax 0-1-2-12 wg PZH; HBVaxPro standard/accelerated; anty-HBs <10 i ≥10; HBsAg dodatni; nieznana historia; przerwane/odstępione cykle; HBIG/PEP; alergia; gorączka; zaburzenia krzepnięcia; immunosupresja/transplantacja; ciąża/laktacja; koadministracja; błędna dawka/objętość; próba zamiany produktu w trakcie cyklu.

## 6. Decyzja audytowa

**NIE ZATWIERDZAĆ obecnego algorytmu WZW B.** Krytyczne braki dotyczą braku wyboru produktu, braku rozróżnienia dawek i schematów, niewystarczającej obsługi PChN/dializ, braku serologii/rozpoznania aktywnego zakażenia i braku odrębnej ścieżki PEP.

Nie zmieniono kodu źródłowego. Nie uruchamiano testów ani builda. Status pozostaje `draft_requires_pharmacist_review`.

## 7. Źródła

1. URPL, Engerix B 20 µg, ChPL: https://rejestrymedyczne.ezdrowie.gov.pl/api/rpl/medicinal-products/19604/characteristic
2. EMA, HBVaxPro — polska informacja o produkcie, aktualizacja 07.11.2025: https://www.ema.europa.eu/pl/medicines/human/EPAR/hbvaxpro
3. NIZP PZH, Przewodnik po szczepieniach dorosłych, wyd. 3 (2025), w szczególności strony 30–37: https://szczepienia.pzh.gov.pl/wp-content/uploads/2026/01/szczepienia_ochrona-zdrowia_wyd_3_-poprawiony.pdf
4. NIZP PZH, lista szczepionek i ChPL (aktualizacja 24.11.2026), wykaz preparatów WZW B: https://szczepienia.pzh.gov.pl/dla-lekarzy/lista-szczepionek-oraz-chpl-do-pobrania-2/
5. NIZP PZH, zasady szczepień przeciw WZW B u dorosłych: https://szczepienia.pzh.gov.pl/faq/jakie-sa-zasady-szczepien-przeciw-wzw-b-u-doroslych/
6. Fendrix, polska ChPL oparta na informacji EMA, stan 10.07.2026: https://med-ulotka.pl/fendrix-269044/charakterystyka-produktu-leczniczego
7. Euvax B 20 µg, ChPL w rejestrze / kopia danych URPL: https://med-ulotka.pl/euvax-b-20-mcg-antygenu-powierzchniowego-wirusa-zapalenia-watroby-typu-b-hbsag-ml-szczepionka-1-dawkowa-dla-doroslych-1-dawka-1-ml-116570/charakterystyka-produktu-leczniczego

