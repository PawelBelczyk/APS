# APS Academy — praktyczna nauka szczepień dla farmaceutów

**Projekt edukacyjny łączący doświadczenie farmaceutyczne z tworzeniem nowoczesnych aplikacji webowych.**

APS Academy to interaktywna aplikacja do nauki szczepień w praktyce aptecznej. Zamiast ograniczać się do biernego czytania, użytkownik ćwiczy wiedzę w krótkich lekcjach, pytaniach kontrolnych i symulowanych przypadkach pacjentów.

Projekt tworzę jako farmaceuta i kierownik apteki, rozwijając równolegle kompetencje programistyczne. APS jest demonstracją tego, jak wiedzę domenową można przełożyć na strukturę danych, logikę aplikacji, interfejs użytkownika i testy.

> **Status projektu:** aktywnie rozwijany projekt edukacyjny i portfolio. Nie jest wyrobem medycznym ani narzędziem do podejmowania rzeczywistych decyzji klinicznych. Treści i reguły wymagają niezależnej weryfikacji przed jakimkolwiek zastosowaniem poza nauką.

---

## Co można ćwiczyć?

- **Wiedzę o szczepieniach** — zagadnienia dotyczące szczepień wykonywanych w aptekach i preparatów stosowanych w praktyce.
- **Pracę z przypadkiem pacjenta** — analizę informacji, wywiad i rozpoznawanie brakujących danych.
- **Rozumowanie kliniczne** — rozróżnianie przeciwwskazań, odroczeń, potrzeby konsultacji i sytuacji wymagających dodatkowych informacji.
- **Bezpieczeństwo i źródła** — uwzględnianie charakterystyki produktu leczniczego (ChPL), zaleceń i aktualnych dokumentów.
- **Systematyczną naukę** — krótkie moduły, pytania kontrolne oraz zapisywanie postępów w przeglądarce.

Aplikacja rozdziela informacje potwierdzone, deklarowane i nieznane. Brak informacji nie jest automatycznie traktowany jako odpowiedź przecząca.

## Dlaczego powstał ten projekt?

Wiedza o szczepieniach jest rozproszona między dokumentami, charakterystykami produktów, zaleceniami i codzienną praktyką. APS ma pomagać farmaceutom ćwiczyć porządkowanie tej wiedzy i podejmowanie przemyślanych decyzji w bezpiecznym, symulowanym środowisku.

To również mój projekt portfolio: pokazuje połączenie doświadczenia zawodowego w farmacji z praktycznym wykorzystaniem Reacta, TypeScriptu, testowania i projektowania logiki domenowej.

## Technologie

- **React 19** — interfejs użytkownika
- **TypeScript** — typowanie modeli danych, pytań i reguł
- **Vite** — środowisko developerskie i build
- **Node.js test runner** — testy logiki
- **Playwright** — testy end-to-end
- **GitHub Actions** — automatyzacja kontroli jakości

## Uruchomienie lokalne

Wymagany Node.js zgodny z wersją Vite używaną w projekcie.

```bash
git clone https://github.com/PawelBelczyk/APS.git
cd APS
npm ci
npm run dev
```

Vite wyświetli lokalny adres aplikacji w terminalu.

## Testy i build

```bash
# Testy logiki
npm test

# Testy przeglądarkowe
npm install --no-save --package-lock=false @playwright/test@1.58.2
npx playwright install chromium
npm run test:e2e

# Kontrola TypeScript i build produkcyjny
npm run build
```

Testy sprawdzają wybrane reguły domenowe, treści edukacyjne i kluczowe ścieżki użytkownika. Zielony wynik testów potwierdza zgodność kodu z przygotowanymi przypadkami testowymi — nie jest równoznaczny z walidacją kliniczną.

## Struktura i dokumentacja

- `src/data/qualification` — typy, algorytmy i reguły kwalifikacji
- `src/data/cases` — scenariusze pacjentów
- `src/features/patient-profile` — dane profilu pacjenta
- `src/features/visit` — stan i przebieg ćwiczenia
- `src/components` — komponenty interfejsu
- `src/App.tsx` — kompozycja głównego widoku

Więcej informacji:
- [Architektura projektu](./src/ARCHITECTURE.md)
- [Kryteria gotowości do wydania](./docs/RELEASE_READINESS.md)
- [Dokumentacja audytu merytorycznego](./docs/clinical-audit)
- [Informacje o prywatności](./public/privacy.html)
- [Prawa autorskie](./COPYRIGHT.md)

## Źródła i ograniczenia

Projekt odwołuje się do oficjalnych materiałów, w tym wykazu NFZ szczepień aptecznych na 2026 r., Programu Szczepień Ochronnych GIS oraz Rejestru Produktów Leczniczych. Dla konkretnego preparatu należy uwzględniać jego aktualną ChPL i właściwe przepisy.

APS:
- jest symulatorem edukacyjnym, a nie systemem wspomagania rzeczywistej kwalifikacji;
- wykorzystuje demonstracyjne przypadki i dane;
- nie łączy się z systemem P1 ani z rzeczywistą dokumentacją pacjentów;
- nie zastępuje aktualnej dokumentacji produktu, oceny osoby uprawnionej ani procedur placówki.

Przed wykorzystaniem poza edukacją konieczne byłyby m.in. niezależna walidacja kliniczna, analiza prawna, ocena bezpieczeństwa i właściwe zarządzanie danymi.

## Autor

**Paweł Belczyk** — farmaceuta i kierownik apteki, rozwijający się w kierunku programowania aplikacji webowych.

GitHub: [@PawelBelczyk](https://github.com/PawelBelczyk)

---

Repozytorium jest publiczne w celu prezentacji projektu i umożliwienia oceny technicznej, ale nie jest udostępnione na licencji open source. Biblioteki i materiały podmiotów trzecich podlegają własnym licencjom i warunkom.
