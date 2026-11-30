import {
  createPatientReportedFact,
  type PatientConditionCode,
  type PatientFacts,
  type PatientVaccinationRecord,
  type VaccinationDate,
} from "../../data/cases/patientFacts";

export type PatientProfileInput =
  | { kind: "condition"; code: string; label: string }
  | { kind: "allergy"; allergen: string; reaction: string }
  | { kind: "medication"; name: string; activeIngredient: string; purpose: string; treatmentStatus?: "current" | "past" | "unknown"; immunosuppressiveEffect?: "yes" | "no" | "unknown"; systemic?: "yes" | "no" | "unknown"; prednisoneEquivalentDailyMg?: string; durationDays?: string; evidenceStatus?: "documented" | "patient_reported" }
  | { kind: "pregnancy"; week: number }
  | { kind: "illness"; description: string };

const patientStatementSource =
  "Informacja przekazana przez pacjenta podczas rozmowy w symulacji.";

/** Aktualizuje profil pacjenta bez zależności od Reacta ani komponentów UI. */
export function addPatientReportedFact(
  currentFacts: PatientFacts,
  input: PatientProfileInput,
): PatientFacts {
  switch (input.kind) {
    case "condition":
      return {
        ...currentFacts,
        conditions: [
          ...currentFacts.conditions.filter((item) => item.value !== input.code),
          createPatientReportedFact(input.code as PatientConditionCode, patientStatementSource),
        ],
      };
    case "allergy":
      return {
        ...currentFacts,
        allergies: [
          ...currentFacts.allergies.filter(
            (item) => item.value.allergen.toLowerCase() !== input.allergen.toLowerCase(),
          ),
          createPatientReportedFact(
            { allergen: input.allergen, reaction: input.reaction || undefined },
            patientStatementSource,
          ),
        ],
      };
    case "medication":
      return {
        ...currentFacts,
        medications: [
          ...currentFacts.medications.filter(
            (item) => item.value.name.toLowerCase() !== input.name.toLowerCase(),
          ),
          {
            value: {
              name: input.name,
              activeIngredient: input.activeIngredient || undefined,
              purpose: input.purpose || undefined,
              treatmentStatus: input.treatmentStatus ?? "unknown",
              immunosuppressiveEffect: input.immunosuppressiveEffect ?? "unknown",
              systemic: !input.systemic || input.systemic === "unknown" ? undefined : input.systemic === "yes",
              prednisoneEquivalentDailyMg: input.prednisoneEquivalentDailyMg?.trim() ? Number(input.prednisoneEquivalentDailyMg) : undefined,
              durationDays: input.durationDays?.trim() ? Number(input.durationDays) : undefined,
            },
            status: input.evidenceStatus ?? "patient_reported",
            source: input.evidenceStatus === "documented"
              ? { kind: "medical_record", description: "Informacja zweryfikowana przez farmaceutę w dokumentacji." }
              : { kind: "patient_statement", description: patientStatementSource },
          },
        ],
      };
    case "pregnancy":
      return {
        ...currentFacts,
        pregnancyWeek: createPatientReportedFact(input.week, patientStatementSource),
      };
    case "illness":
      return {
        ...currentFacts,
        currentIllness: createPatientReportedFact(input.description, patientStatementSource),
      };
  }
}

export function addPatientReportedVaccination(
  currentFacts: PatientFacts,
  input: { productId: string; productName: string; date: string; precision: "exact" | "approximate" },
): PatientFacts {
  const date: VaccinationDate = {
    value: input.date || null,
    precision: input.date ? input.precision : "unknown",
    description: input.date
      ? input.precision === "exact" ? "Data podana podczas rozmowy." : "Przybliżona data podana podczas rozmowy."
      : "Pacjent nie pamięta daty podania.",
  };
  const vaccination: PatientVaccinationRecord = {
    productId: input.productId,
    productName: input.productName,
    vaccine: "pneumococci",
    date,
    status: "patient_reported",
    source: {
      kind: "patient_statement",
      description: "Informacja przekazana przez pacjenta podczas symulowanej rozmowy.",
    },
  };

  return {
    ...currentFacts,
    vaccinationHistory: {
      // Deklarowany wpis nie może pozostawić historii oznaczonej jako kompletna.
      // Wymaga potwierdzenia w dokumentacji, nawet jeśli wcześniejsza historia była kompletna.
      completeness: "partial",
      records: [...currentFacts.vaccinationHistory.records, vaccination],
    },
  };
}

/**
 * Usuwa wyłącznie odpowiedzi wywiadu, które zostały zastąpione przez nowe,
 * jawnie mapowane fakty. Pozostałe odpowiedzi pacjenta zostają zachowane.
 */
export function removeSupersededInterviewAnswers(
  facts: PatientFacts,
  mappedAnswers: Record<string, unknown>,
): PatientFacts {
  return {
    ...facts,
    interviewAnswers: (facts.interviewAnswers ?? []).filter(
      (answer) => !(answer.questionId in mappedAnswers),
    ),
  };
}
