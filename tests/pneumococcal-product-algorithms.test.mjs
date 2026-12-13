import test from "node:test";
import assert from "node:assert/strict";
import { qualificationAlgorithms, evaluateAlgorithm } from "../src/data/qualificationAlgorithms.ts";

test("Adult pneumococcal vaccines have separate product pathways", () => {
  const cases = [
    ["pneumococci-prevenar20-adults", "Prevenar 20 (PCV20)", "prevenar20-epar", "20 serotypów"],
    ["pneumococci-capvaxive-adults", "Capvaxive (PCV21)", "capvaxive-epar", "21 serotypów"],
    ["pneumococci-prevenar13-adults", "Prevenar 13 (PCV13)", "prevenar13-epar", "13"],
    ["pneumococci-pneumovax23-adults", "Pneumovax 23 (PPSV23)", "pneumovax-23-21888", "23"],
  ];
  for (const [id, product, productId, marker] of cases) {
    const algorithm = qualificationAlgorithms.find((item) => item.id === id);
    assert.ok(algorithm, id);
    assert.equal(algorithm.product, product);
    assert.equal(algorithm.productId, productId);
    assert.ok(algorithm.alwaysVerify.some((item) => item.includes(marker)), id);
    assert.ok(algorithm.questions.some((item) => item.id === "pneumo-documentation"), id);
  }
});

test("Product-specific pneumococcal pathways preserve prior-dose sequencing checks", () => {
  const pcv20 = qualificationAlgorithms.find((item) => item.id === "pneumococci-prevenar20-adults");
  const pcv21 = qualificationAlgorithms.find((item) => item.id === "pneumococci-capvaxive-adults");
  const ppsv23 = qualificationAlgorithms.find((item) => item.id === "pneumococci-pneumovax23-adults");
  assert.equal(evaluateAlgorithm(pcv20, { "prior-pcv20": "yes" }).outcome, "verify_eligibility");
  assert.equal(evaluateAlgorithm(pcv21, { "prior-pcv21": "yes" }).outcome, "verify_eligibility");
  assert.equal(evaluateAlgorithm(ppsv23, { "prior-ppsv23": "yes" }).outcome, "verify_eligibility");
});


const answersFor = (algorithm, overrides = {}) => ({
  ...Object.fromEntries(algorithm.questions.map((question) => [question.id, "no"])),
  "adult-19-plus": "yes",
  "pneumo-documentation": "yes",
  ...overrides,
});

test("primary adult product options match PSO 2027 and do not start with PPSV23 alone", () => {
  const pcv20 = qualificationAlgorithms.find((item) => item.id === "pneumococci-prevenar20-adults");
  const pcv21 = qualificationAlgorithms.find((item) => item.id === "pneumococci-capvaxive-adults");
  const pcv13 = qualificationAlgorithms.find((item) => item.id === "pneumococci-prevenar13-adults");
  const ppsv23 = qualificationAlgorithms.find((item) => item.id === "pneumococci-pneumovax23-adults");
  assert.ok(pcv20 && pcv21 && pcv13 && ppsv23);
  const primaryAdult = { "age-50-plus-pneumo": "yes", "any-pneumo-vaccine": "no" };
  assert.equal(evaluateAlgorithm(pcv20, answersFor(pcv20, primaryAdult)).outcome, "proceed_to_full_assessment");
  assert.equal(evaluateAlgorithm(pcv21, answersFor(pcv21, primaryAdult)).outcome, "proceed_to_full_assessment");
  assert.equal(evaluateAlgorithm(pcv13, answersFor(pcv13, primaryAdult)).outcome, "proceed_to_full_assessment");
  assert.equal(evaluateAlgorithm(ppsv23, answersFor(ppsv23, primaryAdult)).outcome, "verify_eligibility");
});

