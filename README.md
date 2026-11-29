# Vaccination Quest — Punkt szczepień w aptece

Edukacyjna gra 2D o obsłudze pacjenta i procesie zbierania informacji przed szczepieniem w aptece.

Projekt łączy farmację z technologią: gracz porusza się po aptece, rozmawia z pacjentami, przeprowadza wywiad i uczy się rozpoznawać, kiedy zebrane informacje są niewystarczające do podjęcia decyzji.

## Technologie

- TypeScript
- Phaser 4
- Vite

## Uruchomienie lokalne

Wymagany Node.js zgodny z wersją Vite używaną w projekcie.

```bash
npm install
npm run dev
```

Kontrola kompilacji i typów:

```bash
npm run build
```

## Sterowanie

- **Strzałki** — poruszanie się po aptece.
- **E** — rozpoczęcie rozmowy, gdy gracz znajduje się blisko pacjenta.
- **Kliknięcie pytania** — ujawnienie odpowiedzi pacjenta.
- **Escape** — zamknięcie okna rozmowy.
- **Zakończ wywiad** — podsumowanie zebranych informacji po zadaniu wszystkich pytań.

## Aktualny prototyp

Pierwszy scenariusz to Anna Nowak, 34 lata, która zgłasza się z prośbą o szczepienie przeciw grypie.

W trakcie rozmowy gracz może zebrać informacje o:
- aktualnych objawach,
- alergiach,
- chorobach przewlekłych i przyjmowanych lekach,
- wcześniejszych szczepieniach i reakcjach.

Odpowiedzi są ujawniane stopniowo. Podsumowanie przypomina, że sam wywiad nie upoważnia do automatycznego rozstrzygnięcia kwalifikacji — znaczenie ma konkretny preparat, jego aktualna Charakterystyka Produktu Leczniczego (ChPL), wskazania, przeciwwskazania, aktualne przepisy i kompletność dokumentacji.

## Kierunek rozwoju

1. Rozbudowa modelu pacjenta i bazy scenariuszy.
2. Rozmowa z wyborem pytań i pamiętaniem zebranych odpowiedzi.
3. Etap oceny informacji i uzasadniania decyzji.
4. Przygotowanie stanowiska i kontrola procedury przed szczepieniem.
5. Symulacja wykonania szczepienia, obserwacji i dokumentacji.
6. Punkty edukacyjne, informacja zwrotna i scenariusze o rosnącym poziomie trudności.

## Ważne zastrzeżenie

To projekt edukacyjny i demonstracyjny, a nie narzędzie do podejmowania rzeczywistych decyzji klinicznych. Scenariusze wymagają weryfikacji z aktualnymi przepisami, wytycznymi i dokumentacją konkretnego produktu. Gra nie zastępuje szkolenia, procedur placówki ani profesjonalnej oceny pacjenta.
