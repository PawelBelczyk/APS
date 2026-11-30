import type { PatientFacts, PatientMedicationFact, PatientFact } from "./patientFacts";
import type { ScreeningAnswer } from "../qualification/types";
import { normalized, questionRequiresDocumentation, setAnswer } from "./patientAnswerMapper.shared";
export function mapMedicationAnswers(facts: PatientFacts, algorithmId: string): Record<string, ScreeningAnswer> {
  const medications = facts.medications.filter((fact) => fact.status !== "unknown");
  const answers: Record<string, ScreeningAnswer> = {};
  const immunosuppressants = [
    "prednizon", "prednisolon", "metotreksat", "azatiopryna", "mykofenolan",
    "cyklosporyna", "takrolimus", "rytuksymab", "adalimumab", "infliksymab",
    "etanercept", "tofacitinib", "baricytynib", "upadacytynib", "sirolimus",
  ];
  const anticoagulants = [
    "warfaryna", "acenokumarol", "apiksaban", "rywaroksaban", "dabigatran",
    "edoksaban", "heparyna", "enoksaparyna", "nadroparyna",
  ];
  const searchable = (fact: PatientFact<PatientMedicationFact>) =>
    normalized(`${fact.value.name} ${fact.value.activeIngredient ?? ""}`);
  const isUsableForQuestion = (fact: PatientFact<PatientMedicationFact>, questionId: string) =>
    fact.status === "documented"
    || fact.status === "patient_reported" && !questionRequiresDocumentation(algorithmId, questionId);
  const takingImmunosuppressant = (questionId: string) => medications.some((fact) =>
    isUsableForQuestion(fact, questionId)
    && immunosuppressants.some((name) => searchable(fact).includes(normalized(name))),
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