test("PSO 2027 product-specific pathways distinguish PCV13→PPSV23 from PCV20/PCV21 intervals", () => {
  const pcv20 = qualificationAlgorithms.find((item) => item.id === "pneumococci-prevenar20-adults");
  const pcv21 = qualificationAlgorithms.find((item) => item.id === "pneumococci-capvaxive-adults");
  const ppsv23 = qualificationAlgorithms.find((item) => item.id === "pneumococci-pneumovax23-adults");
  assert.ok(pcv20 && pcv21 && ppsv23);

  const priorPcv13 = {
    "age-50-plus-pneumo": "no",
    "risk-factor-pneumo": "yes",
    "any-pneumo-vaccine": "yes",
    "prior-pcv13": "yes",
    "interval-12m-pneumo": "no",
    "interval-8w-pneumo": "yes",
  };

  assert.equal(evaluateAlgorithm(ppsv23, answersFor(ppsv23, priorPcv13)).outcome, "proceed_to_full_assessment");
  assert.equal(evaluateAlgorithm(pcv20, answersFor(pcv20, { ...priorPcv13, "high-risk-pneumo": "yes" })).outcome, "proceed_to_full_assessment");
  assert.equal(evaluateAlgorithm(pcv21, answersFor(pcv21, { ...priorPcv13, "high-risk-pneumo": "yes" })).outcome, "proceed_to_full_assessment");
  assert.equal(evaluateAlgorithm(pcv20, answersFor(pcv20, { ...priorPcv13, "high-risk-pneumo": "no" })).outcome, "defer_and_reassess");
});

test("Selected high-risk adults aged 19–49 may use an eight-week interval after PPSV23; age 50+ requires review", () => {
  const pcv20 = qualificationAlgorithms.find((item) => item.id === "pneumococci-prevenar20-adults");
  const pcv21 = qualificationAlgorithms.find((item) => item.id === "pneumococci-capvaxive-adults");
  assert.ok(pcv20 && pcv21);
  const priorPpsv23 = {
    "age-50-plus-pneumo": "no",
    "risk-factor-pneumo": "yes",
    "any-pneumo-vaccine": "yes",
    "prior-ppsv23": "yes",
    "interval-12m-pneumo": "no",
    "interval-8w-pneumo": "yes",
  };
  assert.equal(evaluateAlgorithm(pcv20, answersFor(pcv20, { ...priorPpsv23, "high-risk-pneumo": "yes" })).outcome, "proceed_to_full_assessment");
  assert.equal(evaluateAlgorithm(pcv21, answersFor(pcv21, { ...priorPpsv23, "high-risk-pneumo": "yes" })).outcome, "proceed_to_full_assessment");
  assert.equal(evaluateAlgorithm(pcv20, answersFor(pcv20, { ...priorPpsv23, "high-risk-pneumo": "no" })).outcome, "defer_and_reassess");
  const age50HighRisk = {
    ...priorPpsv23,
    "age-50-plus-pneumo": "yes",
    "high-risk-pneumo": "yes",
  };
  assert.equal(evaluateAlgorithm(pcv20, answersFor(pcv20, age50HighRisk)).outcome, "medical_review");
  assert.equal(evaluateAlgorithm(pcv21, answersFor(pcv21, age50HighRisk)).outcome, "medical_review");
});

test("conflicting eight-week versus one-year guidance for selected high-risk adults aged 50+ requires review", () => {
  const pcv20 = qualificationAlgorithms.find((item) => item.id === "pneumococci-prevenar20-adults");
  const ppsv23 = qualificationAlgorithms.find((item) => item.id === "pneumococci-pneumovax23-adults");
  assert.ok(pcv20 && ppsv23);
  const priorPcv13 = {
    "age-50-plus-pneumo": "yes",
    "any-pneumo-vaccine": "yes",
    "prior-pcv13": "yes",
    "interval-12m-pneumo": "no",
    "interval-8w-pneumo": "yes",
    "high-risk-pneumo": "yes",
  };
  assert.equal(evaluateAlgorithm(pcv20, answersFor(pcv20, priorPcv13)).outcome, "medical_review");
  assert.equal(evaluateAlgorithm(ppsv23, answersFor(ppsv23, priorPcv13)).outcome, "medical_review");
  assert.equal(evaluateAlgorithm(pcv20, answersFor(pcv20, { ...priorPcv13, "high-risk-pneumo": "no" })).outcome, "defer_and_reassess");
});

