import test from "node:test";
import assert from "node:assert/strict";
import { qualificationAlgorithms, evaluateAlgorithm } from "../src/data/qualificationAlgorithms.ts";

test("Shingrix includes both EU-authorized presentations with separate preparation instructions", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "shingrix");
  assert.ok(algorithm);
  assert.equal(algorithm.product, "Shingrix");
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("w dwóch fiolkach")));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("ampułko-strzykawce") && item.includes("nie wymaga rekonstytucji")));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("Nigdy nie przenoś instrukcji z jednej prezentacji na drugą")));
  assert.ok(algorithm.sources.some((source) => source.url.includes("pl.gsk.com") && source.sections.some((section) => section.includes("6.6"))));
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
