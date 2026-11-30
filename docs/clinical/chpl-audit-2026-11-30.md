# Audyt kliniczny APS — ChPL szczepionek

**Data przeglądu:** 2026-11-30  
**Gałąź:** `audit/fix-vaccination-history-sync`  
**Status dokumentu:** audyt wstępny; nie stanowi walidacji klinicznej ani zgody na użycie aplikacji w opiece nad pacjentem.

## Zasady audytu

1. Źródłem podstawowym dla konkretnego produktu jest aktualna polska Charakterystyka Produktu Leczniczego (ChPL), w szczególności punkty 4.1–4.6, 4.8, 6.1 i — gdy istotne — punkt 2.
2. Zalecenia NIZP PZH, GIS, PSO i towarzystw naukowych są rejestrowane oddzielnie od ChPL. Nie wolno przedstawiać zalecenia eksperckiego jako treści ChPL.
3. Nie przenosimy przeciwwskazań, schematów ani odstępów między produktami tej samej grupy.
4. Brak danych, nieznany produkt lub nierozstrzygnięta rozbieżność oznaczają w APS konieczność weryfikacji przez farmaceutę/lekarza — nie automatyczną zgodę na szczepienie.
5. Każdy wpis wymaga ponownego sprawdzenia po aktualizacji ChPL lub zaleceń.

## Rejestr źródeł nadrzędnych

