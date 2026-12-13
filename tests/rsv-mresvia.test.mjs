import test from "node:test";
import assert from "node:assert/strict";
import { qualificationAlgorithms, evaluateAlgorithm } from "../src/data/qualificationAlgorithms.ts";

test("mRESVIA has a distinct Polish SmPC pathway and is not misclassified as recombinant", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "mresvia");
  assert.ok(algorithm);
  assert.equal(algorithm.vaccineType, "mrna");
  assert.equal(algorithm.productId, "mresvia-epar");
  assert.match(algorithm.product, /dostępność w Polsce do potwierdzenia/);
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("50 mikrogramów mRNA")));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("drugiej dawki")));
  assert.ok(algorithm.sources.some((source) => source.url.includes("mresvia-epar-product-information_pl.pdf")));
});

test("mRESVIA flags pregnancy and immunocompromised repeat-dose cases for review", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "mresvia");
  assert.ok(algorithm);
  assert.equal(evaluateAlgorithm(algorithm, { "mresvia-pregnancy": "yes" }).outcome, "defer_and_reassess");
  assert.equal(evaluateAlgorithm(algorithm, { "mresvia-immunocompromised": "yes" }).outcome, "verify_eligibility");
  assert.equal(evaluateAlgorithm(algorithm, { "previous-dose": "yes" }).outcome, "verify_eligibility");
});
