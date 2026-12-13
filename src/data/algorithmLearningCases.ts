import { qualificationAlgorithms } from "./qualificationAlgorithms";
import type { AlgorithmOutcome, QualificationAlgorithm } from "./qualification/types";
import type { LearningCase } from "./learningCases";

const outcomeLabels: Record<AlgorithmOutcome, string> = {
  do_not_vaccinate: "Nie podawać preparatu — rozstrzygnięcie wymaga uwzględnienia przeciwwskazania.",
  medical_review: "Wymagana jest konsultacja lekarska lub indywidualna ocena medyczna.",
  defer_and_reassess: "Odroczyć szczepienie i ponownie ocenić sytuację po ustąpieniu wskazanej przyczyny.",
  verify_eligibility: "Najpierw uzupełnić lub zweryfikować informacje dotyczące pacjenta i preparatu.",
  proceed_to_full_assessment: "Przejść do pełnej oceny — to nie jest automatyczna zgoda na podanie.",
};

const outcomes = Object.keys(outcomeLabels) as AlgorithmOutcome[];

function hash(value: string): number {
  return [...value].reduce((total, character) => total + character.charCodeAt(0), 0);
}

function createOptions(correct: AlgorithmOutcome, seed: string) {
  const distractors = outcomes.filter((outcome) => outcome !== correct);
  const offset = hash(seed) % distractors.length;
  const selected = [correct, distractors[offset], distractors[(offset + 1) % distractors.length]];
  const rotation = hash(seed + "-order") % selected.length;
  const ordered = [...selected.slice(rotation), ...selected.slice(0, rotation)];
  return {
    options: ordered.map((outcome) => ({
      label: outcomeLabels[outcome],
      feedback: outcome === correct
        ? "To właściwy wniosek dla tej konkretnej reguły. Przeczytaj uzasadnienie i zapamiętaj, co uruchomiło tę decyzję."
        : "Ta odpowiedź nie odpowiada wynikowi wskazanej reguły. Sprawdź, jaki warunek został spełniony i jakie postępowanie opisano w algorytmie.",
    })),
    correctOption: ordered.indexOf(correct),
  };
}

function toLearningCase(algorithm: QualificationAlgorithm, rule: QualificationAlgorithm["rules"][number]): LearningCase | null {
  const questions = new Map(algorithm.questions.map((question) => [question.id, question]));
  const conditions = rule.when.map((condition) => {
    const question = questions.get(condition.questionId);
    return question ? { question, answer: condition.answer } : null;
  });
  if (conditions.length === 0 || conditions.some((condition) => condition === null)) return null;

  const scenario = conditions.map(({ question, answer }) =>
    `• ${question.text} — ${answer === "yes" ? "TAK" : answer === "no" ? "NIE" : "NIE WIEM"}`,
  ).join("\\n");

  const { options, correctOption } = createOptions(rule.outcome, rule.id);
  return {
    id: `algorithm-${algorithm.id}-${rule.id}`,
    title: algorithm.product || algorithm.vaccine,
    competency: algorithm.pathway === "post_exposure" ? "Profilaktyka poekspozycyjna" : "Rozumowanie kliniczne",
    estimatedMinutes: 2,
    brief: `Wylosowany przypadek szkoleniowy. Preparat: ${algorithm.product || algorithm.vaccine}.\\n\\nUstalono:\\n${scenario}`,
    task: "Jaki wniosek wynika z tej reguły algorytmu?",
    options,
    correctOption,
    explanation: `${rule.explanation}\\n\\nŹródło wskazane w algorytmie: ${rule.source}`,
    takeaway: outcomeLabels[rule.outcome],
    boundary: "To pojedyncze ćwiczenie dotyczące jednej reguły. Nie zastępuje pełnego wywiadu, oceny wszystkich reguł ani profesjonalnej kwalifikacji. Algorytm jest materiałem edukacyjnym.",
  };
}

export const algorithmLearningCases: LearningCase[] = qualificationAlgorithms.flatMap((algorithm) =>
  algorithm.rules
    .map((rule) => toLearningCase(algorithm, rule))
    .filter((item): item is LearningCase => item !== null),
);
