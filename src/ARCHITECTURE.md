# Architektura APS

## Cel

APS jest symulatorem edukacyjnym, w którym dane pacjenta, rozmowa, reguły kwalifikacji i prezentacja wyniku muszą pozostać rozdzielone. Rozbudowa jednego obszaru nie powinna wymagać przepisywania pozostałych.

## Warstwy i odpowiedzialności

### 1. Domena pacjenta — `data/cases` i `features/patient-profile`

- `data/cases/patientFacts.ts` definiuje model faktów, źródła i poziom potwierdzenia.
- `data/cases/knownPatientAnswers.ts` mapuje fakty na konkretne pytania aktywnego algorytmu.
- `features/patient-profile/patientProfileUpdates.ts` zawiera czyste operacje zmiany profilu: dodanie deklaracji pacjenta, zapis szczepienia i usunięcie odpowiedzi zastąpionych nowym faktem.
- Operacje domenowe nie mogą importować Reacta ani komponentów UI.
- Zasada: brak informacji nie oznacza odpowiedzi przeczącej; deklaracja pacjenta nie staje się automatycznie dokumentacją.

### 2. Domena kwalifikacji — `data/qualification`

- `qualification/types.ts` — kontrakty pytań, odpowiedzi, reguł i wyników.
- `qualification/algorithms` — algorytmy specyficzne dla produktu lub ścieżki.
- `qualification/shared.ts` — tylko reguły o identycznym znaczeniu klinicznym.
- `qualificationAlgorithms.ts` — publiczny rejestr, widoczność pytań i evaluator.
- Silnik nie powinien zależeć od Reacta, DOM ani komponentów.
- Każde mapowanie faktu na pytanie musi być jawne i testowane; wspólne ID pytania nie jest samo w sobie dowodem wspólnego znaczenia klinicznego.

### 3. Funkcje aplikacji — `features`

Katalog `features` grupuje operacje według obszaru produktu, a nie według rodzaju pliku. Pierwszym wydzielonym obszarem jest `patient-profile`.

Docelowe moduły:
- `features/patient-profile` — aktualizacja, walidacja i prezentacja faktów pacjenta.
- `features/visit/useVisit.ts` — stan i przebieg wizyty: aktywny algorytm, odpowiedzi, widoczne pytania, ocena, postęp, decyzja, punktacja, reset i wybór kolejnego scenariusza.
- `features/visit` — stan wizyty, przejścia między etapami, odpowiedzi i wynik ćwiczenia.
- `features/qualification` — koordynacja danych wejściowych i wywołania silnika; bez kopiowania reguł klinicznych.
- `features/learning-resources` — materiały edukacyjne i źródła.

Moduły funkcjonalne mogą korzystać z domeny, ale domena nie może importować modułów funkcjonalnych.

### 4. Interfejs — `components` i `App.tsx`

- Komponenty prezentacyjne pokazują dane i zgłaszają intencje użytkownika przez callbacki.
- Nie powinny samodzielnie implementować reguł klinicznych ani mutować modelu pacjenta.
- `App.tsx` jest kompozytorem głównego widoku. Przechowuje wybór pacjenta, nadpisania faktów i stan panelu zasobów, a przebieg wizyty deleguje do `features/visit/useVisit.ts`. Nadal zawiera markup wszystkich etapów i obsługę formularzy profilu — kolejnym etapem będzie wydzielenie widoków etapów oraz adapterów zdarzeń do mniejszych komponentów.
- Nie należy tworzyć abstrakcji tylko po to, by zmniejszyć liczbę linii. Wydzielenie ma mieć jedną odpowiedzialność i testowalny kontrakt.

## Zasady zależności

1. UI → funkcje aplikacji → domena.
2. Domena nie importuje UI, Reacta ani infrastruktury.
3. Silnik kwalifikacji otrzymuje jawne odpowiedzi i zwraca ocenę; nie zapisuje danych pacjenta.
4. Mapper pacjenta jest jedynym miejscem, które przekształca fakty profilu na odpowiedzi wstępne.
5. Operacje aktualizacji profilu są czystymi funkcjami: wejście → nowy profil, bez efektów ubocznych.
6. Zmiany stanu wizyty muszą zachowywać odpowiedzi niezależne od edytowanego faktu.
7. Testy domeny nie powinny wymagać renderowania Reacta.

## Kolejność dalszej refaktoryzacji

1. Wydzielić i przetestować operacje domenowe profilu pacjenta. **Wykonane.**
2. Wydzielić zarządzanie stanem wizyty do `features/visit/useVisit.ts`. **Wykonane.** Synchronizacja faktów i odpowiedzi nadal wymaga testów integracyjnych; hook nie jest jeszcze pełną granicą dla operacji profilu.
3. Podzielić `QualificationInterview` na mniejsze komponenty: pytanie, historia, profil pacjenta, formularz faktu i historia szczepień.
4. Podzielić widoki `App` na etapy wizyty i panel zasobów.
5. Dopiero potem rozważyć trwały zapis danych lub backend. Warstwa persystencji nie może być mieszana z algorytmami klinicznymi.
6. Dodać testy integracyjne całego przepływu od faktu pacjenta do widocznych pytań i wyniku.

## Granice bezpieczeństwa

- Refaktoryzacja architektury nie jest walidacją kliniczną.
- Algorytmy pozostają w statusie `draft_requires_pharmacist_review`.
- APS nie łączy się z P1 i nie powinien sugerować, że dane z systemu P1 są rzeczywiście pobierane.
- Dane scenariuszy są demonstracyjne. Przed wprowadzeniem rzeczywistych danych pacjentów wymagane są odrębne decyzje dotyczące bezpieczeństwa, prywatności, kontroli dostępu i zgodności prawnej.
