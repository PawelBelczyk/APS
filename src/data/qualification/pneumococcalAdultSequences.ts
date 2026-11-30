import type { PneumococcalProductId } from "./pneumococcalProducts";

export type PneumococcalDose = {
  productId: PneumococcalProductId;
  date: string;
};

export type PneumococcalSequenceInput = {
  ageYears: number;
  hasRiskFactor: boolean;
  hasImmunocompromisingCondition?: boolean;
  hasCochlearImplant?: boolean;
  hasCsfLeak?: boolean;
  hasHematopoieticStemCellTransplant?: boolean;
  /** False means the history is incomplete or not supported by records. */
  historyDocumented: boolean;
  doses: PneumococcalDose[];
  /** Assessment date; explicit for deterministic tests and reproducibility. */
  assessedAt: string;
};

export type PneumococcalSequenceResult = {
  status: "not_in_scope" | "insufficient_data" | "specialist_review" | "no_routine_dose_identified" | "candidate_options";
  eligibleByRecommendation: boolean;
  candidateNextProducts: PneumococcalProductId[];
  minimumIntervalDays?: number;
  rationale: string[];
  sourceBasis: string[];
};

const POLISH_RECOMMENDATIONS =
  "PSO 2027, część II.B/VII.C oraz rekomendacje eksperckie Medycyna Praktyczna z 22.07.2026";
const PRODUCT_LABEL = "ChPL konkretnego produktu, punkty 4.1–4.2; nie zastępuje zaleceń sekwencyjnych";
const HIGH_RISK_INTERVAL_DAYS = 56;
const STANDARD_INTERVAL_DAYS = 365;

function daysBetween(earlier: string, later: string): number | undefined {
  const start = Date.parse(`${earlier}T00:00:00Z`);
  const end = Date.parse(`${later}T00:00:00Z`);
  if (!Number.isFinite(start) || !Number.isFinite(end) || end < start) return undefined;
  return Math.floor((end - start) / 86_400_000);
}

function hasShortIntervalRisk(input: PneumococcalSequenceInput): boolean {
  return Boolean(
    input.hasImmunocompromisingCondition ||
    input.hasCochlearImplant ||
    input.hasCsfLeak
  );
}

function result(
  status: PneumococcalSequenceResult["status"],
  eligibleByRecommendation: boolean,
  candidateNextProducts: PneumococcalProductId[],
  rationale: string[],
  minimumIntervalDays?: number,
): PneumococcalSequenceResult {
  return {
    status,
    eligibleByRecommendation,
    candidateNextProducts,
    ...(minimumIntervalDays === undefined ? {} : { minimumIntervalDays }),
    rationale,
    sourceBasis: [POLISH_RECOMMENDATIONS, PRODUCT_LABEL],
  };
}

/**
 * Conservative adult sequence assessment.
 *
 * This evaluates national/expert sequencing recommendations separately from
 * product SmPC dosing. It does not qualify a patient for administration,
 * prescribe a product, or implement the product-specific PPSV23 revaccination
 * clauses from SmPC section 4.2.
 */
