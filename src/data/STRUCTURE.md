# Struktura danych APS

## Algorytmy kwalifikacji

- `qualificationAlgorithms.ts` — publiczny rejestr oraz osobne rejestry ścieżek rutynowych i poekspozycyjnych.
- `qualification/types.ts` — typy pytań, odpowiedzi, reguł, wyników, produktów i ścieżek klinicznych.
- `qualification/interviewOptions.ts` — mapuje techniczne wartości silnika na kontekstowe sformułowania widoczne dla farmaceuty.
- `qualification/shared.ts` — pytania i reguły o rzeczywiście wspólnym znaczeniu.
- `qualification/algorithms/` — odrębne algorytmy dla produktów lub wspólnych schematów. Różne ChPL i schematy wymagają jawnego rozróżnienia produktu.
- `evaluateAlgorithm()` ocenia bieżące odpowiedzi, a `getVisibleAlgorithmQuestions()` wylicza aktywną ścieżkę pytań. Odpowiedź `unknown` nie jest utożsamiana z `no`.

## Profil pacjenta i źródła informacji

- `cases/patientFacts.ts` — ustrukturyzowany profil: wiek, choroby/czynniki ryzyka, alergie, leki, ciąża, aktualna choroba, historia szczepień oraz odpowiedzi zapisane w rozmowie.
- Każdy fakt zachowuje status i źródło. Rozróżniamy dane udokumentowane (`documented`) od deklaracji pacjenta (`patient_reported`) i informacji nieustalonych (`unknown`).
- `PatientInterviewFact` przechowuje identyfikator pytania, odpowiedź silnika, dosłowną wypowiedź pacjenta i źródło. Dzięki temu odpowiedź z rozmowy może wrócić do silnika po ponownym otwarciu wizyty.
- Brak wpisu nie jest odpowiedzią przeczącą. Niekompletna historia szczepień nie może być automatycznie uznana za brak wcześniejszych dawek.
- `cases/knownPatientAnswers.ts` jest wspólną warstwą mapowania profilu na odpowiedzi algorytmu. Automatycznie uzupełnia wiek, jawnie udokumentowane czynniki ryzyka, rozpoznane rekordy szczepień i wcześniej zapisane odpowiedzi z rozmowy. Mapowania specyficzne dla produktu pozostają jawne.
- Deklaracja wcześniejszego preparatu może uzupełnić nazwę zgłoszonej dawki, ale nie potwierdza dokumentacji ani kompletności historii. Dalsze pytania o dokumentację pozostają aktywne.
- `cases/` — scenariusze pacjentów i przygotowane wypowiedzi używane w symulacji.

## Przebieg rozmowy i aktualizacja silnika

- `QualificationInterview.tsx` prowadzi dialog po jednym pytaniu. Nie pokazuje pełnego formularza ani technicznych wartości `yes/no/unknown`.
- Po zapisaniu odpowiedzi `App.tsx` aktualizuje jednocześnie odpowiedzi silnika i profil pacjenta. Odpowiedź ma źródło `patient_statement`; nie zmienia się automatycznie w informację udokumentowaną.
- Zmiana odpowiedzi nadrzędnej usuwa odpowiedzi potomne także z profilu, żeby nie pozostawić nieaktualnych danych.
- Historia rozmowy jest odtwarzana z profilu pacjenta i może być ponownie otwarta do korekty.
- Historia szczepień pneumokokowych jest zapisywana jako osobny, ustrukturyzowany rekord z preparatem, datą, dokładnością daty i źródłem.
- Wynik oceny oraz oczekiwana decyzja gracza są wyliczane z aktualnego wyniku silnika, a nie wyłącznie z zaprogramowanego celu scenariusza. Dla przypadków bez algorytmu pozostaje mapowanie celu scenariusza.
- Dane profilu są obecnie przechowywane w stanie aplikacji (React state) podczas bieżącej sesji. Nie ma jeszcze trwałego zapisu do localStorage ani backendu.

## Zasady rozwoju i bezpieczeństwa

1. Nie łącz produktów o różnych ChPL lub schematach tylko dlatego, że chronią przed tą samą chorobą.
2. Wspólny mapper rozszerzaj wyłącznie o jawne, przetestowane powiązania między konkretnym faktem a konkretnym pytaniem.
3. Nie wyprowadzaj odpowiedzi `no` z braku wpisu ani z niekompletnej historii.
4. Dla danych pacjenta zachowuj źródło, status potwierdzenia i oryginalną wypowiedź.
5. Zmiana odpowiedzi nadrzędnej musi czyścić nieaktualne odpowiedzi zależne.
6. Szczepienia rutynowe i profilaktykę poekspozycyjną prowadź osobnymi ścieżkami.
7. Każdy algorytm powinien mieć przypadki typowe i graniczne oraz testy spójności pytań, reguł i wyników.

Algorytmy są materiałem edukacyjnym i nie zastępują pełnej kwalifikacji, aktualnej ChPL, dokumentacji ani obowiązujących uprawnień. Status każdego algorytmu pozostaje `draft_requires_pharmacist_review`; testy programistyczne nie stanowią walidacji klinicznej.
