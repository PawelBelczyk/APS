# Akademia APS — kryteria gotowości do wydania

Data przeglądu: 2026-12-13

## 1. Przeznaczenie produktu

Najbliższy dopuszczalny cel wydania to **publiczna wersja edukacyjna beta** dla farmaceutów. Nie jest to wydanie kliniczne ani system wspomagania decyzji o podaniu szczepionki.

Wersja edukacyjna może:
- uczyć rozmowy, krytycznej oceny źródeł i rozpoznawania brakujących informacji;
- prezentować demonstracyjne przypadki i wyjaśniać zasady rozumowania;
- zapisywać lokalne postępy edukacyjne w przeglądarce;
- prezentować materiały robocze z jawnym statusem przeglądu.

Wersja edukacyjna nie może:
- kwalifikować rzeczywistych pacjentów ani rekomendować podania/odroczenia szczepionki;
- przechowywać rzeczywistych danych pacjentów, danych zdrowotnych lub identyfikatorów;
- łączyć się z P1, EDM ani systemami aptecznymi;
- przedstawiać roboczych algorytmów jako zwalidowanych protokołów.

## 2. Bramka wydania edukacyjnego

Wszystkie poniższe punkty muszą zostać sprawdzone przed ogłoszeniem publicznego wydania beta.

### Produkt i treści
- [ ] Wszystkie lekcje i przypadki mają właściciela merytorycznego, datę przeglądu i wskazane źródła.
- [ ] Treści edukacyjne odróżniają rejestrację produktu, zalecenia, refundację i zakres świadczeń w aptece.
- [ ] Materiały algorytmiczne są oznaczone jako robocze; nie pokazują wyniku jako zgody na podanie.
- [ ] Nie ma treści bez źródła, nieaktualnych schematów ani niejawnych założeń klinicznych.
- [ ] Przeprowadzono niezależny przegląd farmaceutyczny treści edukacyjnych i opisano jego zakres.

### Bezpieczeństwo i prywatność
- [ ] W całej aplikacji używane są wyłącznie demonstracyjne przypadki; formularze nie zachęcają do wpisywania danych realnych pacjentów.
- [ ] Potwierdzono, że dane edukacyjne pozostają lokalne i nie są wysyłane do usług zewnętrznych.
- [ ] Przetestowano lokalny zapis i odczyt postępów, zachowanie przy wyłączonej pamięci przeglądarki oraz brak utraty danych po odświeżeniu.
- [ ] Przed publikacją opublikowano adekwatną informację o prywatności i ograniczeniach zastosowania.
- [ ] Hosting wymusza HTTPS i zapewnia aktualizacje zależności oraz bezpieczne nagłówki HTTP.

### Jakość techniczna i użyteczność
- [ ] CI na dokładnym commicie wydania: lint, format, testy jednostkowe, TypeScript/build i E2E — wszystko zielone.
- [ ] Ręczny smoke test na desktopie i telefonie w co najmniej dwóch silnikach przeglądarek.
- [ ] Sprawdzone: klawiatura, widoczny fokus, czytnik ekranu, powiększenie 200%, kontrast i reduced motion.
- [ ] Sprawdzono instalację PWA, aktualizację Service Workera, tryb offline i odzyskiwanie po błędzie cache.
- [ ] Brak błędów krytycznych w konsoli, niedziałających odnośników, pustych ekranów i utraty postępów.
- [ ] Ustalono wersję wydania, sposób zgłaszania błędów i osobę odpowiedzialną za utrzymanie.

## 3. Krytyczne blokery kliniczne — poza zakresem publicznej wersji edukacyjnej

Audyt inwentarza algorytmów z 2026-12-01 wskazał m.in.:
- wspólny model ciężkiej reakcji po szczepieniu wymaga rozdzielenia reakcji o nieustalonej etiologii od potwierdzonej nadwrażliwości na konkretny składnik;
- historyczny audyt z 2026-12-01 wskazał dziesięć modułów dodatkowych jako szkielety generowane szablonowo. Późniejsze zmiany rozbudowały część modułów i dodały testy produktowe; nie wolno traktować tamtej liczby jako aktualnego inwentarza. Każdy algorytm nadal wymaga osobnego sprawdzenia aktualnej ChPL, źródeł, reguł, przypadków brzegowych i niezależnej recenzji;
- rodziny produktów (m.in. grypa, KZM, HPV, RSV, pneumokoki i Tdap) wymagają odrębnego sprawdzenia ChPL i schematów;
- historia szczepień musi rozróżniać produkt, datę, dawkę, źródło potwierdzenia i kompletność danych;
- szczepionki żywe wymagają osobnej oceny przeciwwskazań i odstępów;
- ścieżki poekspozycyjne nie mogą być utożsamiane z rutynowymi szczepieniami.

Te ustalenia są sygnałami do ponownego audytu bieżącego kodu, a nie potwierdzeniem, że wszystkie problemy nadal występują w tej samej postaci. Każda zmiana algorytmu wymaga aktualnego źródła, testów pozytywnych i negatywnych oraz niezależnej recenzji klinicznej.

**Zakaz wydania klinicznego pozostaje w mocy**, dopóki każdy algorytm i cały przepływ nie przejdą niezależnej walidacji klinicznej, prawnej, bezpieczeństwa i oceny regulacyjnej.

## 4. Zarządzanie źródłami i wersjami

Każdy materiał kliniczny powinien przechowywać:
- jednoznaczny identyfikator produktu i wariant/postać, jeśli dotyczy;
- numer wersji materiału;
- datę sprawdzenia oraz datę obowiązywania źródła;
- dokładny link do ChPL lub dokumentu instytucjonalnego i wskazane punkty/sekcje;
- autora opracowania i niezależnego recenzenta;
- zakres zmian i testy powiązane z regułami;
- status: roboczy, w recenzji, zatwierdzony do edukacji albo wycofany.

Zmiana ChPL, PSO, przepisów lub zasad realizacji świadczenia powinna uruchamiać przegląd zależnych materiałów. Data wpisana w kodzie nie może być traktowana jako dowód aktualności.

## 5. Status na dzień przeglądu

| Obszar | Status |
|---|---|
| Aplikacja edukacyjna i ścieżki nauki | Uproszczony interfejs, moduły, quizy i przypadki wdrożone; wymaga przeglądu treści i testów użyteczności |
| Lokalny zapis ukończonych modułów i postępów przypadków | Wdrożony w przeglądarce; kopie zapasowe nie są częścią uproszczonej wersji |
| Automatyczne testy i build | Skonfigurowane w CI; lint obejmuje całe `src/`, formatowanie nadal ma ograniczony zakres plików; E2E weryfikuje nowy interfejs |
| Niezależna walidacja treści klinicznych | Nieukończona |
| Niezależna ocena prawna/regulacyjna | Nieukończona |
| Testy bezpieczeństwa i prywatności przed publikacją | Nieukończone |
| Publiczny hosting i monitoring | Nieustalone / nieukończone |
| Dopuszczenie do rzeczywistej kwalifikacji pacjentów | Niedopuszczone |

## 6. Zasada wydania

Można rozważyć publiczną wersję edukacyjną beta dopiero po zamknięciu bramki wydania edukacyjnego i ręcznym przetestowaniu wdrożenia. Nie wolno używać zielonego CI jako substytutu walidacji klinicznej ani prawnej.
