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
  if (/breastfeeding|lactation/.test(id) && facts.breastfeeding) {
    add(facts.breastfeeding.value ? "Karmienie piersią: tak" : "Karmienie piersią: nie", facts.breastfeeding);
    if (/priorix-breastfeeding-risk/.test(id) && facts.breastfedChildImmunodeficiency) {
      add(
        facts.breastfedChildImmunodeficiency.value
          ? "U karmionego dziecka zgłoszono niedobór odporności"
          : "U karmionego dziecka nie zgłoszono niedoboru odporności",
        facts.breastfedChildImmunodeficiency,
      );
    }
  }
  if (/family-immunodeficiency/.test(id) && facts.familyImmunodeficiencyHistory) {
    const history = facts.familyImmunodeficiencyHistory;
    add(
      history.value.reported
        ? `Wywiad rodzinny niedoboru odporności: tak; prawidłowa czynność odporności pacjenta: ${history.value.patientImmuneFunctionConfirmed ? "potwierdzona" : "niepotwierdzona"}`
        : "Wywiad rodzinny niedoboru odporności: nie",
      history,
    );
  }
  if (/blood-products|blood-product|immunoglobulin|transfusion|vz ig/.test(id)) {
    const history = facts.bloodProductHistory;
    if (history && history.records.length > 0) {
      history.records.forEach((record) => evidence.push({
        label: `Produkt krwiopochodny: ${record.productName ?? record.kind.replaceAll("_", " ")}${record.dose ? `, dawka/objętość: ${record.dose}` : ""}${record.route ? `, droga: ${record.route === "intravenous" ? "dożylna" : record.route === "intramuscular" ? "domięśniowa" : record.route === "subcutaneous" ? "podskórna" : record.route === "other" ? "inna / nieustalona" : "nieustalona"}` : ""} — ${record.date.description}${record.date.value ? ` (${record.date.value})` : ""}`,
        status: record.status,
        source: record.source.description,
      }));
    } else if (history?.completeness === "complete") {
      evidence.push({
        label: "Brak produktów krwiopochodnych w kompletnej, sprawdzonej historii",
        status: "documented",
        source: "Historia została sprawdzona; brak wpisów dotyczy wyłącznie zadeklarowanego zakresu dokumentacji.",
      });
    } else {
      evidence.push({
        label: `Historia produktów krwiopochodnych: ${history?.completeness ?? "nieustalona"}`,
        status: "unknown",
        source: "Brak wpisu w niepełnej lub nieustalonej historii nie potwierdza, że pacjent nie otrzymał produktu krwiopochodnego.",
      });
    }
  }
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
