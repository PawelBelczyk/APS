import {
  createPatientReportedFact,
  type PatientConditionCode,
  type PatientFacts,
  type PatientVaccinationRecord,
  type PatientBloodProductKind,
  type PatientBloodProductRoute,
  type PatientBloodProductRecord,
  type VaccinationDate,
} from "../../data/cases/patientFacts";

export type PatientProfileInput =
  | { kind: "condition"; code: string; label: string }
  | { kind: "allergy"; allergen: string; reaction: string }
  | { kind: "medication"; name: string; activeIngredient: string; purpose: string }
  | { kind: "pregnancy"; week: number }
  | { kind: "illness"; description: string }
  | { kind: "breastfeeding"; value: boolean; childImmunodeficiency?: boolean | null; childEvidenceStatus?: "patient_reported" | "documented" }
  | { kind: "family-immunodeficiency"; reported: boolean; patientImmuneFunctionConfirmed: boolean; evidenceStatus: "patient_reported" | "documented" }
  | { kind: "blood-product"; productKind: PatientBloodProductKind; productName: string; dose?: string; route?: PatientBloodProductRoute; date: string; precision: "exact" | "approximate"; evidenceStatus: "patient_reported" | "documented" }
  | { kind: "blood-product-history-status"; completeness: "complete" | "partial" | "unknown" };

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
          createPatientReportedFact(
            {
              name: input.name,
              activeIngredient: input.activeIngredient || undefined,
              purpose: input.purpose || undefined,
            },
            patientStatementSource,
          ),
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
    case "breastfeeding":
      return {
        ...currentFacts,
        breastfeeding: createPatientReportedFact(input.value, patientStatementSource),
        breastfedChildImmunodeficiency: !input.value || input.childImmunodeficiency === null || input.childImmunodeficiency === undefined
          ? null
          : input.childEvidenceStatus === "documented"
            ? {
                value: input.childImmunodeficiency,
                status: "documented",
                source: { kind: "medical_record", description: "Informacja o stanie odporności dziecka potwierdzona w dokumentacji medycznej." },
              }
            : createPatientReportedFact(input.childImmunodeficiency, patientStatementSource),
      };
    case "family-immunodeficiency":
      return {
        ...currentFacts,
        familyImmunodeficiencyHistory: input.evidenceStatus === "documented"
          ? {
              value: { reported: input.reported, patientImmuneFunctionConfirmed: input.patientImmuneFunctionConfirmed },
              status: "documented",
              source: { kind: "medical_record", description: "Informacja potwierdzona w dokumentacji medycznej." },
            }
          : createPatientReportedFact({
              reported: input.reported,
              patientImmuneFunctionConfirmed: input.patientImmuneFunctionConfirmed,
            }, patientStatementSource),
      };
    case "blood-product-history-status":
      return {
        ...currentFacts,
        bloodProductHistory: {
          completeness: input.completeness,
          records: currentFacts.bloodProductHistory?.records ?? [],
        },
      };
    case "blood-product": {
      const date: VaccinationDate = {
        value: input.date || null,
        precision: input.date ? input.precision : "unknown",
        description: input.date
          ? input.evidenceStatus === "documented"
            ? input.precision === "exact" ? "Data potwierdzona w dokumentacji." : "Przybliżona data potwierdzona w dokumentacji."
            : input.precision === "exact" ? "Data podana podczas rozmowy." : "Przybliżona data podana podczas rozmowy."
          : "Pacjent nie pamięta daty podania.",
      };
      const record: PatientBloodProductRecord = {
        kind: input.productKind,
        productName: input.productName.trim() || undefined,
        dose: input.dose?.trim() || undefined,
        route: input.route ?? "unknown",
        date,
        status: input.evidenceStatus,
        source: input.evidenceStatus === "documented"
          ? { kind: "medical_record", description: "Produkt i data potwierdzone w dokumentacji medycznej." }
          : { kind: "patient_statement", description: patientStatementSource },
      };
      const history = currentFacts.bloodProductHistory ?? { completeness: "unknown" as const, records: [] };
      return {
        ...currentFacts,
        bloodProductHistory: {
          completeness: history.completeness === "unknown" ? "partial" : history.completeness,
          records: [...history.records, record],
        },
      };
    }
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
      completeness: currentFacts.vaccinationHistory.completeness === "unknown"
        ? "partial" : currentFacts.vaccinationHistory.completeness,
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
