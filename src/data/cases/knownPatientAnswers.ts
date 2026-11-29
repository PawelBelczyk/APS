import type { PatientCase } from "./shared";
import type { PatientFacts, PatientConditionCode, PatientVaccinationRecord } from "./patientFacts";
import type { ScreeningAnswer } from "../qualification/types";

const chronicRiskConditions: PatientConditionCode[] = [
  "diabetes", "asthma", "copd", "chronic_lung_disease", "chronic_heart_disease",
  "chronic_kidney_disease", "chronic_liver_disease", "asplenia", "smoking", "alcohol_use_disorder",
];
const highRiskPneumoConditions: PatientConditionCode[] = [
  "immunodeficiency", "immunosuppressive_treatment", "cochlear_implant", "csf_leak",
];
const immuneConditions: PatientConditionCode[] = ["immunodeficiency", "immunosuppressive_treatment", "hematopoietic_transplant"];

function mapAgeAnswers(patient: PatientCase): Record<string, ScreeningAnswer> {
  const age = patient.facts?.age.value ?? patient.age;
  const answers: Record<string, ScreeningAnswer> = {};
  const ageQuestions: Array<[string, (value: number) => boolean]> = [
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
  ];
  const questionIds = new Set(patient.qualificationAlgorithmId === "pneumococci-adults"
    ? ["adult-19-plus", "age-50-plus-pneumo"]
    : ageQuestions.map(([id]) => id));
  for (const [id, eligible] of ageQuestions) {
    if (questionIds.has(id)) answers[id] = eligible(age) ? "yes" : "no";
  }
  if (patient.qualificationAlgorithmId === "pneumococci-adults") {
    answers["age-50-plus-pneumo"] = age >= 50 ? "yes" : "no";
  }
  if (patient.qualificationAlgorithmId === "influenza-adults") answers["age-60-plus-flu"] = age >= 60 ? "yes" : "no";
  if (patient.qualificationAlgorithmId === "shingrix") {
    answers["age-50-plus"] = age >= 50 ? "yes" : "no";
    answers["age-18-49"] = age >= 18 && age < 50 ? "yes" : "no";
  }
  if (patient.qualificationAlgorithmId === "arexvy") {
    answers["age-50-plus"] = age >= 50 ? "yes" : "no";
    answers["age-18-plus"] = age >= 18 ? "yes" : "no";
  }
  if (patient.qualificationAlgorithmId === "abrysvo") {
    answers["abrysvo-age-50-plus"] = age >= 50 ? "yes" : "no";
    answers["abrysvo-age-18-plus"] = age >= 18 ? "yes" : "no";
  }
  return answers;
}

function mapDocumentedConditionAnswers(
  facts: PatientFacts,
  algorithmId: string,
): Record<string, ScreeningAnswer> {
  const conditions = facts.conditions
    .filter((fact) => fact.status === "documented")
    .map((fact) => fact.value);
  const has = (codes: PatientConditionCode[]) => conditions.some((code) => codes.includes(code));
  const answers: Record<string, ScreeningAnswer> = {};

  if (algorithmId === "pneumococci-adults") {
    if (conditions.includes("hematopoietic_transplant")) answers["transplant-pneumo"] = "yes";
    if (has(highRiskPneumoConditions)) answers["high-risk-pneumo"] = "yes";
    if (has(chronicRiskConditions)) answers["risk-factor-pneumo"] = "yes";
  }
  if (algorithmId === "influenza-adults") {
    if (has(immuneConditions)) answers["immunosuppression-flu"] = "yes";
    if (has(chronicRiskConditions)) answers["chronic-risk-flu"] = "yes";
  }
  if (algorithmId === "covid19-adults") {
    if (has(immuneConditions) || has(chronicRiskConditions)) answers["covid-risk-group"] = "yes";
    // A generic immune condition is not enough to assert severe immunodeficiency.
  }
  if (algorithmId === "gardasil-9" || algorithmId === "cervarix") {
    if (has(immuneConditions)) answers["hpv-immunosuppression"] = "yes";
  }
  if (algorithmId === "shingrix") {
    if (has(immuneConditions)) answers["immunosuppression"] = "yes";
  }
  if (algorithmId === "abrysvo") {
    if (has(immuneConditions)) answers["immunocompromised"] = "yes";
  }
  if (algorithmId === "arexvy") {
    if (has(immuneConditions)) answers["immunosuppression-arexvy"] = "yes";
  }
  if (algorithmId === "tick-borne-encephalitis") {
    if (has(immuneConditions)) answers["tbe-immunosuppression"] = "yes";
  }
  return answers;
}