| Źródło | Zakres | Data / uwagi |
|---|---|---|
| [NIZP PZH — Lista szczepionek i ChPL do pobrania](https://szczepienia.pzh.gov.pl/dla-lekarzy/lista-szczepionek-oraz-chpl-do-pobrania-2/) | Oficjalny katalog nazw handlowych; link przy nazwie prowadzi do aktualnej ChPL | Strona wskazuje aktualizację 24.11.2026 |
| [NIZP PZH — Program Szczepień Ochronnych 2026](https://szczepienia.pzh.gov.pl/kalendarz-szczepien-2026/) | Zalecenia i organizacja szczepień w Polsce | Aktualizacja strony 27.11.2026 |
| [NIZP PZH — informacje o składzie szczepionek](https://szczepienia.pzh.gov.pl/faq/gdzie-mozna-znalezc-aktualne-informacje-dotyczace-skladu-szczepionek-w-tym-wszystkich-substancji-pomocniczych-rowniez-tych-wystepujacych-w-sladowych-ilosciach/) | Interpretacja punktów ChPL dotyczących substancji pomocniczych i pozostałości procesu produkcji | Punkt 6.1 oraz 4.3 / punkt 2 |

## Ustalenia potwierdzone w pierwszym etapie

### 1. Grypa — Influvac, Vaxigrip, Efluelda (sezon 2026/2027)

**Zweryfikowane obszary:** wskazanie wiekowe i przeciwwskazania związane z nadwrażliwością / pozostałościami procesu produkcji.

- Efluelda 2026/2027 jest preparatem wysokodawkowym wskazanym dla dorosłych od 60. roku życia.
- ChPL Efluelda wymienia nadwrażliwość na substancje czynne, składniki pomocnicze lub śladowe pozostałości, w tym białka jaja kurzego / albuminę jaja i formaldehyd.
- ChPL Influvac wymienia m.in. pozostałości jaja kurzego, formaldehyd, bromek trimetylocetyloamoniowy, polisorbat 80 i gentamycynę.
- ChPL Vaxigrip wymienia m.in. pozostałości jaja kurzego, neomycynę, formaldehyd i octoxynol-9.
- Zalecenia eksperckie NIZP PZH / Forum Wakcynologów dotyczące alergii na białko jaja mogą być szersze niż literalny zapis przeciwwskazań w ChPL. Tych dwóch poziomów informacji nie należy scalać w jedną regułę.

**Wykryta rozbieżność w APS:** reguła `flu-egg-allergy` w `src/data/qualification/algorithms/influenza.ts` kieruje każdą alergię na białko jaja bezpośrednio do `proceed_to_full_assessment`, bez rozróżnienia produktu, rodzaju/nasilenia reakcji i bez jawnego odnotowania rozbieżności z ChPL.

**Rekomendacja:** nie zmieniać tej reguły na automatyczne `do_not_vaccinate` — byłoby to nadmiernym uproszczeniem zaleceń eksperckich. Najpierw należy rozszerzyć model wywiadu o dokładny produkt oraz charakter wcześniejszej reakcji i wymusić `medical_review` / ręczną weryfikację, gdy alergia jest zgłoszona, a produkt i dokumentacja nie zostały jednoznacznie ocenione. Do czasu takiej zmiany reguła wymaga oznaczenia jako nierozstrzygnięta klinicznie.

### 2. KZM — FSME-IMMUN 0,5 ml i Encepur Adults

**Zweryfikowane obszary:** punkty 4.3–4.4 ChPL oraz rozróżnienie produktu.

- Encepur Adults: ChPL wymienia pozostałości albuminy jaja kurzego i wskazuje alergię na białka jaja / kurze wśród sytuacji przeciwwskazanych lub niewskazanych do stosowania zgodnie z literalnym brzmieniem ChPL.
- FSME-IMMUN 0,5 ml: ChPL rozróżnia ciężką nadwrażliwość na białka jaja / kurze od łagodniejszego uczulenia. Ciężka reakcja może stanowić przeciwwskazanie; przy łagodniejszym uczuleniu ChPL przewiduje środki ostrożności i gotowość do natychmiastowego leczenia reakcji alergicznej.
- Zasady dotyczące ostrej choroby i terminu wznowienia szczepienia również nie są identyczne dla obu produktów.
- Schematy dawkowania i dawek przypominających muszą pozostać przypisane do konkretnego preparatu.

**Ocena APS:** algorytm KZM już rozdziela FSME-IMMUN i Encepur oraz zawiera osobne pytania i reguły dotyczące alergii na jajo. To dobry kierunek architektoniczny. W dalszym audycie trzeba sprawdzić pełną zgodność każdego odstępu, schematu przyspieszonego, dawki przypominającej i wyjątku z aktualną ChPL danego produktu.

### 3. Krztusiec — Adacel i Boostrix

**Zweryfikowane obszary:** punkty 4.3–4.4 oraz wskazania / ciąża.

- Obie ChPL wymieniają encefalopatię o nieznanej etiologii w ciągu 7 dni po wcześniejszej szczepionce zawierającej antygeny krztuśca jako przeciwwskazanie.
- Obie wymagają odroczenia szczepienia w przypadku ostrej ciężkiej choroby gorączkowej; łagodna infekcja nie jest automatycznie przeciwwskazaniem.
- ChPL zawierają dodatkowe zapisy dotyczące wcześniejszych reakcji i składników. Nie należy zakładać, że Adacel i Boostrix mają identyczne brzmienie wszystkich ostrzeżeń.
- Szczepionki Tdap i Tdap-IPV należy rozróżniać jako konkretne produkty.

**Ocena APS:** pytania o encefalopatię, wcześniejsze dawki i potwierdzenie konkretnego preparatu są obecne. Do dalszej weryfikacji pozostają m.in. wszystkie różnice między Adacel / Boostrix i ich wariantami Polio, zapisy o zaburzeniach neurologicznych, trombocytopenii, wcześniejszych reakcjach oraz dawkowanie w ciąży.

## Zakres do dalszej weryfikacji

| Moduł APS | Produkty / dokumenty do sprawdzenia | Priorytet |
|---|---|---|
| Grypa | Influvac, Vaxigrip, Efluelda — sezon 2026/2027 | Krytyczny: rozbieżność alergia na jajo |
| KZM | FSME-IMMUN 0,5 ml, Encepur Adults | Wysoki: alergie, schematy i dawki przypominające |
| Krztusiec | Adacel, Boostrix oraz warianty Polio | Wysoki: produktowe różnice przeciwwskazań |
| Pneumokoki | Prevenar 20, Pneumovax 23 i produkty objęte algorytmem | Wysoki: historia dawek i odstępy |
| HPV | Gardasil 9, Cervarix | Wysoki: schematy zależne od wieku i kontynuacja produktu |
| RSV | Abrysvo, Arexvy | Wysoki: różne wskazania, ciąża, wiek i odstępy |
| COVID-19 | Spikevax XFG 2026/2027 | Wysoki: sezonowa wersja, dawkowanie i przeciwwskazania |
| Półpasiec | Shingrix | Średni/wysoki: wskazania, odstępy, ciąża i immunosupresja |
| Żywe szczepionki | Priorix, M-M-RVAXPRO | Wysoki: ciąża, immunosupresja, produkty krwiopochodne |

## Wymagany format kolejnych wpisów

Każda szczepionka powinna otrzymać osobny rekord obejmujący: nazwę handlową i wariant, datę/wersję ChPL, źródło, punkt ChPL, treść istotną dla kwalifikacji, identyfikatory pytań i reguł APS, status weryfikacji oraz datę kolejnego przeglądu.

**Status końcowy:** audyt rozpoczęty. Nie oznaczać żadnego algorytmu jako „zweryfikowany klinicznie” na podstawie samego przejścia testów automatycznych. APS pozostaje symulatorem szkoleniowym; nie jest integracją z P1 ani narzędziem do samodzielnego podejmowania decyzji klinicznych.
