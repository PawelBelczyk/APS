import test from "node:test";
import assert from "node:assert/strict";
import { qualificationAlgorithms, evaluateAlgorithm } from "../src/data/qualificationAlgorithms.ts";

const expected = [
  "hepatitis-a-adults",
  "hepatitis-b-adults",
  "varicella-adults",
  "td-adult-booster",
  "typhoid-adults",
  "yellow-fever-adults",
  "polio-ipv-adults",
  "meningococcal-b-adults",
  "meningococcal-acwy-adults",
  "tdap-ipv-adults",
];

test("phase 1 vaccine pathways are registered as review-required drafts", () => {
  for (const id of expected) {
    const algorithm = qualificationAlgorithms.find((item) => item.id === id);
    assert.ok(algorithm, `missing algorithm: ${id}`);
    assert.equal(algorithm.status, "draft_requires_pharmacist_review");
    assert.equal(algorithm.pathway, "routine");
    assert.ok(algorithm.questions.length >= 7);
    assert.ok(algorithm.alwaysVerify.some((item) => item.includes("ChPL")));
  }
});

test("phase 1 pathways stop adult pharmacy screening for patients under 18", () => {
  for (const id of expected) {
    const algorithm = qualificationAlgorithms.find((item) => item.id === id);
    const ageQuestion = algorithm.questions.find((item) => item.id === `${id}-adult-18-plus`);
    const result = evaluateAlgorithm(algorithm, { [ageQuestion.id]: "no" });
    assert.equal(result.outcome, "medical_review", id);
  }
});

test("varicella pathway includes live-vaccine safety screening", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "varicella-adults");
  for (const id of ["pregnancy", "severe-immunodeficiency", "blood-products", "recent-live-vaccine"]) {
    assert.ok(algorithm.questions.some((question) => question.id === id), `missing live-vaccine question: ${id}`);
  }
});
