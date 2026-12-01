# Audyt kliniczny — ospa wietrzna (Varilrix)

Data: 2026-12-01  
Repozytorium: `PawelBelczyk/APS`, gałąź `main`  
Zakres: `src/data/qualification/algorithms/additional-vaccines.ts`, definicja `varicella-adults` i wspólne reguły szczepionek żywych w `src/data/qualification/shared.ts`.  
Produkt odniesienia: Varilrix, polska ChPL GSK zatwierdzona 27.02.2026 (aktualna wersja dostępna na stronie GSK 03.09.2026).  
Status: audyt dokumentacyjny; nie stanowi zatwierdzenia klinicznego ani zgody na wykorzystanie aplikacji do samodzielnej kwalifikacji pacjentów.

## Decyzja

**NIE ZATWIERDZAĆ obecnego algorytmu ospy wietrznej.** Moduł jest tylko szkieletem ogólnej ścieżki szczepionki żywej: produkt ma placeholder `product-to-be-confirmed-varicella-adults`, nie ma dedykowanych reguł Varilrix, nie zbiera konkretnych dat ani rodzaju preparatów krwi, nie rozróżnia ciąży od karmienia piersią i nie zawiera pełnego dwudawkowego schematu dorosłych. W obecnym kształcie nie jest algorytmem kwalifikacji do Varilrix, tylko ogólnym przesiewem wymagającym pełnej weryfikacji.

## Źródła odniesienia

1. GSK, polska ChPL Varilrix, zatwierdzona 27.02.2026: https://pl.gsk.com/media/0h5n0bno/varilrix-chpl-ia-026-27_02_2026.pdf
2. URPL, rejestr produktu Varilrix: https://rejestry.ezdrowie.gov.pl/api/rpl/medicinal-products/9225/characteristic
3. NIZP PZH, szczepienia przeciw ospie wietrznej: https://szczepienia.pzh.gov.pl/szczepionki/ospa-wietrzna/
4. Medycyna Praktyczna, zarejestrowane szczepionki przeciw ospie wietrznej w Polsce (25.05.2026): https://www.mp.pl/szczepienia/ekspert/ospa_wietrzna_polpasiec/ospa-schemat/436188%2Cjakie-szczepionki-przeciwko-ospie-wietrznej-sa-zarejestrowane-w-polsce

## Ustalenia

### 1. Krytyczne — brak algorytmu produktowego, placeholder zamiast preparatu

Definicja `varicella-adults` jest generowana przez `createDraft`. Ustawia `productId: product-to-be-confirmed-varicella-adults`, produkt „szczepionka przeciw ospie wietrznej — produkt do wyboru”, a źródła wskazują wyłącznie ogólny rejestr URPL i portal PZH. Nie ma reguł swoistych dla Varilrix, Varivax ani innych preparatów. Nie można zatem uznać, że istniejący algorytm został zwalidowany względem ChPL Varilrix.

**Wymagana zmiana:** rozdzielić produkty i ich ChPL. Dla każdej ścieżki wybrać dokładny produkt i wersję ChPL przed zastosowaniem reguł dawkowania, przeciwwskazań, koadministracji i przygotowania. Nie używać jednego algorytmu jako zamiennika dla wszystkich szczepionek przeciw ospie wietrznej.

### 2. Krytyczne — brak rozróżnienia braku odporności od nieznanej historii

Pytanie o wskazanie pyta, czy pacjent „nie chorował i nie ma udokumentowanego szczepienia ani innego wiarygodnego dowodu odporności”. Łączy kilka niezależnych stanów: wiarygodnie udokumentowaną podatność, brak dokumentacji, brak pamięci o chorobie oraz brak badań. Odpowiedź „tak” może nieprawidłowo oznaczyć pacjenta jako podatnego, mimo że historia jest po prostu nieznana.

**Wymagana zmiana:** rozdzielić: przebyta ospa potwierdzona przez lekarza/dokumentacją, dwie dawki szczepionki, laboratoryjny dowód odporności lub zakażenia, brak dowodów odporności oraz historia nieznana. Nie rozstrzygać podatności na podstawie samego braku pamięci. Przy niejasnej historii można rozważyć serologię zgodnie z zaleceniami klinicznymi, ale nie zlecać jej automatycznie każdemu.

### 3. Krytyczne — brak konkretnego odstępu po immunoglobulinach i transfuzji

