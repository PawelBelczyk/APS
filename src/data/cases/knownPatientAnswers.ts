import type { PatientCase } from "./shared";
import type {
  PatientFacts,
  PatientConditionCode,
  PatientAllergyFact,
  PatientMedicationFact,
  PatientFact,
} from "./patientFacts";
import { requiresDocumentedEvidence, type ScreeningAnswer } from "../qualification/types";
import { qualificationAlgorithms } from "../qualificationAlgorithms";

const algorithmById = new Map(qualificationAlgorithms.map((algorithm) => [algorithm.id, algorithm]));

function isPneumococcalAlgorithm(algorithmId: string): boolean {
  return algorithmId === "pneumococci-adults" || algorithmId.startsWith("pneumococci-");
}

function hasQuestion(algorithmId: string, questionId: string): boolean {
  return algorithmById.get(algorithmId)?.questions.some((question) => question.id === questionId) ?? false;
}

function setAnswer(
  answers: Record<string, ScreeningAnswer>,
  algorithmId: string,
  questionId: string,
  answer: ScreeningAnswer,
): void {
  if (hasQuestion(algorithmId, questionId)) answers[questionId] = answer;
}

const chronicRiskConditions: PatientConditionCode[] = [
  "diabetes", "asthma", "copd", "chronic_lung_disease", "chronic_heart_disease",
  "chronic_kidney_disease", "chronic_liver_disease", "asplenia", "smoking", "alcohol_use_disorder",
];
const highRiskPneumoConditions: PatientConditionCode[] = [
  "immunodeficiency", "immunosuppressive_treatment", "cochlear_implant", "csf_leak",
  "solid_organ_transplant",
];
const immuneConditions: PatientConditionCode[] = [
  "immunodeficiency", "immunosuppressive_treatment", "hematopoietic_transplant",
];
const covidRiskConditions: PatientConditionCode[] = [
  ...immuneConditions,
  ...chronicRiskConditions,
  "obesity_class_iii",
  "active_malignancy",
  "neurodevelopmental_disorder",
];
// PSO 2027, część II.B: jawna lista grup ryzyka półpaśca.
// Nie używamy ogólnej listy chorób przewlekłych, bo zawiera także palenie
// i zaburzenia używania alkoholu, które nie są wymienione w tej grupie PSO.
const zosterRiskConditions: PatientConditionCode[] = [
  "immunodeficiency",
  "immunosuppressive_treatment",
  "hematopoietic_transplant",
  "hiv_infection",
  "hematologic_malignancy",
  "solid_organ_transplant",
  "chronic_heart_disease",
  "chronic_liver_disease",
  "chronic_lung_disease",
  "asthma",
  "copd",
  "chronic_kidney_disease",
  "autoimmune_disease",
  "diabetes",
  "depression",
];
const allergyQuestions: Record<string, string[]> = {
  "influenza-adults": ["egg-allergy-flu"],
  "tick-borne-encephalitis": ["tbe-encepur-egg-allergy", "tbe-fsme-egg-allergy", "tbe-severe-egg-allergy"],
  "priorix-mmr": ["egg-allergy", "neomycin"],
  "yellow-fever-adults": ["stamaril-egg-allergy"],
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
  // Komunikat MZ 39/2026 wskazuje wiek >60 lat jako samodzielny czynnik
  // zwiększonego ryzyka ciężkiego COVID-19. Nie wyprowadzamy odpowiedzi „nie”
  // dla młodszych osób, bo mogą mieć inne czynniki ryzyka.
  if (algorithmId === "covid19-adults" && age > 60) {
    setAnswer(answers, algorithmId, "covid-risk-group", "yes");
  }
  return answers;
}

function questionRequiresDocumentation(algorithmId: string, questionId: string): boolean {
  const question = algorithmById.get(algorithmId)?.questions.find((item) => item.id === questionId);
  return question ? requiresDocumentedEvidence(question) : false;
}

