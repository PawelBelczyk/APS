import test from "node:test";
import assert from "node:assert/strict";
import { qualificationAlgorithms, evaluateAlgorithm } from "../src/data/qualificationAlgorithms.ts";

test("HPV funding interest never becomes an implicit funding approval", () => {
  for (const id of ["gardasil-9", "cervarix"]) {
    const algorithm = qualificationAlgorithms.find((item) => item.id === id);
    assert.ok(algorithm, id);
    const fundingRule = algorithm.rules.find((rule) => rule.id === "hpv-funding-check");
    assert.equal(fundingRule?.outcome, "verify_eligibility", id);
    const result = evaluateAlgorithm(algorithm, { "hpv-funding": "yes" });
    assert.equal(result.outcome, "verify_eligibility", id);
    assert.ok(result.matchedRuleIds.includes("hpv-funding-check"), id);
  }
});
