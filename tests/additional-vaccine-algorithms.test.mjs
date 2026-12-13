import test from "node:test";
import assert from "node:assert/strict";
import { qualificationAlgorithms, evaluateAlgorithm } from "../src/data/qualificationAlgorithms.ts";

const expected = [
  "hepatitis-a-adults",
  "hepatitis-b-adults",
  "varicella-adults",
  "varicella-varivax-adults",
  "mmr-m-m-rvaxpro-adults",
  "hepatitis-b-euvax-b-20-adults",
  "hepatitis-b-hbvaxpro-10-adults",
  "hepatitis-b-hbvaxpro-40-renal-adults",
  "typhoid-ty-whole-cell-adults",
  "typhoid-tyt-whole-cell-adults",
  "td-adult-booster",
  "typhoid-adults",
  "yellow-fever-adults",
  "polio-ipv-adults",
  "polio-dultavax-adults",
  "meningococcal-b-bexsero-adults",
  "meningococcal-b-trumenba-adults",
  "meningococcal-acwy-menquadfi-adults",
  "meningococcal-acwy-menveo-adults",
  "meningococcal-acwy-nimenrix-adults",
  "tdap-ipv-adacel-polio-adults",
  "tdap-ipv-boostrix-polio-adults",
  "twinrix-adult",
];

test("phase 1 vaccine pathways are registered as review-required drafts", () => {
  for (const id of expected) {
    const algorithm = qualificationAlgorithms.find((item) => item.id === id);
    assert.ok(algorithm, `missing algorithm: ${id}`);
    assert.equal(algorithm.status, "draft_requires_pharmacist_review");
    assert.equal(algorithm.pathway, "routine");
    assert.ok(algorithm.questions.length >= 7);
    assert.ok(algorithm.alwaysVerify.some((item) => item.includes("ChPL")));
  }
});

test("phase 1 pathways stop adult pharmacy screening for patients under 18", () => {
  for (const id of expected) {
    const algorithm = qualificationAlgorithms.find((item) => item.id === id);
    const ageQuestionId = ({ "twinrix-adult": "twinrix-adult-18-plus", "typhoid-adults": "typhim-adult-18-plus", "hepatitis-a-adults": "havrix-adult-18-plus", "hepatitis-b-adults": "engerix-adult-18-plus", "td-adult-booster": "clodivac-adult-18-plus", "varicella-adults": "varilrix-adult-18-plus", "varicella-varivax-adults": "varivax-adult-18-plus", "mmr-m-m-rvaxpro-adults": "mmrvaxpro-adult-18-plus", "yellow-fever-adults": "stamaril-adult-18-plus", "polio-ipv-adults": "imovax-adult-18-plus", "polio-dultavax-adults": "dultavax-adult-18-plus", "tdap-ipv-adacel-polio-adults": "tdap-ipv-adacel-polio-adults-adult-18-plus", "tdap-ipv-boostrix-polio-adults": "tdap-ipv-boostrix-polio-adults-adult-18-plus", "tetanus-tetana-adults": "tetana-adult-18-plus", "pneumococci-prevenar20-adults": "adult-19-plus", "pneumococci-capvaxive-adults": "adult-19-plus", "pneumococci-prevenar13-adults": "adult-19-plus", "pneumococci-pneumovax23-adults": "adult-19-plus", "typhoid-ty-whole-cell-adults": "typhoid-ty-whole-cell-adults-adult-age-range", "typhoid-tyt-whole-cell-adults": "typhoid-tyt-whole-cell-adults-adult-age-range" })[id] ?? `${id}-adult-18-plus`;
    const ageQuestion = algorithm.questions.find((item) => item.id === ageQuestionId);
    const result = evaluateAlgorithm(algorithm, { [ageQuestion.id]: "no" });
    assert.equal(result.outcome, "medical_review", id);
  }
});

