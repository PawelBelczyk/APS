# Audyt kliniczny — żółta gorączka (Stamaril)

Data: 2026-12-01  
Repozytorium: `PawelBelczyk/APS`, gałąź `main`  
Zakres: `src/data/qualification/algorithms/additional-vaccines.ts`, definicja `yellow-fever-adults` i wspólne reguły szczepionek żywych w `src/data/qualification/shared.ts`.  
Produkt odniesienia: Stamaril, polska ChPL w rejestrze URPL (produkt 6380); dodatkowo karta ChPL opublikowana przez GdziePoLek wskazuje dokument z 27.09.2026.  
Status: audyt dokumentacyjny; nie stanowi zatwierdzenia klinicznego ani zgody na wykorzystanie aplikacji do samodzielnej kwalifikacji pacjentów.

## Decyzja

**NIE ZATWIERDZAĆ obecnego algorytmu.** Obecny moduł to ogólny szkielet szczepionki żywej z placeholderem produktu, bez właściwych dla Stamaril przeciwwskazań, oceny ryzyka podróży, wieku ≥60 lat, chorób grasicy, alergii na jaja/białka kurze, HIV, ciąży/laktacji, działań niepożądanych YEL-AND/YEL-AVD i wymogów Międzynarodowego Świadectwa Szczepień. To istotnie większe ryzyko niż w zwykłej ścieżce szczepienia rutynowego.

## Źródła

1. URPL, polska ChPL Stamaril, produkt 6380: https://rejestrymedyczne.ezdrowie.gov.pl/api/rpl/medicinal-products/6380/characteristic (pkt 4.1–4.8, 6.1, 6.6).
2. GdziePoLek, karta ChPL Stamaril — dokument z 27.09.2026, źródło dokumentu: Rejestr Produktów Leczniczych: https://www.gdziepolek.pl/produkty/74596/stamaril-iniekcja/charakterystyka-produktu
3. WHO, International Health Regulations / lista krajów i wymagań dla żółtej gorączki: https://www.who.int/health-topics/yellow-fever
4. CDC Yellow Book, Yellow Fever: https://www.cdc.gov/yellow-book/hcp/travel-associated-infections-diseases/yellow-fever.html

## Ustalenia

### 1. Krytyczne — placeholder produktu i brak rozdzielenia ryzyka epidemiologicznego od wymogu administracyjnego

Definicja `yellow-fever-adults` jest generowana przez `createDraft`; ma `product-to-be-confirmed-yellow-fever-adults` i ogólny produkt „szczepionka przeciw żółtej gorączce — produkt do potwierdzenia”. Pytanie o podróż nie rozróżnia kraju/regionu ryzyka transmisji, tranzytu, długości i dat podróży ani wymogu wjazdowego. ChPL wskazuje szczepienie dla osób podróżujących/mieszkających na obszarach ryzyka, osób podróżujących do krajów wymagających Międzynarodowej Książeczki Szczepień oraz osób narażonych zawodowo (np. personel laboratorium).

**Wymagana zmiana:** produktowy moduł Stamaril; odrębne pola: kraje i regiony, daty, tranzyt, obszar rzeczywistego ryzyka transmisji, rodzaj ekspozycji zawodowej, wymaganie administracyjne oraz źródło i data sprawdzenia aktualnych wymagań. Nie kwalifikować wyłącznie dlatego, że kraj wymaga dokumentu, jeśli nie oceniono ryzyka i przeciwwskazań.

### 2. Krytyczne — brak oceny przeciwwskazań specyficznych dla Stamaril

ChPL pkt 4.3 wymienia m.in. nadwrażliwość na składniki lub jaja/białka kurze, ciężką reakcję po wcześniejszej dawce szczepionki przeciw żółtej febrze, niedobory odporności wrodzone lub nabyte, leczenie immunosupresyjne, zaburzenia funkcji grasicy w wywiadzie (w tym miastenia i grasiczak), wycięcie grasicy, objawowe HIV oraz bezobjawowe HIV z oznakami upośledzenia odporności. Obecny wspólny zestaw pytań nie obejmuje większości tych elementów.

**Wymagana zmiana:** osobne pytania o miastenię/grasiczaka/zaburzenia grasicy, przebyte wycięcie grasicy, zakażenie HIV i status immunologiczny, nowotwory/terapie cytotoksyczne, transplantację, niedobory odporności, leki biologiczne i immunosupresyjne, wysokie dawki kortykosteroidów oraz alergię na jaja/białka kurze i składniki. Ciężka reakcja po wcześniejszej dawce żółtej gorączki powinna być osobnym przeciwwskazaniem, a nie tylko ogólną „alergią”.