Wspólna reguła `live-vaccine-blood-products` jedynie kieruje do `medical_review`. Nie zbiera nazwy preparatu, dawki, daty ani liczby podań. ChPL Varilrix pkt 4.5 wskazuje odroczenie szczepienia na co najmniej 3 miesiące po immunoglobulinie lub transfuzji krwi z uwagi na możliwość neutralizacji szczepionkowego wirusa przez biernie nabyte przeciwciała. Samo ogólne pytanie nie pozwala obliczyć najwcześniejszej daty.

**Wymagana zmiana:** przechowywać rodzaj preparatu krwiopochodnego/immunoglobuliny, datę, dawkę/objętość i liczbę podań. Dla Varilrix wdrożyć minimalny odstęp ≥3 miesięcy, z możliwością dłuższego odstępu, jeżeli właściwe źródło/konkretny produkt tego wymaga. Nie zakładać, że każda immunoglobulina ma ten sam wpływ.

### 4. Wysokie — schemat dla dorosłych musi być jawny i oparty na datach

ChPL Varilrix: u młodzieży i dorosłych dwie dawki; druga po co najmniej 6 tygodniach, w żadnym wypadku nie wcześniej niż po 4 tygodniach. Obecny moduł ma tylko ogólne pytanie, czy dokumentacja dawek jest dostępna; reguła `dose-history` wyłącznie nakazuje weryfikację, bez określenia schematu, liczby dawek, minimalnego odstępu i postępowania po długim opóźnieniu.

**Wymagana zmiana:** zbierać preparat, datę i numer każdej dawki; w ścieżce Varilrix wymagać dwóch dawek, standardowo odstęp ≥6 tygodni, nigdy <4 tygodni. Nie rozpoczynać cyklu od początku wyłącznie z powodu opóźnienia; zweryfikować schemat uzupełniający według aktualnych zaleceń i ChPL.

### 5. Wysokie — immunosupresja i niedobory odporności są za mało szczegółowe

Wspólne pytanie łączy „ciężki niedobór odporności albo aktualne leczenie immunosupresyjne”. Nie obejmuje jawnie niedawnego leczenia, dużych dawek kortykosteroidów, ciężkiego niedoboru humoralnego, agammaglobulinemii, AIDS/objawowego HIV, białaczek/chłoniaków i innych dyskrazji krwi. ChPL Varilrix pkt 4.3 wymienia ciężki humoralny lub komórkowy niedobór odporności oraz trwające lub niedawne leczenie immunosupresyjne jako przeciwwskazania, z wyjątkami dla miejscowych/małych dawek kortykosteroidów. Jednocześnie pkt 4.4 dopuszcza rozważenie szczepienia w wybranych rodzajach niedoborów odporności po ocenie korzyści i ryzyka.

**Wymagana zmiana:** osobno zebrać rozpoznania i leczenie, nazwę leku, dawkę, drogę, daty rozpoczęcia/zakończenia i konsultację specjalistyczną. Nie traktować wszystkich immunosupresji identycznie, ale nie pozwalać na automatyczne odblokowanie szczepienia w sytuacjach wymienionych w pkt 4.3.

### 6. Wysokie — ciąża i karmienie piersią nie mogą być zlane w jedną regułę

Wspólna reguła dla żywych szczepionek blokuje ciążę, ale algorytm nie pyta o karmienie piersią. ChPL Varilrix pkt 4.6: ciąża jest przeciwwskazaniem; należy unikać zajścia w ciążę przez miesiąc po szczepieniu. W okresie karmienia piersią zasadniczo nie zaleca się stosowania ze względu na teoretyczne ryzyko przeniesienia wirusa na niemowlę, a decyzję u kobiet narażonych na zakażenie bez historii choroby lub seronegatywnych należy oceniać indywidualnie.

**Wymagana zmiana:** osobne pytania o ciążę, plany ciąży i laktację. Ciąża: nie podawać. Planowanie ciąży: zachować miesięczny odstęp po szczepieniu. Laktacja: nie przenosić automatycznie ogólnej reguły Priorix; w Varilrix ChPL zasadniczo nie zaleca stosowania, a wyjątkowe rozważenie wymaga indywidualnej oceny korzyści/ryzyka.

### 7. Wysokie — profilaktyka poekspozycyjna 72 godziny wymaga osobnej pilnej ścieżki