test("Dultavax has a separate Td-IPV booster pathway and five-year interval safeguard", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "polio-dultavax-adults");
  assert.ok(algorithm);
  assert.equal(algorithm.product, "Dultavax");
  assert.equal(algorithm.productId, "dultavax-22340");
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("ostatnich 5 lat")));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("10 mikrogramów fenyloalaniny")));
  const cases = [
    ["dultavax-dose-history", "yes", "verify_eligibility"],
    ["dultavax-immunosuppression", "yes", "medical_review"],
    ["dultavax-pregnancy", "yes", "medical_review"],
    ["dultavax-component-allergy", "yes", "do_not_vaccinate"],
    ["dultavax-neurologic-reaction", "yes", "medical_review"],
    ["dultavax-exposure", "yes", "medical_review"],
    ["dultavax-pku", "yes", "medical_review"],
  ];
  for (const [questionId, answer, expectedOutcome] of cases) {
    assert.equal(evaluateAlgorithm(algorithm, { [questionId]: answer }).outcome, expectedOutcome, questionId);
  }
});

test("Imovax Polio adult pathway distinguishes primary course, booster and OPV history", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "polio-ipv-adults");
  assert.ok(algorithm);
  assert.equal(algorithm.product, "Imovax Polio");
  assert.equal(algorithm.productId, "imovax-polio-19662");
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("2 dawki po 0,5 ml")));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("6–12 miesiącach")));
  assert.ok(algorithm.questions.some((item) => item.id === "imovax-exposure"));
  const cases = [
    ["imovax-component-allergy", "yes", "do_not_vaccinate"],
    ["imovax-immunosuppression", "yes", "medical_review"],
    ["imovax-pregnancy", "yes", "medical_review"],
    ["imovax-pku", "yes", "medical_review"],
    ["imovax-exposure", "yes", "medical_review"],
    ["imovax-dose-history", "yes", "verify_eligibility"],
    ["imovax-travel-window", "yes", "verify_eligibility"],
  ];
  for (const [questionId, answer, expectedOutcome] of cases) {
    assert.equal(evaluateAlgorithm(algorithm, { [questionId]: answer }).outcome, expectedOutcome, questionId);
  }
});

test("Stamaril adult pathway preserves WHO-centre requirement and product-specific safety counselling", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "yellow-fever-adults");
  assert.ok(algorithm);
  assert.equal(algorithm.product, "Stamaril");
  assert.equal(algorithm.productId, "stamaril-6380");
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("co najmniej 10 dni")));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("dożywotnio")));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("zatwierdzonym przez WHO")));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("YEL-AND") && item.includes("30 dni")));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("YEL-AVD") && item.includes("10 dni")));
  assert.equal(algorithm.questions.filter((item) => item.id === "pregnancy").length, 1);
  assert.equal(algorithm.questions.some((item) => item.id === "stamaril-pregnancy"), false);
  assert.equal(algorithm.questions.some((item) => item.id === "blood-products"), false);
  assert.equal(algorithm.questions.some((item) => item.id === "stamaril-pregnancy-plans"), true);
  assert.equal(algorithm.rules.some((item) => item.id === "live-vaccine-blood-products"), false);
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("nie wymagają rutynowego odstępu")));
  const cases = [
    ["stamaril-site-verification", "no", "medical_review"],
    ["stamaril-short-window", "yes", "verify_eligibility"],
    ["stamaril-age-60", "yes", "medical_review"],
    ["stamaril-thymus", "yes", "do_not_vaccinate"],
    ["stamaril-egg-allergy", "yes", "do_not_vaccinate"],
    ["stamaril-bleeding-risk", "yes", "verify_eligibility"],
    ["stamaril-prior-dose", "yes", "verify_eligibility"],
    ["pregnancy", "yes", "medical_review"],
    ["stamaril-pregnancy-plans", "yes", "defer_and_reassess"],
  ];
  for (const [questionId, answer, expectedOutcome] of cases) {
    assert.equal(evaluateAlgorithm(algorithm, { [questionId]: answer }).outcome, expectedOutcome, questionId);
  }
});

