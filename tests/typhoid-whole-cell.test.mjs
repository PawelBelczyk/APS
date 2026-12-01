import test from "node:test";
import assert from "node:assert/strict";
import { qualificationAlgorithms, evaluateAlgorithm } from "../src/data/qualificationAlgorithms.ts";

test("Ty whole-cell typhoid pathway has a distinct three-dose schedule and age restriction", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "typhoid-ty-whole-cell-adults");
  assert.ok(algorithm);
  assert.equal(algorithm.product, "Ty — Szczepionka durowa");
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("0, 1 i 12 miesięcy")));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("powyżej 60 lat")));
  assert.equal(algorithm.questions.some((item) => item.id.endsWith("-tetanus-history")), false);
  assert.equal(evaluateAlgorithm(algorithm, { "typhoid-ty-whole-cell-adults-adult-age-range": "no" }).outcome, "medical_review");
  assert.equal(evaluateAlgorithm(algorithm, { "typhoid-ty-whole-cell-adults-pregnancy-lactation": "yes" }).outcome, "do_not_vaccinate");
  assert.equal(evaluateAlgorithm(algorithm, { "typhoid-ty-whole-cell-adults-dose-history": "yes" }).outcome, "verify_eligibility");
  assert.equal(evaluateAlgorithm(algorithm, { "typhoid-ty-whole-cell-adults-exposure": "yes" }).outcome, "medical_review");
});

test("TyT whole-cell typhoid-tetanus pathway keeps tetanus history separate", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "typhoid-tyt-whole-cell-adults");
  assert.ok(algorithm);
  assert.equal(algorithm.product, "TyT — Szczepionka durowo-tężcowa");
  assert.ok(algorithm.questions.some((item) => item.id === "typhoid-tyt-whole-cell-adults-tetanus-history"));
  assert.equal(evaluateAlgorithm(algorithm, { "typhoid-tyt-whole-cell-adults-tetanus-history": "yes" }).outcome, "verify_eligibility");
  assert.equal(evaluateAlgorithm(algorithm, { "typhoid-tyt-whole-cell-adults-pregnancy-lactation": "yes" }).outcome, "do_not_vaccinate");
  assert.equal(evaluateAlgorithm(algorithm, { "typhoid-tyt-whole-cell-adults-immunosuppression": "yes" }).outcome, "medical_review");
});
