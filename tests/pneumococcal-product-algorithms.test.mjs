import test from "node:test";
import assert from "node:assert/strict";
import { qualificationAlgorithms, evaluateAlgorithm, getVisibleAlgorithmQuestions } from "../src/data/qualificationAlgorithms.ts";

test("Adult pneumococcal vaccines have separate product pathways", () => {
  const cases = [
    ["pneumococci-prevenar20-adults", "Prevenar 20 (PCV20)", "prevenar20-epar", "20 serotypów"],
    ["pneumococci-capvaxive-adults", "Capvaxive (PCV21)", "capvaxive-epar", "21 serotypów"],
    ["pneumococci-prevenar13-adults", "Prevenar 13 (PCV13)", "prevenar13-epar", "13"],
    ["pneumococci-pneumovax23-adults", "Pneumovax 23 (PPSV23)", "pneumovax-23-21888", "23"],
  ];
  for (const [id, product, productId, marker] of cases) {
    const algorithm = qualificationAlgorithms.find((item) => item.id === id);
    assert.ok(algorithm, id);
    assert.equal(algorithm.product, product);
    assert.equal(algorithm.productId, productId);
    assert.ok(algorithm.alwaysVerify.some((item) => item.includes(marker)), id);
    assert.ok(algorithm.questions.some((item) => item.id === "pneumo-documentation"), id);
  }
});

test("Product-specific pneumococcal pathways preserve prior-dose sequencing checks", () => {
  const pcv20 = qualificationAlgorithms.find((item) => item.id === "pneumococci-prevenar20-adults");
  const pcv21 = qualificationAlgorithms.find((item) => item.id === "pneumococci-capvaxive-adults");
  const ppsv23 = qualificationAlgorithms.find((item) => item.id === "pneumococci-pneumovax23-adults");
  assert.equal(evaluateAlgorithm(pcv20, { "prior-pcv20": "yes" }).outcome, "verify_eligibility");
  assert.equal(evaluateAlgorithm(pcv21, { "prior-pcv21": "yes" }).outcome, "verify_eligibility");
  assert.equal(evaluateAlgorithm(ppsv23, { "prior-ppsv23": "yes" }).outcome, "verify_eligibility");
});


function completeAnswers(algorithm, overrides = {}) {
  const answers = { ...overrides };
  for (let pass = 0; pass <= algorithm.questions.length; pass += 1) {
    for (const question of getVisibleAlgorithmQuestions(algorithm, answers)) {
      if (answers[question.id] === undefined) answers[question.id] = "no";
    }
  }
  return answers;
}

function decision(id, overrides) {
  const algorithm = qualificationAlgorithms.find((item) => item.id === id);
  assert.ok(algorithm, id);
  return evaluateAlgorithm(algorithm, completeAnswers(algorithm, overrides));
}

test("pneumococcal product pathways apply distinct PCV13-to-next-dose intervals", () => {
  const shared = {
    "adult-19-plus": "yes",
    "age-50-plus-pneumo": "no",
    "risk-factor-pneumo": "yes",
    "any-pneumo-vaccine": "yes",
    "pneumo-documentation": "yes",
    "prior-pcv13": "yes",
    "prior-ppsv23": "no",
    "interval-12m-pneumo": "no",
    "interval-8w-pneumo": "yes",
  };

  assert.equal(
    decision("pneumococci-prevenar20-adults", { ...shared, "high-risk-pneumo": "yes" }).outcome,
    "proceed_to_full_assessment",
  );
  assert.equal(
    decision("pneumococci-capvaxive-adults", { ...shared, "high-risk-pneumo": "yes" }).outcome,
    "proceed_to_full_assessment",
  );
  assert.equal(
    decision("pneumococci-prevenar20-adults", { ...shared, "high-risk-pneumo": "no" }).outcome,
    "defer_and_reassess",
  );
  assert.equal(
    decision("pneumococci-capvaxive-adults", { ...shared, "high-risk-pneumo": "no" }).outcome,
    "defer_and_reassess",
  );
  assert.equal(
    decision("pneumococci-pneumovax23-adults", shared).outcome,
    "proceed_to_full_assessment",
  );
});

test("PCV20 and PCV21 use a twelve-month interval after isolated PCV13 or PPSV23 history", () => {
  const priorPcv13 = {
    "adult-19-plus": "yes",
    "age-50-plus-pneumo": "yes",
    "any-pneumo-vaccine": "yes",
    "pneumo-documentation": "yes",
    "prior-pcv13": "yes",
    "prior-ppsv23": "no",
    "interval-12m-pneumo": "yes",
  };
  assert.equal(decision("pneumococci-prevenar20-adults", priorPcv13).outcome, "proceed_to_full_assessment");
  assert.equal(decision("pneumococci-capvaxive-adults", priorPcv13).outcome, "proceed_to_full_assessment");

  const priorPpsv23 = {
    "adult-19-plus": "yes",
    "age-50-plus-pneumo": "yes",
    "any-pneumo-vaccine": "yes",
    "pneumo-documentation": "yes",
    "prior-pcv13": "no",
    "prior-ppsv23": "yes",
    "prior-ppsv23-multiple": "no",
    "interval-12m-pneumo": "yes",
  };
  assert.equal(decision("pneumococci-prevenar20-adults", priorPpsv23).outcome, "proceed_to_full_assessment");
  assert.equal(decision("pneumococci-capvaxive-adults", priorPpsv23).outcome, "proceed_to_full_assessment");
});

