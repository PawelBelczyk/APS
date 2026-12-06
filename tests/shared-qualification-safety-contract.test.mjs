import test from "node:test";
import assert from "node:assert/strict";
import { commonQuestions, commonRules, liveVaccineSafetyQuestions, liveVaccineSafetyRules } from "../src/data/qualification/shared.ts";
import { evaluateAlgorithm, qualificationAlgorithms } from "../src/data/qualificationAlgorithms.ts";

const question = (id) => commonQuestions.find((item) => item.id === id);

test("wspólne pytanie o ostrą chorobę odróżnia umiarkowaną/ciężką chorobę od łagodnej infekcji", () => {
  const acute = question("acute-severe-illness");
  assert.match(acute.text, /umiarkowana lub ciężka/);
  assert.match(acute.purpose, /Łagodna infekcja/);
  assert.equal(commonRules.find((rule) => rule.id === "acute-febrile-illness").outcome, "defer_and_reassess");
});

test("zgłoszona ciężka reakcja alergiczna zatrzymuje proces także bez dokumentacji", () => {
  const allergy = question("severe-allergy-to-product");
  assert.equal(allergy.evidenceRequirement, "patient_reported_allowed");
  const rule = commonRules.find((item) => item.id === "known-severe-product-hypersensitivity");
  assert.equal(rule.outcome, "medical_review");
  assert.match(rule.explanation, /nawet jeśli pacjent nie ma dokumentacji/);
  assert.match(rule.explanation, /wstrzymaj podanie w aptece/);
});

test("odpowiedź TAK o niedawnej szczepionce żywej wymaga weryfikacji produktu, daty i drogi", () => {
  const questionItem = liveVaccineSafetyQuestions.find((item) => item.id === "recent-live-vaccine");
  const rule = liveVaccineSafetyRules.find((item) => item.id === "live-vaccine-recent-live-vaccine");
  assert.ok(questionItem);
  assert.ok(rule);
  assert.equal(rule.outcome, "verify_eligibility");

  const algorithm = {
    questions: [questionItem],
    rules: [rule],
  };
  const yes = evaluateAlgorithm(algorithm, { "recent-live-vaccine": "yes" });
  assert.equal(yes.outcome, "verify_eligibility");
  assert.deepEqual(yes.matchedRuleIds, [rule.id]);

  const unknown = evaluateAlgorithm(algorithm, { "recent-live-vaccine": "unknown" });
  assert.equal(unknown.outcome, "verify_eligibility");
  assert.deepEqual(unknown.unansweredRequiredQuestions, ["recent-live-vaccine"]);
});

test("wynik silnika nie zależy od kolejności reguł", () => {
  const fixture = {
    questions: [{ id: "hard-stop", required: true }, { id: "review", required: true }],
    rules: [
      { id: "review-rule", when: [{ questionId: "review", answer: "yes" }], outcome: "medical_review", explanation: "review", source: "test" },
      { id: "stop-rule", when: [{ questionId: "hard-stop", answer: "yes" }], outcome: "do_not_vaccinate", explanation: "stop", source: "test" },
    ],
  };
  const answers = { "hard-stop": "yes", review: "yes" };
  const forward = evaluateAlgorithm(fixture, answers);
  const reverse = evaluateAlgorithm({ ...fixture, rules: [...fixture.rules].reverse() }, answers);

  assert.equal(forward.outcome, "do_not_vaccinate");
  assert.equal(reverse.outcome, "do_not_vaccinate");
  assert.deepEqual([...forward.matchedRuleIds].sort(), [...reverse.matchedRuleIds].sort());
});


test("każdy algorytm importujący krytyczne pytanie wspólne ma jawną regułę odpowiedzi TAK", () => {
  const criticalQuestionIds = [
    "acute-severe-illness",
    "severe-allergy-to-product",
    "uncertain-allergy-history",
    "bleeding-risk",
    "blood-products",
    "recent-live-vaccine",
  ];
  const omissions = [];

  for (const algorithm of qualificationAlgorithms) {
    for (const questionId of criticalQuestionIds) {
      if (!algorithm.questions.some((item) => item.id === questionId)) continue;
      const hasDirectRule = algorithm.rules.some((rule) =>
        rule.when.some((condition) => condition.questionId === questionId && condition.answer === "yes"),
      );
      const hasRequiredFollowUp = algorithm.questions.some((followUp) =>
        followUp.showWhen?.questionId === questionId
        && followUp.showWhen.answer === "yes"
        && algorithm.rules.some((rule) =>
          rule.when.some((condition) => condition.questionId === followUp.id && condition.answer === "yes"),
        ),
      );
      const hasRule = hasDirectRule || hasRequiredFollowUp;
      if (!hasRule) omissions.push(`${algorithm.product} (${algorithm.id}): ${questionId}`);
    }
  }

  assert.deepEqual(omissions, [], `Brak jawnych reguł dla pytań wspólnych:\\n${omissions.join("\\n")}`);
});
