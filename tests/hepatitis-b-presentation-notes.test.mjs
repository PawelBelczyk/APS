import test from "node:test";
import assert from "node:assert/strict";
import { qualificationAlgorithms } from "../src/data/qualificationAlgorithms.ts";

test("Engerix B 20 presentations are ready-to-use and not latex-equivalent to HBVaxPro", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "hepatitis-b-adults");
  assert.ok(algorithm);
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("fiolce, fiolce ze strzykawką do pobrania oraz w PFS")));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("Żadna z tych prezentacji nie wymaga rekonstytucji")));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("gumę syntetyczną")));
});

test("Fendrix PFS is ready-to-use and must not be reconstituted", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "hepatitis-b-fendrix-renal-adults");
  assert.ok(algorithm);
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("gotową zawiesiną 0,5 ml w ampułko-strzykawce")));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("nie wymaga rekonstytucji")));
});
