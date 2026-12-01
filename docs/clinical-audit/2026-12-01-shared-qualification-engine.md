# Audyt wspólnej warstwy bezpieczeństwa kwalifikacji
Data: 2026-12-01  
Repozytorium: `PawelBelczyk/APS`, gałąź `main`  
Zakres: `src/data/qualification/shared.ts`, typy pytań/reguł oraz sposób użycia wspólnych pytań i reguł w algorytmach Priorix, grypy i Shingrix.  
Status: audyt dokumentacyjny; nie stanowi zatwierdzenia klinicznego ani zgody na użycie aplikacji przy kwalifikacji pacjentów.

## Decyzja

**NIE ZATWIERDZAĆ wspólnej warstwy jako uniwersalnego zestawu reguł dla wszystkich szczepionek.** Kierunek jest dobry: oddziela pytania wspólne od produktowych i deklaruje, że ChPL konkretnego preparatu ma pierwszeństwo. Jednak obecne pytanie o ostrą chorobę jest zbyt szerokie, a wspólne pytania o krwawienie i wcześniejsze dawki nie mają wspólnych reguł rozstrzygających. Warstwa żywych szczepionek ma pytanie o ostatnią szczepionkę żywą, ale brak odpowiadającej mu reguły wspólnej; pytanie o produkty krwiopochodne prowadzi tylko do ogólnego zatrzymania, bez danych potrzebnych do wyliczenia odstępu.

## Źródła i ograniczenia

- CDC, Contraindications and Precautions: https://www.cdc.gov/vaccines/hcp/imz-best-practices/contraindications-precautions.html — źródło pomocnicze do rozróżnienia przeciwwskazań i środków ostrożności; nie zastępuje polskiej ChPL ani PSO.
- CDC Pink Book, Chapter 2: https://www.cdc.gov/pinkbook/hcp/table-of-contents/chapter-2-general-best-practice-guidance.html — ogólne zasady przesiewu, ostrej choroby i szczepionek żywych.
- Każda konkretna decyzja nadal wymaga aktualnej polskiej ChPL i PSO danego produktu. Nie wolno przenosić tabel CDC/ACIP automatycznie do polskiej aplikacji.

## Ustalenia

### 1. Wysokie — pytanie o ostrą chorobę powoduje nadmierne odraczanie

Obecne pytanie `acute-severe-illness` brzmi: „Czy występuje obecnie ostra choroba z gorączką lub istotnym pogorszeniem stanu ogólnego?”. Odpowiedź „tak” automatycznie uruchamia `defer_and_reassess`.

Problem: samo występowanie gorączki nie określa ciężkości choroby. Łagodna infekcja, także z niewielką gorączką, nie jest automatycznie przeciwwskazaniem ani środkiem ostrożności dla wszystkich szczepionek. Ogólne wytyczne rozróżniają łagodną chorobę od umiarkowanej/ciężkiej ostrej choroby, z gorączką lub bez. Obecny zapis może blokować szczepienia niepotrzebnie.

**Wymagana zmiana:** rozdzielić pytanie na:
- czy występuje ostra choroba umiarkowana/ciężka lub istotne pogorszenie stanu ogólnego;
- czy występuje łagodna infekcja / niewielka gorączka.
Pierwsza odpowiedź może prowadzić do odroczenia; druga nie powinna automatycznie blokować szczepienia. Ostateczne rozstrzygnięcie ma uwzględniać ChPL konkretnego produktu i ocenę osoby kwalifikującej.

### 2. Wysokie — `liveVaccineSafetyQuestions` zawiera pytanie bez wspólnej reguły

Pytanie `recent-live-vaccine` zbiera informację o ostatniej szczepionce żywej, ale `liveVaccineSafetyRules` nie zawiera reguły dla tej odpowiedzi. W Priorix algorytm dodaje własną regułę, co potwierdza, że logika została pozostawiona pojedynczym produktom. Ryzyko: kolejna żywa szczepionka może importować pytanie i zapomnieć o własnej regule.

