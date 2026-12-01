# Audyt kliniczny Tdap — Adacel i Boostrix
Data: 2026-12-01  
Repozytorium: `PawelBelczyk/APS`, gałąź `main`  
Zakres: `src/data/qualification/algorithms/pertussis.ts`; porównanie PSO 2027 oraz polskich ChPL Adacel i Boostrix.  
Status: audyt dokumentacyjny; nie stanowi zatwierdzenia klinicznego ani zgody na użycie aplikacji przy kwalifikacji pacjentów.

## Decyzja

**NIE ZATWIERDZAĆ obecnego algorytmu Tdap.** Rdzeń przesiewu jest sensowny: rozdziela ciążę, historię szczepienia podstawowego, dawkę przypominającą, encefalopatię, GBS i ryzyko krwawienia. Nie uwzględnia jednak kilku różnic między Adacel i Boostrix, a część pytań i reguł wspólnych nie jest wystarczająco produktowa.

## Źródła pierwotne

- PSO 2027, Dziennik Urzędowy Ministra Zdrowia, poz. 77: https://www.gov.pl/attachment/1ec378a8-e24d-4b17-a3a3-d9f2bba01d60
  - II.B: dorośli — pojedyncza dawka Tdap lub Tdap-IPV co 10 lat, w szczególności personel medyczny, osoby z otoczenia niemowląt i kobiety w ciąży.
  - II.C: w każdej ciąży jedna dawka po ukończeniu 27. tygodnia do 36. tygodnia; przy zagrożeniu porodem przedwczesnym — po ukończeniu 20. tygodnia.
  - II.C: odstęp co najmniej 2 tygodni między Tdap i szczepieniem RSV; indywidualnie możliwe jednoczasowe podanie po decyzji lekarza, w różne miejsca.
  - II.D: personel medyczny — dawka przypominająca co 10 lat.
- Adacel, polska ChPL w RPL: https://rejestrymedyczne.ezdrowie.gov.pl/api/rpl/medicinal-products/36891/characteristic
- Boostrix, polska ChPL w RPL: https://rejestrymedyczne.ezdrowie.gov.pl/api/rpl/medicinal-products/21134/characteristic
- NIZP PZH, szczepienia w ciąży: https://szczepienia.pzh.gov.pl/dla-lekarzy/szczepienia-w-ciazy/rodzaje-szczepionek-zalecanych-w-ciazy/

## Porównanie istotnych punktów ChPL

| Obszar | Adacel | Boostrix |
|---|---|---|
| Wskazanie | Dawka przypominająca od 4 lat po szczepieniu podstawowym; bierna ochrona niemowlęcia po szczepieniu matki w ciąży | Dawka przypominająca od 4 lat; bierna ochrona niemowlęcia po szczepieniu matki w ciąży |
| Dawka | 0,5 ml jednorazowo | 0,5 ml jednorazowo |
| Powtarzanie | ChPL dopuszcza powtarzanie w odstępach 5–10 lat; PSO 2027 zaleca dorosłym co 10 lat | Zwykle co 10 lat zgodnie z oficjalnymi zaleceniami |
| Niepełna/nieznana historia | Może być użyty jako dawka Tdap w cyklu; następnie dT po miesiącu i po 6 miesiącach od pierwszej dawki, według oficjalnych zaleceń | Może być częścią cyklu; dwie dodatkowe dawki preparatu z antygenami błonicy i tężca po 1 i 6 miesiącach |
| Droga | Domyślnie IM; w szczególnych przypadkach można rozważyć głębokie SC przy ryzyku krwawienia | Głębokie IM; przy trombocytopenii/zaburzeniach krzepnięcia SC może być zastosowane, jeśli zgodne z oficjalnymi zaleceniami |
| GBS po toksoidzie tężcowym | Wyraźny zapis: decyzja po ocenie korzyści i ryzyka, jeśli GBS w ciągu 6 tygodni | W aktualnie przejrzanym tekście ChPL nie znaleziono analogicznego, szczególnego zapisu w punkcie 4.4 |
| Dodatkowe przeciwwskazania/ostrzeżenia | Nadwrażliwość m.in. na formaldehyd/glutaraldehyd; ciężkie działania niepożądane w ciągu 48 h po podobnych składnikach wymagają ostrożnego rozważenia; nasadka niektórych ampułko-strzykawek może zawierać pochodną lateksu | Nadwrażliwość na formaldehyd; dodatkowo przeciwwskazanie przy przejściowej trombocytopenii lub powikłaniach neurologicznych po wcześniejszym szczepieniu przeciw błonicy i/lub tężcowi |
| Koadministracja | W badaniach: grypa inaktywowana, WZW B, IPV/OPV, HPV, MenACWY; różne kończyny. Dla innych kombinacji brak badań swoistych | Wprost wymieniono HPV, MenACWY, inaktywowaną bezadiuwantową grypę sezonową i nieżywą szczepionkę przeciw półpaścowi; dla innych kombinacji brak badań swoistych, podawać w różne miejsca |

