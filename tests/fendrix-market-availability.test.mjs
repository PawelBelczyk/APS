import test from "node:test";
import assert from "node:assert/strict";
import { qualificationAlgorithms, evaluateAlgorithm } from "../src/data/qualificationAlgorithms.ts";

test("Fendrix availability is verified separately from EU authorization and Polish SmPC", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "hepatitis-b-fendrix-renal-adults");
  assert.ok(algorithm);
  assert.match(algorithm.product, /dostępność w Polsce do potwierdzenia/);
  assert.ok(algorithm.questions.some((question) => question.id === "fendrix-market-availability" && question.evidenceRequirement === "documented"));
  assert.ok(algorithm.sources.some((source) =>
    source.url.includes("lista-szczepionek-oraz-chpl")
    && source.sections.some((section) => section.includes("Fendrix niewymieniony"))
  ));
  assert.equal(evaluateAlgorithm(algorithm, { "fendrix-market-availability": "no" }).outcome, "verify_eligibility");
  const proceed = algorithm.rules.find((rule) => rule.id === "fendrix-proceed");
  assert.ok(proceed);
  assert.ok(proceed.when.some((condition) => condition.questionId === "fendrix-market-availability" && condition.answer === "yes"));
});
