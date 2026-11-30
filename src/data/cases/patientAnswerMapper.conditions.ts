import type { PatientFacts, PatientConditionCode } from "./patientFacts";
import type { ScreeningAnswer } from "../qualification/types";
import { questionRequiresDocumentation, setAnswer } from "./patientAnswerMapper.shared";
const chronicRiskConditions: PatientConditionCode[] = [
  "diabetes", "asthma", "copd", "chronic_lung_disease", "chronic_heart_disease",
  "chronic_kidney_disease", "chronic_liver_disease", "asplenia", "smoking", "alcohol_use_disorder",
];
const highRiskPneumoConditions: PatientConditionCode[] = [
  "immunodeficiency", "immunosuppressive_treatment", "cochlear_implant", "csf_leak",
];
const immuneConditions: PatientConditionCode[] = [
  "immunodeficiency", "immunosuppressive_treatment", "hematopoietic_transplant",
];
const allergyQuestions: Record<string, string[]> = {
  "influenza-adults": ["egg-allergy-flu"],
  "tick-borne-encephalitis": ["tbe-encepur-egg-allergy", "tbe-fsme-egg-allergy", "tbe-severe-egg-allergy"],
  "priorix-mmr": ["egg-allergy", "neomycin"],
};

function mapAgeAnswers(patient: PatientCase, algorithmId: string): Record<string, ScreeningAnswer> {
  const age = patient.facts?.age.value ?? patient.age;
  const answers: Record<string, ScreeningAnswer> = {};
  const thresholds: Array<[string, (value: number) => boolean]> = [
    ["adult-19-plus", (value) => value >= 19],
    ["adult-18-plus-flu", (value) => value >= 18],
    ["covid-adult-18-plus", (value) => value >= 18],
    ["hpv-adult-18-plus", (value) => value >= 18],
    ["hpv-age-eligible", (value) => value >= 9],
    ["hpv-adult-over26", (value) => value >= 27],
    ["adult-18-plus-rsv", (value) => value >= 18],
    ["tbe-adult-18-plus", (value) => value >= 18],
    ["adult-18-plus-mmr", (value) => value >= 18],
    ["adult-18-plus-pertussis", (value) => value >= 18],
    ["adult-patient", (value) => value >= 18],
    ["age-50-plus-pneumo", (value) => value >= 50],
    ["age-60-plus-flu", (value) => value >= 60],
    ["age-50-plus", (value) => value >= 50],
    ["age-18-49", (value) => value >= 18 && value < 50],
    ["abrysvo-age-50-plus", (value) => value >= 50],
    ["abrysvo-age-18-plus", (value) => value >= 18],
    ["age-18-plus", (value) => value >= 18],
  ];
  for (const [questionId, predicate] of thresholds) {
    setAnswer(answers, algorithmId, questionId, predicate(age) ? "yes" : "no");
  }
  return answers;
}

function questionRequiresDocumentation(algorithmId: string, questionId: string): boolean {
  const question = algorithmById.get(algorithmId)?.questions.find((item) => item.id === questionId);
  return question ? requiresDocumentedEvidence(question) : false;
}

export function mapConditionAnswers(facts: PatientFacts, algorithmId: string): Record<string, ScreeningAnswer> {
  const answers: Record<string, ScreeningAnswer> = {};
  const has = (codes: PatientConditionCode[], questionId: string) =>
    facts.conditions.some((fact) =>
      codes.includes(fact.value)
      && fact.status !== "unknown"
      && (fact.status === "documented"
        || algorithmId !== "pneumococci-adults"
          && fact.status === "patient_reported"
          && !questionRequiresDocumentation(algorithmId, questionId)),
    );
  const mappings: Array<[string, PatientConditionCode[]]> = [
    ["risk-factor-pneumo", chronicRiskConditions],
    ["high-risk-pneumo", highRiskPneumoConditions],
    ["transplant-pneumo", ["hematopoietic_transplant"]],
    ["chronic-risk-flu", chronicRiskConditions],
    ["immunosuppression-flu", immuneConditions],
    ["covid-risk-group", [...immuneConditions, ...chronicRiskConditions]],
    ["hpv-immunosuppression", immuneConditions],
    ["immunosuppression", immuneConditions],
    ["abrysvo-increased-risk", [...immuneConditions, ...chronicRiskConditions]],
    ["increased-risk", [...immuneConditions, ...chronicRiskConditions]],
    ["immunocompromised", immuneConditions],
    ["immunosuppression-arexvy", immuneConditions],
    ["tbe-immunosuppression", immuneConditions],
    ["increased-zoster-risk", immuneConditions],
    ["immunodeficiency-review", ["immunodeficiency", "immunosuppressive_treatment", "hematopoietic_transplant"]],
    ["covid-severe-immunodeficiency", ["severe_immunodeficiency"]],
    ["priorix-confirmed-severe-immunodeficiency", ["severe_immunodeficiency"]],
    ["severe-immunodeficiency", ["severe_immunodeficiency"]],
    ["hpv-existing-infection", ["hpv_infection"]],
    ["active-zoster", ["active_herpes_zoster"]],
    ["past-zoster", ["history_herpes_zoster"]],
    ["guillain-barre-history", ["guillain_barre_syndrome"]],
    ["gb-history", ["guillain_barre_syndrome"]],
    ["covid-myocarditis-history", ["myocarditis_after_covid_vaccine", "pericarditis_after_covid_vaccine"]],
    ["bleeding-risk", ["thrombocytopenia", "coagulation_disorder"]],
    ["progressive-neuro-disease-pertussis", ["progressive_neurological_disease"]],
    ["encephalopathy-after-pertussis", ["encephalopathy_after_pertussis_vaccine"]],
    ["gbs-after-tetanus-toxoid", ["guillain_barre_after_tetanus_toxoid"]],
    ["tbe-neurological-history", ["neurological_disease"]],
    ["covid-healthcare-worker", ["healthcare_worker"]],
    ["healthcare-worker-pertussis", ["healthcare_worker"]],
    ["covid-long-term-care", ["long_term_care_resident"]],
    ["postpartum-flu", ["postpartum"]],
    ["contact-infant-pertussis", ["close_contact_with_infant"]],
  ];
  for (const [questionId, codes] of mappings) {
    if (has(codes, questionId)) setAnswer(answers, algorithmId, questionId, "yes");
  }

  const pregnancy = facts.pregnancyWeek;
  if (pregnancy && pregnancy.status !== "unknown"
    && pregnancy.value >= 20
    && facts.conditions.some((fact) =>
      fact.value === "pregnancy_at_risk_of_preterm_birth"
      && fact.status !== "unknown"
      && (fact.status === "documented"
        || !questionRequiresDocumentation(algorithmId, "pregnancy-preterm-exception-pertussis")),
    )) {
    setAnswer(answers, algorithmId, "pregnancy-preterm-exception-pertussis", "yes");
  }
  return answers;
}
