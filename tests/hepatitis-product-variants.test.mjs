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
});

test("Avaxim screening escalates its product-specific risks", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "hepatitis-a-avaxim-160-adults");
  const cases = [
    ["avaxim-adult-18-plus", "no", "medical_review"],
    ["avaxim-indication", "no", "verify_eligibility"],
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

test("Fendrix is registered only as a renal-indication HBV pathway", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "hepatitis-b-fendrix-renal-adults");
  assert.ok(algorithm);
  assert.equal(algorithm.product, "Fendrix");
  assert.equal(algorithm.productId, "fendrix-eu-0299");
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("0, 1, 2 i 6")));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("niewydolnością nerek")));
  assert.ok(algorithm.questions.some((item) => item.id === "fendrix-dialysis"));
});

test("Fendrix requires a documented renal plan and supports both pre-dialysis and dialysis pathways", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "hepatitis-b-fendrix-renal-adults");
  const cases = [
    ["fendrix-adult-18-plus", "no", "medical_review"],
    ["fendrix-renal-indication", "no", "verify_eligibility"],
    ["fendrix-prior-doses", "yes", "verify_eligibility"],
    ["fendrix-serology", "yes", "medical_review"],
    ["fendrix-immunocompromise", "yes", "medical_review"],
    ["fendrix-other-hepatitis", "yes", "medical_review"],
    ["fendrix-pregnancy", "yes", "medical_review"],
    ["fendrix-acute-fever", "yes", "defer_and_reassess"],
    ["fendrix-component-allergy", "yes", "do_not_vaccinate"],
    ["fendrix-exposure", "yes", "medical_review"],
  ];
  for (const [questionId, answer, expectedOutcome] of cases) {
    assert.equal(evaluateAlgorithm(algorithm, { [questionId]: answer }).outcome, expectedOutcome, questionId);
  }
  assert.equal(evaluateAlgorithm(algorithm, {
    "fendrix-renal-indication": "yes",
    "fendrix-renal-plan": "no",
  }).outcome, "medical_review");

  const commonEligible = {
    "fendrix-adult-18-plus": "yes",
    "fendrix-renal-indication": "yes",
    "fendrix-renal-plan": "yes",
    "fendrix-prior-doses": "no",
    "fendrix-serology": "no",
    "fendrix-immunocompromise": "no",
    "fendrix-other-hepatitis": "no",
    "fendrix-pregnancy": "no",
    "fendrix-acute-fever": "no",
    "fendrix-component-allergy": "no",
    "fendrix-exposure": "no",
    "acute-severe-illness": "no",
    "severe-allergy-to-product": "no",
    "uncertain-allergy-history": "no",
    "bleeding-risk": "no",
  };
  assert.equal(evaluateAlgorithm(algorithm, { ...commonEligible, "fendrix-dialysis": "no" }).outcome, "proceed_to_full_assessment");
  assert.equal(evaluateAlgorithm(algorithm, { ...commonEligible, "fendrix-dialysis": "yes" }).outcome, "proceed_to_full_assessment");
});