test("PCV13 is not automatically repeated after prior PCV13; it may follow PPSV23 only after the documented interval", () => {
  const pcv13 = qualificationAlgorithms.find((item) => item.id === "pneumococci-prevenar13-adults");
  assert.ok(pcv13);
  const priorPcv13 = {
    "age-50-plus-pneumo": "yes",
    "any-pneumo-vaccine": "yes",
    "prior-pcv13": "yes",
    "interval-12m-pneumo": "yes",
  };
  assert.equal(evaluateAlgorithm(pcv13, answersFor(pcv13, priorPcv13)).outcome, "medical_review");

  const priorPpsv23 = {
    "age-50-plus-pneumo": "yes",
    "any-pneumo-vaccine": "yes",
    "prior-ppsv23": "yes",
    "interval-12m-pneumo": "yes",
  };
  assert.equal(evaluateAlgorithm(pcv13, answersFor(pcv13, priorPpsv23)).outcome, "proceed_to_full_assessment");
  const priorPpsv23HighRiskEightWeeks = {
    "age-50-plus-pneumo": "no",
    "risk-factor-pneumo": "yes",
    "high-risk-pneumo": "yes",
    "any-pneumo-vaccine": "yes",
    "prior-ppsv23": "yes",
    "interval-12m-pneumo": "no",
    "interval-8w-pneumo": "yes",
  };
  assert.equal(evaluateAlgorithm(pcv13, answersFor(pcv13, priorPpsv23HighRiskEightWeeks)).outcome, "proceed_to_full_assessment");
  assert.equal(evaluateAlgorithm(pcv13, answersFor(pcv13, { ...priorPpsv23HighRiskEightWeeks, "high-risk-pneumo": "no" })).outcome, "defer_and_reassess");
  const age50HighRiskEightWeeks = { ...priorPpsv23HighRiskEightWeeks, "age-50-plus-pneumo": "yes" };
  assert.equal(evaluateAlgorithm(pcv13, answersFor(pcv13, age50HighRiskEightWeeks)).outcome, "medical_review");
  assert.equal(evaluateAlgorithm(pcv13, answersFor(pcv13, { ...priorPpsv23, "interval-12m-pneumo": "no" })).outcome, "defer_and_reassess");
});

test("PPSV23 is not the routine first adult dose and repeat dosing requires at least three years plus review", () => {
  const ppsv23 = qualificationAlgorithms.find((item) => item.id === "pneumococci-pneumovax23-adults");
  assert.ok(ppsv23);
  assert.ok(ppsv23.questions.some((question) => question.id === "pneumo-interval-3y"));

  const noPriorVaccine = {
    "age-50-plus-pneumo": "yes",
    "any-pneumo-vaccine": "no",
  };
  assert.equal(evaluateAlgorithm(ppsv23, answersFor(ppsv23, noPriorVaccine)).outcome, "verify_eligibility");

  const repeatUnder3y = {
    "any-pneumo-vaccine": "yes",
    "prior-ppsv23": "yes",
    "interval-12m-pneumo": "yes",
    "pneumo-interval-3y": "no",
  };
  assert.equal(evaluateAlgorithm(ppsv23, answersFor(ppsv23, repeatUnder3y)).outcome, "defer_and_reassess");

  const repeatAfter3y = { ...repeatUnder3y, "pneumo-interval-3y": "yes" };
  assert.equal(evaluateAlgorithm(ppsv23, answersFor(ppsv23, repeatAfter3y)).outcome, "medical_review");
});


