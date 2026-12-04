import test from "node:test";
import assert from "node:assert/strict";
import { qualificationAlgorithms, evaluateAlgorithm } from "../src/data/qualificationAlgorithms.ts";

test("Engerix B renal pathway uses the product-specific four-dose double-dose schedule", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "hepatitis-b-engerix-b-20-renal-adults");
  assert.ok(algorithm);
  assert.equal(algorithm.productId, "engerix-b-20-19604");
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("2 × 20 µg") && item.includes("0, 1, 2 i 6")));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("1–2 miesiące")));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("co 6–12 miesięcy")));
  assert.ok(!algorithm.questions.some((item) => item.id === "engerix-schedule"));
  assert.equal(algorithm.questions.find((item) => item.id === "engerix-renal-dialysis")?.evidenceRequirement, "documented");
  assert.equal(algorithm.questions.find((item) => item.id === "engerix-renal-plan")?.evidenceRequirement, "documented");
});

test("Engerix B renal pathway requires documented indication and monitoring plan", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "hepatitis-b-engerix-b-20-renal-adults");
  assert.equal(evaluateAlgorithm(algorithm, { "engerix-renal-dialysis": "no" }).outcome, "verify_eligibility");
  assert.equal(evaluateAlgorithm(algorithm, {
    "engerix-renal-dialysis": "yes",
    "engerix-renal-plan": "no",
  }).outcome, "medical_review");

  const eligible = {
    "engerix-adult-18-plus": "yes",
    "engerix-indication": "yes",
    "engerix-dose-history": "no",
    "engerix-serology": "no",
    "engerix-renal-dialysis": "yes",
    "engerix-renal-plan": "yes",
    "engerix-immunocompromise": "no",
    "engerix-chronic-liver": "no",
    "engerix-pregnancy": "no",
    "engerix-exposure": "no",
    "engerix-component-allergy": "no",
    "acute-severe-illness": "no",
    "severe-allergy-to-product": "no",
    "uncertain-allergy-history": "no",
    "bleeding-risk": "no",
  };
  assert.equal(evaluateAlgorithm(algorithm, eligible).outcome, "proceed_to_full_assessment");
  assert.equal(evaluateAlgorithm(algorithm, { ...eligible, "engerix-component-allergy": "yes" }).outcome, "do_not_vaccinate");
  assert.equal(evaluateAlgorithm(algorithm, { ...eligible, "engerix-exposure": "yes" }).outcome, "medical_review");
});
