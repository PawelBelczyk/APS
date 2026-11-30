import test from "node:test";
import assert from "node:assert/strict";
import {
  adultPneumococcalProductProfiles,
  getPneumococcalProductProfile,
  pneumococcalProductProfiles,
} from "../src/data/qualification/pneumococcalProducts.ts";

test("registry contains each distinct Polish pneumococcal vaccine product", () => {
  assert.deepEqual(
    pneumococcalProductProfiles.map(({ id }) => id).sort(),
    ["capvaxive", "prevenar-13", "prevenar-20", "pneumovax-23", "synflorix", "vaxneuvance"].sort(),
  );
});

test("adult APS scope excludes Synflorix but retains five adult-indicated products", () => {
  assert.equal(adultPneumococcalProductProfiles.length, 5);
  assert.equal(adultPneumococcalProductProfiles.some(({ id }) => id === "synflorix"), false);
  assert.equal(getPneumococcalProductProfile("synflorix")?.labelAge.adultIndication, false);
});

test("PCV and PPSV products retain separate product identities and SmPC sources", () => {
  assert.equal(getPneumococcalProductProfile("prevenar-20")?.vaccineType, "PCV");
  assert.equal(getPneumococcalProductProfile("capvaxive")?.valency, 21);
  assert.equal(getPneumococcalProductProfile("pneumovax-23")?.vaccineType, "PPSV");
  assert.notEqual(
    getPneumococcalProductProfile("prevenar-20")?.smpc.source,
    getPneumococcalProductProfile("capvaxive")?.smpc.source,
  );
});

test("market status is a dated observation and not a clinical eligibility rule", () => {
  for (const product of pneumococcalProductProfiles) {
    assert.equal(product.market.observedAt, "2026-11-30");
    assert.ok(product.market.sources.length > 0);
    assert.ok(product.smpc.sectionsToReview.includes("4.2"));
  }
  assert.equal(
    getPneumococcalProductProfile("pneumovax-23")?.market.status,
    "manufacturer-supply-stopped-stock-may-remain",
  );
});

test("adult label ages are distinct from pediatric minimum ages", () => {
  assert.equal(getPneumococcalProductProfile("prevenar-20")?.labelAge.adultMinimumAgeYears, 18);
  assert.equal(getPneumococcalProductProfile("capvaxive")?.labelAge.adultMinimumAgeYears, 18);
  assert.equal(getPneumococcalProductProfile("pneumovax-23")?.labelAge.adultMinimumAgeYears, 18);
  assert.equal(getPneumococcalProductProfile("pneumovax-23")?.labelAge.minimumAgeDays, 730);
  assert.equal(getPneumococcalProductProfile("synflorix")?.labelAge.adultMinimumAgeYears, undefined);
});