test("Bexsero and Trumenba have distinct MenB schedules and product-specific risks", () => {
  const bexsero = qualificationAlgorithms.find((item) => item.id === "meningococcal-b-bexsero-adults");
  const trumenba = qualificationAlgorithms.find((item) => item.id === "meningococcal-b-trumenba-adults");
  assert.ok(bexsero);
  assert.ok(trumenba);
  assert.equal(bexsero.product, "Bexsero");
  assert.equal(trumenba.product, "Trumenba");
  assert.ok(bexsero.alwaysVerify.some((item) => item.includes("minimalny odstęp") || item.includes("1 miesiąc")));
  assert.ok(trumenba.alwaysVerify.some((item) => item.includes("0 i 6 miesięcy")));
  assert.ok(trumenba.alwaysVerify.some((item) => item.includes("co najmniej 4 miesiące")));
  for (const algorithm of [bexsero, trumenba]) {
    const cases = [
      [algorithm.id + "-component-allergy", "yes", "do_not_vaccinate"],
      [algorithm.id + "-complement-risk", "yes", "medical_review"],
      [algorithm.id + "-immunosuppression", "yes", "medical_review"],
      [algorithm.id + "-pregnancy", "yes", "medical_review"],
      [algorithm.id + "-exposure", "yes", "medical_review"],
      [algorithm.id + "-dose-history", "yes", "verify_eligibility"],
      [algorithm.id + "-persistent-risk", "yes", "verify_eligibility"],
    ];
    for (const [questionId, answer, expectedOutcome] of cases) {
      assert.equal(evaluateAlgorithm(algorithm, { [questionId]: answer }).outcome, expectedOutcome, algorithm.product + " " + questionId);
    }
  }
});

test("MenQuadfi and Menveo have separate MenACWY product schedules", () => {
  const menquadfi = qualificationAlgorithms.find((item) => item.id === "meningococcal-acwy-menquadfi-adults");
  const menveo = qualificationAlgorithms.find((item) => item.id === "meningococcal-acwy-menveo-adults");
  assert.ok(menquadfi);
  assert.ok(menveo);
  assert.equal(menquadfi.product, "MenQuadfi");
  assert.match(menveo.product, /^Menveo/);
  assert.ok(menquadfi.alwaysVerify.some((item) => item.includes("pojedynczą dawkę przypominającą")));
  assert.ok(menveo.alwaysVerify.some((item) => item.includes("miesiąc przed ryzykiem ekspozycji")));
  assert.ok(menveo.alwaysVerify.some((item) => item.includes("56–65 lat")));
  for (const algorithm of [menquadfi, menveo]) {
    assert.equal(evaluateAlgorithm(algorithm, { [algorithm.id + "-dose-history"]: "yes" }).outcome, "verify_eligibility");
    assert.equal(evaluateAlgorithm(algorithm, { [algorithm.id + "-component-allergy"]: "yes" }).outcome, "do_not_vaccinate");
    assert.equal(evaluateAlgorithm(algorithm, { [algorithm.id + "-complement-risk"]: "yes" }).outcome, "medical_review");
  }
});

test("Nimenrix has a separate adult MenACWY pathway and one-dose primary schedule", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "meningococcal-acwy-nimenrix-adults");
  assert.ok(algorithm);
  assert.equal(algorithm.product, "Nimenrix");
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("jedna dawka 0,5 ml")));
  assert.ok(algorithm.questions.some((item) => item.id.endsWith("-dose-history")));
  assert.equal(evaluateAlgorithm(algorithm, { "meningococcal-acwy-nimenrix-adults-dose-history": "yes" }).outcome, "verify_eligibility");
  assert.equal(evaluateAlgorithm(algorithm, { "meningococcal-acwy-nimenrix-adults-component-allergy": "yes" }).outcome, "do_not_vaccinate");
  assert.equal(evaluateAlgorithm(algorithm, { "meningococcal-acwy-nimenrix-adults-exposure": "yes" }).outcome, "medical_review");
});

