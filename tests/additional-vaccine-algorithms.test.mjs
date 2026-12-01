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
  "twinrix-adult",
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
    const ageQuestionId = ({ "twinrix-adult": "twinrix-adult-18-plus", "typhoid-adults": "typhim-adult-18-plus" })[id] ?? `${id}-adult-18-plus`;
    const ageQuestion = algorithm.questions.find((item) => item.id === ageQuestionId);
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


test("Vivotif is registered as a separate live oral product pathway", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "typhoid-vivotif-adults");
  assert.ok(algorithm);
  assert.equal(algorithm.vaccineType, "live_attenuated");
  assert.equal(algorithm.productId, "vivotif-38609");
  assert.ok(algorithm.questions.some((item) => item.id === "vivotif-antibiotics"));
  assert.ok(algorithm.questions.some((item) => item.id === "vivotif-antimalarial"));
  assert.ok(algorithm.questions.some((item) => item.id === "vivotif-sugar-intolerance"));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("w dniach 1, 3 i 5")));
});

test("Vivotif screening escalates product-specific contraindications", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "typhoid-vivotif-adults");
  const cases = [
    ["vivotif-immunosuppression", "yes", "do_not_vaccinate"],
    ["vivotif-sugar-intolerance", "yes", "do_not_vaccinate"],
    ["vivotif-ingredient-allergy", "yes", "do_not_vaccinate"],
    ["vivotif-acute-gi", "yes", "defer_and_reassess"],
    ["vivotif-pregnancy", "yes", "medical_review"],
    ["vivotif-breastfeeding", "yes", "medical_review"],
    ["vivotif-antibiotics", "yes", "verify_eligibility"],
    ["vivotif-antimalarial", "yes", "verify_eligibility"],
  ];
  for (const [questionId, answer, expectedOutcome] of cases) {
    const result = evaluateAlgorithm(algorithm, { [questionId]: answer });
    assert.equal(result.outcome, expectedOutcome, questionId);
  }
});


test("Typhim Vi is a product-specific injectable polysaccharide pathway", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "typhoid-adults");
  assert.ok(algorithm);
  assert.equal(algorithm.productId, "typhim-vi-22441");
  assert.equal(algorithm.vaccineType, "inactivated");
  assert.ok(algorithm.questions.some((item) => item.id === "typhim-bleeding-risk"));
  assert.ok(algorithm.questions.some((item) => item.id === "typhim-immunosuppression"));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("co 3 lata")));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("podskórnie")));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("Paratyphi")));
});

test("Typhim Vi screening applies product-specific safety outcomes", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "typhoid-adults");
  const cases = [
    ["typhim-component-allergy", "yes", "do_not_vaccinate"],
    ["typhim-acute-fever", "yes", "defer_and_reassess"],
    ["typhim-pregnancy", "yes", "medical_review"],
    ["typhim-immunosuppression", "yes", "medical_review"],
    ["typhim-travel-date", "yes", "verify_eligibility"],
    ["typhim-bleeding-risk", "yes", "verify_eligibility"],
    ["typhim-exposure-not-routine", "no", "medical_review"],
    ["typhim-prior-dose", "yes", "verify_eligibility"],
  ];
  for (const [questionId, answer, expectedOutcome] of cases) {
    const result = evaluateAlgorithm(algorithm, { [questionId]: answer });
    assert.equal(result.outcome, expectedOutcome, questionId);
  }
});


test("Vivotif keeps its own adult-only pharmacy screening gate", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "typhoid-vivotif-adults");
  const result = evaluateAlgorithm(algorithm, { "vivotif-adult-18-plus": "no" });
  assert.equal(result.outcome, "medical_review");
});


test("Twinrix Adult is registered with product-specific schedules and scope", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "twinrix-adult");
  assert.ok(algorithm);
  assert.equal(algorithm.productId, "twinrix-adult");
  assert.equal(algorithm.vaccineType, "inactivated");
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("0, 1 i 6")));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("0, 7 i 21")));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("12 miesiąc")));
  assert.ok(algorithm.questions.some((item) => item.id === "twinrix-pep"));
  assert.ok(algorithm.questions.some((item) => item.id === "twinrix-allergy-neomycin"));
});

test("Twinrix Adult screening routes product-specific risks safely", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "twinrix-adult");
  const cases = [
    ["twinrix-allergy-neomycin", "yes", "do_not_vaccinate"],
    ["twinrix-acute-fever", "yes", "defer_and_reassess"],
    ["twinrix-pregnancy", "yes", "medical_review"],
    ["twinrix-immunocompromise", "yes", "medical_review"],
    ["twinrix-pep", "yes", "medical_review"],
    ["twinrix-prior-vaccine", "yes", "verify_eligibility"],
    ["twinrix-hav-hbv-serology", "yes", "verify_eligibility"],
    ["twinrix-bleeding-risk", "yes", "verify_eligibility"],
    ["twinrix-schedule", "yes", "verify_eligibility"],
  ];
  for (const [questionId, answer, expectedOutcome] of cases) {
    const result = evaluateAlgorithm(algorithm, { [questionId]: answer });
    assert.equal(result.outcome, expectedOutcome, questionId);
  }
});
