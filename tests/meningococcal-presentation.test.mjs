import test from "node:test";
import assert from "node:assert/strict";
import { qualificationAlgorithms, evaluateAlgorithm } from "../src/data/qualificationAlgorithms.ts";

test("Both Menveo presentations require reconstitution and PFS is solvent", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "meningococcal-acwy-menveo-adults");
  assert.ok(algorithm);
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("proszek w fiolce z roztworem w ampułko-strzykawce")));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("strzykawka zawiera składnik roztworowy, nie gotową szczepionkę")));
});

test("Nimenrix prefilled syringe is solvent, not ready-to-inject vaccine", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "meningococcal-acwy-nimenrix-adults");
  assert.ok(algorithm);
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("ampułko-strzykawce")));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("strzykawka zawiera rozpuszczalnik, nie gotową szczepionkę")));
  assert.ok(algorithm.sources.some((source) => source.url.includes("nimenrix-epar-product-information_pl.pdf") && source.sections.some((section) => section.includes("6.6"))));
});

test("NeisVac-C has a distinct adult MenC pathway and a direct Polish SmPC source", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "meningococcal-c-neisvac-c-adults");
  assert.ok(algorithm);
  assert.match(algorithm.product, /^NeisVac-C/);
  assert.ok(algorithm.indicationSummary.includes("poza katalogiem NFZ 2026"));
  assert.ok(algorithm.indicationSummary.includes("meningokoki typu B i ACWY"));
  assert.equal(algorithm.productId, "neisvac-c-21699");
  assert.ok(algorithm.indicationSummary.includes("wyłącznie przeciw serogrupie C"));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("jedna dawka 0,5 ml")));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("nie określa potrzeby dawek przypominających")));
  assert.ok(algorithm.sources.some((source) =>
    source.url === "https://rejestrymedyczne.ezdrowie.gov.pl/api/rpl/medicinal-products/21699/characteristic"
    && source.sections.includes("4.1–4.6")
  ));
  assert.ok(algorithm.questions.some((question) => question.text.includes("serogrupie C")));
});

test("Menveo availability is explicitly flagged for verification", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "meningococcal-acwy-menveo-adults");
  assert.ok(algorithm);
  assert.match(algorithm.product, /dostępność do potwierdzenia/);
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("oznacza Menveo jako aktualnie niedostępne")));
  assert.ok(algorithm.sources.some((source) => source.url.includes("/szczepionki/meningokoki/") && source.sections.includes("Menveo — aktualnie niedostępna")));
});

test("NIZP PZH source coverage includes the new MenC product family", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "meningococcal-c-neisvac-c-adults");
  assert.ok(algorithm);
  assert.ok(algorithm.sources.some((source) =>
    source.url.includes("lista-szczepionek-oraz-chpl")
    && source.sections.includes("Meningokoki — MenB / MenC / MenACWY")
  ));
});

test("NeisVac-C NFZ scope warning links to the official 2026 NFZ list", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "meningococcal-c-neisvac-c-adults");
  assert.ok(algorithm);
  assert.ok(algorithm.sources.some((source) =>
    source.url.includes("szczepienia-w-aptece-2026")
    && source.sections.some((section) => section.includes("brak monowalentnego MenC"))
  ));
});

test("NeisVac-C never proceeds as a standard NFZ pharmacy service", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "meningococcal-c-neisvac-c-adults");
  assert.ok(algorithm);
  const answers = {
    "meningococcal-c-neisvac-c-adults-adult-18-plus": "yes",
    "meningococcal-c-neisvac-c-adults-indication": "yes",
    "meningococcal-c-neisvac-c-adults-dose-history": "no",
    "meningococcal-c-neisvac-c-adults-persistent-risk": "no",
    "meningococcal-c-neisvac-c-adults-complement-risk": "no",
    "meningococcal-c-neisvac-c-adults-immunosuppression": "no",
    "meningococcal-c-neisvac-c-adults-pregnancy": "no",
    "meningococcal-c-neisvac-c-adults-component-allergy": "no",
    "meningococcal-c-neisvac-c-adults-bleeding-risk": "no",
    "meningococcal-c-neisvac-c-adults-exposure": "no",
    "acute-severe-illness": "no",
    "severe-allergy-to-product": "no",
    "uncertain-allergy-history": "no",
  };
  assert.equal(evaluateAlgorithm(algorithm, answers).outcome, "verify_eligibility");
});

test("Menveo cannot proceed without documented current Polish market availability", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "meningococcal-acwy-menveo-adults");
  assert.ok(algorithm);
  const availability = algorithm.questions.find((question) => question.id === "meningococcal-acwy-menveo-adults-market-availability");
  assert.ok(availability);
  assert.equal(availability.evidenceRequirement, "documented");
  const noAvailability = algorithm.rules.find((rule) => rule.id === "meningococcal-acwy-menveo-adults-market-availability-unconfirmed");
  assert.ok(noAvailability);
  assert.equal(noAvailability.outcome, "verify_eligibility");
  const proceed = algorithm.rules.find((rule) => rule.id === "meningococcal-acwy-menveo-adults-proceed");
  assert.ok(proceed);
  assert.ok(proceed.when.some((condition) => condition.questionId === availability.id && condition.answer === "yes"));
});

test("NeisVac-C forced verification retains its NFZ scope explanation", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "meningococcal-c-neisvac-c-adults");
  assert.ok(algorithm);
  const proceed = algorithm.rules.find((rule) => rule.id === "meningococcal-c-neisvac-c-adults-proceed");
  assert.ok(proceed);
  assert.equal(proceed.outcome, "verify_eligibility");
  assert.ok(proceed.explanation.includes("poza katalogiem NFZ 2026"));
});