test("Adacel Polio and Boostrix Polio have separate adult product pathways", () => {
  const adacel = qualificationAlgorithms.find((item) => item.id === "tdap-ipv-adacel-polio-adults");
  const boostrix = qualificationAlgorithms.find((item) => item.id === "tdap-ipv-boostrix-polio-adults");
  assert.ok(adacel);
  assert.ok(boostrix);
  assert.equal(adacel.product, "Adacel Polio");
  assert.equal(adacel.productId, "adacel-polio-42477");
  assert.equal(boostrix.product, "Boostrix Polio");
  assert.equal(boostrix.productId, "boostrix-polio-18229");
  assert.ok(adacel.alwaysVerify.some((item) => item.includes("5–10 lat")));
  assert.ok(boostrix.alwaysVerify.some((item) => item.includes("nie przenoś interwału 5–10 lat")));
  for (const algorithm of [adacel, boostrix]) {
    assert.ok(algorithm.questions.some((item) => item.id.endsWith("-prior-encephalopathy")));
    assert.ok(algorithm.questions.some((item) => item.id.endsWith("-exposure")));
    assert.ok(algorithm.alwaysVerify.some((item) => item.includes("II i III trymestrze")));
    const cases = [
      [algorithm.id + "-prior-encephalopathy", "yes", "do_not_vaccinate"],
      [algorithm.id + "-exposure", "yes", "medical_review"],
      [algorithm.id + "-dose-history", "yes", "verify_eligibility"],
      [algorithm.id + "-gbs", "yes", "medical_review"],
      ["pregnancy", "yes", "medical_review"],
    ];
    for (const [questionId, answer, expectedOutcome] of cases) {
      assert.equal(evaluateAlgorithm(algorithm, { [questionId]: answer }).outcome, expectedOutcome, algorithm.product + " " + questionId);
    }
  }
});

test("Clodivac adult Td pathway uses its own product schedule and restrictions", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "td-adult-booster");
  assert.ok(algorithm);
  assert.equal(algorithm.product, "Clodivac (dT)");
  assert.equal(algorithm.productId, "clodivac-121");
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("4 tygodni")));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("6–12 miesiącach")));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("co 10 lat")));
  assert.ok(algorithm.questions.some((item) => item.id === "clodivac-exposure"));
  const cases = [
    ["clodivac-pregnancy", "yes", "medical_review"],
    ["clodivac-immunosuppression", "yes", "medical_review"],
    ["clodivac-exposure", "yes", "medical_review"],
    ["clodivac-prior-neurologic-reaction", "yes", "medical_review"],
    ["clodivac-chronic-exacerbation", "yes", "defer_and_reassess"],
    ["clodivac-dose-history", "yes", "verify_eligibility"],
  ];
  for (const [questionId, answer, expectedOutcome] of cases) {
    assert.equal(evaluateAlgorithm(algorithm, { [questionId]: answer }).outcome, expectedOutcome, questionId);
  }
});

test("varicella pathway includes live-vaccine safety screening", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "varicella-adults");
  for (const id of ["pregnancy", "severe-immunodeficiency", "blood-products", "recent-live-vaccine"]) {
    assert.ok(algorithm.questions.some((question) => question.id === id), `missing live-vaccine question: ${id}`);
  }
});

test("Varivax has its own adult schedule and ChPL-specific precautions", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "varicella-varivax-adults");
  assert.ok(algorithm);
  assert.equal(algorithm.product, "Varivax");
  assert.equal(algorithm.productId, "varivax-42067");
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("4–8 tygodni")));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("5 miesięcy")));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("przez miesiąc po szczepieniu")));
  assert.ok(!algorithm.questions.some((item) => item.id === "blood-products"));
  assert.ok(!algorithm.rules.some((item) => item.id === "live-vaccine-blood-products"));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("6 tygodni")));
  const cases = [
    ["pregnancy", "yes", "do_not_vaccinate"],
    ["varivax-immunosuppression-detail", "yes", "medical_review"],
    ["varivax-family-immunodeficiency", "yes", "verify_eligibility"],
    ["varivax-active-tb", "yes", "do_not_vaccinate"],
    ["varivax-neomycin-allergy", "yes", "do_not_vaccinate"],
    ["varivax-blood-products", "yes", "defer_and_reassess"],
    ["varivax-salicylates", "yes", "verify_eligibility"],
    ["varivax-exposure", "yes", "medical_review"],
    ["varivax-prior-doses", "yes", "verify_eligibility"],
  ];
  for (const [questionId, answer, expectedOutcome] of cases) {
    const result = evaluateAlgorithm(algorithm, { [questionId]: answer, "severe-immunodeficiency": questionId === "varivax-immunosuppression-detail" ? "yes" : "no" });
    assert.equal(result.outcome, expectedOutcome, questionId);
  }
});