## Niezgodności i luki w kodzie

### 1. Krytyczne — reguła krwawienia nie rozróżnia produktu i drogi podania
Pytanie wspólne `bleeding-risk` oraz reguła `pertussis-bleeding-risk` opisują wyłącznie podanie domięśniowe. Tymczasem obie ChPL dopuszczają rozważenie drogi podskórnej w szczególnych okolicznościach krwotocznych, z różnymi warunkami:
- Adacel: głęboko podskórnie można rozważyć wyjątkowo, z uwzględnieniem ryzyka nasilonych reakcji miejscowych.
- Boostrix: podskórnie, jeżeli jest to zgodne z oficjalnymi zaleceniami; po wkłuciu ucisk co najmniej 2 minuty bez rozcierania.
Nie wolno uogólniać SC jako rutynowej alternatywy. Algorytm musi rozróżniać produkt, decyzję/zalecenia i procedurę punktu. Samo ryzyko krwawienia nie powinno być automatycznym przeciwwskazaniem.

### 2. Wysokie — pominięte przeciwwskazanie swoiste dla Boostrix
ChPL Boostrix wymienia przejściową trombocytopenię lub powikłania neurologiczne po wcześniejszych szczepieniach przeciw błonicy i/lub tężcowi jako przeciwwskazanie. Obecne pytania obejmują encefalopatię po składniku krztuścowym, GBS i postępującą chorobę neurologiczną, ale nie zbierają tych konkretnych zdarzeń po szczepionce D/T. Trzeba dodać pytanie produktowe dla Boostrix i nie przenosić automatycznie tej reguły na Adacel.

### 3. Wysokie — pominięte ostrzeżenia swoiste dla Adacel
ChPL Adacel wymaga ostrożnego rozważenia decyzji po poważnych/ciężkich działaniach niepożądanych w ciągu 48 godzin po poprzedniej szczepionce o podobnych składnikach. Wskazuje też na możliwe śladowe pozostałości formaldehydu i glutaraldehydu; dla wybranych nasadek ampułko-strzykawek podaje pochodną naturalnej gumy lateksowej. Obecny algorytm ma ogólną kontrolę nadwrażliwości, ale nie mapuje tych szczegółów do konkretnego produktu i prezentacji.

### 4. Wysokie — brak sprawdzenia odstępu Tdap–RSV w ciąży
PSO 2027 zaleca co najmniej 2 tygodnie odstępu pomiędzy szczepieniem Tdap a RSV. Jednoczesne podanie jest dopuszczone w indywidualnych przypadkach po decyzji lekarza i w różne miejsca. Algorytm pyta o ciążę i tydzień, ale nie pyta o datę szczepienia RSV ani o planowaną koadministrację. Dodać kontrolę daty/planowanej dawki RSV i ścieżkę decyzji lekarskiej; nie blokować bezwarunkowo wyjątku dopuszczonego przez PSO.

### 5. Wysokie — uproszczona obsługa historii szczepień
Pytanie o co najmniej 3 dawki składnika krztuścowego nie wystarcza do ustalenia kompletności szczepienia przeciw błonicy i tężcowi. ChPL obu produktów dopuszczają zastosowanie w nieznanej/niepełnej historii i opisują kolejne dawki dT po pierwszej dawce Tdap. Algorytm kieruje takie osoby do medical_review, co jest bezpiecznym zatrzymaniem, ale nie przedstawia prawidłowej, produktowej ścieżki uzupełnienia. Trzeba zbierać oddzielnie liczbę i daty dawek D/T/pertussis oraz udokumentowanie historii; schemat uzupełniający powinien być wyliczany wyłącznie według właściwego produktu i PSO.

### 6. Średnie — kontakt z niemowlęciem i zawód medyczny nie wpływają na wynik
Pytania o kontakt z niemowlęciem i pracę w ochronie zdrowia są wyłącznie opisowe; żaden wynik nie wykorzystuje tych odpowiedzi. PSO 2027 wymienia te grupy jako szczególnie istotne epidemiologicznie, ale sam czynnik nie powinien zastępować sprawdzenia odstępu od ostatniej dawki. UI powinien pokazać je jako wskazanie/priorytet, a nie pozorną regułę decyzyjną.

