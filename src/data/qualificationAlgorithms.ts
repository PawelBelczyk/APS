import type { QualificationAlgorithm, ScreeningAnswer, AlgorithmOutcome } from "./qualification/types";
import { shinglesAlgorithms } from "./qualification/algorithms/shingles";
import { liveVaccinesAlgorithms } from "./qualification/algorithms/live-vaccines";
import { hpvAlgorithms } from "./qualification/algorithms/hpv";
import { rsvAlgorithms } from "./qualification/algorithms/rsv";
import { pneumococciAlgorithms } from "./qualification/algorithms/pneumococci";
import { kzmAlgorithms } from "./qualification/algorithms/kzm";

export * from "./qualification/types";
export const qualificationAlgorithms: QualificationAlgorithm[] = [shinglesAlgorithms, liveVaccinesAlgorithms, hpvAlgorithms, rsvAlgorithms, pneumococciAlgorithms, kzmAlgorithms].flat();

export type AlgorithmEvaluation = {
  outcome: AlgorithmOutcome;
  explanation: string;
  matchedRuleIds: string[];
  unansweredRequiredQuestions: string[];
};

/**
 * Prosty, deterministyczny evaluator dla trybu szkoleniowego.
 * Priorytet: przeciwwskazanie > konsultacja > odroczenie > weryfikacja > kompletność.
 * Nie zwraca automatycznej decyzji "podaj szczepionkę".
 */
export function evaluateAlgorithm(
  algorithm: QualificationAlgorithm,
  answers: Record<string, ScreeningAnswer>,
): AlgorithmEvaluation {
  const visibleQuestions = algorithm.questions.filter((question) => {
    if (!question.showWhen) return true;
    return answers[question.showWhen.questionId] === question.showWhen.answer;
  });

  const unansweredRequiredQuestions = visibleQuestions
    .filter((question) => question.required !== false && (!answers[question.id] || answers[question.id] === "unknown"))
    .map((question) => question.id);

  const matchedRules = algorithm.rules.filter((rule) =>
    rule.when.every((condition) => answers[condition.questionId] === condition.answer),
  );

  const priority: AlgorithmOutcome[] = [
    "do_not_vaccinate",
    "medical_review",
    "defer_and_reassess",
    "verify_eligibility",
  ];

  for (const outcome of priority) {
    const matches = matchedRules.filter((rule) => rule.outcome === outcome);
    if (matches.length > 0) {
      return {
        outcome,
        explanation: matches.map((rule) => rule.explanation).join(" "),
        matchedRuleIds: matches.map((rule) => rule.id),
        unansweredRequiredQuestions,
      };
    }
  }

  if (unansweredRequiredQuestions.length > 0) {
    return {
      outcome: "verify_eligibility",
      explanation: "Nie wszystkie wymagane informacje zostały zebrane. Uzupełnij wywiad; odpowiedź NIE WIEM nie jest równoznaczna z odpowiedzią NIE.",
      matchedRuleIds: [],
      unansweredRequiredQuestions,
    };
  }

  return {
    outcome: "proceed_to_full_assessment",
    explanation: "Nie wykryto przesłanki uruchamiającej regułę blokującą w tym ograniczonym algorytmie. To nie jest ostateczna kwalifikacja ani zgoda na podanie — wykonaj pełną ocenę, sprawdź aktualną ChPL i uprawnienia.",
    matchedRuleIds: [],
    unansweredRequiredQuestions: [],
  };
}