test("Priorix stosuje produktowy odstęp po transfuzji i 3–11-miesięczne okno po immunoglobulinie", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "priorix-mmr");
  assert.ok(algorithm);
  assert.ok(!algorithm.questions.some((question) => question.id === "blood-products"));
  assert.ok(!algorithm.rules.some((rule) => rule.id === "live-vaccine-blood-products"));
  assert.ok(algorithm.questions.some((question) => question.id === "priorix-blood-products-under-3m"));
  assert.ok(algorithm.questions.some((question) => question.id === "priorix-human-immunoglobulin-3to11m"));
  assert.ok(algorithm.questions.some((question) => question.id === "priorix-pku-hyperprolinemia"));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("334 mikrogramy fenyloalaniny") && item.includes("407 mikrogramów proliny")));
  const recent = evaluateAlgorithm(algorithm, { "priorix-blood-products-under-3m": "yes" });
  assert.equal(recent.outcome, "defer_and_reassess");
  assert.ok(recent.matchedRuleIds.includes("priorix-blood-products-under-3m"));
  const laterIg = evaluateAlgorithm(algorithm, { "priorix-human-immunoglobulin-3to11m": "yes" });
  assert.equal(laterIg.outcome, "verify_eligibility");
  assert.ok(laterIg.matchedRuleIds.includes("priorix-human-immunoglobulin-3to11m"));
  assert.equal(evaluateAlgorithm(algorithm, { "priorix-pku-hyperprolinemia": "yes" }).outcome, "medical_review");
});
test("Varilrix adult pathway uses product-specific label details", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "varicella-adults");
  assert.ok(algorithm);
  assert.equal(algorithm.product, "Varilrix");
  assert.equal(algorithm.productId, "varilrix-9225");
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("co najmniej 6 tygodniach")));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("331 mikrogramów fenyloalaniny")));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("6 tygodni")));
  assert.ok(algorithm.questions.some((item) => item.id === "varilrix-exposure"));
  assert.ok(algorithm.questions.some((item) => item.id === "varilrix-neomycin-allergy"));
  assert.ok(algorithm.questions.some((item) => item.id === "varilrix-blood-products-detail"));
  assert.ok(algorithm.questions.some((item) => item.id === "varilrix-hyperprolinemia"));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("402 mikrogramy proliny")));
  assert.ok(algorithm.sources.some((source) => source.url.includes("varilrix-chpl-ii-1757-one-pfs-20_08_2026.pdf")));
  assert.ok(!algorithm.rules.some((item) => item.id === "live-vaccine-blood-products"));
  assert.equal(evaluateAlgorithm(algorithm, { "varilrix-hyperprolinemia": "yes" }).outcome, "medical_review");
  assert.equal(evaluateAlgorithm(algorithm, { "blood-products": "yes" }).outcome, "verify_eligibility");
});

test("Varilrix routes pregnancy, immunodeficiency, exposure and bleeding risk safely", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "varicella-adults");
  const cases = [
    ["pregnancy", "yes", "do_not_vaccinate"],
    ["severe-immunodeficiency", "yes", "medical_review"],
    ["varilrix-immunosuppression-detail", "yes", "medical_review"],
    ["varilrix-exposure", "yes", "medical_review"],
    ["varilrix-neomycin-allergy", "yes", "do_not_vaccinate"],
    ["bleeding-risk", "yes", "verify_eligibility"],
    ["varilrix-prior-doses", "yes", "verify_eligibility"],
  ];
  for (const [questionId, answer, expectedOutcome] of cases) {
    const result = evaluateAlgorithm(algorithm, { [questionId]: answer, "severe-immunodeficiency": (questionId === "severe-immunodeficiency" || questionId === "varilrix-immunosuppression-detail") ? "yes" : "no" });
    assert.equal(result.outcome, expectedOutcome, questionId);
  }
});


test("Vivotif is registered as a separate live oral product pathway", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "typhoid-vivotif-adults");
  assert.ok(algorithm);
  assert.equal(algorithm.vaccineType, "live_attenuated");
  assert.equal(algorithm.productId, "vivotif-38609");
  assert.ok(algorithm.questions.some((item) => item.id === "vivotif-antibiotics"));
  assert.ok(algorithm.questions.some((item) => item.id === "vivotif-antimalarial"));
  assert.ok(algorithm.questions.some((item) => item.id === "vivotif-sugar-intolerance"));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("w dniach 1, 3 i 5")));
});

