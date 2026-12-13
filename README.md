# APS Academy — edukacja i symulacje szczepień

**Interaktywna akademia praktycznej wiedzy o szczepieniach dla farmaceutów.**

APS Academy to aplikacja edukacyjna rozwijana na styku farmacji i technologii. Łączy krótkie moduły nauki, pytania kontrolne, realistyczne przypadki pacjentów i symulację rozmowy w aptecznym punkcie szczepień. Jej celem jest ćwiczenie wywiadu, krytycznej oceny źródeł, rozpoznawania brakujących informacji i uzasadniania kolejnych kroków.

Repozytorium zachowuje także odrębny silnik scenariuszy i reguł kwalifikacji jako osobny obszar demonstracyjny; głównym interfejsem produktu jest obecnie akademia edukacyjna. Wyniki służą omówieniu przypadku, nie podejmowaniu rzeczywistych decyzji klinicznych. Projekt jest także demonstracją pracy z TypeScriptem, Reactem, testami i logiką domenową.

> **Status:** projekt w aktywnym rozwoju. Algorytmy mają status roboczy i wymagają niezależnej weryfikacji merytorycznej. Aplikacja nie jest przeznaczona do podejmowania rzeczywistych decyzji klinicznych.

## Główne założenia

- siedem ścieżek nauki, w tym aktualny zakres szczepień aptecznych na 2026 r., wywiad, historię szczepień, bezpieczeństwo, ChPL, rozumowanie i symulację;
- krótkie lekcje z punktami do zapamiętania i pytaniami kontrolnymi;
- realistyczne scenariusze pacjentów i rozmowy w warunkach aptecznych;
- rozdzielenie profilu pacjenta, historii szczepień, reguł kwalifikacji i interfejsu;
- uwzględnianie brakujących i niepewnych informacji — „nie wiem” nie jest traktowane jak „nie”;
- rozróżnianie reguł wspólnych od wymagań konkretnego produktu i jego ChPL;
- krótkie omówienie wyniku, źródeł i zagadnień wymagających dalszej weryfikacji;
- lokalny zapis ukończonych lekcji i postępów w ćwiczeniach przypadków w przeglądarce.

## Technologie

- **React 19** — interfejs użytkownika;
- **TypeScript** — typowanie modelu pytań, odpowiedzi, reguł i wyników;
- **Vite** — środowisko developerskie i build;
- **Node.js test runner** — testy logiki kwalifikacji;
- **Playwright** — testy end-to-end;
- **GitHub Actions** — automatyczne testy i kontrola jakości.

## Uruchomienie lokalne

Wymagany Node.js obsługujący wersję Vite wykorzystywaną w projekcie.

```bash
git clone https://github.com/PawelBelczyk/APS.git
cd APS
npm ci
npm run dev
```

Aplikacja będzie dostępna pod adresem wyświetlonym przez Vite w terminalu.

## Testy i build

```bash
# Testy logiki i algorytmów
npm test

# Testy przeglądarkowe — jednorazowa instalacja narzędzi
npm install --no-save --package-lock=false @playwright/test@1.58.2
npx playwright install chromium
npm run test:e2e

# Kontrola TypeScript i build produkcyjny
npm run build
```

Testy obejmują logikę domenową, strukturę treści edukacyjnych oraz kluczowe ścieżki użytkownika: wybór modułu, przechodzenie lekcji, sprawdzanie wiedzy, zapis postępów, dostęp do przypadków i układ mobilny. Zielony wynik testów potwierdza zachowanie kodu względem zapisanych przypadków testowych — nie stanowi potwierdzenia poprawności klinicznej.

## Architektura

Kod jest organizowany według odpowiedzialności:

- `src/data/qualification` — typy, algorytmy, reguły wspólne i ocena odpowiedzi;
- `src/data/cases` — scenariusze pacjentów i mapowanie znanych informacji;
- `src/features/patient-profile` — operacje na profilu pacjenta;
- `src/features/visit` — stan i przebieg treningu;
- `src/components` — komponenty interfejsu;
- `src/App.tsx` — kompozycja głównego widoku.

Szczegóły decyzji architektonicznych: [ARCHITECTURE.md](./src/ARCHITECTURE.md).

Kryteria gotowości do publicznego wydania edukacyjnego: [RELEASE_READINESS.md](./docs/RELEASE_READINESS.md).

## Źródła i weryfikacja merytoryczna

Aplikacja udostępnia odnośniki do oficjalnego wykazu NFZ szczepień aptecznych na 2026 r., Programu Szczepień Ochronnych GIS oraz Rejestru Produktów Leczniczych. Informacje kliniczne wymagają sprawdzenia w aktualnej ChPL, obowiązujących przepisach, PSO i procedurach właściwych dla danego świadczenia.

Rejestr algorytmów i udokumentowane luki można znaleźć w katalogu [docs/clinical-audit](./docs/clinical-audit). Audyty w repozytorium są dokumentacją procesu rozwoju, a nie zatwierdzeniem klinicznym.

## Prywatność

Opis przetwarzania danych po stronie aplikacji: [Prywatność i dane](./public/privacy.html). Dokument nie zastępuje informacji administratora i dostawcy hostingu — szczegóły wdrożenia należy uzupełnić przed publikacją.

## Ograniczenia i bezpieczeństwo

- Projekt jest symulatorem edukacyjnym, a nie systemem wspomagania rzeczywistej kwalifikacji.
- Dane pacjentów są demonstracyjne.
- Aplikacja nie łączy się z systemem P1 i nie pobiera rzeczywistej dokumentacji pacjenta.
- Wynik algorytmu nie zastępuje oceny uprawnionego specjalisty, aktualnej dokumentacji produktu ani procedur placówki.
- Przed ewentualnym zastosowaniem poza edukacją niezbędne byłyby niezależna walidacja kliniczna, analiza prawna, ocena bezpieczeństwa i właściwe zarządzanie danymi.

## Autor

**Paweł Belczyk** — farmaceuta i kierownik apteki rozwijający kompetencje w obszarze tworzenia aplikacji webowych.

Projekt łączy doświadczenie zawodowe w farmacji z praktyczną nauką projektowania i implementacji oprogramowania.

## Prawa autorskie

Repozytorium jest publiczne w celu prezentacji portfolio i umożliwienia oceny technicznej, ale nie jest udostępnione na licencji open source. Szczegóły znajdują się w [COPYRIGHT.md](./COPYRIGHT.md). Biblioteki i materiały podmiotów trzecich podlegają własnym licencjom i warunkom.