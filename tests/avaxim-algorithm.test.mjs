import test from "node:test";
import assert from "node:assert/strict";
import { qualificationAlgorithms, evaluateAlgorithm } from "../src/data/qualificationAlgorithms.ts";

test("Avaxim 160 U is registered as a separate adult HAV product pathway", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "hepatitis-a-avaxim-160-adults");
  assert.ok(algorithm);
  assert.equal(algorithm.product, "Avaxim 160 U");
  assert.equal(algorithm.productId, "avaxim-160-19567");
  assert.equal(algorithm.status, "draft_requires_pharmacist_review");
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("0,5 ml")));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("do 36 miesięcy")));
  assert.ok(!algorithm.alwaysVerify.some((item) => item.includes("do 5 lat")));
  assert.ok(algorithm.questions.some((item) => item.id === "avaxim-pku"));
  assert.ok(algorithm.questions.some((item) => item.id === "avaxim-neomycin-allergy"));
  assert.equal(algorithm.questions.find((item) => item.id === "avaxim-neomycin-allergy").evidenceRequirement, "patient_reported_allowed");
  assert.ok(algorithm.questions.some((item) => item.id === "avaxim-acute-infection"));
});

test("Avaxim screening escalates its product-specific risks", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "hepatitis-a-avaxim-160-adults");
  const cases = [
    ["avaxim-adult-18-plus", "no", "medical_review"],
    ["avaxim-indication", "no", "verify_eligibility"],
    ["avaxim-acute-infection", "yes", "defer_and_reassess"],
    ["avaxim-prior-doses", "yes", "verify_eligibility"],
    ["avaxim-immunocompromise", "yes", "medical_review"],
    ["avaxim-liver-disease", "yes", "medical_review"],
    ["avaxim-pregnancy", "yes", "medical_review"],
    ["avaxim-breastfeeding", "yes", "medical_review"],
    ["avaxim-neomycin-allergy", "yes", "medical_review"],
    ["avaxim-pku", "yes", "medical_review"],
    ["avaxim-exposure", "yes", "medical_review"],
  ];
  for (const [questionId, answer, expectedOutcome] of cases) {
    const result = evaluateAlgorithm(algorithm, { [questionId]: answer });
    assert.equal(result.outcome, expectedOutcome, questionId);
  }
});


test("Avaxim does not treat all prior HAV products as an identical product schedule", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "hepatitis-a-avaxim-160-adults");
  const priorDoseQuestion = algorithm.questions.find((item) => item.id === "avaxim-prior-doses");
  const priorDoseRule = algorithm.rules.find((item) => item.id === "avaxim-prior-doses");
  assert.match(priorDoseQuestion.purpose, /rodzaj szczepienia/);
  assert.match(priorDoseRule.explanation, /szczepionce skojarzonej WZW A \+ dur brzuszny/);
  assert.match(priorDoseRule.explanation, /Dla innych preparatów sprawdź właściwą ChPL/);
});
