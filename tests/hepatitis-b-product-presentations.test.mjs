import test from "node:test";
import assert from "node:assert/strict";
import { qualificationAlgorithms } from "../src/data/qualificationAlgorithms.ts";

test("Euvax B and HBVaxPro presentation and latex notes stay product-specific", () => {
  const euvax = qualificationAlgorithms.find((item) => item.id === "hepatitis-b-euvax-b-20-adults");
  const hbvax10 = qualificationAlgorithms.find((item) => item.id === "hepatitis-b-hbvaxpro-10-adults");
  const hbvax40 = qualificationAlgorithms.find((item) => item.id === "hepatitis-b-hbvaxpro-40-renal-adults");
  assert.ok(euvax && hbvax10 && hbvax40);

  assert.ok(euvax.alwaysVerify.some((item) => item.includes("1 ml fiolka jednodawkowa, nie jako ampułko-strzykawka")));
  assert.ok(hbvax10.alwaysVerify.some((item) => item.includes("fiolce 1 ml oraz w ampułko-strzykawce 1 ml")));
  assert.ok(hbvax10.alwaysVerify.some((item) => item.includes("naturalnej gumie lateksowej")));
  assert.ok(hbvax40.alwaysVerify.some((item) => item.includes("1 ml fiolka jednodawkowa, nie jako ampułko-strzykawka")));
  assert.ok(hbvax40.alwaysVerify.some((item) => item.includes("lateksie w zamknięciu fiolki")));
  assert.ok(hbvax10.questions.some((question) => question.id.endsWith("latex-allergy")));
  assert.ok(hbvax40.questions.some((question) => question.id.endsWith("latex-allergy")));
});

test("Engerix B 20 presentations are ready-to-use and distinct from HBVaxPro latex warnings", () => {
  const engerix = qualificationAlgorithms.find((item) => item.id === "hepatitis-b-adults");
  assert.ok(engerix);
  assert.equal(engerix.version, "1.2.0");
  assert.ok(engerix.alwaysVerify.some((item) => item.includes("fiolce, fiolce ze strzykawką do pobrania oraz w PFS")));
  assert.ok(engerix.alwaysVerify.some((item) => item.includes("Żadna z tych prezentacji nie wymaga rekonstytucji")));
  assert.ok(engerix.alwaysVerify.some((item) => item.includes("korek fiolki oraz nasadkę i zatyczkę tłoka PFS jako gumę syntetyczną")));
  assert.ok(engerix.sources.some((source) => source.url.includes("/19604/characteristic")));
});

test("Fendrix PFS contains ready-to-use suspension, not a diluent", () => {
  const fendrix = qualificationAlgorithms.find((item) => item.id === "hepatitis-b-fendrix-renal-adults");
  assert.ok(fendrix);
  assert.ok(fendrix.alwaysVerify.some((item) => item.includes("gotową zawiesiną 0,5 ml w ampułko-strzykawce")));
  assert.ok(fendrix.alwaysVerify.some((item) => item.includes("nie wymaga rekonstytucji")));
  assert.ok(fendrix.alwaysVerify.some((item) => item.includes("energicznie wstrząśnij, obejrzyj przed i po wstrząśnięciu")));
  assert.ok(fendrix.alwaysVerify.some((item) => item.includes("z gumy syntetycznej")));
  assert.ok(fendrix.sources.some((source) => source.url.includes("fendrix-epar-product-information_pl.pdf")));
});
