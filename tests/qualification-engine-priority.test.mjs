import test from "node:test";
import assert from "node:assert/strict";
import { evaluateAlgorithm } from "../src/data/qualificationAlgorithms.ts";

const algorithm = {
  id: "priority-matrix-fixture",
  pathway: "routine",
  vaccineType: "inactivated",
  productId: "test-product",
  vaccine: "Test",
  product: "Test product",
  version: "1.0.0",
  checkedAt: "2026-11-29",
  status: "draft_requires_pharmacist_review",
  indicationSummary: "Fixture used only in automated tests.",
  questions: [
    { id: "block", text: "Block?", purpose: "Priority test." },
    { id: "review", text: "Review?", purpose: "Priority test." },
    { id: "defer", text: "Defer?", purpose: "Priority test." },
    { id: "verify", text: "Verify?", purpose: "Priority test." },
    { id: "proceed", text: "Proceed?", purpose: "Priority test." },
  ],
  rules: [
    { id: "rule-block", when: [{ questionId: "block", answer: "yes" }], outcome: "do_not_vaccinate", explanation: "Block finding.", source: "Test" },
    { id: "rule-review", when: [{ questionId: "review", answer: "yes" }], outcome: "medical_review", explanation: "Review finding.", source: "Test" },
    { id: "rule-defer", when: [{ questionId: "defer", answer: "yes" }], outcome: "defer_and_reassess", explanation: "Defer finding.", source: "Test" },
    { id: "rule-verify", when: [{ questionId: "verify", answer: "yes" }], outcome: "verify_eligibility", explanation: "Verify finding.", source: "Test" },
    { id: "rule-proceed", when: [{ questionId: "proceed", answer: "yes" }], outcome: "proceed_to_full_assessment", explanation: "Proceed finding.", source: "Test" },
  ],
  alwaysVerify: ["Check current product information."],
  sources: [{ label: "Test source", url: "https://example.org", sections: ["test"] }],
};

const allPositive = () => Object.fromEntries(
  algorithm.questions.map((question) => [question.id, "yes"]),
);

test("silnik wybiera najwyższy priorytet, ale zachowuje wszystkie równoczesne ustalenia", () => {
  const result = evaluateAlgorithm(algorithm, allPositive());

  assert.equal(result.outcome, "do_not_vaccinate");
  assert.deepEqual(result.matchedRuleIds, [
    "rule-block",
    "rule-review",
    "rule-defer",
    "rule-verify",
    "rule-proceed",
  ]);
  for (const phrase of ["Block finding.", "Review finding.", "Defer finding.", "Verify finding."]) {
    assert.ok(result.explanation.includes(phrase), phrase);
  }
  assert.ok(result.matchedRuleIds.includes("rule-proceed"));
  assert.ok(!result.explanation.includes("Proceed finding."), "Nie pokazuj komunikatu o przejściu, gdy wynik główny blokuje dalsze działanie.");
  assert.deepEqual(result.unansweredRequiredQuestions, []);
});

test("priorytet konsultacji wygrywa z odroczeniem, weryfikacją i przejściem do pełnej oceny", () => {
  const answers = allPositive();
  answers.block = "no";
  const result = evaluateAlgorithm(algorithm, answers);

  assert.equal(result.outcome, "medical_review");
  assert.deepEqual(result.matchedRuleIds, ["rule-review", "rule-defer", "rule-verify", "rule-proceed"]);
});

test("priorytet odroczenia wygrywa z weryfikacją i przejściem do pełnej oceny", () => {
  const answers = allPositive();
  answers.block = "no";
  answers.review = "no";
  const result = evaluateAlgorithm(algorithm, answers);

  assert.equal(result.outcome, "defer_and_reassess");
  assert.deepEqual(result.matchedRuleIds, ["rule-defer", "rule-verify", "rule-proceed"]);
});

test("weryfikacja wygrywa z przejściem do pełnej oceny", () => {
  const answers = allPositive();
  answers.block = "no";
  answers.review = "no";
  answers.defer = "no";
  const result = evaluateAlgorithm(algorithm, answers);

  assert.equal(result.outcome, "verify_eligibility");
  assert.deepEqual(result.matchedRuleIds, ["rule-verify", "rule-proceed"]);
});

test("przejście do pełnej oceny jest możliwe tylko wtedy, gdy nie pasuje reguła o wyższym priorytecie", () => {
  const answers = allPositive();
  answers.block = "no";
  answers.review = "no";
  answers.defer = "no";
  answers.verify = "no";
  const result = evaluateAlgorithm(algorithm, answers);

  assert.equal(result.outcome, "proceed_to_full_assessment");
  assert.deepEqual(result.matchedRuleIds, ["rule-proceed"]);
});
