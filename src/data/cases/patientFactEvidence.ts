import type { PatientCase } from "./shared";

export type PatientFactEvidence = {
  label: string;
  status: "documented" | "patient_reported" | "unknown";
  source: string;
};

/** Returns existing patient facts relevant to the question; empty collections are not negative answers. */
export function getPatientFactEvidence(questionId: string, patient: PatientCase): PatientFactEvidence[] {
  const facts = patient.facts;
  if (!facts) return [];
  const id = questionId.toLocaleLowerCase("pl");
  const evidence: PatientFactEvidence[] = [];
  const add = (label: string, fact: { status: PatientFactEvidence["status"]; source: { description: string } }) => {
    evidence.push({ label, status: fact.status, source: fact.source.description });
  };
  if (/age|adult|patient/.test(id)) add(`Wiek: ${facts.age.value} lat`, facts.age);
  if (/allergy|egg|neomycin|severe-allergy|uncertain-allergy/.test(id)) {
    facts.allergies.forEach((fact) => add(`Alergia: ${fact.value.allergen}${fact.value.reaction ? ` — reakcja: ${fact.value.reaction}` : ""}`, fact));
  }
  if (/risk|immunosuppression|immunocompromised|bleeding-risk|medication/.test(id)) {
    facts.medications.forEach((fact) => add(`Lek: ${fact.value.name}${fact.value.activeIngredient ? ` (${fact.value.activeIngredient})` : ""}`, fact));
  }
  if (/pregnancy|pregnant|gestational/.test(id) && facts.pregnancyWeek) add(`Ciąża: ${facts.pregnancyWeek.value}. tydzień`, facts.pregnancyWeek);
  if (/acute|illness|fever|infection/.test(id) && facts.currentIllness) add(`Aktualny stan: ${facts.currentIllness.value}`, facts.currentIllness);
  if (/risk|immun|transplant|zoster|guillain|myocarditis|bleeding|neuro|healthcare|long-term|postpartum|contact-infant|hpv-existing|active-/.test(id)) {
    facts.conditions.forEach((fact) => add(`Rozpoznanie / czynnik: ${fact.value.replaceAll("_", " ")}`, fact));
  }
  if (/vaccine|vaccination|dose|previous|prior-|history|series|interval|same-product|tbe-product|pneumo-documentation/.test(id)) {
    facts.vaccinationHistory.records.forEach((record) => evidence.push({
      label: `${record.productName} — ${record.date.description || "data nieustalona"}`,
      status: record.status,
      source: record.source.description,
    }));
    if (facts.vaccinationHistory.records.length === 0) evidence.push({
      label: `Brak wpisów; kompletność historii: ${facts.vaccinationHistory.completeness}`,
      status: "unknown",
      source: "Brak wpisu nie potwierdza, że pacjent nie był szczepiony.",
    });
  }
  return evidence;
}
