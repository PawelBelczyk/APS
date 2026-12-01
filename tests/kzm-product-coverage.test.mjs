import test from "node:test";
import assert from "node:assert/strict";
import { qualificationAlgorithms } from "../src/data/qualificationAlgorithms.ts";

test("Adult TBE screening distinguishes FSME-IMMUN and Encepur product-specific rules", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "tick-borne-encephalitis");
  assert.ok(algorithm);
  assert.ok(algorithm.questions.some((question) => question.id === "tbe-fsme-product"));
  assert.ok(algorithm.questions.some((question) => question.id === "tbe-encepur-egg-allergy"));
  assert.ok(algorithm.rules.some((rule) => rule.id === "tbe-fsme-severe-egg-allergy"));
  assert.ok(algorithm.rules.some((rule) => rule.id === "tbe-encepur-egg-allergy"));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("FSME-IMMUN 0,5 ml — URPL 16072")));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("Encepur Adults 0,5 ml — URPL 19267")));
  assert.ok(algorithm.sources.some((source) => source.url.includes("/19267/characteristic")));
});
