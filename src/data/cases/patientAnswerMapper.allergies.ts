import type { PatientFacts, PatientAllergyFact } from "./patientFacts";
import type { ScreeningAnswer } from "../qualification/types";
import { normalized, setAnswer } from "./patientAnswerMapper.shared";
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

function mapConditionAnswers(facts: PatientFacts, algorithmId: string): Record<string, ScreeningAnswer> {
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

function normalized(value: string): string {
  return value.toLocaleLowerCase("pl-PL").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function allergyMatches(allergy: PatientAllergyFact, terms: string[]): boolean {
  const text = normalized(`${allergy.allergen} ${allergy.reaction ?? ""}`);
  return terms.some((term) => text.includes(normalized(term)));
}

function severeReaction(allergy: PatientAllergyFact): boolean {
  const reaction = normalized(allergy.reaction ?? "");
  return ["anafil", "wstrzas", "obrzęk krtani", "obrzek krtani", "dusz", "utrata przytomnosci", "reakcja ciezka", "reakcja ciężka"]
    .some((term) => reaction.includes(normalized(term)));
}

export function mapAllergyAnswers(facts: PatientFacts, algorithmId: string): Record<string, ScreeningAnswer> {
  const relevantFacts = facts.allergies.filter((fact) => fact.status !== "unknown");
  const allergies = relevantFacts.map((fact) => fact.value);
  const answers: Record<string, ScreeningAnswer> = {};
  const algorithm = algorithmById.get(algorithmId);
  const productTerms = algorithm ? [algorithm.product, algorithm.productId, algorithm.vaccine] : [];
  const eggAllergies = allergies.filter((allergy) =>
    allergyMatches(allergy, ["jajo", "jaja", "białko jaja", "albumina jaja", "egg", "ovalbumin"]),
  );
  const neomycinAllergies = allergies.filter((allergy) =>
    allergyMatches(allergy, ["neomycyna", "neomycin"]),
  );

  if (eggAllergies.length > 0) {
    for (const questionId of allergyQuestions[algorithmId] ?? []) {
      if (questionId === "neomycin" || questionId === "tbe-severe-egg-allergy") continue;
      if (questionId === "egg-allergy" && eggAllergies.some((allergy) => !allergy.reaction?.trim())) {
        setAnswer(answers, algorithmId, questionId, "unknown");
      } else {
        setAnswer(answers, algorithmId, questionId, "yes");
      }
    }
    if (algorithmId === "tick-borne-encephalitis"
      && eggAllergies.some((allergy) => !allergy.reaction?.trim())) {
      setAnswer(answers, algorithmId, "tbe-severe-egg-allergy", "unknown");
    }
  }

  if (algorithmId === "tick-borne-encephalitis") {
    const severeEggReaction = eggAllergies.some(severeReaction);
    if (severeEggReaction) setAnswer(answers, algorithmId, "tbe-severe-egg-allergy", "yes");
  }

  if (neomycinAllergies.some(severeReaction)) {
    setAnswer(answers, algorithmId, "neomycin", "yes");
  } else if (neomycinAllergies.some((allergy) => !allergy.reaction?.trim())) {
    setAnswer(answers, algorithmId, "neomycin", "unknown");
  }

  // Alergia na dowolny lek (np. penicylinę) nie oznacza alergii na szczepionkę.
  // Pytanie o ciężką reakcję po konkretnym preparacie uzupełniamy tylko przy
  // jednoznacznym wskazaniu preparatu/składnika oraz ciężkiej reakcji.
  const productSpecificAllergyFacts = relevantFacts.filter((fact) =>
    allergyMatches(fact.value, productTerms.filter(Boolean)),
  );
  const productSpecificAllergies = productSpecificAllergyFacts.map((fact) => fact.value);
  const documentedSevereProductAllergy = productSpecificAllergyFacts.some(
    (fact) => fact.status === "documented" && severeReaction(fact.value),
  );
  const reportedSevereProductAllergy = productSpecificAllergyFacts.some(
    (fact) => fact.status === "patient_reported" && severeReaction(fact.value),
  );
  if (documentedSevereProductAllergy) {
    setAnswer(answers, algorithmId, "severe-allergy-to-product", "yes");
  } else if (reportedSevereProductAllergy) {
    // Deklaracja ciężkiej reakcji jest sygnałem do oceny, nie potwierdzonym
    // automatycznie przeciwwskazaniem opartym na dokumentacji.
    setAnswer(answers, algorithmId, "uncertain-allergy-history", "yes");
  } else if (productSpecificAllergies.some((allergy) => !allergy.reaction?.trim())) {
    setAnswer(answers, algorithmId, "severe-allergy-to-product", "unknown");
  }

  const unclearRelevantAllergy = facts.allergies.some((fact) =>
    (fact.status === "unknown" || !fact.value.reaction?.trim())
    && allergyMatches(fact.value, [...productTerms.filter(Boolean), "szczepionka"]),
  );
  if (unclearRelevantAllergy) setAnswer(answers, algorithmId, "uncertain-allergy-history", "unknown");

  return answers;
}
