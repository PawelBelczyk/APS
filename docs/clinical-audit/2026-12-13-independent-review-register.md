# Rejestr niezależnego przeglądu algorytmów — 2026-12-13

## Cel i ograniczenia

Ten rejestr śledzi przegląd treści algorytmicznych Akademii APS. Nie jest potwierdzeniem poprawności klinicznej. Wszystkie algorytmy pozostają w kodzie ze statusem `draft_requires_pharmacist_review`; ich obecność, testy automatyczne, data `checkedAt` ani link do źródła nie dowodzą, że reguła jest aktualna lub klinicznie poprawna.

**Stan początkowy:** 25 plików modułów algorytmicznych zidentyfikowanych w `src/data/qualification/algorithms/`. Żaden moduł nie jest w tym rejestrze oznaczony jako niezależnie zatwierdzony. Nie wolno używać algorytmów do kwalifikowania rzeczywistych pacjentów.

## Kryteria przeglądu na poziomie produktu

Każdy produkt i każda postać/wersja muszą być sprawdzone osobno przez farmaceutę-recenzenta, niezależnie od autora implementacji:

1. Tożsamość produktu, postać, moc, droga podania, wskazanie i grupa wieku.
2. Aktualna polska ChPL (lub właściwa dokumentacja EMA/URPL, jeśli polska ChPL nie jest dostępna): punkty 4.1–4.6 oraz 6.1–6.6, zależnie od zastosowania.
3. Schemat dawek, minimalne i maksymalne odstępy, dawki przypominające, przerwane/niekompletne cykle oraz postępowanie po błędnej dawce.
4. Przeciwwskazania, ostrzeżenia, nadwrażliwość na substancję czynną i składniki, reakcje po poprzednich dawkach.
5. Ciąża, laktacja, immunosupresja, choroby współistniejące, leki, preparaty krwi i interakcje — tylko tam, gdzie dotyczą produktu.
6. Koadministracja, odstępy względem innych szczepionek, historia szczepień i sytuacje niejednoznaczne.
7. Warunki przechowywania, przygotowanie, rekonstytucja, droga i miejsce podania — osobno dla każdej postaci.
8. Rozbieżności między ChPL, PSO, rekomendacjami i zasadami świadczenia w aptece. Każda rozbieżność musi być jawnie opisana, bez arbitralnego rozstrzygnięcia przez kod.
9. Testy pozytywne, negatywne, graniczne, brakujące dane i konflikty wieloczynnikowe; testy mają odzwierciedlać dokładnie zatwierdzone źródło.
10. Recenzent, data przeglądu, wersje źródeł, zakres zmian i zatwierdzenie do konkretnego celu edukacyjnego.

## Rejestr modułów

Status wszystkich pozycji: **OCZEKUJE NA PRZEGLĄD PRODUKTOWY I NIEZALEŻNĄ RECENZJĘ**.

