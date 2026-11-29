# Struktura danych Vaccination Quest

## Algorytmy kwalifikacji

- `qualificationAlgorithms.ts` — publiczny rejestr oraz osobne rejestry ścieżek rutynowych i poekspozycyjnych.
- `qualification/types.ts` — wewnętrzne typy odpowiedzi, pytań, reguł, typu szczepionki, produktu i ścieżki klinicznej.
- `qualification/interviewOptions.ts` — mapuje techniczne wartości silnika na kontekstowe sformułowania widoczne dla farmaceuty; dobór opisu zależy od treści pytania (np. ciąża, historia dawek, alergia, dokumentacja, rana).
- `qualification/shared.ts` — pytania i reguły o rzeczywiście wspólnym znaczeniu, w tym wspólna warstwa bezpieczeństwa szczepionek żywych.
- `qualification/algorithms/` — odrębny algorytm dla każdego produktu lub wspólnego schematu. Każdy algorytm deklaruje `pathway`, `vaccineType` i `productId`; różne ChPL lub schematy wymagają jawnego rozróżnienia produktu.
- Każda reguła zawiera opis źródła, a algorytm przechowuje listę źródeł z adresami URL.

## Przypadki pacjentów

- `patients.ts` — publiczny rejestr pacjentów.
- `cases/shared.ts` — typy i fabryka wspólnych pytań dla przypadków.
- `cases/` — przypadki pogrupowane tematycznie, m.in. `pertussis.ts` dla Tdap oraz `tetanus-post-exposure.ts` dla odrębnego kwestionariusza urazowego. Przypadek wskazuje algorytm przez jawne `qualificationAlgorithmId` i przechowuje `patientResponses`: wypowiedź pacjenta oraz oczekiwaną interpretację `yes` / `no` / `unknown` dla pytania algorytmu.

## Mechanizm rozmowy i spójność decyzji

- `QualificationInterview.tsx` prowadzi rozmowę według kategorii pytań; kategorie pokazują wyłącznie pytania aktualnie widoczne w ścieżce algorytmu.
- Farmaceuta nie widzi technicznych etykiet `yes` / `no` / `unknown`. `getInterviewAnswerOptions()` prezentuje odpowiedzi w języku konkretnego pytania, z krótkim objaśnieniem; wartości wewnętrzne pozostają bez zmian, więc nie trzeba przepisywać reguł algorytmów.
- Przy pierwszym otwarciu pytania żadna odpowiedź nie jest zaznaczona automatycznie — farmaceuta musi samodzielnie zinterpretować wypowiedź pacjenta. Przy ponownym otwarciu wyświetla się zapisany wybór.
- Odpowiedź można ponownie otworzyć i skorygować także po zakończeniu wywiadu; zmiana odpowiedzi nadrzędnej usuwa odpowiedzi potomne i ich wpisy z historii.
- `getDependentQuestionIds()` zwraca zależne pytania do wyczyszczenia, a `getVisibleAlgorithmQuestions()` ponownie wylicza aktywną ścieżkę.
- `evaluateAlgorithm()` ocenia aktualnie zapisane odpowiedzi. `unknown` nie jest traktowane jak `no`; nierozstrzygnięte wymagane informacje prowadzą do weryfikacji.
- `caseDecision.ts` mapuje cel scenariusza na oczekiwane działanie. Testy porównują bazowe odpowiedzi pacjenta z wynikiem algorytmu, dopuszczając, że np. `medical_review` może oznaczać konsultację albo pilne skierowanie.
- Nowe scenariusze powinny deklarować odpowiedzi jawnie, per pacjent i pytanie. Nie rozszerzaj heurystycznych parserów tekstu bez testów semantycznych.

## Zasady rozwoju

1. Nie łącz produktów o różnych ChPL lub schematach tylko dlatego, że chronią przed tą samą chorobą.
2. Wspólną warstwę bezpieczeństwa stosuj tylko tam, gdzie znaczenie kliniczne jest wspólne; reguły produktowe pozostają w module produktu.
3. Szczepienia rutynowe i profilaktykę poekspozycyjną prowadź osobnymi ścieżkami. PEP tężca po zranieniu wymaga oceny rany i historii szczepień; nie jest rutynowym świadczeniem punktu szczepień w aptece.
4. Każdy algorytm powinien mieć przypadki typowe i graniczne.
5. Każda reguła musi mieć uzasadnienie źródłowe; testy sprawdzają kompletność źródeł, spójność pytań i routing.

Algorytmy są materiałem edukacyjnym i nie zastępują pełnej kwalifikacji, aktualnej ChPL ani obowiązujących uprawnień.
