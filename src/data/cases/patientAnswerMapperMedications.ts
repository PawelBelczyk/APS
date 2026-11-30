import type { PatientFacts, PatientMedicationFact, PatientFact } from "./patientFacts";
import type { ScreeningAnswer } from "../qualification/types";
import { normalized, questionRequiresDocumentation, setAnswer } from "./patientAnswerMapperShared";

export function mapMedicationAnswers(facts: PatientFacts, algorithmId: string): Record<string, ScreeningAnswer> {
  const answers: Record<string, ScreeningAnswer> = {};
  const medications = facts.medications.filter((fact) =>
    fact.status !== "unknown" && fact.value.treatmentStatus === "current",
  );
  const anticoagulants = [
    "warfaryna", "acenokumarol", "apiksaban", "rywaroksaban", "dabigatran",
    "edoksaban", "heparyna", "enoksaparyna", "nadroparyna",
  ];
  const searchable = (fact: PatientFact<PatientMedicationFact>) =>
    normalized(`${fact.value.name} ${fact.value.activeIngredient ?? ""}`);
  const isUsableForQuestion = (fact: PatientFact<PatientMedicationFact>, questionId: string) =>
    fact.status === "documented"
    || fact.status === "patient_reported" && !questionRequiresDocumentation(algorithmId, questionId);

  const hasImmunosuppressiveEffect = (fact: PatientFact<PatientMedicationFact>) => {
    const medication = fact.value;
    if (medication.immunosuppressiveEffect === "yes") return true;
    if (medication.immunosuppressiveEffect === "no") return false;
    // High-dose systemic corticosteroid rule: >=20 mg prednisone equivalent/day
    // for >=14 consecutive days. Missing route, dose, or duration is not enough.
    const isSystemicGlucocorticoid = [
      "prednizon", "prednisolon", "metyloprednizolon", "deksametazon",
      "hydrokortyzon", "betametazon",
    ].some((name) => searchable(fact).includes(normalized(name)));
    return isSystemicGlucocorticoid
      && medication.systemic === true
      && typeof medication.prednisoneEquivalentDailyMg === "number"
      && medication.prednisoneEquivalentDailyMg >= 20
      && typeof medication.durationDays === "number"
      && medication.durationDays >= 14;
  };

  const takingImmunosuppressant = (questionId: string) => medications.some((fact) =>
    isUsableForQuestion(fact, questionId) && hasImmunosuppressiveEffect(fact),
  );
  const takingAnticoagulant = medications.some((fact) =>
    isUsableForQuestion(fact, "bleeding-risk")
    && anticoagulants.some((name) => searchable(fact).includes(normalized(name))),
  );

  for (const id of [
    "immunosuppression-flu", "hpv-immunosuppression", "immunosuppression",
    "immunocompromised", "immunosuppression-arexvy", "tbe-immunosuppression",
    "increased-zoster-risk",
  ]) {
    if (takingImmunosuppressant(id)) setAnswer(answers, algorithmId, id, "yes");
  }
  if (takingAnticoagulant) setAnswer(answers, algorithmId, "bleeding-risk", "yes");
  return answers;
}
