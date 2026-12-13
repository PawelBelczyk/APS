import test from "node:test";
import assert from "node:assert/strict";
import { qualificationAlgorithms } from "../src/data/qualificationAlgorithms.ts";

test("Adult 19–26 free HPV programme is clearly separated from pharmacy vaccination", () => {
  const gardasil = qualificationAlgorithms.find((item) => item.id === "gardasil-9");
  const cervarix = qualificationAlgorithms.find((item) => item.id === "cervarix");
  assert.ok(gardasil && cervarix);
  for (const algorithm of [gardasil, cervarix]) {
    assert.ok(algorithm.alwaysVerify.some((item) => item.includes("wyłącznie w POZ") && item.includes("nie w aptekach")));
    assert.ok(algorithm.sources.some((source) =>
      source.url.includes("komunikat-gis-bezplatne-szczepienia-przeciw-hpv")
      && source.sections.some((section) => section.includes("wyłącznie w POZ"))
    ));
    assert.ok(algorithm.sources.some((source) =>
      source.url.includes("katalog-szczepien-dostepnych-w-aptekach-poszerzony")
    ));
  }
  const adultFundingRule = cervarix.rules.find((rule) => rule.id === "hpv-funding-check");
  assert.ok(adultFundingRule);
  assert.ok(adultFundingRule.explanation.includes("wyłącznie w placówkach POZ"));
});
