import test from "node:test";
import assert from "node:assert/strict";
import { qualificationAlgorithms } from "../src/data/qualificationAlgorithms.ts";

test("Priorix prefilled syringe contains solvent, not ready-to-inject vaccine", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "live-vaccines");
  assert.ok(algorithm);
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("ampułko-strzykawka zawiera rozpuszczalnik, nie gotową szczepionkę")));
  assert.ok(algorithm.sources.some((source) => source.url.includes("priorix-chpl-ii-1757-onepfs-20_08_2026.pdf")));
});