function mapConditionAnswers(facts: PatientFacts, algorithmId: string): Record<string, ScreeningAnswer> {
  const answers: Record<string, ScreeningAnswer> = {};
  const getConditionAnswer = (codes: PatientConditionCode[], questionId: string): ScreeningAnswer | undefined => {
    const matchingFacts = facts.conditions.filter((fact) => codes.includes(fact.value));
    if (matchingFacts.length === 0) return undefined;
    const documentedOrAllowed = matchingFacts.some((fact) =>
      fact.status === "documented"
      || fact.status === "patient_reported"
        && !isPneumococcalAlgorithm(algorithmId)
        && !questionRequiresDocumentation(algorithmId, questionId),
    );
    if (documentedOrAllowed) return "yes";
    return "unknown";
  };
  const mappings: Array<[string, PatientConditionCode[]]> = [
    // Wskazanie do szczepienia u osób 19–49 lat obejmuje również
    // udokumentowane niedobory odporności, implant ślimakowy, wyciek PMR
    // i przeszczepienie komórek krwiotwórczych.
    ["risk-factor-pneumo", [...chronicRiskConditions, ...highRiskPneumoConditions, "hematopoietic_transplant", "hiv_infection", "hematologic_malignancy"]],
    ["high-risk-pneumo", highRiskPneumoConditions],
    ["transplant-pneumo", ["hematopoietic_transplant"]],
    ["chronic-risk-flu", chronicRiskConditions],
    ["immunosuppression-flu", immuneConditions],
    ["covid-risk-group", covidRiskConditions],
    ["hpv-immunosuppression", immuneConditions],
    ["immunosuppression", immuneConditions],
    ["abrysvo-increased-risk", [...immuneConditions, ...chronicRiskConditions]],
    ["increased-risk", [...immuneConditions, ...chronicRiskConditions]],
    ["immunocompromised", immuneConditions],
    ["immunosuppression-arexvy", immuneConditions],
    ["tbe-immunosuppression", immuneConditions],
    ["increased-zoster-risk", zosterRiskConditions],
    ["immunodeficiency-review", ["immunodeficiency", "immunosuppressive_treatment", "hematopoietic_transplant"]],
    ["covid-severe-immunodeficiency", ["severe_immunodeficiency"]],
    ["priorix-confirmed-severe-immunodeficiency", ["severe_immunodeficiency"]],
    ["severe-immunodeficiency", ["severe_immunodeficiency"]],
    ["varivax-immunosuppression-detail", [...immuneConditions, "severe_immunodeficiency", "hematologic_malignancy"]],
    ["hpv-existing-infection", ["hpv_infection"]],
    ["active-zoster", ["active_herpes_zoster"]],
    ["varivax-active-tb", ["active_tuberculosis"]],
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
    const mappedAnswer = getConditionAnswer(codes, questionId);
    if (mappedAnswer) setAnswer(answers, algorithmId, questionId, mappedAnswer);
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

/**
 * Sprawdza odstęp w miesiącach kalendarzowych, a nie jako stałą liczbę dni.
 * Dla dat końca miesiąca stosuje ostatni istniejący dzień miesiąca docelowego
 * (np. 29.02.2024 + 12 miesięcy = 28.02.2025).
 */
export function hasElapsedCalendarMonths(
  startDate: string,
  months: number,
  today = new Date(),
): boolean {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(startDate);
  if (!match || !Number.isInteger(months) || months < 0) return false;
  const year = Number(match[1]);
  const month = Number(match[2]) - 1;
  const day = Number(match[3]);
  const start = new Date(Date.UTC(year, month, day));
  if (start.getUTCFullYear() !== year || start.getUTCMonth() !== month || start.getUTCDate() !== day) return false;

  const firstOfTargetMonth = new Date(Date.UTC(year, month + months, 1));
  const lastDayOfTargetMonth = new Date(Date.UTC(
    firstOfTargetMonth.getUTCFullYear(),
    firstOfTargetMonth.getUTCMonth() + 1,
    0,
  )).getUTCDate();
  const targetDate = Date.UTC(
    firstOfTargetMonth.getUTCFullYear(),
    firstOfTargetMonth.getUTCMonth(),
    Math.min(day, lastDayOfTargetMonth),
  );
  const todayDate = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
  return todayDate >= targetDate;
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

function mapAllergyAnswers(facts: PatientFacts, algorithmId: string): Record<string, ScreeningAnswer> {
  const relevantFacts = facts.allergies;
  const answers: Record<string, ScreeningAnswer> = {};
  const algorithm = algorithmById.get(algorithmId);
  const allergyAnswer = (questionId: string, matches: typeof relevantFacts): ScreeningAnswer | undefined => {
    if (matches.length === 0) return undefined;
    const usable = matches.some((fact) => fact.status === "documented"
      || fact.status === "patient_reported" && !questionRequiresDocumentation(algorithmId, questionId));
    return usable ? "yes" : "unknown";
  };
  const productTerms = algorithm ? [algorithm.product, algorithm.productId, algorithm.vaccine] : [];
  const eggAllergyFacts = relevantFacts.filter((fact) =>
    allergyMatches(fact.value, ["jajo", "jaja", "białko jaja", "albumina jaja", "egg", "ovalbumin"]),
  );
  const eggAllergies = eggAllergyFacts.filter((fact) => fact.status !== "unknown").map((fact) => fact.value);
  const neomycinAllergyFacts = relevantFacts.filter((fact) =>
    allergyMatches(fact.value, ["neomycyna", "neomycin"]),
  );
  const neomycinAllergies = neomycinAllergyFacts.filter((fact) => fact.status !== "unknown").map((fact) => fact.value);

  if (eggAllergyFacts.length > 0) {
    for (const questionId of allergyQuestions[algorithmId] ?? []) {
      if (questionId === "neomycin" || questionId === "tbe-severe-egg-allergy") continue;
      const mappedAnswer = allergyAnswer(questionId, eggAllergyFacts);
      if (mappedAnswer) {
        setAnswer(answers, algorithmId, questionId, mappedAnswer === "yes"
          && questionId === "egg-allergy"
          && eggAllergies.some((allergy) => !allergy.reaction?.trim()) ? "unknown" : mappedAnswer);
      }
    }
    if (algorithmId === "tick-borne-encephalitis"
      && eggAllergyFacts.some((fact) => fact.status === "unknown" || !fact.value.reaction?.trim())) {
      setAnswer(answers, algorithmId, "tbe-severe-egg-allergy", "unknown");
    }
  }

  if (algorithmId === "tick-borne-encephalitis") {
    const severeEggFacts = eggAllergyFacts.filter((fact) => severeReaction(fact.value));
    const severeEggAnswer = allergyAnswer("tbe-severe-egg-allergy", severeEggFacts);
    if (severeEggAnswer) setAnswer(answers, algorithmId, "tbe-severe-egg-allergy", severeEggAnswer);
  }

  const latexAllergyFacts = relevantFacts.filter((fact) =>
    allergyMatches(fact.value, ["lateks", "latex", "guma naturalna", "kauczuk naturalny"]),
  );
  const latexAnswer = allergyAnswer("stamaril-latex-allergy", latexAllergyFacts);
  if (latexAnswer) setAnswer(answers, algorithmId, "stamaril-latex-allergy", latexAnswer);

  const neomycinAnswer = allergyAnswer("neomycin", neomycinAllergyFacts);
  if (neomycinAnswer) {
    const uncertainReaction = neomycinAllergies.some((allergy) => !allergy.reaction?.trim());
    const severe = neomycinAllergies.some(severeReaction);
    setAnswer(answers, algorithmId, "neomycin", severe ? neomycinAnswer : uncertainReaction ? "unknown" : neomycinAnswer);
  }
  for (const questionId of ["avaxim-neomycin-allergy", "varivax-neomycin-allergy"]) {
    const mappedAnswer = allergyAnswer(questionId, neomycinAllergyFacts);
    if (mappedAnswer) setAnswer(answers, algorithmId, questionId, mappedAnswer);
  }

  // Alergia na dowolny lek (np. penicylinę) nie oznacza alergii na szczepionkę.
  // Pytanie o ciężką reakcję po konkretnym preparacie uzupełniamy tylko przy
  // jednoznacznym wskazaniu preparatu/składnika oraz ciężkiej reakcji.
  const productSpecificAllergyFacts = relevantFacts.filter((fact) =>
    allergyMatches(fact.value, [...productTerms.filter(Boolean), "szczepionka"]),
  );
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
  } else if (productSpecificAllergyFacts.length > 0
    && productSpecificAllergyFacts.every((fact) => fact.status === "unknown"
      || fact.status === "patient_reported" && questionRequiresDocumentation(algorithmId, "severe-allergy-to-product")
      || !fact.value.reaction?.trim())) {
    setAnswer(answers, algorithmId, "severe-allergy-to-product", "unknown");
  }

  const unclearRelevantAllergy = productSpecificAllergyFacts.some((fact) =>
    fact.status === "unknown" || !fact.value.reaction?.trim(),
  );
  if (unclearRelevantAllergy) setAnswer(answers, algorithmId, "uncertain-allergy-history", "unknown");

  return answers;
}

function mapMedicationAnswers(facts: PatientFacts, algorithmId: string): Record<string, ScreeningAnswer> {
  const medications = facts.medications;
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
  const salicylates = [
    "aspiryna", "kwas acetylosalicylowy", "acetylsalicylic acid", "salicylany", "salicylate",
  ];
  const searchable = (fact: PatientFact<PatientMedicationFact>) =>
    normalized(`${fact.value.name} ${fact.value.activeIngredient ?? ""}`);
  const medicationAnswer = (names: string[], questionId: string): ScreeningAnswer | undefined => {
    const matching = medications.filter((fact) => names.some((name) => searchable(fact).includes(normalized(name))));
    if (matching.length === 0) return undefined;
    const usable = matching.some((fact) => fact.status === "documented"
      || fact.status === "patient_reported" && !questionRequiresDocumentation(algorithmId, questionId));
    return usable ? "yes" : "unknown";
  };

  for (const id of [
    "immunosuppression-flu", "hpv-immunosuppression", "immunosuppression",
    "immunocompromised", "immunosuppression-arexvy", "tbe-immunosuppression",
    "increased-zoster-risk", "covid-risk-group", "abrysvo-increased-risk", "increased-risk",
    "varivax-immunosuppression-detail",
  ]) {
    const answer = medicationAnswer(immunosuppressants, id);
    if (answer) setAnswer(answers, algorithmId, id, answer);
  }
  const bleedingAnswer = medicationAnswer(anticoagulants, "bleeding-risk");
  if (bleedingAnswer) setAnswer(answers, algorithmId, "bleeding-risk", bleedingAnswer);
  const salicylateAnswer = medicationAnswer(salicylates, "varivax-salicylates");
  if (salicylateAnswer) setAnswer(answers, algorithmId, "varivax-salicylates", salicylateAnswer);
  return answers;
}

function mapPregnancyAnswers(facts: PatientFacts, algorithmId: string): Record<string, ScreeningAnswer> {
  const answers: Record<string, ScreeningAnswer> = {};
  const pregnancy = facts.pregnancyWeek;
  if (!pregnancy || pregnancy.status === "unknown") return answers;

  const canUseFact = (questionId: string) =>
    pregnancy.status === "documented" || !questionRequiresDocumentation(algorithmId, questionId);

  // Deklaracja pacjentki może uruchomić wstępny przesiew, ale nie może
  // wypełnić pytania wymagającego potwierdzenia dokumentacją.
  for (const questionId of [
    "pregnancy", "pregnancy-flu", "covid-pregnancy", "hpv-pregnancy",
    "pregnant", "pregnancy-arexvy", "pregnancy-shingrix",
    "pregnancy-pertussis", "tbe-pregnancy", "fendrix-pregnancy",
  ]) {
    if (canUseFact(questionId)) setAnswer(answers, algorithmId, questionId, "yes");
  }

  const productSpecificPregnancyQuestionId = algorithmId + "-pregnancy";
  const productSpecificPregnancyLactationQuestionId = algorithmId + "-pregnancy-lactation";
  if (hasQuestion(algorithmId, productSpecificPregnancyLactationQuestionId)
    && canUseFact(productSpecificPregnancyLactationQuestionId)) {
    setAnswer(answers, algorithmId, productSpecificPregnancyLactationQuestionId, "yes");
  }
  if (hasQuestion(algorithmId, productSpecificPregnancyQuestionId)
    && canUseFact(productSpecificPregnancyQuestionId)) {
    setAnswer(answers, algorithmId, productSpecificPregnancyQuestionId, "yes");
  }

  const ranges: Array<[string, boolean]> = [
    ["gestational-week", pregnancy.value >= 24 && pregnancy.value <= 36],
    ["pregnancy-week-27-36-pertussis", pregnancy.value >= 27 && pregnancy.value <= 36],
  ];
  for (const [questionId, matches] of ranges) {
    if (canUseFact(questionId)) setAnswer(answers, algorithmId, questionId, matches ? "yes" : "no");
  }
  if (pregnancy.value >= 20
    && facts.conditions.some((fact) => fact.status === "documented" && fact.value === "pregnancy_at_risk_of_preterm_birth")) {
    setAnswer(answers, algorithmId, "pregnancy-preterm-exception-pertussis", "yes");
  }
  return answers;
}

function mapCurrentIllnessAnswers(facts: PatientFacts, algorithmId: string): Record<string, ScreeningAnswer> {
  const answers: Record<string, ScreeningAnswer> = {};
  const illness = facts.currentIllness;
  if (!illness || illness.status === "unknown") return answers;
  const description = normalized(illness.value);
  if (!description.trim()) return answers;
  // Nie interpretuj negacji jako obecności objawu (np. „bez gorączki”).
  const positiveDescription = description
    .replace(/bez\s+(?:wysokiej\s+)?temperatury/g, "")
    .replace(/bez\s+goraczki/g, "")
    .replace(/bez\s+dreszczy/g, "")
    .replace(/nie\s+ma\s+goraczki/g, "")
    .replace(/nie\s+wystepuje\s+goraczka/g, "");
  // Dla obu pytań wymagamy sygnałów, które rzeczywiście wskazują na umiarkowaną
  // lub ostrą chorobę; sam lekki objaw nie wystarcza.
  const severeSignals = ["goracz", "wysoka temperatura", "dreszcze", "pogorszenie stanu", "ciezki", "ciezka"];
  const moderateOrAcuteSignals = [
    ...severeSignals, "ostra infekcja", "umiarkowana choroba", "grypa",
    "zapalenie pluc", "ostre zapalenie", "infekcja wymagajaca leczenia",
  ];
  if (severeSignals.some((signal) => positiveDescription.includes(normalized(signal)))) {
    setAnswer(answers, algorithmId, "acute-severe-illness", "yes");
  }
  // Samo wpisanie dowolnej dolegliwości (np. kataru) nie oznacza
  // umiarkowanej/ostrej choroby wymagającej odroczenia szczepienia KZM.
  if (moderateOrAcuteSignals.some((signal) => positiveDescription.includes(normalized(signal)))) {
    setAnswer(answers, algorithmId, "tbe-acute-illness", "yes");
  }
  return answers;
}

function mapVaccinationAnswers(
  facts: PatientFacts,
  algorithmId: string,
): Record<string, ScreeningAnswer> {
  const records = facts.vaccinationHistory.records;
  const answers: Record<string, ScreeningAnswer> = {};
  const vaccineAliases: Record<string, string[]> = {
    "pneumococci-adults": ["pneumococci", "pneumococcus", "pneumokoki"],
    "influenza-adults": ["influenza", "flu", "grypa"],
    "covid19-adults": ["covid19", "covid-19", "covid"],
    "gardasil-9": ["hpv", "gardasil-9", "gardasil 9"],
    "cervarix": ["hpv", "cervarix"],
    "shingrix": ["shingles", "herpes-zoster", "półpasiec", "polpasiec"],
    "abrysvo": ["rsv", "abrysvo"],
    "varicella-varivax-adults": ["varivax", "varicella", "ospa wietrzna"],
    "hepatitis-a-adults": ["havrix", "avaxim", "hepatitis-a", "wzw a"],
    "hepatitis-a-avaxim-160-adults": ["avaxim", "havrix", "hepatitis-a", "wzw a"],
    "hepatitis-b-adults": ["engerix", "fendrix", "hepatitis-b", "wzw b", "hbv"],
    "hepatitis-b-fendrix-renal-adults": ["fendrix", "engerix", "hepatitis-b", "wzw b", "hbv"],
    "twinrix-adult": ["twinrix", "havrix", "avaxim", "engerix", "fendrix", "hepatitis-a", "hepatitis-b", "wzw a", "wzw b"],
    "typhoid-adults": ["typhim", "vivotif", "typhoid", "dur brzuszny"],
    "typhoid-vivotif-adults": ["vivotif", "typhim", "typhoid", "dur brzuszny"],
    "polio-dultavax-adults": ["dultavax", "td-ipv", "polio", "ipv", "opv"],
    "polio-ipv-adults": ["imovax", "dultavax", "polio", "ipv", "opv"],
    "td-adult-booster": ["clodivac", "td", "tdap", "dultavax", "boostrix", "adacel", "tetanus", "diphtheria", "błonica", "tężec"],
    "yellow-fever-adults": ["stamaril", "yellow-fever", "yellow fever", "żółta gorączka"],
    "arexvy": ["rsv", "arexvy"],
    "tick-borne-encephalitis": ["kzm", "tick-borne-encephalitis", "encephalitis"],
    "priorix-mmr": ["mmr", "priorix"],
    "tdap-adacel-adults": ["pertussis", "tdap", "krztusiec", "adacel"],
    "tdap-boostrix-adults": ["pertussis", "tdap", "krztusiec", "boostrix"],
    "tetanus-post-exposure-adults": ["tetanus", "td", "tdap", "tężec", "tezec"],
  };
  const aliases = isPneumococcalAlgorithm(algorithmId)
    ? ["pneumococci", "pneumococcus", "pneumokoki"]
    : vaccineAliases[algorithmId] ?? [algorithmId];
  const relevant = records.filter((record) =>
    aliases.some((alias) => normalized(record.vaccine).includes(normalized(alias))
      || normalized(record.productId).includes(normalized(alias))),
  );
  const documented = relevant.filter((record) => record.status === "documented");
  const reported = relevant.filter((record) => record.status === "patient_reported");
  const hasAnyKnownDose = documented.length > 0 || reported.length > 0;
  const completeDocumentedHistory = facts.vaccinationHistory.completeness === "complete"
    && records.every((record) => record.status === "documented");

  if (relevant.length === 0) {
    if (isPneumococcalAlgorithm(algorithmId) && completeDocumentedHistory) {
      setAnswer(answers, algorithmId, "any-pneumo-vaccine", "no");
      for (const id of ["prior-pcv13", "prior-pcv15", "prior-ppsv23", "prior-pcv20", "prior-pcv21", "prior-pcv10-or-other"]) {
        setAnswer(answers, algorithmId, id, "no");
      }
    }
    if (completeDocumentedHistory) setAnswer(answers, algorithmId, "previous-dose", "no");
    if (completeDocumentedHistory && algorithmId === "varicella-varivax-adults") {
      setAnswer(answers, algorithmId, "varivax-prior-doses", "no");
    }
    const priorDoseQuestionByAlgorithm: Record<string, string> = {
      "hepatitis-a-adults": "havrix-prior-doses",
      "hepatitis-a-avaxim-160-adults": "avaxim-prior-doses",
      "hepatitis-b-adults": "engerix-dose-history",
      "hepatitis-b-fendrix-renal-adults": "fendrix-prior-doses",
      "twinrix-adult": "twinrix-prior-vaccine",
      "typhoid-adults": "typhim-prior-dose",
      "typhoid-vivotif-adults": "vivotif-prior-dose",
      "polio-dultavax-adults": "dultavax-dose-history",
      "polio-ipv-adults": "imovax-dose-history",
      "td-adult-booster": "clodivac-dose-history",
      "yellow-fever-adults": "stamaril-prior-dose",
    };
    if (completeDocumentedHistory && priorDoseQuestionByAlgorithm[algorithmId]) {
      setAnswer(answers, algorithmId, priorDoseQuestionByAlgorithm[algorithmId], "no");
    }
    if (algorithmId === "gardasil-9" || algorithmId === "cervarix") {
      if (completeDocumentedHistory) setAnswer(answers, algorithmId, "hpv-previous-doses", "no");
    }
    if (algorithmId === "shingrix") {
      if (completeDocumentedHistory) setAnswer(answers, algorithmId, "shingrix-dose-history", "no");
    }
    if (algorithmId === "tick-borne-encephalitis") {
      if (completeDocumentedHistory) setAnswer(answers, algorithmId, "tbe-dose-history", "no");
    }
    if (algorithmId === "priorix-mmr" && completeDocumentedHistory) {
      setAnswer(answers, algorithmId, "mmr-complete-series", "no");
    }
    if ((algorithmId === "tdap-adacel-adults" || algorithmId === "tdap-boostrix-adults") && completeDocumentedHistory) {
      setAnswer(answers, algorithmId, "primary-series-complete-pertussis", "no");
    }
    if (algorithmId === "tetanus-post-exposure-adults" && completeDocumentedHistory) {
      setAnswer(answers, algorithmId, "primary-series-complete", "no");
    }
    if (algorithmId === "abrysvo") {
      const recentTdap = records.some((record) =>
        ["tdap", "adacel", "boostrix"].some((term) =>
          normalized(record.vaccine + " " + record.productId).includes(term),
        )
        && record.status === "documented"
        && record.date.precision === "exact"
        && !!record.date.value
        && (Date.now() - new Date(`${record.date.value}T00:00:00Z`).getTime()) >= 0
        && (Date.now() - new Date(`${record.date.value}T00:00:00Z`).getTime()) <= 14 * 86_400_000,
      );
      if (recentTdap) setAnswer(answers, algorithmId, "tdap-recent-or-planned", "yes");
    }
    if (algorithmId === "influenza-adults") {
      const recentOtherVaccine = records.some((record) =>
        record.status === "documented"
        && record.date.precision === "exact"
        && !!record.date.value
        && (Date.now() - new Date(`${record.date.value}T00:00:00Z`).getTime()) >= 0
        && (Date.now() - new Date(`${record.date.value}T00:00:00Z`).getTime()) <= 14 * 86_400_000,
      );
      if (recentOtherVaccine) setAnswer(answers, algorithmId, "recent-other-vaccine-flu", "yes");
    }
    return answers;
  }
  if (hasAnyKnownDose) {
    // Ogólne pytanie o wcześniejszą dawkę może być wypełnione wyłącznie
    // źródłem dopuszczonym przez metadane tego konkretnego pytania.
    if (documented.length > 0) {
      setAnswer(answers, algorithmId, "previous-dose", "yes");
    }
    // Pytania o konkretny sezon wymagają osobnej oceny daty i nie są
    // rozstrzygane na podstawie samego faktu wcześniejszego szczepienia.
  } else if (completeDocumentedHistory) {
    setAnswer(answers, algorithmId, "previous-dose", "no");
  }

  if (isPneumococcalAlgorithm(algorithmId)) {
    const products: Record<string, string[]> = {
      "prior-pcv13": ["pcv13"],
      "prior-pcv15": ["pcv15"],
      "prior-ppsv23": ["ppsv23"],
      "prior-pcv20": ["pcv20"],
      "prior-pcv21": ["pcv21"],
      "prior-pcv10-or-other": ["pcv10", "pcv7", "other"],
    };
    setAnswer(answers, algorithmId, "any-pneumo-vaccine", hasAnyKnownDose ? "yes" : completeDocumentedHistory ? "no" : "unknown");
    for (const [questionId, productsForQuestion] of Object.entries(products)) {
      const matchingRecords = relevant.filter((record) => productsForQuestion.includes(record.productId));
      if (matchingRecords.some((record) => record.status === "documented")) setAnswer(answers, algorithmId, questionId, "yes");
      else if (matchingRecords.length > 0) setAnswer(answers, algorithmId, questionId, "unknown");
      else if (completeDocumentedHistory) setAnswer(answers, algorithmId, questionId, "no");
    }
    const documentedPpsv23 = relevant.filter((record) =>
      record.status === "documented" && record.productId === "ppsv23",
    );
    const exactPneumoDates = documented
      .filter((record) => record.date.precision === "exact" && record.date.value)
      .map((record) => record.date.value as string)
      .sort();
    const latestPneumoDate = exactPneumoDates.at(-1);
    if (completeDocumentedHistory && latestPneumoDate) {
      const today = new Date();
      const elapsedDays = Math.floor((
        Date.UTC(today.getFullYear(), today.getMonth(), today.getDate())
        - new Date(`${latestPneumoDate}T00:00:00Z`).getTime()
      ) / 86_400_000);
      if (elapsedDays >= 0) {
        const twelveMonthsElapsed = hasElapsedCalendarMonths(latestPneumoDate, 12, today);
        setAnswer(answers, algorithmId, "interval-12m-pneumo", twelveMonthsElapsed ? "yes" : "no");
        if (!twelveMonthsElapsed) setAnswer(answers, algorithmId, "interval-8w-pneumo", elapsedDays >= 56 ? "yes" : "no");
      }
      const exactPpsv23Dates = documentedPpsv23
        .filter((record) => record.date.precision === "exact" && record.date.value)
        .map((record) => record.date.value as string)
        .sort();
      const latestPpsv23Date = exactPpsv23Dates.at(-1);
      if (completeDocumentedHistory && latestPpsv23Date) {
        setAnswer(
          answers,
          algorithmId,
          "pneumo-interval-3y",
          hasElapsedCalendarMonths(latestPpsv23Date, 36, today) ? "yes" : "no",
        );
      }
    }
    return answers;
  }

  if (algorithmId === "gardasil-9" || algorithmId === "cervarix") {
    if (hasAnyKnownDose) setAnswer(answers, algorithmId, "hpv-previous-doses", "yes");
    else if (relevant.length > 0) setAnswer(answers, algorithmId, "hpv-previous-doses", "unknown");
    else if (completeDocumentedHistory) setAnswer(answers, algorithmId, "hpv-previous-doses", "no");
    if (completeDocumentedHistory) setAnswer(answers, algorithmId, "hpv-dose-records", "yes");
    else if (relevant.length > 0) setAnswer(answers, algorithmId, "hpv-dose-records", "unknown");
    const expectedProduct = algorithmId === "gardasil-9" ? "gardasil-9" : "cervarix";
    const documentedRelevant = relevant.filter((record) => record.status === "documented");
    const matchingProduct = documentedRelevant.some((record) => normalized(record.productId) === expectedProduct);
    const otherProduct = documentedRelevant.some((record) => normalized(record.productId) !== expectedProduct);
    if (relevant.some((record) => record.status !== "documented")) setAnswer(answers, algorithmId, "hpv-same-product", "unknown");
    else if (otherProduct) setAnswer(answers, algorithmId, "hpv-same-product", "no");
    else if (matchingProduct) setAnswer(answers, algorithmId, "hpv-same-product", "yes");
  }

  if (algorithmId === "shingrix") {
    if (hasAnyKnownDose) setAnswer(answers, algorithmId, "shingrix-dose-history", "yes");
    else if (completeDocumentedHistory) setAnswer(answers, algorithmId, "shingrix-dose-history", "no");
  }
  if (algorithmId === "varicella-varivax-adults") {
    if (documented.length > 0) setAnswer(answers, algorithmId, "varivax-prior-doses", "yes");
    else if (relevant.length > 0) setAnswer(answers, algorithmId, "varivax-prior-doses", "unknown");
    else if (completeDocumentedHistory) setAnswer(answers, algorithmId, "varivax-prior-doses", "no");
  }
  const priorDoseQuestionByAlgorithm: Record<string, string> = {
    "hepatitis-a-adults": "havrix-prior-doses",
    "hepatitis-a-avaxim-160-adults": "avaxim-prior-doses",
    "hepatitis-b-adults": "engerix-dose-history",
    "hepatitis-b-fendrix-renal-adults": "fendrix-prior-doses",
    "twinrix-adult": "twinrix-prior-vaccine",
    "typhoid-adults": "typhim-prior-dose",
    "typhoid-vivotif-adults": "vivotif-prior-dose",
    "polio-dultavax-adults": "dultavax-dose-history",
    "polio-ipv-adults": "imovax-dose-history",
    "td-adult-booster": "clodivac-dose-history",
    "yellow-fever-adults": "stamaril-prior-dose",
  };
  const priorDoseQuestion = priorDoseQuestionByAlgorithm[algorithmId];
  if (priorDoseQuestion) {
    if (documented.length > 0) setAnswer(answers, algorithmId, priorDoseQuestion, "yes");
    else if (relevant.length > 0) setAnswer(answers, algorithmId, priorDoseQuestion, "unknown");
    else if (completeDocumentedHistory) setAnswer(answers, algorithmId, priorDoseQuestion, "no");
  }
  if (algorithmId === "abrysvo" || algorithmId === "arexvy") {
    if (documented.length > 0) setAnswer(answers, algorithmId, "previous-dose", "yes");
    else if (relevant.length > 0) setAnswer(answers, algorithmId, "previous-dose", "unknown");
  }

  if (algorithmId === "abrysvo") {
    const recentTdap = records.some((record) =>
      ["tdap", "adacel", "boostrix"].some((term) =>
        normalized(record.vaccine + " " + record.productId).includes(term),
      )
      && record.status === "documented"
      && record.date.precision === "exact"
      && !!record.date.value
      && (Date.now() - new Date(`${record.date.value}T00:00:00Z`).getTime()) >= 0
      && (Date.now() - new Date(`${record.date.value}T00:00:00Z`).getTime()) <= 14 * 86_400_000,
    );
    if (recentTdap) setAnswer(answers, algorithmId, "tdap-recent-or-planned", "yes");
  }

  if (algorithmId === "influenza-adults") {
    const recentOtherVaccine = records.some((record) =>
      !aliases.some((alias) => normalized(record.vaccine).includes(normalized(alias))
        || normalized(record.productId).includes(normalized(alias)))
      && record.status === "documented"
      && record.date.precision === "exact"
      && !!record.date.value
      && (Date.now() - new Date(`${record.date.value}T00:00:00Z`).getTime()) >= 0
      && (Date.now() - new Date(`${record.date.value}T00:00:00Z`).getTime()) <= 14 * 86_400_000,
    );
    if (recentOtherVaccine) setAnswer(answers, algorithmId, "recent-other-vaccine-flu", "yes");
  }

  if (algorithmId === "tick-borne-encephalitis") {
    if (hasAnyKnownDose) setAnswer(answers, algorithmId, "tbe-dose-history", "yes");
    else if (relevant.length > 0) setAnswer(answers, algorithmId, "tbe-dose-history", "unknown");
    else if (completeDocumentedHistory) setAnswer(answers, algorithmId, "tbe-dose-history", "no");
    if (completeDocumentedHistory) setAnswer(answers, algorithmId, "tbe-dose-records", "yes");
    else if (relevant.length > 0) setAnswer(answers, algorithmId, "tbe-dose-records", "unknown");
    const identifiedProduct = relevant.filter((record) => record.status !== "unknown");
    const knownProduct = identifiedProduct.some((record) => ["fsme-immun", "encepur"].includes(record.productId));
    if (knownProduct) setAnswer(answers, algorithmId, "tbe-product", "yes");
    else if (relevant.length > 0) setAnswer(answers, algorithmId, "tbe-product", "unknown");
    if (identifiedProduct.some((record) => record.productId === "fsme-immun")) setAnswer(answers, algorithmId, "tbe-fsme-product", "yes");
    else if (identifiedProduct.some((record) => record.productId === "encepur")) setAnswer(answers, algorithmId, "tbe-fsme-product", "no");
    else if (relevant.length > 0) setAnswer(answers, algorithmId, "tbe-fsme-product", "unknown");
  }

  const exactDocumentedDates = documented
    .filter((record) => record.date.precision === "exact" && record.date.value)
    .map((record) => record.date.value as string)
    .sort();
  const latestExactDate = exactDocumentedDates.at(-1);
  const elapsedYears = latestExactDate ? (() => {
    const doseDate = new Date(`${latestExactDate}T00:00:00Z`);
    const now = new Date();
    let years = now.getUTCFullYear() - doseDate.getUTCFullYear();
    if (now.getUTCMonth() < doseDate.getUTCMonth()
      || now.getUTCMonth() === doseDate.getUTCMonth() && now.getUTCDate() < doseDate.getUTCDate()) years -= 1;
    return years;
  })() : null;
  if (algorithmId === "tdap-adacel-adults" || algorithmId === "tdap-boostrix-adults") {
    if (completeDocumentedHistory && elapsedYears !== null) {
      setAnswer(answers, algorithmId, "last-dose-over-10y-pertussis", elapsedYears >= 10 ? "yes" : "no");
    }
    const highestRecordedDose = documented.reduce((highest, record) => Math.max(highest, record.doseNumber ?? 0), 0);
    if (completeDocumentedHistory && (highestRecordedDose >= 3 || documented.length >= 3)) {
      setAnswer(answers, algorithmId, "primary-series-complete-pertussis", "yes");
    } else if (completeDocumentedHistory) {
      setAnswer(answers, algorithmId, "primary-series-complete-pertussis", "no");
    }
  }
  if (algorithmId === "priorix-mmr") {
    const highestRecordedDose = documented.reduce((highest, record) => Math.max(highest, record.doseNumber ?? 0), 0);
    if (completeDocumentedHistory && (highestRecordedDose >= 2 || documented.length >= 2)) {
      setAnswer(answers, algorithmId, "mmr-complete-series", "yes");
    } else if (completeDocumentedHistory) {
      setAnswer(answers, algorithmId, "mmr-complete-series", "no");
    }
  }
  if (algorithmId === "tetanus-post-exposure-adults") {
    if (completeDocumentedHistory && elapsedYears !== null) {
      setAnswer(answers, algorithmId, "last-dose-over-10y", elapsedYears > 10 ? "yes" : "no");
      setAnswer(answers, algorithmId, "last-dose-5-10y", elapsedYears >= 5 && elapsedYears <= 10 ? "yes" : "no");
      setAnswer(answers, algorithmId, "last-dose-under-5y", elapsedYears < 5 ? "yes" : "no");
    }
    const highestRecordedDose = documented.reduce((highest, record) => Math.max(highest, record.doseNumber ?? 0), 0);
    if (completeDocumentedHistory && (highestRecordedDose >= 3 || documented.length >= 3)) {
      setAnswer(answers, algorithmId, "primary-series-complete", "yes");
    } else if (completeDocumentedHistory) {
      setAnswer(answers, algorithmId, "primary-series-complete", "no");
    }
  }
  return answers;
}


function mapBreastfeedingAnswers(facts: PatientFacts, algorithmId: string): Record<string, ScreeningAnswer> {
  const answers: Record<string, ScreeningAnswer> = {};
  const fact = facts.breastfeeding;
  if (!fact) return answers;
  const directQuestionIds = [
    "varivax-breastfeeding",
    "varilrix-breastfeeding",
    "mmrvaxpro-breastfeeding",
    "breastfeeding-arexvy",
    "havrix-breastfeeding",
    "twinrix-breastfeeding",
    "vivotif-breastfeeding",
    "stamaril-breastfeeding",
    "avaxim-breastfeeding",
    "tetana-breastfeeding",
  ];
  for (const questionId of directQuestionIds) {
    if (fact.status === "unknown"
      || fact.status === "patient_reported" && questionRequiresDocumentation(algorithmId, questionId)) {
      setAnswer(answers, algorithmId, questionId, "unknown");
    } else {
      setAnswer(answers, algorithmId, questionId, fact.value ? "yes" : "no");
    }
  }

  // Niektóre algorytmy mają jedno pytanie łączące ciążę i laktację.
  // Odpowiedź TAK wynika z dowolnego potwierdzonego czynnika; samo NIE dla laktacji
  // nie wystarcza do odpowiedzi NIE, jeśli status ciąży pozostaje nieustalony.
  const combinedQuestionIds = [
    "tbe-pregnancy",
    ...(algorithmId.startsWith("meningococcal-") ? [algorithmId + "-pregnancy"] : []),
    ...(algorithmId === "hepatitis-b-fendrix-renal-adults" ? ["fendrix-pregnancy"] : []),
    ...(algorithmId.startsWith("typhoid-") ? [algorithmId + "-pregnancy-lactation"] : []),
  ];
  for (const questionId of combinedQuestionIds) {
    const pregnancy = facts.pregnancyWeek;
    const pregnancyKnownPositive = Boolean(
      pregnancy && pregnancy.status !== "unknown"
      && (pregnancy.status === "documented" || !questionRequiresDocumentation(algorithmId, questionId)),
    );
    const breastfeedingKnownPositive = fact.value
      && fact.status !== "unknown"
      && (fact.status === "documented" || !questionRequiresDocumentation(algorithmId, questionId));
    if (pregnancyKnownPositive || breastfeedingKnownPositive) {
      setAnswer(answers, algorithmId, questionId, "yes");
    } else if (fact.status === "unknown" || !fact.value || pregnancy?.status === "unknown") {
      setAnswer(answers, algorithmId, questionId, "unknown");
    }
  }

  // Priorix pyta nie tylko o laktację, ale o stan odporności karmionego dziecka.
  // Nie wolno wyprowadzać tej odpowiedzi z samego faktu karmienia piersią.
  const priorixQuestionId = "priorix-breastfeeding-risk";
  if (fact.status === "unknown"
    || fact.status === "patient_reported" && questionRequiresDocumentation(algorithmId, priorixQuestionId)) {
    setAnswer(answers, algorithmId, priorixQuestionId, "unknown");
  } else if (!fact.value) {
    setAnswer(answers, algorithmId, priorixQuestionId, "no");
  } else {
    const childFact = facts.breastfedChildImmunodeficiency;
    if (!childFact || childFact.status === "unknown"
      || childFact.status === "patient_reported" && questionRequiresDocumentation(algorithmId, priorixQuestionId)) {
      setAnswer(answers, algorithmId, priorixQuestionId, "unknown");
    } else {
      setAnswer(answers, algorithmId, priorixQuestionId, childFact.value ? "yes" : "no");
    }
  }
  return answers;
}
function mapFamilyImmunodeficiencyAnswers(facts: PatientFacts, algorithmId: string): Record<string, ScreeningAnswer> {
  const answers: Record<string, ScreeningAnswer> = {};
  const fact = facts.familyImmunodeficiencyHistory;
  if (!fact) return answers;
  const questionIds = ["varivax-family-immunodeficiency", "mmrvaxpro-family-immunodeficiency"];
  const reportedRisk = fact.value.reported && !fact.value.patientImmuneFunctionConfirmed;
  for (const questionId of questionIds) {
    if (fact.status === "unknown"
      || fact.status === "patient_reported" && questionRequiresDocumentation(algorithmId, questionId)) {
      setAnswer(answers, algorithmId, questionId, "unknown");
    } else {
      setAnswer(answers, algorithmId, questionId, reportedRisk ? "yes" : "no");
    }
  }
  return answers;
}

function mapBloodProductAnswers(
  facts: PatientFacts,
  algorithmId: string,
  today: Date,
): Record<string, ScreeningAnswer> {
  const answers: Record<string, ScreeningAnswer> = {};
  const history = facts.bloodProductHistory;
  if (!history) return answers;
  const records = history.records;
  const validDate = (value: string | null) => {
    if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const parsed = new Date(`${value}T00:00:00Z`);
    return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value
      && parsed.getTime() <= Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
  };
  const withinMonths = (record: typeof records[number], months: number) =>
    record.date.precision === "exact" && validDate(record.date.value)
      && !hasElapsedCalendarMonths(record.date.value!, months, today);
  const elapsedBetween = (record: typeof records[number], min: number, max: number) =>
    record.date.precision === "exact" && validDate(record.date.value)
      && hasElapsedCalendarMonths(record.date.value!, min, today)
      && !hasElapsedCalendarMonths(record.date.value!, max, today);
  const bloodOrPlasma = ["whole_blood", "red_cells", "plasma", "platelets"];
  const immunoglobulins = ["immunoglobulin", "varicella_zoster_immunoglobulin"];
  const allRelevant = (kinds: string[]) => records.filter((record) => kinds.includes(record.kind));
  const hasUnclassifiedProduct = records.some((record) => record.kind === "other");
  const answerFor = (
    questionId: string,
    matching: typeof records,
    matchesWindow: (record: typeof records[number]) => boolean,
  ) => {
    if (matching.length === 0) {
      if (hasUnclassifiedProduct) setAnswer(answers, algorithmId, questionId, "unknown");
      else if (history.completeness === "complete") setAnswer(answers, algorithmId, questionId, "no");
      return;
    }
    const inWindow = matching.filter(matchesWindow);
    if (inWindow.some((record) => record.status === "documented")) {
      setAnswer(answers, algorithmId, questionId, "yes");
      return;
    }
    if (inWindow.length > 0) {
      setAnswer(answers, algorithmId, questionId, "unknown");
      return;
    }
    const uncertainDates = matching.some((record) => record.date.precision !== "exact" || !validDate(record.date.value));
    const unverifiedEvidence = matching.some((record) => record.status !== "documented");
    if (uncertainDates || unverifiedEvidence || hasUnclassifiedProduct || history.completeness !== "complete") {
      setAnswer(answers, algorithmId, questionId, "unknown");
    } else {
      setAnswer(answers, algorithmId, questionId, "no");
    }
  };

  const allBloodProducts = allRelevant([...bloodOrPlasma, ...immunoglobulins]);
  answerFor("blood-products", allBloodProducts, (record) =>
    withinMonths(record, 11));

  answerFor("priorix-blood-products-under-3m", allRelevant([...bloodOrPlasma, ...immunoglobulins]),
    (record) => withinMonths(record, 3));
  answerFor("priorix-human-immunoglobulin-3to11m", allRelevant(immunoglobulins),
    (record) => elapsedBetween(record, 3, 11));
  answerFor("mmrvaxpro-blood-products", allRelevant([...bloodOrPlasma, ...immunoglobulins]),
    (record) => withinMonths(record, 3));
  answerFor("varivax-blood-products", allRelevant([...bloodOrPlasma, ...immunoglobulins]),
    (record) => withinMonths(record, 5));
  answerFor("varilrix-blood-products-detail", allRelevant([...bloodOrPlasma, ...immunoglobulins]),
    (record) => withinMonths(record, 3));
  return answers;
}

/**
 * Mapuje fakty profilu na pytania konkretnego algorytmu.
 * Uzupełnia tylko jawnie powiązane pytania; nie wyprowadza odpowiedzi przeczących
 * z braku danych, nie utożsamia deklaracji z dokumentacją i ignoruje pytania
 * spoza aktywnego algorytmu.
 */
export function getKnownPatientAnswers(patient: PatientCase, today = new Date()): Record<string, ScreeningAnswer> {
  const algorithmId = patient.qualificationAlgorithmId ?? "";
  const answers = mapAgeAnswers(patient, algorithmId);
  const facts = patient.facts;
  if (!facts) return answers;

  Object.assign(answers, mapConditionAnswers(facts, algorithmId));
  Object.assign(answers, mapAllergyAnswers(facts, algorithmId));
  Object.assign(answers, mapMedicationAnswers(facts, algorithmId));
  Object.assign(answers, mapPregnancyAnswers(facts, algorithmId));
  Object.assign(answers, mapCurrentIllnessAnswers(facts, algorithmId));
  Object.assign(answers, mapVaccinationAnswers(facts, algorithmId));
  Object.assign(answers, mapBreastfeedingAnswers(facts, algorithmId));
  Object.assign(answers, mapFamilyImmunodeficiencyAnswers(facts, algorithmId));
  Object.assign(answers, mapBloodProductAnswers(facts, algorithmId, today));

  // Odpowiedzi zapisane w rozmowie mają pierwszeństwo, ale tylko jeśli należą
  // do aktywnego algorytmu. Nie przenosimy odpowiedzi między różnymi ścieżkami.
  for (const interviewFact of facts.interviewAnswers ?? []) {
    if (hasQuestion(algorithmId, interviewFact.questionId)) {
      answers[interviewFact.questionId] = interviewFact.answer;
    }
  }
  return answers;
}