test("mixed, prior PCV20/PCV21, PCV15 and HSCT histories are never treated as vaccine-naive", () => {
  const pcv20 = qualificationAlgorithms.find((item) => item.id === "pneumococci-prevenar20-adults");
  const pcv21 = qualificationAlgorithms.find((item) => item.id === "pneumococci-capvaxive-adults");
  const pcv13 = qualificationAlgorithms.find((item) => item.id === "pneumococci-prevenar13-adults");
  const ppsv23 = qualificationAlgorithms.find((item) => item.id === "pneumococci-pneumovax23-adults");
  const base = qualificationAlgorithms.find((item) => item.id === "pneumococci-adults");
  assert.ok(pcv20 && pcv21 && pcv13 && ppsv23 && base);

  assert.equal(evaluateAlgorithm(pcv20, answersFor(pcv20, { "any-pneumo-vaccine": "yes", "prior-pcv21": "yes" })).outcome, "verify_eligibility");
  assert.equal(evaluateAlgorithm(pcv21, answersFor(pcv21, { "any-pneumo-vaccine": "yes", "prior-pcv20": "yes" })).outcome, "verify_eligibility");
  assert.equal(evaluateAlgorithm(pcv13, answersFor(pcv13, { "any-pneumo-vaccine": "yes", "prior-pcv20": "yes" })).outcome, "verify_eligibility");
  assert.equal(evaluateAlgorithm(ppsv23, answersFor(ppsv23, { "any-pneumo-vaccine": "yes", "prior-pcv21": "yes" })).outcome, "verify_eligibility");

  assert.equal(evaluateAlgorithm(pcv20, answersFor(pcv20, { "any-pneumo-vaccine": "yes", "prior-pcv15": "yes" })).outcome, "medical_review");
  assert.equal(evaluateAlgorithm(pcv21, answersFor(pcv21, { "any-pneumo-vaccine": "yes", "prior-pcv10-or-other": "yes" })).outcome, "medical_review");
  assert.equal(evaluateAlgorithm(pcv20, answersFor(pcv20, { "any-pneumo-vaccine": "yes", "prior-pcv13": "yes", "prior-ppsv23": "yes" })).outcome, "medical_review");
  assert.equal(evaluateAlgorithm(base, answersFor(base, { "transplant-pneumo": "yes" })).outcome, "medical_review");
  assert.equal(evaluateAlgorithm(base, answersFor(base, { "age-50-plus-pneumo": "no", "risk-factor-pneumo": "no", "high-risk-pneumo": "yes" })).outcome, "verify_eligibility");
});

test("All adult pneumococcal product pathways link directly to product-specific Polish SmPCs", () => {
  const cases = [
    ["pneumococci-prevenar20-adults", "prevenar-20-epar-product-information_pl.pdf"],
    ["pneumococci-capvaxive-adults", "capvaxive-epar-product-information_pl.pdf"],
    ["pneumococci-prevenar13-adults", "prevenar-13-epar-product-information_pl.pdf"],
    ["pneumococci-pneumovax23-adults", "/api/rpl/medicinal-products/21888/characteristic"],
  ];
  for (const [id, sourceMarker] of cases) {
    const algorithm = qualificationAlgorithms.find((item) => item.id === id);
    assert.ok(algorithm, id);
    assert.ok(algorithm.sources.some((source) => source.url.includes(sourceMarker)), id);
  }
});

test("An 18-year-old is not incorrectly routed as a child or into 19–49 interval rules", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "pneumococci-adults");
  assert.ok(algorithm);
  const age18 = evaluateAlgorithm(algorithm, {
    "adult-19-plus": "no",
    "adult-18-only": "yes",
  });
  assert.equal(age18.outcome, "verify_eligibility");
  assert.ok(age18.matchedRuleIds.includes("pneumo-18-year-old-adult"));

  const under18 = evaluateAlgorithm(algorithm, {
    "adult-19-plus": "no",
    "adult-18-only": "no",
  });
  assert.equal(under18.outcome, "medical_review");
  assert.ok(under18.matchedRuleIds.includes("pneumo-under-19"));
});

test("PCV15 history pathway is backed by the current Polish Vaxneuvance SmPC", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "pneumococci-adults");
  assert.ok(algorithm);
  assert.ok(algorithm.sources.some((source) =>
    source.url === "https://www.ema.europa.eu/pl/documents/product-information/vaxneuvance-epar-product-information_pl.pdf"
    && source.sections.some((section) => section.includes("dorośli"))
  ));
  assert.ok(algorithm.questions.some((question) => question.id === "prior-pcv15"));
});
