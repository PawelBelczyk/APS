import type { PatientFacts, PatientAllergyFact } from "./patientFacts";
import type { ScreeningAnswer } from "../qualification/types";
import { getAlgorithm, normalized, setAnswer } from "./patientAnswerMapperShared";

const allergyQuestions: Record<string, string[]> = {
  "influenza-adults": ["egg-allergy-flu"],
  "tick-borne-encephalitis": ["tbe-encepur-egg-allergy", "tbe-fsme-egg-allergy", "tbe-severe-egg-allergy"],
  "priorix-mmr": ["egg-allergy", "neomycin"],
};

function allergyMatches(allergy: PatientAllergyFact, terms: string[]): boolean {
  // Dopasowanie składnika opieramy wyłącznie na polu alergenu. Opis reakcji
  // może zawierać nazwy innych substancji i nie może tworzyć nowej alergii.
  const text = normalized(allergy.allergen);
  return terms.some((term) => text.includes(normalized(term)));
}

function severeReaction(allergy: PatientAllergyFact): boolean {
  const reaction = normalized(allergy.reaction ?? "");
  return ["anafil", "wstrzas", "obrzęk krtani", "obrzek krtani", "dusz", "utrata przytomnosci", "reakcja ciezka", "reakcja ciężka"]
    .some((term) => reaction.includes(normalized(term)));
}

export function mapAllergyAnswers(facts: PatientFacts, algorithmId: string): Record<string, ScreeningAnswer> {
  const relevantFacts = facts.allergies.filter((fact) => fact.status !== "unknown");
  const answers: Record<string, ScreeningAnswer> = {};
  const algorithm = getAlgorithm(algorithmId);
  const productTerms = algorithm ? [algorithm.product, algorithm.productId, algorithm.vaccine] : [];
  const eggFacts = facts.allergies.filter((fact) =>
    allergyMatches(fact.value, ["jajo", "jaja", "białko jaja", "albumina jaja", "egg", "ovalbumin"]),
  );
  const eggAllergies = eggFacts.filter((fact) => fact.status !== "unknown").map((fact) => fact.value);
  const neomycinFacts = facts.allergies.filter((fact) =>
    allergyMatches(fact.value, ["neomycyna", "neomycin"]),
  );
  const neomycinAllergies = neomycinFacts.filter((fact) => fact.status !== "unknown").map((fact) => fact.value);

  if (eggFacts.length > 0) {
    for (const questionId of allergyQuestions[algorithmId] ?? []) {
      if (questionId === "neomycin" || questionId === "tbe-severe-egg-allergy") continue;
      if (eggAllergies.length === 0) {
        setAnswer(answers, algorithmId, questionId, "unknown");
      } else if (questionId === "egg-allergy" && eggAllergies.some((allergy) => !allergy.reaction?.trim())) {
        setAnswer(answers, algorithmId, questionId, "unknown");
      } else {
        setAnswer(answers, algorithmId, questionId, "yes");
      }
    }
    if (algorithmId === "tick-borne-encephalitis"
      && (eggAllergies.length === 0 || eggAllergies.some((allergy) => !allergy.reaction?.trim()))) {
      setAnswer(answers, algorithmId, "tbe-severe-egg-allergy", "unknown");
    }
  }

  if (algorithmId === "tick-borne-encephalitis") {
    const severeEggReaction = eggAllergies.some(severeReaction);
    if (severeEggReaction) setAnswer(answers, algorithmId, "tbe-severe-egg-allergy", "yes");
  }

  if (neomycinAllergies.some(severeReaction)) {
    setAnswer(answers, algorithmId, "neomycin", "yes");
  } else if (neomycinFacts.length > 0 && (
    neomycinAllergies.length === 0 || neomycinAllergies.some((allergy) => !allergy.reaction?.trim())
  )) {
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
