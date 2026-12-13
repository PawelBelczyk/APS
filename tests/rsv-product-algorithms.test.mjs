import test from "node:test";
import assert from "node:assert/strict";
import { qualificationAlgorithms } from "../src/data/qualificationAlgorithms.ts";

test("Arexvy Polish SmPC source covers both vial/vial and vial/prefilled-syringe presentations", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "arexvy");
  assert.ok(algorithm);
  const preparation = algorithm.alwaysVerify.find((item) => item.includes("Arexvy ma dwie odrębne prezentacje"));
  assert.ok(preparation);
  assert.match(preparation, /fiolka proszku \+ fiolka zawiesiny/);
  assert.match(preparation, /fiolka proszku \+ ampułko-strzykawka z zawiesiną/);
  assert.match(preparation, /nie jest gotową dawką do bezpośredniego wstrzyknięcia/);
  assert.match(preparation, /odrębną instrukcją ChPL 6\.6/);
  assert.ok(algorithm.sources.some((source) => source.url.includes("arexvy-epar-product-information_pl.pdf") && source.sections.some((section) => section.includes("6.6"))));
});

test("Abrysvo prefilled syringe is solvent, not a ready-to-inject vaccine", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "abrysvo");
  assert.ok(algorithm);
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("PFS zawiera rozpuszczalnik, a nie gotową szczepionkę")));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("dołączonego adaptera fiolki")));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("prezentacje fiolka/fiolka oraz wielodawkowa")));
  assert.ok(algorithm.sources.some((source) => source.url.includes("abrysvo-epar-all-authorised-presentations_pl.pdf")));
});