**Wymagana zmiana:** albo dodać wspólną regułę bezpiecznego zatrzymania `verify_eligibility` dla odpowiedzi „tak” (z nazwą, datą, drogą i typem poprzedniej szczepionki), albo wymusić test/kontrakt, że każdy algorytm importujący to pytanie musi dostarczyć regułę produktową. Nie kodować sztywnego odstępu 4 tygodni jako uniwersalnej reguły bez uwzględnienia rodzaju szczepionki, drogi podania i ChPL.

### 3. Wysokie — pytanie o krew/immunoglobuliny nie zbiera danych do oceny

Pytanie `blood-products` pyta tylko, czy „w ostatnim czasie” podano krew, preparaty krwi lub immunoglobuliny. Wspólna reguła kieruje do `medical_review`, co jest bezpiecznym zatrzymaniem, ale nie zbiera rodzaju produktu, daty, dawki ani drogi. Dla niektórych żywych szczepionek odstęp zależy od konkretnego preparatu przeciwciał i jego dawki; nie można go wyliczyć z samej odpowiedzi tak/nie.

**Wymagana zmiana:** po odpowiedzi „tak” wymagać co najmniej nazwy preparatu, daty, dawki/objętości i wskazania; decyzję o odstępie obliczać z tabeli produktowej/źródła, nie z jednej reguły globalnej. Zachować `medical_review` do czasu weryfikacji.

### 4. Wysokie — alergia potwierdzona dokumentacją, ale pytanie może być zbyt restrykcyjne

Pytanie `severe-allergy-to-product` ma `evidenceRequirement: documented`. To dobre zabezpieczenie przed automatycznym prefillem niepotwierdzonego wywiadu, ale nie może oznaczać, że zgłoszona przez pacjenta ciężka reakcja bez dokumentacji nie zostanie odnotowana lub nie zatrzyma procesu. Wspólna reguła przy odpowiedzi „tak” ma wynik `medical_review`, mimo że wyjaśnienie mówi jednoznacznie, by nie podawać preparatu, którego dotyczy potwierdzona nadwrażliwość.

**Wymagana zmiana:** rozdzielić źródło informacji od decyzji:
- zgłoszona ciężka reakcja — zatrzymaj podanie do czasu wyjaśnienia, nawet bez dokumentacji;
- potwierdzona nadwrażliwość na składnik/produkt — nie podawaj tego konkretnego produktu;
- dobór alternatywnego preparatu — osobna ocena składu i konsultacja.
Wynik UI powinien jednoznacznie mówić „nie podawaj tego preparatu”, a nie pozostawiać tego wyłącznie w długim opisie wyniku `medical_review`.

### 5. Średnie — niejasna alergia i ciężka alergia dublują się

`severe-allergy-to-product` oraz `uncertain-allergy-history` częściowo się pokrywają. Nie jest jasne, co użytkownik ma wybrać, gdy pacjent pamięta ciężką reakcję, ale nie zna produktu ani składnika. Może to prowadzić do sprzecznych odpowiedzi i wielokrotnego pytania o to samo.

**Wymagana zmiana:** jedna sekwencja wywiadu: czy wystąpiła reakcja; jeśli tak — objawy, czas, leczenie, preparat/produkt, znany składnik i dokumentacja. Dopiero na podstawie tych danych rozróżniać potwierdzoną anafilaksję, inną ciężką reakcję i historię niejasną.

### 6. Średnie — wspólne pytanie o ryzyko krwawienia nie ma wspólnej reguły

`bleeding-risk` obejmuje małopłytkowość, zaburzenia krzepnięcia i leki przeciwkrzepliwe. To różne sytuacje, o różnym znaczeniu zależnie od drogi podania i produktu. Wspólna warstwa nie zawiera reguły, a algorytmy muszą implementować własne postępowanie. To może być poprawny wybór architektoniczny, ale brak jawnego kontraktu oznacza ryzyko pominięcia reguły przez kolejny algorytm.

**Wymagana zmiana:** rozdzielić rozpoznanie małopłytkowości, skazę krwotoczną i leczenie przeciwkrzepliwe; wymagać, aby każdy produkt z drogą IM/SC miał testowalną regułę drogi i środków ostrożności. Nie tworzyć uniwersalnego zakazu szczepienia.