### 3. Krytyczne — wiek ≥60 lat i ryzyko YEL-AVD/YEL-AND

ChPL pkt 4.2 i 4.4 wskazuje zwiększone ryzyko ciężkich, potencjalnie zagrażających życiu zdarzeń po szczepieniu u osób w wieku 60 lat i starszych. W tej grupie szczepienie powinno być rozważane wyłącznie przy rzeczywistym ryzyku transmisji podczas podróży; nie wystarcza sam administracyjny wymóg wjazdowy do kraju, w którym ryzyko nie jest znaczące. YEL-AVD może przypominać piorunujące zakażenie dzikim wirusem; opisana śmiertelność wynosi około 60%. YEL-AND i YEL-AVD są bardzo rzadkie, ale ciężkie.

**Wymagana zmiana:** wyliczać wiek na dzień szczepienia; dla ≥60 lat wymagać udokumentowanej, indywidualnej oceny realnego i nieuniknionego ryzyka ekspozycji oraz ryzyka poszczepiennego. Nie tworzyć automatycznej zgody. U osób starszych rozważyć, czy podróż można odroczyć/zmienić albo czy możliwe jest wystawienie zaświadczenia o przeciwwskazaniu, przy czym akceptacja zwolnienia zależy od kraju docelowego.

### 4. Krytyczne — brak formalnej granicy uprawnień i certyfikacji WHO

ChPL pkt 4.1 wskazuje, że szczepionka powinna być podana w centrum szczepień zatwierdzonym przez WHO, przez wykwalifikowanego i przeszkolonego pracownika, a podanie należy odnotować w Międzynarodowej Książeczce Szczepień. Ważność certyfikatu rozpoczyna się 10 dni po pierwszym szczepieniu podstawowym; zgodnie z Międzynarodowymi Przepisami Zdrowotnymi certyfikat jest ważny przez całe życie.

**Wymagana zmiana:** nie utożsamiać zwykłego punktu szczepień w aptece z autoryzowanym ośrodkiem szczepień przeciw żółtej gorączce. Przed ścieżką wykonawczą twardo potwierdzić uprawnienie ośrodka, przeszkolenie personelu, dostęp do właściwego certyfikatu i procedur. Jeśli nie — wyłącznie informacja i skierowanie do autoryzowanego ośrodka, bez pozorowania możliwości wystawienia certyfikatu.

### 5. Wysokie — termin szczepienia i ważność certyfikatu

ChPL pkt 4.2: dawka podstawowa dla dorosłych to 0,5 ml; szczepienie powinno nastąpić co najmniej 10 dni przed przyjazdem do obszaru endemicznego, aby odporność zdążyła się rozwinąć. Certyfikat jest ważny od 10. dnia po pierwszym szczepieniu. Oczekiwany okres ochrony po pojedynczej dawce wynosi co najmniej 10 lat i może trwać całe życie; zgodnie z IHR certyfikat jest ważny dożywotnio. Dawka przypominająca może być rozważana w szczególnych przypadkach niewystarczającej odpowiedzi immunologicznej lub według oficjalnych zaleceń lokalnych.

**Wymagana zmiana:** zbierać datę wyjazdu i wyliczać, czy pozostaje ≥10 dni; jasno odróżniać początek ważności certyfikatu od czasu uzyskania odporności. Nie wprowadzać automatycznej dawki przypominającej co 10 lat.

### 6. Wysokie — ciąża i karmienie piersią

ChPL pkt 4.4 i 4.6: Stamaril nie powinien być stosowany w ciąży ani podczas karmienia piersią, chyba że jest to bezwzględnie konieczne po ocenie ryzyka i korzyści. Po szczepieniu należy unikać zajścia w ciążę przez miesiąc. W razie koniecznego szczepienia podczas laktacji ChPL zaleca przerwanie karmienia piersią na co najmniej 2 tygodnie po szczepieniu z uwagi na możliwość transmisji wirusa i YEL-AND u niemowlęcia.

**Wymagana zmiana:** ciąża i laktacja jako osobne ścieżki specjalistycznej oceny, nie automatyczna kwalifikacja apteczna. Zapisać miesiąc unikania ciąży i – jeśli wyjątkowo szczepienie w laktacji jest konieczne – informację o zaleceniu przerwania karmienia na ≥2 tygodnie, po indywidualnym omówieniu.

