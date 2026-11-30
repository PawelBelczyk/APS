# Vaccination Quest — Punkt szczepień w aptece

Edukacyjna aplikacja webowa do praktycznego treningu farmaceuty w aptecznym punkcie szczepień. Główny cel: krótkie, realistyczne ćwiczenia rozmowy, oceny informacji i podejmowania bezpiecznych decyzji — bez przeciążania użytkownika formularzami.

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

## Model edukacyjny

APS jest projektowany jako trening farmaceuty, a nie symulator wypełniania długiego kwestionariusza. Docelowy pojedynczy trening ma zajmować około 10–15 minut i prowadzić przez cztery kroki: rozmowę, ocenę informacji, decyzję oraz krótkie wnioski.

Interfejs pokazuje w pierwszej kolejności tylko informacje potrzebne do bieżącego zadania. Profil pacjenta, historia szczepień, edycja faktów, materiały i źródła są dostępne na żądanie. Złożoność reguł klinicznych pozostaje w silniku domenowym — uproszczenie interfejsu nie może oznaczać pomijania przeciwwskazań, ostrzeżeń, brakujących danych ani wymagań konkretnej ChPL.

Czas treningu jest celem edukacyjnym, a nie limitem kwalifikacji ani wykonania świadczenia. Rzeczywista wizyta wymaga wykonania wszystkich czynności, obserwacji i dokumentacji zgodnie z aktualnymi przepisami, ChPL i procedurami placówki.

Szczegółowe założenia UX i granice bezpieczeństwa opisano w [docs/PRODUCT-DIRECTION.md](./docs/PRODUCT-DIRECTION.md).

## Struktura

- `src/App.tsx` — orkiestracja etapów wizyty i interakcji.
- `src/components/TrainingHome.tsx` — krótki panel wyboru przypadku i rozpoczęcia treningu.
- `src/components/QualificationInterview.tsx` — rozmowa oparta na algorytmie i kontekstowe dane pacjenta.
- `src/data/patients.ts` — typy i dane scenariuszy pacjentów.
- `src/main.tsx` — punkt wejścia React.
- `src/style.css` — responsywny interfejs panelu aptecznego.
- `APS.html` — zachowana, niezależna wersja referencyjna wcześniejszego prototypu.

## Kierunek rozwoju

1. Uproszczenie głównej ścieżki bez usuwania zabezpieczeń klinicznych.
2. Rozdzielenie scenariuszy, reguł domenowych i prezentacji interfejsu.
3. Testy scenariuszy pod kątem poprawności klinicznej, regresji i czasu wykonania.
4. Krótkie omówienie decyzji: dlaczego była właściwa i czego farmaceuta ma się nauczyć.
5. Kontekstowe źródła i ChPL dostępne dokładnie przy zagadnieniu, którego dotyczą.
6. Niezależna weryfikacja merytoryczna każdego algorytmu i preparatu.

## Ważne zastrzeżenie

To projekt edukacyjny i demonstracyjny, a nie narzędzie do podejmowania rzeczywistych decyzji klinicznych. Scenariusze wymagają weryfikacji z aktualnymi przepisami, wytycznymi i dokumentacją konkretnego produktu. Gra nie zastępuje szkolenia, procedur placówki ani profesjonalnej oceny pacjenta.

## Prawa autorskie i wykorzystanie

Oryginalny kod, logika aplikacji, dokumentacja i materiały stworzone na potrzeby projektu APS są chronione prawem autorskim. Repozytorium jest publiczne w celu prezentacji portfolio i oceny technicznej, ale **nie jest udostępnione na licencji open source**. Sam dostęp do kodu ani możliwość utworzenia forka na GitHubie nie oznaczają zgody na jego dalsze kopiowanie, modyfikowanie, rozpowszechnianie lub komercyjne wykorzystanie poza uprawnieniami wynikającymi z warunków GitHuba i obowiązującego prawa.

Szczegóły: [COPYRIGHT.md](./COPYRIGHT.md). Biblioteki i materiały podmiotów trzecich podlegają własnym licencjom i warunkom.
