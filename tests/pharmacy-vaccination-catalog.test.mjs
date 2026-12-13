import test from "node:test";
import assert from "node:assert/strict";
import { getPharmacyVaccinationCatalogStatus, pharmacyVaccinationCatalog } from "../src/data/pharmacyVaccinationCatalog.ts";

test("pharmacy vaccination catalogue mirrors all 18 official legal positions", () => {
  assert.equal(pharmacyVaccinationCatalog.length, 18);
  assert.deepEqual(
    pharmacyVaccinationCatalog.map((entry) => entry.officialPosition),
    Array.from({ length: 18 }, (_, index) => index + 1),
  );
  assert.equal(new Set(pharmacyVaccinationCatalog.map((entry) => entry.officialPosition)).size, 18);
});

test("every catalogue entry declares adult scope and the correct funding start date", () => {
  for (const entry of pharmacyVaccinationCatalog) {
    assert.match(entry.legalScope, /osoby po ukończeniu 18\. roku życia/i, entry.name);
    assert.ok(["2025-08-25", "2026-02-01"].includes(entry.fundingEffectiveDate), entry.name);
    assert.ok(entry.algorithmIds.length > 0, entry.name);
    assert.ok(entry.coverageNote.length > 20, entry.name);
  }
  assert.ok(pharmacyVaccinationCatalog.filter((entry) => entry.fundingEffectiveDate === "2025-08-25").length === 12);
  assert.ok(pharmacyVaccinationCatalog.filter((entry) => entry.fundingEffectiveDate === "2026-02-01").length === 6);
});

test("catalogue algorithm links resolve against the live qualification registry", () => {
  const status = getPharmacyVaccinationCatalogStatus();
  for (const entry of status) {
    assert.deepEqual(entry.missingAlgorithmIds, [], `unresolved algorithm links for ${entry.name}`);
  }
});

test("catalogue preserves partial product coverage warnings", () => {
  const status = getPharmacyVaccinationCatalogStatus();
  const byPosition = new Map(status.map((entry) => [entry.officialPosition, entry]));
  assert.equal(byPosition.get(11).coverage, "partial_product_coverage");
  assert.match(byPosition.get(11).coverageNote, /Twinrix/i);
  assert.deepEqual(byPosition.get(14).algorithmIds, ["typhoid-adults", "typhoid-vivotif-adults", "typhoid-ty-whole-cell-adults", "typhoid-tyt-whole-cell-adults"]);
  assert.equal(byPosition.get(14).coverage, "partial_product_coverage");
  assert.match(byPosition.get(14).coverageNote, /Typhim Vi.*Vivotif|iniekcyjnego Typhim Vi i doustnego Vivotif/i);
  assert.equal(byPosition.get(18).coverage, "partial_product_coverage");
  assert.match(byPosition.get(18).coverageNote, /zatwierdzonego przez WHO|uprawnień/i);
  assert.deepEqual(byPosition.get(7).algorithmIds, ["pneumococci-adults", "pneumococci-prevenar20-adults", "pneumococci-capvaxive-adults", "pneumococci-prevenar13-adults", "pneumococci-pneumovax23-adults"]);
  assert.deepEqual(byPosition.get(9).algorithmIds, ["priorix-mmr", "mmr-m-m-rvaxpro-adults"]);
  assert.deepEqual(byPosition.get(11).algorithmIds, ["hepatitis-a-adults", "hepatitis-a-avaxim-160-adults", "hepatitis-b-adults", "hepatitis-b-euvax-b-20-adults", "hepatitis-b-hbvaxpro-10-adults", "hepatitis-b-hbvaxpro-40-renal-adults", "hepatitis-b-fendrix-renal-adults", "hepatitis-b-engerix-b-20-renal-adults", "twinrix-adult"]);
  assert.deepEqual(byPosition.get(14).algorithmIds, ["typhoid-adults", "typhoid-vivotif-adults", "typhoid-ty-whole-cell-adults", "typhoid-tyt-whole-cell-adults"]);
  assert.deepEqual(byPosition.get(2).algorithmIds, ["influenza-adults", "influenza-influvac-adults", "influenza-vaxigrip-adults", "influenza-efluelda-adults"]);
  assert.deepEqual(byPosition.get(4).algorithmIds, ["td-adult-booster", "tetanus-tetana-adults", "polio-dultavax-adults"]);
  assert.deepEqual(byPosition.get(10).algorithmIds, ["polio-ipv-adults", "polio-dultavax-adults"]);
  assert.deepEqual(byPosition.get(15).algorithmIds, ["tdap-ipv-adacel-polio-adults", "tdap-ipv-boostrix-polio-adults"]);
  assert.deepEqual(byPosition.get(16).algorithmIds, ["meningococcal-b-bexsero-adults", "meningococcal-b-trumenba-adults"]);
  assert.deepEqual(byPosition.get(13).algorithmIds, ["varicella-adults", "varicella-varivax-adults"]);
  assert.deepEqual(byPosition.get(17).algorithmIds, ["meningococcal-acwy-menquadfi-adults", "meningococcal-acwy-menveo-adults", "meningococcal-acwy-nimenrix-adults"]);
});

test("Fluarix Tetra remains historical-only and is not in the active 2026/2027 pharmacy catalogue", async () => {
  const { qualificationAlgorithms } = await import("../src/data/qualificationAlgorithms.ts");
  const algorithm = qualificationAlgorithms.find((item) => item.id === "influenza-fluarix-tetra-adults");
  assert.ok(algorithm);
  assert.equal(algorithm.productId, "fluarix-tetra-40227");
  assert.match(algorithm.product, /archiwalny/);
  assert.ok(algorithm.sources.some((source) => source.url.includes("/40227/characteristic")));
  assert.ok(algorithm.alwaysVerify.some((item) => /nie znajduje się w wykazie.*2026\/2027/.test(item)));
  assert.ok(algorithm.alwaysVerify.some((item) => /dostępności handlowej/.test(item)));
  const fluEntry = pharmacyVaccinationCatalog.find((entry) => entry.officialPosition === 2);
  assert.ok(fluEntry);
  assert.ok(!fluEntry.algorithmIds.includes("influenza-fluarix-tetra-adults"));
});