test("Vivotif screening escalates product-specific contraindications", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "typhoid-vivotif-adults");
  const cases = [
    ["vivotif-immunosuppression", "yes", "do_not_vaccinate"],
    ["vivotif-sugar-intolerance", "yes", "do_not_vaccinate"],
    ["vivotif-ingredient-allergy", "yes", "do_not_vaccinate"],
    ["vivotif-acute-gi", "yes", "defer_and_reassess"],
    ["vivotif-pregnancy", "yes", "medical_review"],
    ["vivotif-breastfeeding", "yes", "medical_review"],
    ["vivotif-antibiotics", "yes", "verify_eligibility"],
    ["vivotif-antimalarial", "yes", "verify_eligibility"],
  ];
  for (const [questionId, answer, expectedOutcome] of cases) {
    const result = evaluateAlgorithm(algorithm, { [questionId]: answer });
    assert.equal(result.outcome, expectedOutcome, questionId);
  }
});


test("Typhim Vi is a product-specific injectable polysaccharide pathway", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "typhoid-adults");
  assert.ok(algorithm);
  assert.equal(algorithm.productId, "typhim-vi-22441");
  assert.equal(algorithm.vaccineType, "inactivated");
  assert.ok(algorithm.questions.some((item) => item.id === "typhim-bleeding-risk"));
  assert.ok(algorithm.questions.some((item) => item.id === "typhim-immunosuppression"));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("co 3 lata")));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("podskórnie")));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("Paratyphi")));
});

test("Typhim Vi screening applies product-specific safety outcomes", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "typhoid-adults");
  const cases = [
    ["typhim-component-allergy", "yes", "do_not_vaccinate"],
    ["typhim-acute-fever", "yes", "defer_and_reassess"],
    ["typhim-pregnancy", "yes", "medical_review"],
    ["typhim-immunosuppression", "yes", "medical_review"],
    ["typhim-travel-date", "yes", "verify_eligibility"],
    ["typhim-bleeding-risk", "yes", "verify_eligibility"],
    ["typhim-exposure-not-routine", "no", "medical_review"],
    ["typhim-prior-dose", "yes", "verify_eligibility"],
  ];
  for (const [questionId, answer, expectedOutcome] of cases) {
    const result = evaluateAlgorithm(algorithm, { [questionId]: answer });
    assert.equal(result.outcome, expectedOutcome, questionId);
  }
});


test("Vivotif keeps its own adult-only pharmacy screening gate", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "typhoid-vivotif-adults");
  const result = evaluateAlgorithm(algorithm, { "vivotif-adult-18-plus": "no" });
  assert.equal(result.outcome, "medical_review");
});


test("Twinrix Adult is registered with product-specific schedules and scope", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "twinrix-adult");
  assert.ok(algorithm);
  assert.equal(algorithm.productId, "twinrix-adult");
  assert.equal(algorithm.vaccineType, "inactivated");
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("0, 1 i 6")));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("0, 7 i 21")));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("12 miesiąc")));
  assert.ok(algorithm.questions.some((item) => item.id === "twinrix-pep"));
  assert.ok(algorithm.questions.some((item) => item.id === "twinrix-renal-dialysis"));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("eGFR <30 ml/min")));
  assert.ok(algorithm.questions.some((item) => item.id === "twinrix-allergy-neomycin"));
});

test("Twinrix Adult screening routes product-specific risks safely", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "twinrix-adult");
  const cases = [
    ["twinrix-allergy-neomycin", "yes", "do_not_vaccinate"],
    ["twinrix-acute-fever", "yes", "defer_and_reassess"],
    ["twinrix-pregnancy", "yes", "medical_review"],
    ["twinrix-immunocompromise", "yes", "medical_review"],
    ["twinrix-renal-dialysis", "yes", "medical_review"],
    ["twinrix-pep", "yes", "medical_review"],
    ["twinrix-prior-vaccine", "yes", "verify_eligibility"],
    ["twinrix-hav-hbv-serology", "yes", "verify_eligibility"],
    ["twinrix-bleeding-risk", "yes", "verify_eligibility"],
    ["twinrix-schedule", "yes", "verify_eligibility"],
  ];
  for (const [questionId, answer, expectedOutcome] of cases) {
    const result = evaluateAlgorithm(algorithm, { [questionId]: answer });
    assert.equal(result.outcome, expectedOutcome, questionId);
  }
});


