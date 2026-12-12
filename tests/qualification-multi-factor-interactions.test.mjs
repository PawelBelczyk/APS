import test from "node:test";
import assert from "node:assert/strict";
import {
  evaluateAlgorithm,
  getVisibleAlgorithmQuestions,
  qualificationAlgorithms,
} from "../src/data/qualificationAlgorithms.ts";

const outcomePriority = [
  "do_not_vaccinate",
  "medical_review",
  "defer_and_reassess",
  "verify_eligibility",
  "proceed_to_full_assessment",
];

function buildCompatibleAnswers(algorithm, rules) {
  const questionsById = new Map(algorithm.questions.map((question) => [question.id, question]));
  const answers = {};

  function assign(questionId, answer, visiting = new Set()) {
    if (visiting.has(questionId)) return false;
    const existing = answers[questionId];
    if (existing !== undefined && existing !== answer) return false;

    const question = questionsById.get(questionId);
    if (!question) return false;

    answers[questionId] = answer;
    if (!question.showWhen) return true;

    const next = new Set(visiting);
    next.add(questionId);
    return assign(question.showWhen.questionId, question.showWhen.answer, next);
  }

  for (const rule of rules) {
    for (const condition of rule.when) {
      if (!assign(condition.questionId, condition.answer)) return null;
    }
  }

  const visibleIds = new Set(
    getVisibleAlgorithmQuestions(algorithm, answers).map((question) => question.id),
  );
  if (rules.some((rule) => rule.when.some((condition) => !visibleIds.has(condition.questionId)))) {
    return null;
  }

  return answers;
}

test("każda para współwystępujących reguł zachowuje oba ustalenia i ten sam priorytet niezależnie od kolejności", () => {
  let checkedPairs = 0;
  const algorithmsWithoutPairs = [];

  for (const algorithm of qualificationAlgorithms) {
    let algorithmPairs = 0;

    for (let left = 0; left < algorithm.rules.length; left += 1) {
      for (let right = left + 1; right < algorithm.rules.length; right += 1) {
        const firstRule = algorithm.rules[left];
        const secondRule = algorithm.rules[right];
        const answers = buildCompatibleAnswers(algorithm, [firstRule, secondRule]);
        if (!answers) continue;

        const forward = evaluateAlgorithm(algorithm, answers);
        const reverse = evaluateAlgorithm(
          { ...algorithm, rules: [...algorithm.rules].reverse() },
          answers,
        );

        assert.ok(
          forward.matchedRuleIds.includes(firstRule.id),
          `${algorithm.id}: nie dopasowano ${firstRule.id} + ${secondRule.id}; answers=${JSON.stringify(answers)}; visible=${JSON.stringify([...getVisibleAlgorithmQuestions(algorithm, answers).map((question) => question.id)])}; matched=${JSON.stringify(forward.matchedRuleIds)}`,
        );
        assert.ok(
          forward.matchedRuleIds.includes(secondRule.id),
          `${algorithm.id}: nie dopasowano ${secondRule.id} razem z ${firstRule.id}; answers=${JSON.stringify(answers)}`,
        );

        const matchedOutcomes = algorithm.rules
          .filter((rule) => forward.matchedRuleIds.includes(rule.id))
          .map((rule) => rule.outcome);
        const highestMatchedOutcome = outcomePriority.find((outcome) => matchedOutcomes.includes(outcome));
        // Niekompletny wywiad blokuje przejście do pełnej oceny, ale nie może
        // usuwać już rozpoznanych ustaleń z matchedRuleIds.
        const expectedOutcome = forward.unansweredRequiredQuestions.length > 0
          && highestMatchedOutcome === "proceed_to_full_assessment"
          ? "verify_eligibility"
          : highestMatchedOutcome;

        assert.equal(
          forward.outcome,
          expectedOutcome,
          `${algorithm.id}: nieprawidłowy priorytet dla ${firstRule.id} + ${secondRule.id}`,
        );
        assert.equal(
          reverse.outcome,
          forward.outcome,
          `${algorithm.id}: wynik zależy od kolejności reguł dla ${firstRule.id} + ${secondRule.id}`,
        );
        assert.deepEqual(
          [...reverse.matchedRuleIds].sort(),
          [...forward.matchedRuleIds].sort(),
          `${algorithm.id}: zmienił się zestaw ustaleń po odwróceniu kolejności reguł`,
        );

        checkedPairs += 1;
        algorithmPairs += 1;
      }
    }

    if (algorithmPairs === 0) algorithmsWithoutPairs.push(algorithm.id);
  }

  assert.ok(checkedPairs > 0, "Nie sprawdzono żadnej pary reguł.");
  assert.deepEqual(
    algorithmsWithoutPairs,
    [],
    `Algorytmy bez możliwej do sprawdzenia pary reguł: ${algorithmsWithoutPairs.join(", ")}`,
  );
});
