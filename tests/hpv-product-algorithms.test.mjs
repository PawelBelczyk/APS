import test from "node:test";
import assert from "node:assert/strict";
import { qualificationAlgorithms } from "../src/data/qualificationAlgorithms.ts";

test("Cervarix pathway links to the current Polish EMA SmPC", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "hpv-cervarix-adults");
  assert.ok(algorithm);
  assert.ok(algorithm.sources.some((source) => source.url.includes("cervarix-epar-product-information_pl.pdf") && source.sections.some((section) => section.includes("4.1"))));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("Cervarix")));
});