ChPL Varilrix obejmuje profilaktykę poekspozycyjną osób zdrowych, podatnych, podaną w ciągu 72 godzin od kontaktu. Moduł rutynowy nie pyta o datę kontaktu, jego charakter ani status źródła zakażenia i nie sygnalizuje pilności. Nie może zatem bezpiecznie obsługiwać PEP.

**Wymagana zmiana:** utworzyć osobny algorytm PEP: data/godzina kontaktu, rodzaj ekspozycji, potwierdzenie rozpoznania u źródła, podatność pacjenta, ciąża/immunosupresja i czas do upływu 72 h. Nie opóźniać pilnej oceny przez standardowy wywiad rutynowy; pacjent z grupy wysokiego ryzyka wymaga pilnego kontaktu z lekarzem/odpowiednim ośrodkiem, ponieważ szczepionka żywa może być przeciwwskazana.

### 8. Wysokie — brak zasad koadministracji i odrębnej ścieżki pacjentów wysokiego ryzyka

ChPL pkt 4.5 dopuszcza u osób zdrowych jednoczesne podanie Varilrix m.in. z MMR, dTpa, Hib, IPV, HBV, HAV, MenB, MenC, MenACWY i PCV, w różne miejsca ciała. Jeśli szczepionka przeciw odrze nie jest podana równocześnie, należy zachować co najmniej miesiąc odstępu. Dla pacjentów z grup wysokiego ryzyka ChPL mówi, że Varilrix nie powinna być podawana jednocześnie z innymi żywymi, atenuowanymi szczepionkami. Obecny moduł ma tylko ogólną regułę szczepionek żywych, nie modeluje różnicy między zdrową populacją a grupą wysokiego ryzyka.

**Wymagana zmiana:** osobne reguły koadministracji dla zdrowych i wysokiego ryzyka; zbierać nazwę i datę szczepionki. Dla zdrowych uwzględnić wykaz z pkt 4.5, różne miejsca podania oraz ≥1 miesiąc od szczepionki zawierającej wirusa odry, jeśli nie podano jednocześnie. Wysokie ryzyko — nie stosować jednoczesnego podania innych żywych szczepionek.

### 9. Średnie — droga podania przy zaburzeniach krzepnięcia

ChPL Varilrix dopuszcza SC lub IM; u osób z małopłytkowością lub innymi zaburzeniami krzepnięcia należy podać SC. Ogólna reguła wspólna nie uwzględnia tej konkretnej instrukcji.

**Wymagana zmiana:** dodać produktową regułę Varilrix: przy zaburzeniach krzepnięcia SC; nie proponować IM jako równoważnej drogi w tej grupie.

### 10. Średnie — ostrzeżenia dotyczące przeniesienia wirusa i kontaktów wysokiego ryzyka

ChPL pkt 4.4 wskazuje, że osoby zaszczepione powinny unikać kontaktu z osobami podatnymi z grup wysokiego ryzyka przez 6 tygodni po szczepieniu. W szczególności dotyczy to osób z obniżoną odpornością, ciężarnych bez odporności i noworodków matek bez odporności. Ryzyko przeniesienia szczepu Oka jest niezwykle rzadkie, ale nie można go wykluczyć.

**Wymagana zmiana:** dodać informację dla pacjenta i pytanie o bliski kontakt z osobami z grup wysokiego ryzyka. W przypadku wystąpienia wysypki po szczepieniu zalecić unikanie kontaktu do czasu ustąpienia/oceny wysypki zgodnie z aktualną ChPL i zaleceniami klinicznymi.

### 11. Średnie — interakcje z salicylanami i próbą tuberkulinową

ChPL pkt 4.5: przez 6 tygodni po szczepieniu należy unikać pochodnych kwasu salicylowego z uwagi na doniesienia o zespole Reye’a po ich stosowaniu podczas naturalnej ospy wietrznej. Próba tuberkulinowa powinna być wykonana przed lub równocześnie ze szczepieniem; po szczepieniu może być fałszywie ujemna do 6 tygodni. Algorytm nie zbiera leków salicylowych ani planowanej próby tuberkulinowej.

**Wymagana zmiana:** dodać ostrzeżenie o salicylanach na 6 tygodni i pytanie o planowaną próbę tuberkulinową/IGRA. Reguła dotycząca tuberkuliny musi być zgodna z ChPL; nie przenosić automatycznie tego samego efektu na IGRA bez źródła.

