# Struktura danych Vaccination Quest

## Algorytmy kwalifikacji

- `qualificationAlgorithms.ts` — publiczny rejestr algorytmów używany przez aplikację.
- `qualification/types.ts` — wspólne typy odpowiedzi, pytań, reguł i wyników.
- `qualification/shared.ts` — wspólne pytania i reguły bezpieczeństwa.
- `qualification/algorithms/` — osobny moduł dla każdego obszaru szczepień:
  - `shingles.ts`
  - `live-vaccines.ts`
  - `hpv.ts`
  - `rsv.ts`
  - `pneumococci.ts`
  - `kzm.ts`

## Przypadki pacjentów

- `patients.ts` — publiczny rejestr pacjentów; zachowuje kolejność według identyfikatora.
- `cases/shared.ts` — typy i fabryka wspólnych pytań dla przypadków.
- `cases/` — przypadki pogrupowane tematycznie:
  - `respiratory.ts` — grypa, COVID-19 i RSV
  - `pneumococci.ts`
  - `kzm.ts`
  - `shingles.ts`
  - `hpv.ts`
  - `live-vaccines.ts`
  - `other.ts` — szczepienia, które nie mają jeszcze własnej grupy

## Zasada rozwoju

Nowy algorytm dodawaj jako osobny plik w `qualification/algorithms/`, a nowe przypadki pacjentów w odpowiednim pliku `cases/`. Następnie dopisz moduł do właściwego rejestru. Wspólne reguły umieszczaj w `qualification/shared.ts` tylko wtedy, gdy rzeczywiście mają takie samo znaczenie dla różnych szczepionek.

Algorytmy są materiałem edukacyjnym i nie zastępują pełnej kwalifikacji, aktualnej ChPL ani obowiązujących uprawnień.
