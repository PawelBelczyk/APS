/** Ustrukturyzowane fakty pacjenta. Brak wpisu oznacza brak danych, a nie odpowiedź „nie”. */

export type PatientFactStatus = "documented" | "patient_reported" | "unknown";
export type PatientFactSourceKind = "medical_record" | "patient_statement" | "caregiver_statement" | "scenario_record" | "other";

export type PatientFactSource = {
  kind: PatientFactSourceKind;
  description: string;
  recordedAt?: string;
};

export type PatientFact<T> = {
  value: T;
  status: PatientFactStatus;
  source: PatientFactSource;
};

export type PatientConditionCode =
  | "diabetes"
  | "asthma"
  | "copd"
  | "chronic_lung_disease"
  | "chronic_heart_disease"
  | "chronic_kidney_disease"
  | "chronic_liver_disease"
  | "immunodeficiency"
  | "immunosuppressive_treatment"
  | "asplenia"
  | "hematopoietic_transplant"
  | "solid_organ_transplant"
  | "cochlear_implant"
  | "csf_leak"
  | "smoking"
  | "alcohol_use_disorder"
  | "severe_immunodeficiency"
  | "hpv_infection"
  | "active_herpes_zoster"
  | "history_herpes_zoster"
  | "guillain_barre_syndrome"
  | "myocarditis_after_covid_vaccine"
  | "pericarditis_after_covid_vaccine"
  | "thrombocytopenia"
  | "coagulation_disorder"
  | "progressive_neurological_disease"
  | "encephalopathy_after_pertussis_vaccine"
  | "guillain_barre_after_tetanus_toxoid"
  | "neurological_disease"
  | "healthcare_worker"
  | "long_term_care_resident"
  | "postpartum"
  | "pregnancy_at_risk_of_preterm_birth"
  | "close_contact_with_infant"
  | "other";

export type PatientAllergyFact = {
  allergen: string;
  reaction?: string;
};

export type PatientMedicationFact = {
  name: string;
  activeIngredient?: string;
  purpose?: string;
  /** Current, past, or unknown treatment status; absent means unknown. */
  treatmentStatus?: "current" | "past" | "unknown";
  /** Explicitly assessed immunosuppressive effect for this patient and regimen. */
  immunosuppressiveEffect?: "yes" | "no" | "unknown";
  /** Systemic route and dose/duration are required before applying the high-dose GCS rule. */
  systemic?: boolean;
  prednisoneEquivalentDailyMg?: number;
  durationDays?: number;
};

/** Zapis konkretnej odpowiedzi z rozmowy, zachowujący jej treść i pochodzenie. */
export type PatientInterviewFact = {
  questionId: string;
  answer: "yes" | "no" | "unknown";
  response: string;
  status: "patient_reported";
  source: PatientFactSource;
};

export type VaccinationDate = {
  /** ISO YYYY-MM-DD tylko gdy znana jest dokładna data. */
  value: string | null;
  precision: "exact" | "approximate" | "unknown";
  description: string;
};

export type PatientVaccinationRecord = {
  productId: string;
  productName: string;
  vaccine: string;
  date: VaccinationDate;
  doseNumber?: number;
  status: PatientFactStatus;
  source: PatientFactSource;
};

export type VaccinationHistory = {
  /** complete oznacza, że w scenariuszu sprawdzono kompletną historię. */
  completeness: "complete" | "partial" | "unknown";
  records: PatientVaccinationRecord[];
};

export type PatientFacts = {
  age: PatientFact<number>;
  conditions: PatientFact<PatientConditionCode>[];
  allergies: PatientFact<PatientAllergyFact>[];
  medications: PatientFact<PatientMedicationFact>[];
  pregnancyWeek: PatientFact<number> | null;
  currentIllness: PatientFact<string> | null;
  vaccinationHistory: VaccinationHistory;
  /** Odpowiedzi z rozmów zapisane dla danego pacjenta, niezależnie od algorytmu. */
  interviewAnswers?: PatientInterviewFact[];
};

export function createScenarioFact<T>(value: T, description: string): PatientFact<T> {
  return {
    value,
    status: "documented",
    source: { kind: "scenario_record", description },
  };
}

export function createPatientReportedFact<T>(value: T, description: string): PatientFact<T> {
  return {
    value,
    status: "patient_reported",
    source: { kind: "patient_statement", description },
  };
}

export function createScenarioPatientFacts(input: {
  age: number;
  conditions?: PatientFact<PatientConditionCode>[];
  allergies?: PatientFact<PatientAllergyFact>[];
  medications?: PatientFact<PatientMedicationFact>[];
  pregnancyWeek?: PatientFact<number> | null;
  currentIllness?: PatientFact<string> | null;
  vaccinations?: PatientVaccinationRecord[];
  vaccinationHistoryCompleteness?: VaccinationHistory["completeness"];
  interviewAnswers?: PatientInterviewFact[];
}): PatientFacts {
  return {
    age: createScenarioFact(input.age, "Wiek określony w scenariuszu pacjenta."),
    conditions: input.conditions ?? [],
    allergies: input.allergies ?? [],
    medications: input.medications ?? [],
    pregnancyWeek: input.pregnancyWeek ?? null,
    currentIllness: input.currentIllness ?? null,
    vaccinationHistory: {
      completeness: input.vaccinationHistoryCompleteness ?? "unknown",
      records: input.vaccinations ?? [],
    },
    interviewAnswers: input.interviewAnswers ?? [],
  };
}