### 12. Średnie — szczegóły przygotowania, fenyloalanina i identyfikowalność

ChPL wskazuje dawkę 0,5 ml po rekonstytucji, zapis nazwy i numeru serii, odparowanie alkoholu/dezynfektantu przed podaniem oraz zawartość 331 mikrogramów fenyloalaniny, istotną w fenyloketonurii. Szczepionka nie może być podawana donaczyniowo ani śródskórnie. Moduł nie ma żadnych instrukcji produktowych.

**Wymagana zmiana:** w instrukcji podania pokazać dawkę, drogę, rekonstytucję zgodną z pkt 6.6, zapis serii, zakaz podania IV/ID, odparowanie środka dezynfekującego i ostrzeżenie PKU.

### 13. Średnie — ograniczenie aptecznej ścieżki dorosłych nie jest granicą wskazania ChPL

Moduł pyta o ukończenie 18 lat. ChPL Varilrix wskazuje czynne uodparnianie od ukończenia 12. miesiąca życia oraz PEP u osób zdrowych podatnych w ciągu 72 godzin. Ograniczenie do dorosłych jest decyzją projektową/operacyjną, a nie granicą wskazania rejestracyjnego. UI powinien to jasno wyjaśnić.

## Testy wymagane przed zatwierdzeniem

1. Dorosły bez dowodów odporności i bez wcześniejszych dawek — dwie dawki Varilrix, druga standardowo ≥6 tygodni po pierwszej.
2. Druga dawka po 3 tygodniach — zablokować, bo odstęp nie może być <4 tygodni.
3. Druga dawka po 5 tygodniach — nie spełnia standardowego odstępu ≥6 tygodni; wymaga sprawdzenia aktualnych zaleceń/ChPL.
4. Druga dawka po 7 tygodniach — schemat podstawowy może być kontynuowany.
5. Jedna dawka innej szczepionki przeciw ospie wietrznej — sprawdzić możliwość uzupełnienia jedną dawką Varilrix zgodnie z pkt 4.2.
6. Immunoglobulina lub transfuzja krwi 2 miesiące temu — nie dopuścić; minimalnie 3 miesiące wg ChPL.
7. Immunoglobulina/transfuzja ponad 3 miesiące temu — sprawdzić dokładny produkt i pozostałe kryteria.
8. Ciężki humoralny lub komórkowy niedobór odporności — nie podawać w rutynowej ścieżce.
9. Miejscowy kortykosteroid lub mała dawka zastępcza — nie blokować automatycznie; weryfikować stan i ChPL.
10. Ciąża — nie podawać.
11. Planowanie ciąży za 3 tygodnie — odroczyć lub omówić przesunięcie starań; zachować miesiąc po szczepieniu.
12. Karmienie piersią — nie stosować automatycznej reguły; indywidualna ocena zgodnie z pkt 4.6.
13. Zaburzenia krzepnięcia — SC.
14. Kontakt z ospą 48 godzin temu, osoba zdrowa podatna — pilna ocena PEP, nie zwykła kolejka rutynowa.
15. Kontakt z ospą 96 godzin temu — nie obiecywać skuteczności w oknie 72 h; pilna ocena dalszego postępowania.
16. Szczepienie MMR tego samego dnia — może być podane jednocześnie w różne miejsca u osoby zdrowej.
17. MMR 2 tygodnie temu — zachować co najmniej miesiąc odstępu.
18. Pacjent z grupy wysokiego ryzyka — nie stosować automatycznie zasad koadministracji dla zdrowej populacji.
19. Bliski kontakt z ciężarną bez odporności lub osobą z ciężkim niedoborem odporności — przekazać ostrzeżenie dotyczące 6 tygodni i ryzyka transmisji.
20. Planowana próba tuberkulinowa — wykonać przed/równocześnie lub odroczyć zgodnie z pkt 4.5.
21. Stosowanie salicylanów — ostrzec o unikaniu przez 6 tygodni po szczepieniu.
22. Fenyloketonuria — uwzględnić 331 mikrogramów fenyloalaniny/dawkę.
23. Podanie donaczyniowe lub śródskórne — niedopuszczalne.

## Zakres zmian

**Nie zmieniono kodu.** Zapisano wynik audytu i wymagania dla późniejszej refaktoryzacji. Nie uruchamiano testów ani builda. Status pozostaje `draft_requires_pharmacist_review`.
