import test from "node:test";
import assert from "node:assert/strict";
import { qualificationAlgorithms, evaluateAlgorithm } from "../src/data/qualificationAlgorithms.ts";

test("Tetana is a separate monovalent adult tetanus pathway", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "tetanus-tetana-adults");
  assert.ok(algorithm);
  assert.equal(algorithm.product, "Tetana");
  assert.equal(algorithm.productId, "tetana-8245");
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("4–6 tygodni")));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("6–12 miesięcy")));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("10 latach")));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("głęboko podskórnie")));
});

test("Tetana routes prior reactions, immunosuppression, pregnancy and wounds safely", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "tetanus-tetana-adults");
  const cases = [
    ["tetana-adult-18-plus", "no", "medical_review"],
    ["tetana-dose-history", "yes", "verify_eligibility"],
    ["tetana-immunosuppression", "yes", "medical_review"],
    ["tetana-pregnancy", "yes", "medical_review"],
    ["tetana-breastfeeding", "yes", "medical_review"],
    ["tetana-prior-reaction", "yes", "do_not_vaccinate"],
    ["tetana-exposure", "yes", "medical_review"],
  ];
  for (const [questionId, answer, expectedOutcome] of cases) {
    assert.equal(evaluateAlgorithm(algorithm, { [questionId]: answer }).outcome, expectedOutcome, questionId);
  }
});