| Moduł | Zakres do sprawdzenia | Status |
|---|---|---|
| `additional-vaccines.ts` | WZW A/B, dur brzuszny, Twinrix i preparaty powiązane; rozdzielić produkty i schematy | Oczekuje |
| `avaxim.ts` | Avaxim 160 — produkt, dawki i kontynuacja cyklu | Oczekuje |
| `covid19.ts` | Preparaty COVID-19, sezon/aktualizacja wariantu, dawki i wskazania | Oczekuje |
| `engerix-renal.ts` | Engerix-B 20 — dawkowanie w niewydolności nerek/dializoterapii | Oczekuje |
| `fendrix.ts` | Fendrix — wskazanie i schemat w grupie docelowej | Oczekuje |
| `hepatitis-b-variants.ts` | Warianty produktów WZW B — nie przenosić schematów między produktami | Oczekuje |
| `hpv.ts` | HPV — produkt, wiek, liczba dawek i odstępy | Oczekuje |
| `influenza.ts` | Grypa — sezon, produkt, wiek, skład, dawkowanie i środki ostrożności | Oczekuje |
| `kzm.ts` | KZM — produkt, schemat podstawowy i przypominający | Oczekuje |
| `live-vaccines.ts` | Wspólna warstwa szczepionek żywych; zakres reguł i wyjątki produktowe | Oczekuje |
| `meningococcal.ts` | MenB i MenACWY — osobne produkty, grupy wieku i schematy | Oczekuje |
| `mmr-vaxpro.ts` | M-M-RVAXPRO — produkt i schemat | Oczekuje |
| `pertussis.ts` | Krztusiec/Tdap — produkty, dawki i wskazania | Oczekuje |
| `pneumococci.ts` | PCV/PPSV — produkty, sekwencje i odstępy | Oczekuje |
| `polio.ts` | Polio — produkty i schematy | Oczekuje |
| `rsv.ts` | RSV — produkt, populacja, schemat i sezonowość | Oczekuje |
| `shingles.ts` | Shingrix — wskazania i dwie odrębne prezentacje UE: fiolkowa (rekonstytucja) oraz ampułko-strzykawka (bez rekonstytucji); osobne instrukcje i weryfikacja opakowania | Oczekuje |
| `td.ts` | Błonica/tężec — produkty i schematy | Oczekuje |
| `tdap-ipv.ts` | Tdap-IPV — produkt, wskazania i schemat | Oczekuje |
| `tetana.ts` | Tetana — produkt i zastosowanie | Oczekuje |
| `tetanus-post-exposure.ts` | Tężec po ekspozycji — osobny protokół, nie łączyć z rutynowym szczepieniem | Oczekuje |
| `typhoid-whole-cell.ts` | Dur brzuszny — preparat i schemat | Oczekuje |
| `varicella.ts` | Varicella — produkty i schematy | Oczekuje |
| `varivax.ts` | Varivax — produkt i schemat | Oczekuje |
| `yellow-fever.ts` | Stamaril — wskazania, przeciwwskazania i szczególne grupy | Oczekuje |

## Powiązany audyt źródeł

Wstępna inwentaryzacja źródeł i luk dla wszystkich 25 modułów znajduje się w [module source audit](2026-12-13-module-source-audit.md). Jest to audyt zakresu i dostępności źródeł, nie walidacja kliniczna.

## Powiązana macierz prezentacji

Szczegóły prezentacji i roli ampułko-strzykawek dla szczepionek wymagających rekonstytucji lub gotowych do podania opisano w [macierzy prezentacji i przygotowania](2026-12-13-presentation-preparation-matrix.md). Macierz nie zastępuje ChPL ani niezależnej recenzji.

## Warunki zmiany statusu

Pozycja może zostać oznaczona jako „przejrzana do celów edukacyjnych” dopiero po dołączeniu:
- dokładnej wersji i daty źródła oraz potwierdzenia, że link prowadzi do właściwego produktu;
- mapowania każdej reguły na konkretny fragment źródła;
- wyników testów obejmujących ścieżki dodatnie, ujemne, graniczne i brak danych;
- nazwiska/roli niezależnego recenzenta, daty i zakresu recenzji;
- jawnych ograniczeń i nierozstrzygniętych rozbieżności.

Zatwierdzenie edukacyjne nie oznacza zatwierdzenia klinicznego. Statusu klinicznego nie wolno nadawać w tym rejestrze ani na podstawie samych testów automatycznych. Zmiana ChPL, PSO lub przepisów wymaga ponownego przeglądu zależnych reguł.

## Kolejność pracy

1. Najpierw produkty rutynowe w katalogu szczepień dorosłych realizowanych w aptece.
2. Następnie produkty o złożonych schematach i historii dawek (pneumokoki, WZW B, meningokoki, HPV, KZM).
3. Potem szczepionki żywe i szczególne populacje.
4. Na końcu odrębne ścieżki poekspozycyjne; nie traktować ich jako zwykłego modułu rutynowego.

Do czasu zakończenia przeglądu aplikacja pozostaje narzędziem edukacyjnym z syntetycznymi przypadkami. Nie wprowadzać do niej danych rzeczywistych pacjentów.
