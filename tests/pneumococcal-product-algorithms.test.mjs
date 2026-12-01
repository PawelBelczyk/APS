import test from "node:test";
import assert from "node:assert/strict";
import { qualificationAlgorithms, evaluateAlgorithm } from "../src/data/qualificationAlgorithms.ts";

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
