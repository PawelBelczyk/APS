# Vaccination Quest — Punkt szczepień w aptece

Edukacyjna aplikacja webowa symulująca obsługę pacjenta w punkcie szczepień. Projekt łączy wiedzę farmaceutyczną z praktycznym zastosowaniem React i TypeScript.

## Technologie

- React 19
- TypeScript
- Vite

## Uruchomienie lokalne

Wymagany Node.js zgodny z wersją Vite używaną w projekcie.

```bash
npm install
npm run dev
```

Kontrola typów i kompilacji:

```bash
npm run build
```

> Po zmianie stosu technologicznego wykonaj `npm install`, aby npm odświeżył plik `package-lock.json`.

## Baza wiedzy

Panel zawiera odnośniki do materiałów GIS/GIF, Ministerstwa Zdrowia, NIZP PZH oraz kampanii edukacyjnych „Zaszczep się wiedzą” i „Zaszczep w sobie zdrowie”. Źródła mają różny status: dokumenty i komunikaty instytucji publicznych służą do weryfikacji zasad, a kampanie do edukacji i rozmowy z pacjentem. Przed użyciem informacji klinicznej należy sprawdzić aktualne przepisy, właściwą ChPL i procedury placówki.

## Aktualny prototyp

Główny ekran to nowoczesny panel apteczny z kartą pacjenta i etapami wizyty:

1. **Wywiad** — stopniowe odkrywanie odpowiedzi pacjentki.
2. **Ocena informacji** — wybór dalszego postępowania i informacja zwrotna.
3. **Przygotowanie** — interaktywna lista kontrolna stanowiska.
4. **Szczepienie** — edukacyjny przegląd etapów procedury.
5. **Obserwacja i dokumentacja** — wnioski oraz notatka z symulacji.

Pierwszy scenariusz to Anna Nowak, 34 lata, zgłaszająca się z prośbą o szczepienie przeciw grypie. Odpowiedzi z wywiadu są pobierane z typowanego modułu `src/data/patients.ts`.

## Struktura

- `src/App.tsx` — ekran aplikacji, etapy wizyty i interakcje.
- `src/data/patients.ts` — typy i dane scenariuszy pacjentów.
- `src/main.tsx` — punkt wejścia React.
- `src/style.css` — responsywny interfejs panelu aptecznego.
- `APS.html` — zachowana, niezależna wersja referencyjna wcześniejszego prototypu.

## Kierunek rozwoju

1. Rozbudowa bazy pacjentów i rozgałęzionych scenariuszy.
2. Osobne moduły dla wywiadu, oceny i przebiegu procedury.
3. Testy jednostkowe logiki scenariuszy i interakcji.
4. Punkty edukacyjne, historia prób i poziomy trudności.
5. Kontekstowe podpowiedzi i baza źródeł z rozróżnieniem wytycznych oficjalnych od kampanii edukacyjnych.
6. Weryfikacja merytoryczna każdego przypadku na podstawie aktualnych przepisów, zaleceń i ChPL.

## Ważne zastrzeżenie

To projekt edukacyjny i demonstracyjny, a nie narzędzie do podejmowania rzeczywistych decyzji klinicznych. Scenariusze wymagają weryfikacji z aktualnymi przepisami, wytycznymi i dokumentacją konkretnego produktu. Gra nie zastępuje szkolenia, procedur placówki ani profesjonalnej oceny pacjenta.
