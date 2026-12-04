# Vaccination Quest — apteczny punkt szczepień

**Edukacyjny symulator pracy farmaceuty w aptecznym punkcie szczepień.**

Vaccination Quest to aplikacja webowa rozwijana na styku farmacji i technologii. Jej celem jest umożliwienie ćwiczenia rozmowy z pacjentem, zbierania informacji, analizy historii szczepień oraz rozumienia przesłanek stojących za decyzją kwalifikacyjną.

Projekt powstaje jako praktyczne narzędzie edukacyjne i jednocześnie demonstracja pracy z logiką domenową, TypeScriptem, testami oraz architekturą aplikacji React.

> **Status:** projekt w aktywnym rozwoju. Algorytmy mają status roboczy i wymagają niezależnej weryfikacji merytorycznej. Aplikacja nie jest przeznaczona do podejmowania rzeczywistych decyzji klinicznych.

## Główne założenia

- realistyczne scenariusze pacjentów i rozmowy w warunkach aptecznych;
- rozdzielenie profilu pacjenta, historii szczepień, reguł kwalifikacji i interfejsu;
- uwzględnianie brakujących i niepewnych informacji — „nie wiem” nie jest traktowane jak „nie”;
- rozróżnianie reguł wspólnych od wymagań konkretnego produktu i jego ChPL;
- krótkie omówienie wyniku, źródeł i zagadnień wymagających dalszej weryfikacji.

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
npm install
npm run dev
```

Aplikacja będzie dostępna pod adresem wyświetlonym przez Vite w terminalu.

## Testy i build

```bash
# Testy logiki i algorytmów
npm test

# Testy przeglądarkowe
npm run test:e2e

# Kontrola TypeScript i build produkcyjny
npm run build
```

Testy obejmują m.in. strukturę algorytmów, zależności pytań, priorytety reguł, obsługę odpowiedzi „nie wiem”, mapowanie faktów pacjenta oraz wybrane przepływy wizyty. Zielony wynik testów potwierdza zachowanie kodu względem zapisanych przypadków testowych — nie stanowi potwierdzenia poprawności klinicznej.

## Architektura

Kod jest organizowany według odpowiedzialności:

- `src/data/qualification` — typy, algorytmy, reguły wspólne i ocena odpowiedzi;
- `src/data/cases` — scenariusze pacjentów i mapowanie znanych informacji;
- `src/features/patient-profile` — operacje na profilu pacjenta;
- `src/features/visit` — stan i przebieg treningu;
- `src/components` — komponenty interfejsu;
- `src/App.tsx` — kompozycja głównego widoku.

Szczegóły decyzji architektonicznych: [ARCHITECTURE.md](./src/ARCHITECTURE.md).

## Źródła i weryfikacja merytoryczna

Aplikacja udostępnia materiały i odnośniki do źródeł instytucjonalnych oraz dokumentacji produktów. Informacje kliniczne wymagają sprawdzenia w aktualnej ChPL, obowiązujących przepisach, PSO i procedurach właściwych dla danego świadczenia.

Rejestr algorytmów i udokumentowane luki można znaleźć w katalogu [docs/clinical-audit](./docs/clinical-audit). Audyty w repozytorium są dokumentacją procesu rozwoju, a nie zatwierdzeniem klinicznym.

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