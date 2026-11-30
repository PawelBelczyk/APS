# Kierunek produktu APS — trening farmaceuty

## Cel

APS ma uczyć farmaceutę sprawnego, uporządkowanego i bezpiecznego prowadzenia wizyty szczepiennej. Nie ma być kolejnym elektronicznym kwestionariuszem ani narzędziem do automatycznego podejmowania decyzji klinicznych.

Docelowy pojedynczy trening: około 10–15 minut. To czas ćwiczenia edukacyjnego, nie limit rzeczywistej kwalifikacji, podania, obserwacji ani dokumentacji.

## Zasady doświadczenia użytkownika

1. **Najpierw przypadek, potem szczegóły.** Farmaceuta widzi krótki opis pacjenta, cel wizyty i jedną najważniejszą czynność.
2. **Jedno zadanie naraz.** Nie wyświetlamy jednocześnie wszystkich pytań, formularzy i paneli danych.
3. **Kontekst na żądanie.** Historia szczepień, profil pacjenta, edycja faktów, materiały edukacyjne i źródła są zwijane, dopóki nie są potrzebne.
4. **Wyjaśniaj decyzję.** Informacja zwrotna ma tłumaczyć, dlaczego odpowiedź jest istotna, a nie tylko przyznawać punkty.
5. **Nie karz za ostrożność.** Brak danych, niepewność i konieczność weryfikacji pozostają odrębnymi stanami.
6. **Krótki przebieg nie oznacza skrótu klinicznego.** Jeśli przypadek wymaga dodatkowych pytań, dokumentacji lub konsultacji, trening musi to pokazać.

## Docelowy przebieg

- **Rozmowa:** ustal najważniejsze fakty, bez powtarzania informacji już wiarygodnie dostępnych.
- **Ocena:** sprawdź czynniki ryzyka, przeciwwskazania, ostrzeżenia, historię szczepień i niepewności.
- **Decyzja:** wybierz właściwy kolejny krok; przejście do pełnej oceny nie jest automatyczną zgodą na podanie.
- **Wnioski:** krótko omów kluczową regułę, źródło i czynność praktyczną.

W dalszym rozwoju należy osobno pokazać praktyczne czynności przed podaniem, wykonanie zgodnie z ChPL, obserwację i dokumentację. Nie należy sugerować, że cały proces kliniczny zawsze mieści się w 15 minutach.

## Architektura

- Silnik kwalifikacji i mapowanie faktów pacjenta są warstwą domenową; nie powinny zależeć od komponentów wizualnych.
- Interfejs prezentuje pytania i informacje na podstawie aktualnego algorytmu, nie tworzy własnych reguł klinicznych.
- Dane pacjenta zachowują status i pochodzenie: udokumentowane, zgłoszone przez pacjenta albo nieustalone.
- Nie wolno zamieniać braku wpisu lub odpowiedzi „nie wiem” na odpowiedź przeczącą.
- Reguły preparatów pozostają przypisane do konkretnego produktu i aktualnej ChPL.
- Każda zmiana prezentacji musi zachować możliwość przejrzenia pełnego uzasadnienia, reguł i źródeł.

## Granice bezpieczeństwa

APS pozostaje aplikacją edukacyjną. Nie integruje się z rzeczywistym P1, nie potwierdza autentyczności dokumentacji i nie zastępuje kwalifikacji przez uprawnionego profesjonalistę. Żadna decyzja nie może być uznana za zweryfikowaną klinicznie tylko dlatego, że przechodzą testy automatyczne.

Przed wykorzystaniem w realnym procesie konieczne są: przegląd aktualnych przepisów i zaleceń, weryfikacja aktualnej ChPL każdego preparatu, testy graniczne oraz niezależna recenzja kliniczna.
