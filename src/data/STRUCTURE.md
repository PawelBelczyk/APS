# Struktura danych Vaccination Quest

## Algorytmy kwalifikacji

- `qualificationAlgorithms.ts` — publiczny rejestr oraz osobne rejestry ścieżek rutynowych i poekspozycyjnych.
- `qualification/types.ts` — typy odpowiedzi, pytań, reguł, typu szczepionki, produktu i ścieżki klinicznej.
- `qualification/shared.ts` — pytania i reguły o rzeczywiście wspólnym znaczeniu, w tym wspólna warstwa bezpieczeństwa szczepionek żywych.
- `qualification/algorithms/` — odrębny algorytm dla każdego produktu lub wspólnego schematu. Każdy algorytm deklaruje `pathway`, `vaccineType` i `productId`; różne ChPL lub schematy wymagają jawnego rozróżnienia produktu.
- Każda reguła zawiera opis źródła, a algorytm przechowuje listę źródeł z adresami URL.

## Przypadki pacjentów

- `patients.ts` — publiczny rejestr pacjentów.
- `cases/shared.ts` — typy i fabryka wspólnych pytań dla przypadków.
- `cases/` — przypadki pogrupowane tematycznie, m.in. `pertussis.ts` dla Tdap oraz `tetanus-post-exposure.ts` dla odrębnego kwestionariusza urazowego. Przypadek wskazuje algorytm przez jawne `qualificationAlgorithmId`.

## Zasady rozwoju

1. Nie łącz produktów o różnych ChPL lub schematach tylko dlatego, że chronią przed tą samą chorobą.
2. Wspólną warstwę bezpieczeństwa stosuj tylko tam, gdzie znaczenie kliniczne jest wspólne; reguły produktowe pozostają w module produktu.
3. Szczepienia rutynowe i profilaktykę poekspozycyjną prowadź osobnymi ścieżkami. PEP tężca po zranieniu wymaga oceny rany i historii szczepień; nie jest rutynowym świadczeniem punktu szczepień w aptece.
4. Każdy algorytm powinien mieć przypadki typowe i graniczne.
5. Każda reguła musi mieć uzasadnienie źródłowe; testy sprawdzają kompletność źródeł, spójność pytań i routing.

Algorytmy są materiałem edukacyjnym i nie zastępują pełnej kwalifikacji, aktualnej ChPL ani obowiązujących uprawnień.
