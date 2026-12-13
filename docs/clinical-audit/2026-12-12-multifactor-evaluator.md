# Audyt wieloczynnikowy evaluatora — 2026-12-12

## Zakres

Audyt techniczny sposobu dopasowywania kilku reguł kwalifikacji w jednym algorytmie. Nie jest to walidacja kliniczna treści reguł ani zatwierdzenie algorytmów do użycia przy pacjencie.

## Ustalenie

Evaluator najpierw oblicza wszystkie dopasowane reguły, a następnie ustala priorytet wyniku. W gałęzi niekompletnego wywiadu zwracał jednak `verify_eligibility` z pustym `matchedRuleIds`, mimo że część reguł `proceed_to_full_assessment` była już spełniona.

Przykład wykryty w algorytmie Shingrix:
- wiek 18–49 lat;
- udokumentowane zwiększone ryzyko półpaśca;
- immunosupresja;
- pozostałe wymagane pytania nieudzielone.

W tej sytuacji wynik `verify_eligibility` pozostaje prawidłowy, ponieważ niekompletny wywiad nie może prowadzić do pełnej oceny. Nieprawidłowe było natomiast usuwanie z wyniku informacji o regułach, które już pasowały.

## Zmiana

- Przy niekompletnym wywiadzie evaluator nadal zwraca `verify_eligibility`.
- Zachowuje identyfikatory wszystkich już dopasowanych reguł.
- Do wyjaśnienia dołącza treść rozpoznanych ustaleń.
- Niekompletność danych nadal blokuje przejście do `proceed_to_full_assessment`.
- Test parametryczny uwzględnia tę zasadę przy sprawdzaniu priorytetu.

## Interpretacja bezpieczeństwa

`proceed_to_full_assessment` nie oznacza zgody na podanie szczepionki. Przy brakujących wymaganych danych wynik musi pozostać `verify_eligibility`. Zachowanie dopasowanych ustaleń służy transparentności i nie obniża progu bezpieczeństwa.

## Ograniczenia

Testy sprawdzają spójność techniczną:
- zgodność warunków z widocznością pytań;
- współwystępowanie par reguł;
- zachowanie wszystkich dopasowanych ustaleń;
- stabilność priorytetu przy odwróceniu kolejności reguł.

Nie sprawdzają, czy kliniczna treść każdej reguły jest prawidłowa, czy źródło jest aktualne ani czy dana czynność mieści się w zakresie uprawnień farmaceuty. To wymaga osobnej weryfikacji ChPL, aktualnych przepisów i niezależnej recenzji klinicznej.

## Status

Zmiana została scalona z `main` w PR #52 dnia 2026-12-12 (merge commit `63a41fb484d56469d592788ca3c0b0b4a72c2e54`).