function mapVaccinationAnswers(
  facts: PatientFacts,
  algorithmId: string,
): Record<string, ScreeningAnswer> {
  const records = facts.vaccinationHistory.records;
  const answers: Record<string, ScreeningAnswer> = {};
  const matching = (predicate: (record: PatientVaccinationRecord) => boolean) => records.filter(predicate);
  const isDocumented = (record: PatientVaccinationRecord) => record.status === "documented";
  const pneumo = algorithmId === "pneumococci-adults";
  if (pneumo) {
    const relevant = matching((record) => record.vaccine === "pneumococci");
    const documented = relevant.filter(isDocumented);
    const reported = relevant.filter((record) => record.status === "patient_reported");
    const confirmedHistoryComplete = facts.vaccinationHistory.completeness === "complete"
      && relevant.every(isDocumented);
    const knownRecords = [...documented, ...reported];

    if (knownRecords.length > 0) answers["any-pneumo-vaccine"] = "yes";
    else if (confirmedHistoryComplete) answers["any-pneumo-vaccine"] = "no";

    const products: Record<string, string[]> = {
      "prior-pcv13": ["pcv13"],
      "prior-pcv15": ["pcv15"],
      "prior-ppsv23": ["ppsv23"],
      "prior-pcv20-21": ["pcv20", "pcv21"],
      "prior-pcv10-or-other": ["pcv10", "pcv7", "other"],
    };
    for (const [questionId, productIds] of Object.entries(products)) {
      const found = knownRecords.some((record) => productIds.includes(record.productId));
      if (found) answers[questionId] = "yes";
      else if (confirmedHistoryComplete) answers[questionId] = "no";
    }
    return answers;
  }

  const vaccineRecords = matching((record) =>
    record.vaccine === algorithmId
    || (algorithmId === "gardasil-9" || algorithmId === "cervarix") && record.vaccine === "hpv"
    || (algorithmId === "abrysvo" || algorithmId === "arexvy") && record.vaccine === "rsv"
    || algorithmId === "tick-borne-encephalitis" && record.vaccine === "kzm",
  );
  if (vaccineRecords.length === 0) return answers;
  const hasDocumentedRecord = vaccineRecords.some(isDocumented);
  const hasReportedRecord = vaccineRecords.some((record) => record.status === "patient_reported");
  const historyPositive: ScreeningAnswer = hasDocumentedRecord || hasReportedRecord ? "yes" : "unknown";

  if (algorithmId === "gardasil-9" || algorithmId === "cervarix") {
    answers["hpv-previous-doses"] = historyPositive;
    answers["hpv-dose-records"] = hasDocumentedRecord ? "yes" : "unknown";
    const expectedProduct = algorithmId === "gardasil-9" ? "gardasil-9" : "cervarix";
    const matchingProduct = vaccineRecords.some((record) => record.productId === expectedProduct);
    const otherProduct = vaccineRecords.some((record) => record.productId !== expectedProduct);
    answers["hpv-same-product"] = matchingProduct ? "yes" : otherProduct ? "no" : "unknown";
  }
  if (algorithmId === "shingrix") answers["shingrix-dose-history"] = historyPositive;
  if (algorithmId === "abrysvo" || algorithmId === "arexvy") answers["previous-dose"] = historyPositive;
  if (algorithmId === "tick-borne-encephalitis") {
    answers["tbe-dose-history"] = historyPositive;
    answers["tbe-dose-records"] = hasDocumentedRecord ? "yes" : "unknown";
    const productKnown = vaccineRecords.some((record) => ["fsme-immun", "encepur"].includes(record.productId));
    if (productKnown) answers["tbe-product"] = "yes";
    if (vaccineRecords.some((record) => record.productId === "fsme-immun")) answers["tbe-fsme-product"] = "yes";
  }
  return answers;
}

/**
 * Łączy fakty pacjenta z pytaniami algorytmu.
 * Automatycznie uzupełnia tylko dane udokumentowane oraz jednoznaczne dodatnie
 * deklaracje dotyczące konkretnego preparatu. Brak wpisu nigdy nie tworzy odpowiedzi „no”.
 */
export function getKnownPatientAnswers(patient: PatientCase): Record<string, ScreeningAnswer> {
  const answers = mapAgeAnswers(patient);
  const facts = patient.facts;
  if (!facts) return answers;

  Object.assign(answers, mapDocumentedConditionAnswers(facts, patient.qualificationAlgorithmId ?? ""));
  Object.assign(answers, mapVaccinationAnswers(facts, patient.qualificationAlgorithmId ?? ""));
  // Odpowiedzi już zebrane w rozmowie mają pierwszeństwo przed automatycznym
  // prefilllem z dokumentacji, ponieważ mogą zawierać nowsze ustalenia.
  for (const interviewFact of facts.interviewAnswers ?? []) {
    answers[interviewFact.questionId] = interviewFact.answer;
  }
  return answers;
}
