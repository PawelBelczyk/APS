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

Testy silnika kwalifikacji oraz kontrola typów i kompilacji:

```bash
npm test
npm run build
```

Testy sprawdzają strukturę algorytmów, zależności pytań, priorytety reguł,
obsługę odpowiedzi „NIE WIEM” i wybrane ścieżki kwalifikacji. Nie zastępują
merytorycznej weryfikacji algorytmów na podstawie aktualnych ChPL i PSO.

> Po zmianie stosu technologicznego wykonaj `npm install`, aby npm odświeżył plik `package-lock.json`.

## Baza wiedzy

Panel zawiera odnośniki do materiałów GIS/GIF, Ministerstwa Zdrowia, NIZP PZH oraz kampanii edukacyjnych „Zaszczep się wiedzą” i „Zaszczep w sobie zdrowie”. Źródła mają różny status: dokumenty i komunikaty instytucji publicznych służą do weryfikacji zasad, a kampanie do edukacji i rozmowy z pacjentem. Przed użyciem informacji klinicznej należy sprawdzić aktualne przepisy, właściwą ChPL i procedury placówki.

## Aktualny prototyp

Interfejs prowadzi przez jedną kartę i cztery kroki:

1. **Przyjęcie** — tożsamość, pełnoletność, cel wizyty i kwestionariusz.
2. **Wywiad** — odpowiedzi pacjentki ujawniane podczas rozmowy.
3. **Decyzja** — wybór dalszego postępowania z informacją zwrotną.
4. **Podsumowanie** — uzasadnienie zatrzymania wizyty i lista dalszych czynności.

Pierwszy scenariusz celowo kończy się przed podaniem szczepionki: nie określono konkretnego preparatu, a informacje o wcześniejszych szczepieniach wymagają doprecyzowania. Samo odhaczenie checklisty nie jest traktowane jako pozytywna kwalifikacja.

W podsumowaniu znajduje się referencyjny przebieg czynności po pozytywnej kwalifikacji: kontrola serii i łańcucha chłodniczego, weryfikacja preparatu, wykonanie zgodnie z ChPL, obserwacja i dokumentacja. Szczegóły zależą od aktualnych przepisów, konkretnej szczepionki i procedur placówki.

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

## Prawa autorskie i wykorzystanie

Oryginalny kod, logika aplikacji, dokumentacja i materiały stworzone na potrzeby projektu APS są chronione prawem autorskim. Repozytorium jest publiczne w celu prezentacji portfolio i oceny technicznej, ale **nie jest udostępnione na licencji open source**. Sam dostęp do kodu ani możliwość utworzenia forka na GitHubie nie oznaczają zgody na jego dalsze kopiowanie, modyfikowanie, rozpowszechnianie lub komercyjne wykorzystanie poza uprawnieniami wynikającymi z warunków GitHuba i obowiązującego prawa.

Szczegóły: [COPYRIGHT.md](./COPYRIGHT.md). Biblioteki i materiały podmiotów trzecich podlegają własnym licencjom i warunkom.