### 7. Wysokie — immunosupresja wymaga parametrów leku i czasu od zakończenia

ChPL podaje przykłady dawek kortykosteroidów ogólnoustrojowych, które mogą stanowić immunosupresję: prednizon 20 mg/dobę lub 2 mg/kg/dobę przez ≥2 tygodnie albo 40 mg/dobę przez >1 tydzień. Po leczeniu ogólnoustrojowymi kortykosteroidami trwającym 14 dni lub dłużej wskazane jest odroczenie szczepienia co najmniej o miesiąc od zakończenia terapii. Inne terapie biologiczne, cytostatyczne i radioterapia także wymagają oceny.

**Wymagana zmiana:** zebrać nazwę leku, dawkę, drogę, czas leczenia i datę zakończenia; w razie niepewności wstrzymać szczepienie i skierować do specjalisty. Nie stosować prostego pytania „czy bierze leki immunosupresyjne?”.

### 8. Wysokie — alergia na jaja/białka kurze i lateks

ChPL pkt 4.3 wymienia nadwrażliwość na jaja lub białka kurze jako przeciwwskazanie. Nasadka ampułko-strzykawki zawiera pochodną naturalnej gumy lateksowej, która może wywołać reakcję u osób wrażliwych na lateks (pkt 4.4). Obecny moduł nie zbiera tych informacji.

**Wymagana zmiana:** dodać pytania o ciężkie reakcje na jaja/białka kurze i alergię na lateks; przy podejrzeniu wstrzymać ścieżkę i skierować do oceny. Nie zastępować szczegółowego wywiadu ogólnym pytaniem o „alergię na szczepionki”.

### 9. Wysokie — brak zasad koadministracji właściwych Stamaril

ChPL pkt 4.5: nie mieszać Stamaril z innymi szczepionkami/lekami w jednej strzykawce; szczepionki podawane równocześnie w oddzielne miejsca ciała (najlepiej różne kończyny). Jednoczesne podanie jest wymienione dla szczepionki przeciw odrze (zgodnie z oficjalnymi zaleceniami), polisacharydowej Vi przeciw durowi brzusznemu i inaktywowanej HAV. Nie wolno przenosić automatycznie ogólnej zasady koadministracji z innych żywych szczepionek.

**Wymagana zmiana:** jawna lista produktów/typów dopuszczonych w ChPL, osobne miejsca podania i brak mieszania w strzykawce. Dla każdej innej szczepionki wymagana osobna weryfikacja oficjalnych zaleceń.

### 10. Wysokie — droga podania przy zaburzeniach krzepnięcia

ChPL: Stamaril najlepiej podawać podskórnie; IM można zastosować, jeśli jest to zgodne z oficjalnymi zaleceniami. U osób z hemofilią, małopłytkowością, innymi zaburzeniami krzepnięcia lub leczonych przeciwzakrzepowo nie podawać IM — należy podać SC. Nie podawać donaczyniowo.

**Wymagana zmiana:** produktowa reguła drogi podania; w wywiadzie krwawienia rozpoznać, czy pacjent ma zaburzenia krzepnięcia/antykoagulanty, i wskazać SC, bez automatycznego wyboru IM.

### 11. Średnie — ostrzeżenia po szczepieniu i objawy alarmowe

ChPL pkt 4.4 wymaga poinformowania o objawach YEL-AND (m.in. wysoka gorączka z bólem głowy/dezorientacją, zmiana osobowości, skrajne zmęczenie, sztywność karku, drgawki, utrata czucia/ruchu) i YEL-AVD (gorączka, bóle mięśni, zmęczenie, ból głowy, niedociśnienie; możliwy szybki rozwój uszkodzenia wątroby, mięśni, nerek i układu oddechowego). Pacjent powinien zgłosić się pilnie do lekarza i poinformować o szczepieniu przeciw żółtej gorączce.

**Wymagana zmiana:** obowiązkowy moduł edukacyjny po szczepieniu z jasnymi objawami alarmowymi i instrukcją pilnego kontaktu z pomocą medyczną. Nie przedstawiać tych reakcji jako zwykłego odczynu poszczepiennego.

### 12. Średnie — diagnostyka innych flawiwirusów

ChPL pkt 4.5 wskazuje możliwość fałszywie dodatnich wyników badań laboratoryjnych/diagnostycznych dla innych chorób flawiwirusowych, np. dengi i japońskiego zapalenia mózgu.

