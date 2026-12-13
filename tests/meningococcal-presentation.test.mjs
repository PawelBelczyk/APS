import test from "node:test";
import assert from "node:assert/strict";
import { qualificationAlgorithms } from "../src/data/qualificationAlgorithms.ts";

test("Both Menveo presentations require reconstitution and PFS is solvent", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "meningococcal-acwy-menveo-adults");
  assert.ok(algorithm);
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("proszek w fiolce z roztworem w ampułko-strzykawce")));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("strzykawka zawiera składnik roztworowy, nie gotową szczepionkę")));
});

test("Nimenrix prefilled syringe is solvent, not ready-to-inject vaccine", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "meningococcal-acwy-nimenrix-adults");
  assert.ok(algorithm);
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("ampułko-strzykawce")));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("strzykawka zawiera rozpuszczalnik, nie gotową szczepionkę")));
  assert.ok(algorithm.sources.some((source) => source.url.includes("nimenrix-epar-product-information_pl.pdf") && source.sections.some((section) => section.includes("6.6"))));
});