### 7. Średnie — brak szczegółowego sprawdzenia koadministracji
Oba produkty mają różne dane w punkcie 4.5. Adacel wymienia m.in. WZW B i IPV/OPV, a Boostrix wymienia m.in. szczepionkę przeciw półpaścowi; nie należy kopiować listy jednego produktu do drugiego. Dodać produktowo zależną informację o koadministracji i różnym miejscu podania. Dla RSV w ciąży nadrzędne są dodatkowo zasady PSO 2027.

### 8. Średnie — ciąża poprawnie kierowana poza aptekę, ale wymaga aktualizacji i precyzji
Kierowanie ciężarnych do POZ jest zgodne z polską ścieżką organizacyjną. Zakres PSO 2027 to ukończony 27. tydzień do 36. tygodnia; przy zagrożeniu porodem przedwczesnym można szczepić po ukończeniu 20. tygodnia. Obecny opis jest bliski temu zakresowi. Zachować rozróżnienie: ciąża nie jest przeciwwskazaniem produktowym; w aplikacji aptecznej jest to skierowanie do właściwej ścieżki POZ, a nie odmowa szczepienia.

### 9. Średnie — brak pełnego zapisu identyfikowalności
Obie ChPL wskazują konieczność czytelnego zapisania nazwy i numeru serii. Algorytm sprawdza serię przed podaniem, ale warto dodać do wymaganego podsumowania zapis: nazwa produktu, numer serii, data podania oraz identyfikacja osoby wykonującej świadczenie zgodnie z obowiązującymi procedurami.

### 10. Wymaga rozdzielenia — Tdap a Tdap-IPV
Algorytm obejmuje Adacel i Boostrix, ale nie jest algorytmem dla Adacel Polio/Boostrix Polio. Wspólny tekst przypomina o niezamienności, co jest prawidłowe; nie należy jednak prezentować go jako kompletnej walidacji preparatów Tdap-IPV. Wymagają osobnego audytu ich własnych ChPL i wskazań.

## Testy wymagane przed poprawą statusu

1. Dorosły z pełnym cyklem i ostatnią dawką <10 lat — brak automatycznej kwalifikacji do boostera.
2. Dorosły z pełnym cyklem i ostatnią dawką ≥10 lat — przejście do pełnej oceny, nie automatyczna zgoda na podanie.
3. Nieznana/niepełna historia — zatrzymanie i zebranie dat/produktów; osobne testy schematu uzupełniającego Adacel i Boostrix.
4. Encefalopatia w ciągu 7 dni po szczepionce z komponentem krztuścowym — przeciwwskazanie.
5. Boostrix: przebyta przejściowa trombocytopenia lub powikłanie neurologiczne po szczepionce D/T — blokada zgodna z ChPL.
6. Adacel: ciężkie działanie niepożądane w ciągu 48 h po podobnej szczepionce — ostrożna ocena, bez automatycznego zakazu.
7. GBS do 6 tygodni po toksoidzie tężcowym — osobny wynik dla Adacel; nie przypisywać automatycznie takiego samego zapisu do Boostrix.
8. Ryzyko krwawienia — osobne przypadki Adacel i Boostrix; IM jako standard, SC tylko w warunkach dopuszczonych przez daną ChPL i procedurę.
9. Ciąża: 20–26+6 tyg. bez zagrożenia porodem przedwczesnym — ponowny termin, nie przeciwwskazanie.
10. Ciąża: po ukończeniu 20. tygodnia i zagrożenie porodem przedwczesnym — skierowanie do decyzji lekarza/POZ.
11. Ciąża: 27.–36. tydzień — skierowanie do POZ; każda kolejna ciąża to nowa dawka zgodnie z PSO.
12. Tdap i RSV: odstęp ≥2 tygodni; jednoczasowe podanie tylko jako wyjątek po decyzji lekarza i w różne miejsca.
13. Koadministracja: różne zestawy szczepionek dla Adacel i Boostrix.
14. Kontakt z niemowlęciem/personel medyczny — wskazanie nie omija reguł odstępu i historii.
15. Ostra ciężka choroba gorączkowa — odroczenie; łagodna infekcja bez gorączki nie jest automatycznym przeciwwskazaniem.

## Zakres zmian

**Nie zmieniono kodu algorytmu.** Zapisano wynik audytu i wymagania poprawek. Nie uruchamiano testów ani builda — ten commit dokumentacyjny nie jest zmianą kodu. Status pozostaje `draft_requires_pharmacist_review`.
