import { qualificationAlgorithms } from "./qualificationAlgorithms";

export type PharmacyVaccinationCoverage =
  | "algorithm_present_needs_validation"
  | "partial_product_coverage"
  | "missing_algorithm";

export type PharmacyVaccinationCatalogEntry = {
  /** Official row number in the Minister of Health notice, Dz. Urz. MZ 2025 poz. 103. */
  officialPosition: number;
  /** Plain-language display name; not a substitute for the legal wording below. */
  name: string;
  /** Normalized scope from the official notice. */
  legalScope: string;
  fundingEffectiveDate: "2025-08-25" | "2026-02-01";
  /** Existing routine qualification algorithm IDs. Empty means not implemented. */
  algorithmIds: string[];
  coverage: PharmacyVaccinationCoverage;
  coverageNote: string;
};

/**
 * Canonical APS scope catalogue for adult pharmacy vaccinations.
 *
 * Source of truth for inclusion is the Minister of Health notice of 23 Dec 2025,
 * Dz. Urz. Min. Zdrowia 2025 poz. 103. It lists 18 legal catalogue positions.
 * This is NOT a list of 18 individual vaccine products and does NOT imply that
 * every product is free, available in every pharmacy, or fully implemented in APS.
 */
export const pharmacyVaccinationCatalog: PharmacyVaccinationCatalogEntry[] = [
  {
    officialPosition: 1,
    name: "COVID-19",
    legalScope: "COVID-19 — osoby po ukończeniu 18. roku życia",
    fundingEffectiveDate: "2025-08-25",
    algorithmIds: ["covid19-adults"],
    coverage: "algorithm_present_needs_validation",
    coverageNote: "Istnieje algorytm sezonowy; każdorazowo wymaga aktualizacji do bieżącego wariantu, produktu, sezonu i krajowych zasad realizacji.",
  },
  {
    officialPosition: 2,
    name: "Grypa",
    legalScope: "Grypa — osoby po ukończeniu 18. roku życia, schemat jednodawkowy realizowany cyklicznie w każdym sezonie jesienno-zimowym",
    fundingEffectiveDate: "2025-08-25",
    algorithmIds: ["influenza-adults", "influenza-influvac-adults", "influenza-vaxigrip-adults", "influenza-efluelda-adults"],
    coverage: "partial_product_coverage",
    coverageNote: "Aktywne ścieżki sezonu 2026/2027 obejmują Influvac, Vaxigrip i trójwalentną wysokodawkową Efluelda (≥60 lat). Fluarix Tetra nie jest wymieniony na aktualnej liście produktów sezonowych NIZP PZH i został usunięty z aktywnego katalogu; nie traktuj go jako produktu bieżącego sezonu. W tabeli refundacyjnej PZH występuje nazwa Efluelda Tetra, podczas gdy aktualna sezonowa ChPL dotyczy trójwalentnej Efluelda — potwierdź nazwę opakowania i wykaz refundacyjny. Katalog wymaga aktualizacji co sezon.",
  },
  {
    officialPosition: 3,
    name: "Kleszczowe zapalenie mózgu (KZM)",
    legalScope: "KZM — osoby po ukończeniu 18. roku życia",
    fundingEffectiveDate: "2025-08-25",
    algorithmIds: ["tick-borne-encephalitis"],
    coverage: "algorithm_present_needs_validation",
    coverageNote: "Wymagany jawny wybór FSME-IMMUN albo Encepur i osobna walidacja ChPL.",
  },
  {
    officialPosition: 4,
    name: "Błonica i tężec (Td)",
    legalScope: "Błonica, tężec — szczepionka monowalentna lub dwuskładnikowa; osoby po ukończeniu 18. roku życia",
    fundingEffectiveDate: "2025-08-25",
    algorithmIds: ["td-adult-booster", "tetanus-tetana-adults", "polio-dultavax-adults"],
    coverage: "partial_product_coverage",
    coverageNote: "Dodano produktowe ścieżki Clodivac (dT), monowalentnej Tetana (T) i Dultavax (Td-IPV). Dultavax jest powiązany także z pozycją IPV; nadal wymagana walidacja wszystkich preparatów i schematów.",
  },
  {
    officialPosition: 5,
    name: "Błonica, tężec i krztusiec (Tdap)",
    legalScope: "Błonica, tężec, krztusiec — szczepionka skojarzona; osoby po ukończeniu 18. roku życia",
    fundingEffectiveDate: "2025-08-25",
    algorithmIds: ["tdap-adacel-adults", "tdap-boostrix-adults"],
    coverage: "algorithm_present_needs_validation",
    coverageNote: "Istnieją osobne algorytmy Adacel i Boostrix; nie łączyć ich reguł produktowych.",
  },
  {
    officialPosition: 6,
    name: "HPV",
    legalScope: "HPV — osoby po ukończeniu 18. roku życia",
    fundingEffectiveDate: "2025-08-25",
    algorithmIds: ["gardasil-9", "cervarix"],
    coverage: "algorithm_present_needs_validation",
    coverageNote: "Algorytmy Gardasil 9 i Cervarix są odrębne; zasady programów i finansowania wymagają osobnej weryfikacji.",
  },
  {
    officialPosition: 7,
    name: "Pneumokoki",
    legalScope: "Pneumokoki — osoby po ukończeniu 18. roku życia",
    fundingEffectiveDate: "2025-08-25",
    algorithmIds: ["pneumococci-adults", "pneumococci-prevenar20-adults", "pneumococci-capvaxive-adults", "pneumococci-prevenar13-adults", "pneumococci-pneumovax23-adults"],
    coverage: "partial_product_coverage",
    coverageNote: "Dodano odrębne ścieżki Prevenar 20 (PCV20), Capvaxive (PCV21), Prevenar 13 (PCV13) i Pneumovax 23 (PPSV23), z zachowaniem wspólnego silnika sekwencji. PCV15/Vaxneuvance pozostaje ujęta jako wcześniejsza dawka; dostępność produktu w aptekach wymaga potwierdzenia.",
  },
  {
    officialPosition: 8,
    name: "Półpasiec",
    legalScope: "Półpasiec — osoby po ukończeniu 18. roku życia",
    fundingEffectiveDate: "2025-08-25",
    algorithmIds: ["shingrix"],
    coverage: "algorithm_present_needs_validation",
    coverageNote: "Moduł Shingrix istnieje; wymaga dokończenia walidacji ChPL i scenariuszy.",
  },
  {
    officialPosition: 9,
    name: "Odra, świnka i różyczka (MMR)",
    legalScope: "Odra, świnka, różyczka — szczepionka skojarzona; osoby po ukończeniu 18. roku życia",
    fundingEffectiveDate: "2025-08-25",
    algorithmIds: ["priorix-mmr", "mmr-m-m-rvaxpro-adults"],
    coverage: "partial_product_coverage",
    coverageNote: "Dodano odrębną ścieżkę M-M-RVAXPRO obok Priorix. Produkty mają własne ChPL i różnice w składzie pomocniczym; pozycja wymaga końcowej walidacji obu ścieżek.",
  },
  {
    officialPosition: 10,
    name: "Poliomyelitis (IPV)",
    legalScope: "Poliomyelitis — osoby po ukończeniu 18. roku życia",
    fundingEffectiveDate: "2025-08-25",
    algorithmIds: ["polio-ipv-adults", "polio-dultavax-adults"],
    coverage: "partial_product_coverage",
    coverageNote: "Dodano odrębne ścieżki Imovax Polio i Dultavax (Td-IPV). Pozostałe preparaty skojarzone IPV, w szczególności Tdap-IPV, mają własne algorytmy; pozycja pozostaje częściowa do walidacji wszystkich wariantów.",
  },
  {
    officialPosition: 11,
    name: "WZW A i WZW B",
    legalScope: "WZW A lub WZW B — szczepionka monowalentna lub skojarzona; osoby po ukończeniu 18. roku życia",
    fundingEffectiveDate: "2025-08-25",
    algorithmIds: ["hepatitis-a-adults", "hepatitis-a-avaxim-160-adults", "hepatitis-b-adults", "hepatitis-b-euvax-b-20-adults", "hepatitis-b-hbvaxpro-10-adults", "hepatitis-b-hbvaxpro-40-renal-adults", "hepatitis-b-fendrix-renal-adults", "hepatitis-b-engerix-b-20-renal-adults", "twinrix-adult"],
    coverage: "partial_product_coverage",
    coverageNote: "Dodano ścieżki Havrix Adult, Avaxim 160 U, Engerix B 20 µg w dawce standardowej oraz odrębny podwójny schemat 2 × 20 µg 0–1–2–6 miesięcy w zaawansowanej PChN, Euvax B 20 µg, HBVaxPro 10 µg/ml, HBVaxPro 40 µg/ml (wyłącznie przed dializą i w dializoterapii), Fendrix i Twinrix Adult. Schematy dializacyjne wymagają monitorowania anti-HBs. Nadal wymagana jest walidacja całej rodziny produktów.",
  },
  {
    officialPosition: 12,
    name: "RSV",
    legalScope: "Zakażenia RSV — osoby po ukończeniu 18. roku życia",
    fundingEffectiveDate: "2025-08-25",
    algorithmIds: ["abrysvo", "arexvy"],
    coverage: "algorithm_present_needs_validation",
    coverageNote: "Są osobne ścieżki Abrysvo i Arexvy, które NIZP PZH wymienia jako dostępne w Polsce; nie wolno przenosić wskazań ciążowych ani pozostałych reguł między produktami. mResvia jest dopuszczona w UE dla dorosłych od 18 lat, ale nie figuruje na polskiej liście produktów dostępnych — nie ma aktywnej ścieżki aptecznej; dodaj ją dopiero po potwierdzeniu polskiego obrotu i dostępności.",
  },
  {
    officialPosition: 13,
    name: "Ospa wietrzna",
    legalScope: "Ospa wietrzna — osoby po ukończeniu 18. roku życia",
    fundingEffectiveDate: "2026-02-01",
    algorithmIds: ["varicella-adults", "varicella-varivax-adults"],
    coverage: "partial_product_coverage",
    coverageNote: "Dodano odrębne ścieżki Varilrix i Varivax z osobnymi schematami i ChPL. Pozycja pozostaje częściowa do końcowej walidacji klinicznej, sprawdzenia aktualnej dostępności produktów i pełnych przypadków brzegowych.",
  },
  {
    officialPosition: 14,
    name: "Dur brzuszny",
    legalScope: "Dur brzuszny — osoby po ukończeniu 18. roku życia",
    fundingEffectiveDate: "2026-02-01",
    algorithmIds: ["typhoid-adults", "typhoid-vivotif-adults", "typhoid-ty-whole-cell-adults", "typhoid-tyt-whole-cell-adults"],
    coverage: "partial_product_coverage",
    coverageNote: "Powiązano Typhim Vi, Vivotif oraz pełnokomórkowe Ty i TyT. Produkty mają różne drogi podania, schematy i ograniczenia wiekowe (Ty/TyT przeciwwskazane powyżej 60 lat); nadal wymagana jest weryfikacja dostępności rynkowej i końcowa walidacja.",
  },
  {
    officialPosition: 15,
    name: "Błonica, tężec, krztusiec i poliomyelitis (Tdap-IPV)",
    legalScope: "Błonica, tężec, krztusiec, poliomyelitis — szczepionka skojarzona; osoby po ukończeniu 18. roku życia",
    fundingEffectiveDate: "2026-02-01",
    algorithmIds: ["tdap-ipv-adacel-polio-adults", "tdap-ipv-boostrix-polio-adults"],
    coverage: "partial_product_coverage",
    coverageNote: "Dodano odrębne ścieżki Adacel Polio i Boostrix Polio z osobnymi ChPL. Nadal nie obejmuje wszystkich preparatów DTaP-IPV wymienianych w wykazach i nie stanowi kompletnej ścieżki dla całego katalogu produktów.",
  },
  {
    officialPosition: 16,
    name: "Meningokoki B (MenB)",
    legalScope: "Meningokoki typu B — osoby po ukończeniu 18. roku życia",
    fundingEffectiveDate: "2026-02-01",
    algorithmIds: ["meningococcal-b-bexsero-adults", "meningococcal-b-trumenba-adults"],
    coverage: "partial_product_coverage",
    coverageNote: "Dodano odrębne ścieżki Bexsero i Trumenba z różnymi schematami i ograniczeniami danych wiekowych. Pozostaje częściowe pokrycie ze względu na brak walidacji wszystkich grup ryzyka, produktów i dawek przypominających.",
  },
  {
    officialPosition: 17,
    name: "Meningokoki ACWY (MenACWY)",
    legalScope: "Meningokoki typu ACWY — osoby po ukończeniu 18. roku życia",
    fundingEffectiveDate: "2026-02-01",
    algorithmIds: ["meningococcal-acwy-menquadfi-adults", "meningococcal-acwy-menveo-adults", "meningococcal-acwy-nimenrix-adults"],
    coverage: "partial_product_coverage",
    coverageNote: "Dodano odrębne ścieżki MenQuadfi, Menveo i Nimenrix z własnymi ChPL, schematami i zasadami dawek przypominających. Pozycja pozostaje częściowa do walidacji wszystkich grup ryzyka i krajowych zaleceń boosterów.",
  },
  {
    officialPosition: 18,
    name: "Żółta gorączka",
    legalScope: "Żółta gorączka (febra) — osoby po ukończeniu 18. roku życia",
    fundingEffectiveDate: "2026-02-01",
    algorithmIds: ["yellow-fever-adults"],
    coverage: "partial_product_coverage",
    coverageNote: "Dodano produktową ścieżkę Stamaril. Szczepienie i Międzynarodowe Świadectwo Szczepienia wymagają centrum zatwierdzonego przez WHO; sama obecność w katalogu aptecznym nie nadaje aptece takich uprawnień. Nadal potrzebna niezależna walidacja kliniczna i prawna.",
  },
];

/** Runtime-resolved coverage prevents the catalogue drifting silently from the algorithm registry. */
export function getPharmacyVaccinationCatalogStatus() {
  const registeredIds = new Set(qualificationAlgorithms.map((algorithm) => algorithm.id));
  return pharmacyVaccinationCatalog.map((entry) => ({
    ...entry,
    missingAlgorithmIds: entry.algorithmIds.filter((id) => !registeredIds.has(id)),
    registeredAlgorithmIds: entry.algorithmIds.filter((id) => registeredIds.has(id)),
    allAlgorithmsPresent: entry.algorithmIds.length > 0 && entry.algorithmIds.every((id) => registeredIds.has(id)),
  }));
}
