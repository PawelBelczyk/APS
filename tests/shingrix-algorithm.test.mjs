import test from "node:test";
import assert from "node:assert/strict";
import { qualificationAlgorithms, evaluateAlgorithm } from "../src/data/qualificationAlgorithms.ts";

test("Shingrix uses the current EU vial presentation, not US prefilled-syringe instructions", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "shingrix");
  assert.ok(algorithm);
  assert.equal(algorithm.product, "Shingrix");
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("proszek i zawiesinę w dwóch fiolkach")));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("rekonstytucję")));
  assert.ok(!algorithm.alwaysVerify.some((item) => /PFS.*nie wymaga rekonstytucji|ampułko-strzykawk.*nie wymaga rekonstytucji/i.test(item)));
  assert.ok(algorithm.sources.some((source) => source.url.includes("ema.europa.eu") && source.sections.some((section) => section.includes("6.6"))));
});

test("Shingrix keeps pregnancy, prior-dose history, and younger-adult risk as review gates", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "shingrix");
  assert.ok(algorithm);
  assert.equal(evaluateAlgorithm(algorithm, { "pregnancy-shingrix": "yes" }).outcome, "defer_and_reassess");
  assert.equal(evaluateAlgorithm(algorithm, { "shingrix-dose-history": "yes" }).outcome, "verify_eligibility");
  assert.equal(
    evaluateAlgorithm(algorithm, {
      "age-50-plus": "no",
      "age-18-49": "yes",
      "increased-zoster-risk": "no",
      immunosuppression: "yes",
    }).outcome,
    "verify_eligibility",
  );
});
