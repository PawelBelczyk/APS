import test from "node:test";
import assert from "node:assert/strict";
import { qualificationAlgorithms, evaluateAlgorithm } from "../src/data/qualificationAlgorithms.ts";

test("Euvax B 20 microgram adult pathway keeps adult dose and accelerated schedule product-specific", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "hepatitis-b-euvax-b-20-adults");
  assert.ok(algorithm);
  assert.equal(algorithm.product, "Euvax B 20 µg");
  assert.equal(algorithm.productId, "euvax-b-20-3071");
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("20 µg w 1 ml")));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("0, 1, 2 i 12 miesięcy")));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("tiomersalu")));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("0, 1, 2 i 12 miesięcy")));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("Nie przenoś na Euvax B 20 µg")));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("cztery dawki Euvax B w miesiącach 0, 1, 2 i 12")));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("oznacz anty-HBs po 1–2 miesiącach")));
  assert.ok(!algorithm.alwaysVerify.some((item) => item.includes("Euvax B może dokończyć cykl rozpoczęty Engerix B 10 µg")));
  const cases = [
    ["hepatitis-b-euvax-b-20-adults-dose-history", "yes", "verify_eligibility"],
    ["hepatitis-b-euvax-b-20-adults-serology", "yes", "verify_eligibility"],
    ["hepatitis-b-euvax-b-20-adults-renal-dialysis", "yes", "medical_review"],
    ["hepatitis-b-euvax-b-20-adults-immunosuppression", "yes", "medical_review"],
    ["hepatitis-b-euvax-b-20-adults-exposure", "yes", "medical_review"],
    ["hepatitis-b-euvax-b-20-adults-component-allergy", "yes", "do_not_vaccinate"],
    ["hepatitis-b-euvax-b-20-adults-pregnancy", "yes", "medical_review"],
  ];
  for (const [questionId, answer, expectedOutcome] of cases) {
    assert.equal(evaluateAlgorithm(algorithm, { [questionId]: answer }).outcome, expectedOutcome, questionId);
  }
});

test("HBVaxPro 10 microgram adult pathway has its own dose and 0-1-2-12 schedule", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "hepatitis-b-hbvaxpro-10-adults");
  assert.ok(algorithm);
  assert.equal(algorithm.product, "HBVaxPro 10 µg/ml");
  assert.equal(algorithm.productId, "hbvaxpro-eu-1-01-183-013");
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("10 µg w 1 ml")));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("0, 1, 2 i 12 miesięcy")));
  assert.ok(algorithm.questions.some((item) => item.id === "hepatitis-b-hbvaxpro-10-adults-latex-allergy"));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("naturalny suchy lateks")));
  assert.equal(evaluateAlgorithm(algorithm, { "hepatitis-b-hbvaxpro-10-adults-latex-allergy": "yes" }).outcome, "medical_review");
  assert.equal(evaluateAlgorithm(algorithm, { "hepatitis-b-hbvaxpro-10-adults-dose-history": "yes" }).outcome, "verify_eligibility");
  assert.equal(evaluateAlgorithm(algorithm, { "hepatitis-b-hbvaxpro-10-adults-component-allergy": "yes" }).outcome, "do_not_vaccinate");
  assert.equal(evaluateAlgorithm(algorithm, { "hepatitis-b-hbvaxpro-10-adults-exposure": "yes" }).outcome, "medical_review");
});

test("HBVaxPro 40 is a separate dialysis and predialysis product pathway", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "hepatitis-b-hbvaxpro-40-renal-adults");
  assert.ok(algorithm);
  assert.equal(algorithm.product, "HBVaxPro 40 µg/ml");
  assert.equal(algorithm.productId, "hbvaxpro-eu-1-01-183-015");
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("40 µg w 1 ml")));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("przed dializą i dializowanych")));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("anti-HBs jest poniżej 10")));
  assert.ok(algorithm.questions.some((item) => item.id === "hepatitis-b-hbvaxpro-40-renal-adults-renal-monitoring-plan"));
  const completeRenalAnswers = Object.fromEntries(algorithm.questions.map((item) => [item.id, "no"]));
  completeRenalAnswers["hepatitis-b-hbvaxpro-40-renal-adults-adult-18-plus"] = "yes";
  completeRenalAnswers["hepatitis-b-hbvaxpro-40-renal-adults-indication"] = "yes";
  completeRenalAnswers["hepatitis-b-hbvaxpro-40-renal-adults-renal-dialysis"] = "yes";
  completeRenalAnswers["hepatitis-b-hbvaxpro-40-renal-adults-renal-monitoring-plan"] = "yes";
  assert.equal(evaluateAlgorithm(algorithm, completeRenalAnswers).outcome, "proceed_to_full_assessment");
  assert.equal(evaluateAlgorithm(algorithm, { ...completeRenalAnswers, "hepatitis-b-hbvaxpro-40-renal-adults-renal-monitoring-plan": "no" }).outcome, "medical_review");
  assert.equal(evaluateAlgorithm(algorithm, { ...completeRenalAnswers, "hepatitis-b-hbvaxpro-40-renal-adults-renal-dialysis": "no" }).outcome, "verify_eligibility");
  assert.equal(evaluateAlgorithm(algorithm, { "hepatitis-b-hbvaxpro-40-renal-adults-component-allergy": "yes" }).outcome, "do_not_vaccinate");
  assert.equal(evaluateAlgorithm(algorithm, { "hepatitis-b-hbvaxpro-40-renal-adults-latex-allergy": "yes" }).outcome, "medical_review");
});