export function evaluatePneumococcalAdultSequence(
  input: PneumococcalSequenceInput,
): PneumococcalSequenceResult {
  if (!Number.isFinite(input.ageYears) || input.ageYears < 0) {
    return result("insufficient_data", false, [], ["Wiek jest nieprawidłowy lub nieznany."]);
  }
  if (input.ageYears < 19) {
    return result("not_in_scope", false, [], ["Ten moduł obejmuje dorosłych od 19 lat; dla młodszych pacjentów wymagany jest odrębny schemat pediatryczny."]);
  }

  if (!Number.isFinite(Date.parse(`${input.assessedAt}T00:00:00Z`))) {
    return result("insufficient_data", false, [], ["Data oceny jest nieprawidłowa."]);
  }

  const eligible = input.ageYears >= 50 || input.hasRiskFactor;
  if (!eligible) {
    return result("not_in_scope", false, [], ["Nie spełniono kryterium rekomendacji dla dorosłych: wiek co najmniej 50 lat albo wiek 19–49 lat z czynnikiem ryzyka."]);
  }

  if (input.hasHematopoieticStemCellTransplant) {
    return result("specialist_review", true, [], ["Po przeszczepieniu komórek krwiotwórczych obowiązuje odrębny schemat wielodawkowy. Nie stosuj uproszczonego algorytmu dorosłych."]);
  }

  if (!input.historyDocumented) {
    return result("insufficient_data", true, [], ["Historia szczepień nie jest kompletna i potwierdzona. Nie traktuj braku wpisu ani niepewnej pamięci jako dowodu braku szczepienia."]);
  }

  const validDate = (date: string) => Number.isFinite(Date.parse(`${date}T00:00:00Z`));
  if (input.doses.some((dose) => !validDate(dose.date) || dose.date > input.assessedAt)) {
    return result("insufficient_data", true, [], ["Co najmniej jedna data szczepienia jest nieprawidłowa lub przypada po dacie oceny."]);
  }

  const knownProducts = new Set<PneumococcalProductId>([
    "prevenar-13", "vaxneuvance", "prevenar-20", "capvaxive", "pneumovax-23", "synflorix",
  ]);
  if (input.doses.some((dose) => !knownProducts.has(dose.productId))) {
    return result("specialist_review", true, [], ["W historii znajduje się nierozpoznany preparat."]);
  }
  if (input.doses.some((dose) => dose.productId === "synflorix")) {
    return result("specialist_review", true, [], ["Wcześniejszy schemat pediatryczny PCV10 wymaga indywidualnej interpretacji; nie mapuj go automatycznie na schemat dorosłych."]);
  }

  if (input.doses.length === 0) {
    return result(
      "candidate_options",
      true,
      ["prevenar-20", "capvaxive", "prevenar-13", "vaxneuvance"],
      [
        "Przy udokumentowanym braku wcześniejszych dawek można rozważyć PCV20 lub PCV21 w schemacie jednodawkowym zgodnie z odpowiednimi zaleceniami i ChPL.",
        "PCV13 lub PCV15 mogą być elementem schematu sekwencyjnego z PPSV23; PCV15 nie jest standardowo dostępny w polskim rynku aptecznym.",
        "To lista opcji do pełnej oceny, a nie automatyczny wybór produktu. Sprawdź ChPL, aktualne PSO, dostępność i finansowanie.",
      ],
    );
  }

  const products = new Set(input.doses.map((dose) => dose.productId));
  const hasPCV13 = products.has("prevenar-13");
  const hasPCV15 = products.has("vaxneuvance");
  const hasPCV20 = products.has("prevenar-20");
  const hasPCV21 = products.has("capvaxive");
  const hasPPSV23 = products.has("pneumovax-23");

  if (input.doses.length > 1 || products.size > 1) {
    return result("specialist_review", true, [], [
      "W historii są co najmniej dwie dawki lub różne produkty. Wymagana jest chronologiczna interpretacja całego schematu, wieku w chwili każdej dawki i odstępów.",
      "Nie wolno wyprowadzać kolejnej dawki z samego faktu, że pacjent otrzymał kiedyś PCV i PPSV.",
    ]);
  }

  const lastDose = input.doses[0];
  const elapsedDays = daysBetween(lastDose.date, input.assessedAt);
  if (elapsedDays === undefined) {
    return result("insufficient_data", true, [], ["Nie można obliczyć odstępu od poprzedniej dawki."]);
  }
  const shortIntervalAllowed = hasShortIntervalRisk(input);
  const requiredDays = shortIntervalAllowed ? HIGH_RISK_INTERVAL_DAYS : STANDARD_INTERVAL_DAYS;

  if (hasPCV20) {
    return result("no_routine_dose_identified", true, [], [
      "Po pojedynczej dawce PCV20 ChPL Prevenar 20 nie ustala potrzeby rutynowego ponownego szczepienia kolejną dawką Prevenar 20.",
      "Nie wyznaczaj kolejnej dawki automatycznie; szczególne sytuacje i wcześniejsze szczepienia wymagają odrębnej oceny.",
    ]);
  }
  if (hasPCV21) {
    return result("no_routine_dose_identified", true, [], [
      "Po PCV21 nie proponuj automatycznie kolejnej dawki na podstawie ChPL PCV20. Zweryfikuj aktualną ChPL Capvaxive i pełny kontekst kliniczny.",
    ]);
  }

  if (hasPCV13 || hasPCV15) {
    if (elapsedDays < requiredDays) {
      return result("insufficient_data", true, [], [
        `Od poprzedniej dawki minęło ${elapsedDays} dni; wymagany odstęp w tym uproszczonym schemacie wynosi co najmniej ${requiredDays} dni.`,
        shortIntervalAllowed
          ? "Nie minął nawet skrócony minimalny odstęp 8 tygodni."
          : "Nie potwierdzono czynnika uzasadniającego skrócenie odstępu do 8 tygodni.",
      ], requiredDays);
    }
    if (hasPCV13 && shortIntervalAllowed && elapsedDays < STANDARD_INTERVAL_DAYS) {
      return result("candidate_options", true, ["pneumovax-23"], [
        "Przed upływem standardowych 12 miesięcy po PCV13 krótszy odstęp można rozważyć wyłącznie dla PPSV23 i tylko w określonych grupach wysokiego ryzyka.",
        "Nie rozszerzaj wyjątku 8-tygodniowego na PCV20 ani PCV21. Potwierdź dokładne kryterium ryzyka, datę, aktualne zalecenia i ChPL Pneumovax 23.",
      ], HIGH_RISK_INTERVAL_DAYS);
    }
    return result("candidate_options", true, hasPCV13 ? ["prevenar-20", "capvaxive", "pneumovax-23"] : ["pneumovax-23"], [
      hasPCV13
        ? "Po PCV13 można rozważyć PCV20, PCV21 albo PPSV23 w zależności od krajowych rekomendacji, wieku, ryzyka, dostępności i ChPL. Dla sekwencji PCV13→PPSV23 standardowy odstęp to co najmniej 12 miesięcy, z możliwością skrócenia do co najmniej 8 tygodni w określonych grupach wysokiego ryzyka."
        : "Po PCV15 można rozważyć PPSV23 jako dawkę uzupełniającą; odstęp zależy od ryzyka. Produkt jest realizowany w Polsce głównie w ramach zakupu centralnego, nie zwykłej sprzedaży aptecznej.",
      "PPSV23 ma własne przeciwwskazania, środki ostrożności i zasady ponownego szczepienia w ChPL. Dostępność produktu musi zostać sprawdzona niezależnie.",
    ], requiredDays);
  }

  if (hasPPSV23) {
    if (elapsedDays < STANDARD_INTERVAL_DAYS) {
      return result("insufficient_data", true, [], [
        `Od PPSV23 minęło ${elapsedDays} dni; w rekomendowanym schemacie przejścia do PCV należy zachować co najmniej 12 miesięcy.`,
        "Nie przenoś krótszego odstępu z sekwencji PCV→PPSV23 na sekwencję PPSV23→PCV.",
      ], STANDARD_INTERVAL_DAYS);
    }
    return result("candidate_options", true, ["prevenar-20", "capvaxive"], [
      "Po wcześniejszym PPSV23 można rozważyć PCV20 lub PCV21 po co najmniej 12 miesiącach, zgodnie z rekomendacjami dla dorosłych.",
      "Nie utożsamiaj tej sekwencji z zasadami ponownego podania PPSV23 z punktu 4.2 jego ChPL.",
    ], STANDARD_INTERVAL_DAYS);
  }

  return result("specialist_review", true, [], [
    "Nie można bezpiecznie sklasyfikować historii szczepień według uproszczonego schematu. Wymagana indywidualna weryfikacja dokumentacji i ChPL.",
  ]);
}