### 7. Średnie — `previous-dose` jest w praktyce wyłączane z części algorytmów

Wspólne pytanie `previous-dose` jest filtrowane w części algorytmów, np. Priorix i grypie, a inne algorytmy tworzą własne pytania historii dawek. To uzasadnione, ponieważ schematy są produktowo różne, ale nazwa „commonQuestions” może sugerować, że pytanie zawsze jest obowiązkowe.

**Wymagana zmiana:** zmienić architekturę/nazewnictwo na wspólne pytania bezpieczeństwa plus osobne moduły historii dawek. Każdy algorytm musi deklarować, czy ma własną historię dawek, czy używa wspólnego pytania. Dodać test kontraktowy, że pytanie o historię dawek jest obecne dokładnie raz w ścieżce.

### 8. Średnie — wynik ogólny może kolidować z regułą produktową

Wspólna reguła dla ciąży przy żywych szczepionkach zwraca `medical_review`, podczas gdy Priorix ma regułę produktową zwracającą `do_not_vaccinate`. Jeśli silnik wybiera pierwszą pasującą regułę, wynik może zależeć od kolejności tablicy. Bez testu kolejności i jawnej priorytetyzacji reguł nie można uznać zachowania za bezpieczne.

**Wymagana zmiana:** sprawdzić silnik reguł i zdefiniować deterministyczną agregację: twarde przeciwwskazanie produktowe nie może zostać nadpisane ogólnym `medical_review`; ostrzeżenia/środki ostrożności i weryfikacja nie mogą osłabiać blokady. Dodać testy kolejności niezależne od kolejności deklaracji reguł.

### 9. Średnie — brak jawnej reguły dla odpowiedzi „unknown”

Typ `ScreeningAnswer` zawiera `unknown`, ale wspólne reguły zwykle reagują wyłącznie na `yes`. Z samego `shared.ts` nie wynika, czy nieznana odpowiedź jest blokująca, wymaga weryfikacji, czy jest traktowana jak „no”. To musi zostać sprawdzone w silniku wykonawczym i UI; bez tego nie da się potwierdzić bezpieczeństwa zachowania.

**Wymagana zmiana:** jawna polityka nieznanych odpowiedzi dla każdego pytania bezpieczeństwa: brak automatycznego traktowania `unknown` jak `no`; przy pytaniu krytycznym wynik co najmniej `verify_eligibility` lub `medical_review` przed podaniem.

## Minimalny kontrakt i testy wymagane

1. Łagodna infekcja bez istotnego pogorszenia — wspólna reguła nie blokuje automatycznie szczepienia.
2. Umiarkowana/ciężka ostra choroba z gorączką lub bez — odroczenie i ponowna ocena.
3. Zgłoszona ciężka reakcja alergiczna bez dokumentacji — zatrzymanie do wyjaśnienia.
4. Potwierdzona anafilaksja po tym samym produkcie/składniku — brak podania tego produktu.
5. Alergia niejasna — jedno spójne drzewo pytań bez dublowania.
6. Żywa szczepionka podana tego samego dnia — weryfikacja zgodności i miejsc podania.
7. Żywa szczepionka podana w innym dniu — weryfikacja typu, drogi i daty; brak globalnego automatycznego odstępu.
8. Immunoglobulina/preparat krwi — wymagane dane produktu i daty; nieznane dane nie są traktowane jak brak ekspozycji.
9. Ryzyko krwawienia — osobne scenariusze małopłytkowości, skazy i antykoagulantu.
10. Ciąża przy Priorix — produktowe `do_not_vaccinate` zachowane niezależnie od kolejności reguł.
11. `unknown` dla każdego pytania krytycznego — nie może być interpretowane jako `no`.
12. Każdy algorytm importujący pytanie wspólne ma odpowiednią regułę lub jawne wyłączenie i test kontraktowy.
13. Kolejność reguł w tablicy nie zmienia końcowego wyniku kwalifikacji.

## Zakres zmian

**Nie zmieniono kodu.** Ten raport dokumentuje ryzyka i kontrakt wymagany przed refaktoryzacją. Nie uruchamiano testów ani builda. Status pozostaje `draft_requires_pharmacist_review`.
