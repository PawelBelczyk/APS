import test from "node:test";
import assert from "node:assert/strict";
import { qualificationAlgorithms } from "../src/data/qualificationAlgorithms.ts";

test("Live vaccine prefilled syringes are identified as solvent, not ready-to-inject vaccine", () => {
  const cases = [
    ["varicella-adults", "zrekonstytuować proszek", "varilrix-chpl-ii-1757-one-pfs-20_08_2026.pdf"],
    ["varicella-varivax-adults", "PFS zawiera rozpuszczalnik", "/api/rpl/medicinal-products/42067/characteristic"],
    ["mmr-m-m-rvaxpro-adults", "PFS zawiera wyłącznie rozpuszczalnik", "m-m-rvaxpro-epar-product-information_pl.pdf"],
    ["yellow-fever-adults", "Stamaril jest dostarczany jako proszek w fiolce", "Stamaril_ChPL_12.2024"],
  ];
  for (const [id, note, sourceMarker] of cases) {
    const algorithm = qualificationAlgorithms.find((item) => item.id === id);
    assert.ok(algorithm, id);
    assert.ok(algorithm.alwaysVerify.some((item) => item.includes(note)), id);
    assert.ok(algorithm.sources.some((source) => source.url.includes(sourceMarker)), id);
  }
});

test("Stamaril latex sensitivity remains a medical-review gate", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "yellow-fever-adults");
  assert.ok(algorithm);
  const rule = algorithm.rules.find((item) => item.id === "stamaril-latex-allergy");
  assert.equal(rule?.outcome, "medical_review");
});