test("PCV20 after completed PCV13 plus PPSV23 requires five years; PCV21 is not automatically substituted", () => {
  const history = {
    "adult-19-plus": "yes",
    "age-50-plus-pneumo": "yes",
    "any-pneumo-vaccine": "yes",
    "pneumo-documentation": "yes",
    "prior-pcv13": "yes",
    "prior-ppsv23": "yes",
    "prior-ppsv23-multiple": "no",
    "interval-12m-pneumo": "yes",
    "interval-5y-pneumo": "yes",
  };
  assert.equal(decision("pneumococci-prevenar20-adults", history).outcome, "proceed_to_full_assessment");
  assert.equal(decision("pneumococci-capvaxive-adults", history).outcome, "medical_review");
  assert.equal(
    decision("pneumococci-prevenar20-adults", { ...history, "interval-5y-pneumo": "no" }).outcome,
    "defer_and_reassess",
  );
});

test("PCV13 is not repeated routinely; PCV13 after PPSV23 needs at least twelve months", () => {
  const priorPcv13 = {
    "adult-19-plus": "yes",
    "age-50-plus-pneumo": "yes",
    "any-pneumo-vaccine": "yes",
    "pneumo-documentation": "yes",
    "prior-pcv13": "yes",
    "prior-ppsv23": "no",
    "interval-12m-pneumo": "yes",
  };
  assert.equal(decision("pneumococci-prevenar13-adults", priorPcv13).outcome, "verify_eligibility");

  const priorPpsv23 = {
    "adult-19-plus": "yes",
    "age-50-plus-pneumo": "yes",
    "any-pneumo-vaccine": "yes",
    "pneumo-documentation": "yes",
    "prior-pcv13": "no",
    "prior-ppsv23": "yes",
    "prior-ppsv23-multiple": "no",
    "interval-12m-pneumo": "yes",
  };
  assert.equal(decision("pneumococci-prevenar13-adults", priorPpsv23).outcome, "proceed_to_full_assessment");
});

test("PPSV23 is not the standard first pneumococcal vaccine and repeat doses require product-specific review", () => {
  const noPriorDose = {
    "adult-19-plus": "yes",
    "age-50-plus-pneumo": "yes",
    "any-pneumo-vaccine": "no",
    "pneumo-documentation": "yes",
  };
  assert.equal(decision("pneumococci-pneumovax23-adults", noPriorDose).outcome, "verify_eligibility");

  const priorPpsv23 = {
    "adult-19-plus": "yes",
    "age-50-plus-pneumo": "yes",
    "any-pneumo-vaccine": "yes",
    "pneumo-documentation": "yes",
    "prior-pcv13": "no",
    "prior-ppsv23": "yes",
    "prior-ppsv23-multiple": "no",
    "interval-12m-pneumo": "yes",
    "interval-3y-ppsv23": "no",
  };
  assert.equal(decision("pneumococci-pneumovax23-adults", priorPpsv23).outcome, "defer_and_reassess");
  assert.equal(
    decision("pneumococci-pneumovax23-adults", { ...priorPpsv23, "interval-3y-ppsv23": "yes" }).outcome,
    "verify_eligibility",
  );
});


test("pneumococcal pathways escalate PCV15, HSCT and undocumented histories", () => {
  const priorPcv15 = {
    "adult-19-plus": "yes",
    "age-50-plus-pneumo": "yes",
    "any-pneumo-vaccine": "yes",
    "pneumo-documentation": "yes",
    "prior-pcv15": "yes",
    "prior-pcv13": "no",
    "prior-ppsv23": "no",
  };
  assert.equal(decision("pneumococci-prevenar20-adults", priorPcv15).outcome, "medical_review");

  const transplant = {
    "adult-19-plus": "yes",
    "age-50-plus-pneumo": "yes",
    "transplant-pneumo": "yes",
    "any-pneumo-vaccine": "no",
    "pneumo-documentation": "yes",
  };
  assert.equal(decision("pneumococci-prevenar20-adults", transplant).outcome, "medical_review");

  const unknownProduct = {
    "adult-19-plus": "yes",
    "age-50-plus-pneumo": "yes",
    "any-pneumo-vaccine": "yes",
    "pneumo-documentation": "yes",
    "prior-pcv13": "no",
    "prior-ppsv23": "no",
    "prior-pcv10-or-other": "yes",
  };
  assert.equal(decision("pneumococci-prevenar20-adults", unknownProduct).outcome, "medical_review");
});
