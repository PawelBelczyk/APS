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
