import test from "node:test";
import assert from "node:assert/strict";
import { evaluatePneumococcalAdultSequence as assess } from "../src/data/qualification/pneumococcalAdultSequences.ts";

const base = {
  ageYears: 65,
  hasRiskFactor: false,
  historyDocumented: true,
  doses: [],
  assessedAt: "2026-11-30",
};

test("adult eligibility follows age 50+ or risk at 19-49; younger patients are out of scope", () => {
  assert.equal(assess({ ...base, ageYears: 49, hasRiskFactor: false }).status, "not_in_scope");
  assert.equal(assess({ ...base, ageYears: 49, hasRiskFactor: true }).status, "candidate_options");
  assert.equal(assess({ ...base, ageYears: 50 }).status, "candidate_options");
  assert.equal(assess({ ...base, ageYears: 18, hasRiskFactor: true }).status, "not_in_scope");
});

test("incomplete history never becomes an assumed unvaccinated status", () => {
  const result = assess({ ...base, historyDocumented: false });
  assert.equal(result.status, "insufficient_data");
  assert.deepEqual(result.candidateNextProducts, []);
});

test("documented unvaccinated adult receives options, not an automatic product choice", () => {
  const result = assess(base);
  assert.equal(result.status, "candidate_options");
  assert.deepEqual(result.candidateNextProducts, ["prevenar-20", "capvaxive", "prevenar-13", "vaxneuvance"]);
});

test("PCV13 to PPSV23 uses a 12-month standard interval", () => {
  const result = assess({
    ...base,
    doses: [{ productId: "prevenar-13", date: "2025-11-30" }],
  });
  assert.equal(result.status, "candidate_options");
  assert.deepEqual(result.candidateNextProducts, ["prevenar-20", "capvaxive", "pneumovax-23"]);
  assert.equal(result.minimumIntervalDays, 365);
});

test("PCV13 short interval is not accepted without a defined high-risk condition", () => {
  const result = assess({
    ...base,
    doses: [{ productId: "prevenar-13", date: "2026-10-01" }],
  });
  assert.equal(result.status, "insufficient_data");
  assert.deepEqual(result.candidateNextProducts, []);
  assert.equal(result.minimumIntervalDays, 365);
});

test("PCV13 short interval requires one of the specified high-risk conditions", () => {
  const result = assess({
    ...base,
    hasImmunocompromisingCondition: true,
    doses: [{ productId: "prevenar-13", date: "2026-09-01" }],
  });
  assert.equal(result.status, "candidate_options");
  assert.deepEqual(result.candidateNextProducts, ["pneumovax-23"]);
  assert.equal(result.minimumIntervalDays, 56);
});

test("PCV15 is mapped to a distinct PPSV23 completion pathway", () => {
  const result = assess({
    ...base,
    doses: [{ productId: "vaxneuvance", date: "2025-11-30" }],
  });
  assert.equal(result.status, "candidate_options");
  assert.deepEqual(result.candidateNextProducts, ["pneumovax-23"]);
});

test("PPSV23 to PCV20/PCV21 requires at least 12 months", () => {
  const result = assess({
    ...base,
    doses: [{ productId: "pneumovax-23", date: "2025-11-30" }],
  });
  assert.equal(result.status, "candidate_options");
  assert.deepEqual(result.candidateNextProducts, ["prevenar-20", "capvaxive"]);
  assert.equal(result.minimumIntervalDays, 365);
});

test("PCV20 and PCV21 histories do not inherit each other's dosing statements", () => {
  const pcv20 = assess({ ...base, doses: [{ productId: "prevenar-20", date: "2025-01-01" }] });
  const pcv21 = assess({ ...base, doses: [{ productId: "capvaxive", date: "2025-01-01" }] });
  assert.equal(pcv20.status, "no_routine_dose_identified");
  assert.match(pcv20.rationale[0], /ChPL Prevenar 20/);
  assert.equal(pcv21.status, "no_routine_dose_identified");
  assert.match(pcv21.rationale[0], /ChPL PCV20/);
});

test("HSCT and mixed product histories are routed to specialist review", () => {
  assert.equal(assess({ ...base, hasHematopoieticStemCellTransplant: true }).status, "specialist_review");
  assert.equal(assess({
    ...base,
    doses: [
      { productId: "prevenar-13", date: "2024-01-01" },
      { productId: "pneumovax-23", date: "2025-01-01" },
    ],
  }).status, "specialist_review");
});

test("pediatric PCV10 history and invalid/future dates are never auto-mapped", () => {
  assert.equal(assess({ ...base, doses: [{ productId: "synflorix", date: "2020-01-01" }] }).status, "specialist_review");
  assert.equal(assess({ ...base, doses: [{ productId: "prevenar-13", date: "2027-01-01" }] }).status, "insufficient_data");
});

test("invalid assessment date cannot produce vaccine options", () => {
  const result = assess({ ...base, assessedAt: "not-a-date" });
  assert.equal(result.status, "insufficient_data");
  assert.deepEqual(result.candidateNextProducts, []);
});