**Wymagana zmiana:** dodać informację do podsumowania i instrukcji dla pacjenta, aby zgłosił wcześniejsze szczepienie przeciw żółtej gorączce przy diagnostyce podejrzenia zakażenia flawiwirusem.

### 13. Średnie — sorbitol i przygotowanie produktu

Stamaril zawiera około 8 mg sorbitolu na dawkę. Należy odtworzyć produkt zgodnie z pkt 6.6 i nie podawać dożylnie. Należy zapisać nazwę produktu i numer serii. Aplikacja nie powinna symulować podania ani rekonstytucji bez kontroli aktualnej instrukcji produktu.

**Wymagana zmiana:** instrukcja podania zgodna z bieżącą ChPL, dawka 0,5 ml, SC jako preferowana droga, identyfikowalność serii i zakaz IV; ostrzeżenie o sorbitolu w kontekście właściwym dla pacjenta.

## Testy wymagane przed zatwierdzeniem

1. Dorosły 35 lat, podróż do obszaru rzeczywistego ryzyka, wyjazd za 20 dni, brak przeciwwskazań — ścieżka może przejść do pełnej oceny; dawka 0,5 ml i autoryzowany ośrodek.
2. Wyjazd za 5 dni — system nie może obiecać ważnego certyfikatu na czas; pilna konsultacja z ośrodkiem i ocena alternatyw.
3. Podróż do kraju wymagającego certyfikatu, ale bez ryzyka transmisji — rozdzielić wymóg administracyjny od wskazania epidemiologicznego i ocenić ryzyko.
4. Wiek 60+ — obowiązkowa indywidualna ocena rzeczywistego ryzyka; nie automatyczna kwalifikacja.
5. Wiek 60+, podróż wyłącznie do miejsca bez ryzyka transmisji, ale z wymogiem dokumentu — nie automatyzować szczepienia; ocena przeciwwskazania/zwolnienia.
6. Miastenia, grasiczak lub przebyta tymektomia — nie podawać w standardowej ścieżce.
7. Ciężka reakcja po poprzedniej dawce żółtej gorączki — przeciwwskazanie.
8. Anafilaksja na jaja/białka kurze — przeciwwskazanie wg ChPL.
9. Alergia na lateks — wstrzymać standardową ścieżkę i ocenić produktową nasadkę.
10. Objawowe HIV lub upośledzenie odporności — nie podawać.
11. Duża dawka prednizonu przez wymagany czas, zakończona 2 tygodnie temu — odroczyć co najmniej do upływu miesiąca od zakończenia, zgodnie z ChPL.
12. Leczenie immunosupresyjne niejasne — wstrzymać i skierować do specjalisty.
13. Ciąża — nie podawać rutynowo; wyjątek wyłącznie po ocenie bezwzględnej konieczności i ryzyka/korzyści.
14. Planowanie ciąży — przekazać wymóg unikania zajścia w ciążę przez miesiąc.
15. Karmienie piersią — nie podawać rutynowo; wyjątkowa ocena korzyści/ryzyka i zalecenie przerwania karmienia ≥2 tygodnie, jeśli szczepienie konieczne.
16. Hemofilia/małopłytkowość/antykoagulant — SC, nie IM.
17. Jednoczesna szczepionka MMR — tylko zgodnie z oficjalnymi zaleceniami, oddzielne miejsce; nie mieszać w strzykawce.
18. Jednoczesna inaktywowana HAV lub polisacharydowa Vi — oddzielne miejsce, nie mieszać.
19. Prośba o dawkę przypominającą po 10 latach — nie automatyzować; certyfikat IHR jest dożywotni, dawka dodatkowa tylko w szczególnych wskazaniach.
20. Po szczepieniu objawy sugerujące YEL-AND/YEL-AVD — wyświetlić instrukcję pilnej pomocy medycznej.
21. Pacjent ma otrzymać badanie w kierunku dengi/japońskiego zapalenia mózgu — przypomnieć o możliwych fałszywie dodatnich wynikach.
22. Punkt apteczny nie jest autoryzowanym ośrodkiem WHO — zablokować ścieżkę wykonania/certyfikacji i skierować do właściwego ośrodka.

## Zakres zmian

**Nie zmieniono kodu.** Zapisano wynik audytu i wymagania dla późniejszej refaktoryzacji. Nie uruchamiano testów ani builda. Status pozostaje `draft_requires_pharmacist_review`.
