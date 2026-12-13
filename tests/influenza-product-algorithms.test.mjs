import test from "node:test";
import assert from "node:assert/strict";
import { qualificationAlgorithms, evaluateAlgorithm } from "../src/data/qualificationAlgorithms.ts";

test("2026/2027 Influvac, Vaxigrip and Efluelda are separate product pathways", () => {
  const influvac = qualificationAlgorithms.find((item) => item.id === "influenza-influvac-adults");
  const vaxigrip = qualificationAlgorithms.find((item) => item.id === "influenza-vaxigrip-adults");
  const efluelda = qualificationAlgorithms.find((item) => item.id === "influenza-efluelda-adults");
  assert.ok(influvac);
  assert.ok(vaxigrip);
  assert.ok(efluelda);
  const fluarix = qualificationAlgorithms.find((item) => item.id === "influenza-fluarix-tetra-adults");
  assert.ok(fluarix);
  assert.match(fluarix.product, /archiwalny/);
  assert.ok(fluarix.alwaysVerify.some((item) => /nie znajduje się w wykazie/.test(item)));
  assert.equal(influvac.product, "Influvac 2026/2027");
  assert.equal(vaxigrip.product, "Vaxigrip 2026/2027");
  assert.equal(efluelda.product, "Efluelda 2026/2027");
  assert.ok(influvac.alwaysVerify.some((item) => item.includes("15 µg HA")));
  assert.ok(vaxigrip.alwaysVerify.some((item) => item.includes("15 µg HA")));
  assert.ok(efluelda.alwaysVerify.some((item) => item.includes("60 µg HA")));
  for (const algorithm of [influvac, vaxigrip, efluelda]) {
    assert.ok(algorithm.sources.some((source) => source.url.includes("/wp-content/uploads/2026/08/")));
  }
});

test("Efluelda is restricted to adults 60+ and routes pregnancy/allergy for review", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "influenza-efluelda-adults");
  assert.equal(evaluateAlgorithm(algorithm, { "adult-18-plus-flu": "yes", "age-60-plus-flu": "no" }).outcome, "verify_eligibility");
  assert.equal(evaluateAlgorithm(algorithm, { "adult-18-plus-flu": "yes", "pregnancy-flu": "yes" }).outcome, "medical_review");
  assert.equal(evaluateAlgorithm(algorithm, { "adult-18-plus-flu": "yes", "egg-allergy-flu": "yes" }).outcome, "medical_review");
});

test("standard-dose Influvac and Vaxigrip retain pregnancy use and product-specific allergy review", () => {
  for (const id of ["influenza-influvac-adults", "influenza-vaxigrip-adults"]) {
    const algorithm = qualificationAlgorithms.find((item) => item.id === id);
    assert.equal(evaluateAlgorithm(algorithm, { "adult-18-plus-flu": "yes", "pregnancy-flu": "yes" }).outcome, "verify_eligibility");
    assert.ok(algorithm.alwaysVerify.some((item) => item.includes("ciąży") || item.includes("w ciąży")));
    assert.equal(evaluateAlgorithm(algorithm, { "adult-18-plus-flu": "yes", "egg-allergy-flu": "yes" }).outcome, "medical_review");
  }
});
