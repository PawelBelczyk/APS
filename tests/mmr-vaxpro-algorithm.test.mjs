import test from "node:test";
import assert from "node:assert/strict";
import { qualificationAlgorithms, evaluateAlgorithm } from "../src/data/qualificationAlgorithms.ts";

test("M-M-RVAXPRO is registered as a separate adult MMR product pathway", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "mmr-m-m-rvaxpro-adults");
  assert.ok(algorithm);
  assert.equal(algorithm.product, "M-M-RVAXPRO");
  assert.equal(algorithm.productId, "m-m-rvaxpro-epar");
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("14,5 mg sorbitolu")));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("co najmniej 4 tygodnie")));
  assert.ok(algorithm.questions.some((item) => item.id === "mmrvaxpro-gelatin-neomycin"));
  assert.ok(algorithm.questions.some((item) => item.id === "mmrvaxpro-egg-allergy"));
  assert.ok(algorithm.questions.some((item) => item.id === "mmrvaxpro-blood-products"));
  assert.ok(!algorithm.questions.some((item) => item.id === "blood-products"));
  assert.ok(!algorithm.rules.some((item) => item.id === "live-vaccine-blood-products"));
  assert.ok(algorithm.questions.some((item) => item.id === "mmrvaxpro-haematologic-malignancy"));
  assert.ok(algorithm.questions.some((item) => item.id === "mmrvaxpro-family-immunodeficiency"));
  assert.ok(algorithm.questions.some((item) => item.id === "mmrvaxpro-breastfeeding"));
  assert.ok(algorithm.questions.some((item) => item.id === "mmrvaxpro-neurological-history"));
  assert.ok(algorithm.questions.some((item) => item.id === "mmrvaxpro-thrombocytopenia-history"));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("przez 1 miesiąc po szczepieniu")));
});

test("M-M-RVAXPRO routes live-vaccine contraindications and exposure to safe outcomes", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "mmr-m-m-rvaxpro-adults");
  const cases = [
    ["pregnancy", "yes", "do_not_vaccinate"],
    ["severe-immunodeficiency", "yes", "medical_review"],
    ["mmrvaxpro-active-tb", "yes", "do_not_vaccinate"],
    ["mmrvaxpro-haematologic-malignancy", "yes", "do_not_vaccinate"],
    ["mmrvaxpro-family-immunodeficiency", "yes", "verify_eligibility"],
    ["mmrvaxpro-breastfeeding", "yes", "medical_review"],
    ["mmrvaxpro-neurological-history", "yes", "medical_review"],
    ["mmrvaxpro-thrombocytopenia-history", "yes", "medical_review"],
    ["mmrvaxpro-gelatin-neomycin", "yes", "do_not_vaccinate"],
    ["mmrvaxpro-egg-allergy", "yes", "medical_review"],
    ["mmrvaxpro-blood-products", "yes", "defer_and_reassess"],
    ["mmrvaxpro-exposure", "yes", "medical_review"],
    ["mmrvaxpro-prior-dose", "yes", "verify_eligibility"],
  ];
  for (const [questionId, answer, expectedOutcome] of cases) {
    assert.equal(evaluateAlgorithm(algorithm, { [questionId]: answer }).outcome, expectedOutcome, questionId);
  }
});

test("M-M-RVAXPRO stops adult pharmacy screening for people under 18", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "mmr-m-m-rvaxpro-adults");
  assert.equal(evaluateAlgorithm(algorithm, { "mmrvaxpro-adult-18-plus": "no" }).outcome, "medical_review");
});
