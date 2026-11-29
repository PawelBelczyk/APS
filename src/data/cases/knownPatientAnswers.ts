import type { PatientCase } from "./shared";
import type { ScreeningAnswer } from "../qualification/types";

/**
 * Prefilluje tylko dane, które można bezpiecznie uznać za udokumentowane.
 * Deklaracja pacjenta pozostaje do sprawdzenia w rozmowie; brak danych nie oznacza „nie”.
 */
export function getKnownPatientAnswers(patient: PatientCase): Record<string, ScreeningAnswer> {
  if (patient.qualificationAlgorithmId !== "pneumococci-adults") return {};

  const answers: Record<string, ScreeningAnswer> = {
    "adult-19-plus": patient.age >= 19 ? "yes" : "no",
  };
  if (patient.age >= 19) answers["age-50-plus-pneumo"] = patient.age >= 50 ? "yes" : "no";

  const facts = patient.facts;
  if (!facts) return answers;

  const documentedConditions = facts.conditions
    .filter((fact) => fact.status === "documented")
    .map((fact) => fact.value);
  if (documentedConditions.includes("hematopoietic_transplant")) answers["transplant-pneumo"] = "yes";
  if (documentedConditions.some((code) => ["immunodeficiency", "immunosuppressive_treatment", "cochlear_implant", "csf_leak"].includes(code))) {
    answers["high-risk-pneumo"] = "yes";
  }
  if (documentedConditions.some((code) => [
    "diabetes", "asthma", "copd", "chronic_lung_disease", "chronic_heart_disease",
    "chronic_kidney_disease", "chronic_liver_disease", "asplenia", "smoking", "alcohol_use_disorder",
  ].includes(code))) {
    answers["risk-factor-pneumo"] = "yes";
  }

  const history = facts.vaccinationHistory;
  const documentedRecords = history.records.filter((record) => record.status === "documented");
  const historyFullyDocumented = history.completeness === "complete"
    && history.records.every((record) => record.status === "documented");

  if (documentedRecords.length > 0) answers["any-pneumo-vaccine"] = "yes";
  else if (historyFullyDocumented) answers["any-pneumo-vaccine"] = "no";

  const productQuestions: Record<string, string[]> = {
    "prior-pcv13": ["pcv13"],
    "prior-pcv15": ["pcv15"],
    "prior-ppsv23": ["ppsv23"],
    "prior-pcv20-21": ["pcv20", "pcv21"],
  };
  for (const [questionId, productIds] of Object.entries(productQuestions)) {
    const found = documentedRecords.some((record) => productIds.includes(record.productId));
    if (found) answers[questionId] = "yes";
    else if (historyFullyDocumented) answers[questionId] = "no";
  }
  if (historyFullyDocumented) {
    answers["prior-pcv10-or-other"] = documentedRecords.some((record) =>
      !["pcv13", "pcv15", "pcv20", "pcv21", "ppsv23"].includes(record.productId),
    ) ? "yes" : "no";
  }

  return answers;
}