test("Havrix Adult is a product-specific hepatitis A pathway", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "hepatitis-a-adults");
  assert.ok(algorithm);
  assert.equal(algorithm.product, "Havrix Adult");
  assert.equal(algorithm.productId, "havrix-adult-22429");
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("1440 jednostek ELISA")));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("6–12 miesięcy")));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("do 5 lat")));
  assert.ok(algorithm.questions.some((item) => item.id === "havrix-exposure"));
  assert.ok(algorithm.questions.some((item) => item.id === "havrix-pku"));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("166 mikrogramów fenyloalaniny")));
  assert.ok(algorithm.questions.some((item) => item.id === "havrix-component-allergy"));
});

test("Havrix Adult screening applies HAV-specific escalation rules", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "hepatitis-a-adults");
  const cases = [
    ["havrix-component-allergy", "yes", "do_not_vaccinate"],
    ["havrix-pku", "yes", "medical_review"],
    ["havrix-immunocompromise", "yes", "medical_review"],
    ["havrix-pregnancy", "yes", "medical_review"],
    ["havrix-breastfeeding", "yes", "medical_review"],
    ["havrix-exposure", "yes", "medical_review"],
    ["havrix-prior-doses", "yes", "verify_eligibility"],
    ["havrix-serology", "yes", "verify_eligibility"],
  ];
  for (const [questionId, answer, expectedOutcome] of cases) {
    const result = evaluateAlgorithm(algorithm, { [questionId]: answer });
    assert.equal(result.outcome, expectedOutcome, questionId);
  }
});

test("Engerix B adult pathway includes standard, accelerated and dialysis schedules", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "hepatitis-b-adults");
  assert.ok(algorithm);
  assert.equal(algorithm.product, "Engerix B 20 µg");
  assert.equal(algorithm.productId, "engerix-b-20-19604");
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("0, 1 i 6")));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("0, 1, 2 miesiące")));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("0, 7 i 21")));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("podwójne dawki")));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("w miesiącach 0, 1, 2 i 6")));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("1–2 miesiące po ostatniej dawce")));
  assert.ok(algorithm.questions.some((item) => item.id === "engerix-exposure"));
});

test("Engerix B adult screening escalates special populations and contraindications", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "hepatitis-b-adults");
  const cases = [
    ["engerix-component-allergy", "yes", "do_not_vaccinate"],
    ["engerix-renal-dialysis", "yes", "medical_review"],
    ["engerix-immunocompromise", "yes", "medical_review"],
    ["engerix-chronic-liver", "yes", "medical_review"],
    ["engerix-pregnancy", "yes", "medical_review"],
    ["engerix-exposure", "yes", "medical_review"],
    ["engerix-serology", "yes", "medical_review"],
    ["engerix-dose-history", "yes", "verify_eligibility"],
    ["engerix-schedule", "yes", "verify_eligibility"],
  ];
  for (const [questionId, answer, expectedOutcome] of cases) {
    const result = evaluateAlgorithm(algorithm, { [questionId]: answer });
    assert.equal(result.outcome, expectedOutcome, questionId);
  }
});


test("Shingrix preparation checklist keeps EU vial and prefilled-syringe presentations separate", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "shingrix");
  assert.ok(algorithm);
  const preparation = algorithm.alwaysVerify.find((item) => item.includes("Polska ChPL Shingrix obejmuje odrębne prezentacje"));
  assert.ok(preparation);
  assert.match(preparation, /w dwóch fiolkach.*wymagają rekonstytucji/s);
  assert.match(preparation, /ampułko-strzykawce.*nie wymaga rekonstytucji/s);
  assert.match(preparation, /Nigdy nie przenoś instrukcji z jednej prezentacji na drugą/);
  assert.ok(algorithm.sources.some((source) => source.url.includes("pl.gsk.com") && source.sections.some((section) => section.includes("6.6"))));
});
