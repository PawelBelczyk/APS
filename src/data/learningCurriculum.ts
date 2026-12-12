export type LearningTrack = {
  id: string;
  title: string;
  purpose: string;
  objectives: string[];
  practice: string;
  evidenceBoundary: string;
};

/**
 * Curriculum for the educational simulator.
 * Objectives describe learning outcomes, not clinical rules or authorization to vaccinate.
 */
export const learningTracks: LearningTrack[] = [
  {
    id: "patient-interview",
    title: "Prowadzenie wywiadu",
    purpose: "Zbieranie informacji istotnych dla konkretnego pacjenta i szczepionki.",
    objectives: [
      "Dobierać pytania do celu wizyty zamiast odczytywać sztywną listę.",
      "Dopytywać o szczegóły odpowiedzi, które mogą zmieniać dalsze postępowanie.",
      "Odróżniać informację potwierdzoną, deklarację pacjenta i brak wiedzy.",
    ],
    practice: "Podczas rozmowy wybieraj pytania, które rzeczywiście zmniejszają niepewność.",
    evidenceBoundary: "Odpowiedź pacjenta nie jest automatycznie dokumentacją medyczną.",
  },
  {
    id: "vaccination-history",
    title: "Historia szczepień",
    purpose: "Ocena kompletności historii i rozpoznawanie, kiedy potrzebne są dodatkowe dane.",
    objectives: [
      "Ustalać nazwę preparatu, datę i liczbę udokumentowanych dawek.",
      "Rozpoznawać, kiedy wpis nie pozwala potwierdzić produktu lub schematu.",
      "Nie traktować braku wpisu ani niepamięci jako dowodu, że szczepienia nie było.",
    ],
    practice: "Porównuj deklarację pacjenta z dostępnymi wpisami i zaznaczaj nierozstrzygnięte elementy.",
    evidenceBoundary: "Symulowana historia w aplikacji nie jest połączeniem z P1 ani e-Kartą Szczepień.",
  },
  {
    id: "safety-screening",
    title: "Bezpieczeństwo i czynniki ryzyka",
    purpose: "Rozpoznawanie informacji wymagających pogłębienia wywiadu lub konsultacji.",
    objectives: [
      "Uściślać charakter wcześniejszej reakcji po szczepieniu i alergii.",
      "Rozróżniać chorobę przewlekłą od konkretnego czynnika ryzyka istotnego dla produktu.",
      "Rozpoznawać brakujące dane i nie zamieniać odpowiedzi „nie wiem” na „nie”.",
    ],
    practice: "Wskazuj, które informacje są ustalone, a które wymagają weryfikacji.",
    evidenceBoundary: "Moduł nie zastępuje indywidualnej oceny klinicznej ani aktualnej ChPL.",
  },
  {
    id: "product-knowledge",
    title: "Wiedza o preparatach",
    purpose: "Czytanie dokumentacji produktu i rozumienie różnic między preparatami.",
    objectives: [
      "Odnajdywać wskazania, dawkowanie, drogę podania i przeciwwskazania w ChPL.",
      "Sprawdzać wymagania właściwe dla konkretnego produktu, a nie tylko grupy szczepionek.",
      "Odróżniać informacje rejestracyjne od zaleceń i zasad organizacji świadczenia.",
    ],
    practice: "Przy każdej regule sprawdzaj, jakiego produktu i jakiego źródła dotyczy.",
    evidenceBoundary: "Treści produktowe wymagają bieżącej weryfikacji w aktualnej ChPL.",
  },
  {
    id: "clinical-reasoning",
    title: "Rozumowanie i uzasadnianie decyzji",
    purpose: "Łączenie zebranych danych w bezpieczny, przejrzysty tok rozumowania.",
    objectives: [
      "Wskazywać fakty, które wpłynęły na ocenę przypadku.",
      "Rozpoznawać sytuacje odroczenia, konsultacji i potrzeby uzupełnienia danych.",
      "Uzasadniać wnioski źródłem i wskazywać granice pewności.",
    ],
    practice: "Nie wybieraj wyłącznie wyniku — wyjaśnij, które ustalenia do niego prowadzą.",
    evidenceBoundary: "Wynik symulatora jest informacją edukacyjną, nie decyzją o podaniu szczepionki.",
  },
  {
    id: "integrated-visit",
    title: "Kompleksowa symulacja wizyty",
    purpose: "Ćwiczenie całego procesu od rozmowy do omówienia wniosków.",
    objectives: [
      "Prowadzić rozmowę bez pomijania istotnych informacji.",
      "Zauważać sprzeczności i luki w danych pacjenta.",
      "Podsumować ustalenia, niepewności i następny bezpieczny krok.",
    ],
    practice: "Przejdź cały przypadek samodzielnie, a następnie porównaj tok rozumowania z omówieniem.",
    evidenceBoundary: "Symulacja nie jest szkoleniem formalnym ani potwierdzeniem uprawnień zawodowych.",
  },
];
