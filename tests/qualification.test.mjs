import test from "node:test";
import { classifyPatientStatement, classifyChronicRiskStatement, classifyImmunosuppressionStatement, classifySevereImmunodeficiencyStatement, classifyCovidRiskGroupStatement, buildAlgorithmPatientResponses } from "../src/data/cases/shared.ts";
import assert from "node:assert/strict";
import { patients } from "../src/data/patients.ts";
import { getAlgorithmDecisionChoice, getCaseDecisionChoice, isAlgorithmOutcomeCompatibleWithCase } from "../src/data/caseDecision.ts";
import { getInterviewAnswerOptions } from "../src/data/qualification/interviewOptions.ts";
import {
  evaluateAlgorithm,
  getDependentQuestionIds,
  getVisibleAlgorithmQuestions,
  qualificationAlgorithms,
  routineQualificationAlgorithms,
  postExposureQualificationAlgorithms,
} from "../src/data/qualificationAlgorithms.ts";

const makeFixture = () => ({
  id: "fixture",
  pathway: "routine",
  vaccineType: "inactivated",
  productId: "test-product",
  vaccine: "Test",
  product: "Test product",
  version: "1.0.0",
  checkedAt: "2026-11-29",
  status: "draft_requires_pharmacist_review",
  indicationSummary: "Fixture used only in automated tests.",
  questions: [
    { id: "parent", text: "Parent?", purpose: "Controls child visibility." },
    { id: "child", text: "Child?", purpose: "Visible only when parent is yes.", showWhen: { questionId: "parent", answer: "yes" } },
    { id: "grandchild", text: "Grandchild?", purpose: "Nested conditional question.", showWhen: { questionId: "child", answer: "yes" } },
    { id: "independent", text: "Independent?", purpose: "Always visible." },
  ],
  rules: [
    { id: "child-block", when: [{ questionId: "child", answer: "yes" }], outcome: "do_not_vaccinate", explanation: "Child rule.", source: "Test" },
    { id: "independent-review", when: [{ questionId: "independent", answer: "yes" }], outcome: "medical_review", explanation: "Review rule.", source: "Test" },
    { id: "parent-defer", when: [{ questionId: "parent", answer: "unknown" }], outcome: "defer_and_reassess", explanation: "Defer rule.", source: "Test" },
    { id: "independent-verify", when: [{ questionId: "independent", answer: "no" }], outcome: "verify_eligibility", explanation: "Verify rule.", source: "Test" },
  ],
  alwaysVerify: ["Check current product information."],
  sources: [{ label: "Test source", url: "https://example.org", sections: ["test"] }],
});

test("rejestr zawiera algorytmy i ma unikalne identyfikatory", () => {
  assert.ok(qualificationAlgorithms.length > 0);
  const ids = qualificationAlgorithms.map((algorithm) => algorithm.id);
  assert.equal(new Set(ids).size, ids.length, "Identyfikatory algorytmów muszą być unikalne.");
});

test("każdy algorytm ma pytania, reguły i unikalne identyfikatory lokalne", () => {
  for (const algorithm of qualificationAlgorithms) {
    assert.ok(algorithm.questions.length > 0, algorithm.id + ": brak pytań");
    assert.ok(algorithm.rules.length > 0, algorithm.id + ": brak reguł");
    const questionIds = algorithm.questions.map((question) => question.id);
    const ruleIds = algorithm.rules.map((rule) => rule.id);
    assert.equal(new Set(questionIds).size, questionIds.length, algorithm.id + ": powtórzone ID pytania");
    assert.equal(new Set(ruleIds).size, ruleIds.length, algorithm.id + ": powtórzone ID reguły");

    const knownQuestions = new Set(questionIds);
    for (const question of algorithm.questions) {
      if (question.showWhen) {
        assert.ok(knownQuestions.has(question.showWhen.questionId), algorithm.id + "/" + question.id + ": nieznane pytanie nadrzędne");
        assert.notEqual(question.id, question.showWhen.questionId, algorithm.id + "/" + question.id + ": zależność od samego siebie");
      }
    }
    for (const rule of algorithm.rules) {
      assert.ok(rule.when.length > 0, algorithm.id + "/" + rule.id + ": reguła bez warunków");
      for (const condition of rule.when) {
        assert.ok(knownQuestions.has(condition.questionId), algorithm.id + "/" + rule.id + ": reguła odwołuje się do nieznanego pytania " + condition.questionId);
      }
    }
  }
});

test("warunki każdej reguły odnoszą się do pytań, które da się ujawnić", () => {
  for (const algorithm of qualificationAlgorithms) {
    const byId = new Map(algorithm.questions.map((question) => [question.id, question]));
    function reveal(questionId, answers, path = new Set()) {
      assert.ok(!path.has(questionId), algorithm.id + ": cykl przy " + questionId);
      const question = byId.get(questionId);
      assert.ok(question, algorithm.id + ": brak pytania " + questionId);
      if (!question.showWhen) return;
      const next = new Set(path);
      next.add(questionId);
      reveal(question.showWhen.questionId, answers, next);
      const parentId = question.showWhen.questionId;
      if (answers[parentId] !== undefined) {
        assert.equal(answers[parentId], question.showWhen.answer, algorithm.id + "/" + questionId + ": warunki zależności są sprzeczne");
      }
      answers[parentId] = question.showWhen.answer;
    }

    for (const rule of algorithm.rules) {
      const answers = {};
      for (const condition of rule.when) {
        reveal(condition.questionId, answers);
        if (answers[condition.questionId] !== undefined) {
          assert.equal(answers[condition.questionId], condition.answer, algorithm.id + "/" + rule.id + ": sprzeczne warunki reguły");
        }
        answers[condition.questionId] = condition.answer;
      }
      const visibleIds = new Set(getVisibleAlgorithmQuestions(algorithm, answers).map((question) => question.id));
      for (const condition of rule.when) {
        assert.ok(visibleIds.has(condition.questionId), algorithm.id + "/" + rule.id + ": warunek wskazuje pytanie, którego nie można ujawnić");
      }
    }
  }
});

test("jawna reguła pozytywna pneumokoków zwraca identyfikator dopasowania", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "pneumococci-adults");
  assert.ok(algorithm);
  const answers = {
    "acute-severe-illness": "no",
    "severe-allergy-to-product": "no",
    "uncertain-allergy-history": "no",
    "bleeding-risk": "no",
    "adult-19-plus": "yes",
    "age-50-plus-pneumo": "yes",
    "high-risk-pneumo": "no",
    "transplant-pneumo": "no",
    "any-pneumo-vaccine": "no",
    "pneumo-documentation": "yes",
  };
  const result = evaluateAlgorithm(algorithm, answers);
  assert.equal(result.outcome, "proceed_to_full_assessment");
  assert.deepEqual(result.matchedRuleIds, ["pneumo-no-prior-vaccine-50-plus"]);
  assert.deepEqual(result.unansweredRequiredQuestions, []);
});

test("brak jawnie dopasowanej reguły nie może automatycznie prowadzić do pełnej oceny", () => {
  const algorithm = {
    ...makeFixture(),
    questions: [
      { id: "age-confirmed", text: "Age?", purpose: "Test." },
      { id: "history-confirmed", text: "History?", purpose: "Test." },
    ],
    rules: [],
  };
  const result = evaluateAlgorithm(algorithm, {
    "age-confirmed": "yes",
    "history-confirmed": "no",
  });
  assert.equal(result.outcome, "verify_eligibility");
  assert.deepEqual(result.matchedRuleIds, []);
  assert.deepEqual(result.unansweredRequiredQuestions, []);
  assert.match(result.explanation, /Nie dopasowano żadnej jawnej reguły/);
});

test("brak odpowiedzi nie może dać wyniku przejścia do pełnej oceny", () => {
  for (const algorithm of qualificationAlgorithms) {
    const result = evaluateAlgorithm(algorithm, {});
    assert.notEqual(result.outcome, "proceed_to_full_assessment", algorithm.id);
    assert.ok(result.unansweredRequiredQuestions.length > 0, algorithm.id);
  }
});

test("odpowiedź NIE WIEM pozostaje nierozstrzygnięta", () => {
  const algorithm = makeFixture();
  const result = evaluateAlgorithm(algorithm, { parent: "unknown", independent: "no" });
  assert.equal(result.outcome, "defer_and_reassess");
  assert.ok(result.unansweredRequiredQuestions.includes("parent"));
});

test("zmiana odpowiedzi nadrzędnej ukrywa zależne pytania i ignoruje stare odpowiedzi", () => {
  const algorithm = makeFixture();
  const answers = { parent: "no", child: "yes", grandchild: "yes", independent: "no" };
  const visible = getVisibleAlgorithmQuestions(algorithm, answers).map((question) => question.id);
  assert.deepEqual(visible, ["parent", "independent"]);
  const result = evaluateAlgorithm(algorithm, answers);
  assert.equal(result.outcome, "verify_eligibility");
  assert.deepEqual(result.matchedRuleIds, ["independent-verify"]);
});

test("ukryte pytanie nadrzędne nie może ujawnić pytania zagnieżdżonego", () => {
  const algorithm = makeFixture();
  const answers = { parent: "no", child: "yes", grandchild: "yes" };
  const visible = getVisibleAlgorithmQuestions(algorithm, answers).map((question) => question.id);
  assert.deepEqual(visible, ["parent", "independent"]);
});

test("pytania zagnieżdżone są widoczne, gdy cała ścieżka warunków jest spełniona", () => {
  const algorithm = makeFixture();
  const answers = { parent: "yes", child: "yes" };
  const visible = getVisibleAlgorithmQuestions(algorithm, answers).map((question) => question.id);
  assert.deepEqual(visible, ["parent", "child", "grandchild", "independent"]);
});

test("konfiguracja nie zawiera cykli w zależnościach pytań", () => {
  for (const algorithm of qualificationAlgorithms) {
    const byId = new Map(algorithm.questions.map((question) => [question.id, question]));
    function visit(id, path = new Set()) {
      assert.ok(!path.has(id), algorithm.id + ": cykl zależności pytań przy " + id);
      const question = byId.get(id);
      assert.ok(question, algorithm.id + ": brak pytania " + id);
      if (!question.showWhen) return;
      const next = new Set(path);
      next.add(id);
      visit(question.showWhen.questionId, next);
    }
    for (const question of algorithm.questions) visit(question.id);
  }
});

test("reguły o wyższym priorytecie wygrywają, ale evaluator zachowuje wszystkie równoczesne ustalenia", () => {
  const algorithm = makeFixture();
  const result = evaluateAlgorithm(algorithm, { parent: "unknown", independent: "yes" });
  assert.equal(result.outcome, "medical_review");
  assert.deepEqual(result.matchedRuleIds, ["independent-review", "parent-defer"]);
  assert.match(result.explanation, /Review rule/);
  assert.match(result.explanation, /Defer rule/);
  assert.ok(result.unansweredRequiredQuestions.includes("parent"));
});
test("przeciwwskazanie ma pierwszeństwo przed konsultacją", () => {
  const algorithm = makeFixture();
  const result = evaluateAlgorithm(algorithm, { parent: "yes", child: "yes", independent: "yes" });
  assert.equal(result.outcome, "do_not_vaccinate");
  assert.deepEqual(result.matchedRuleIds, ["child-block", "independent-review"]);
  assert.match(result.explanation, /Child rule/);
  assert.match(result.explanation, /Review rule/);
});

test("odpowiedzi na widoczne pytania nie oznaczają automatycznej decyzji o podaniu", () => {
  const algorithm = makeFixture();
  const result = evaluateAlgorithm(algorithm, { parent: "no", independent: "yes" });
  assert.equal(result.outcome, "medical_review");
  assert.notEqual(result.outcome, "proceed");
});

test("każdy pacjent z przypisanym algorytmem wskazuje istniejący algorytm", () => {
  const algorithmIds = new Set(qualificationAlgorithms.map((algorithm) => algorithm.id));
  const linkedPatients = patients.filter((patient) => patient.qualificationAlgorithmId);
  assert.ok(linkedPatients.length > 0);
  for (const patient of linkedPatients) {
    assert.ok(
      algorithmIds.has(patient.qualificationAlgorithmId),
      patient.id + ": brak algorytmu " + patient.qualificationAlgorithmId,
    );
    assert.ok(patient.expectedOutcome, patient.id + ": brak docelowej decyzji scenariusza");
  }
});

test("routing przypadków wskazuje właściwe rodziny algorytmów", () => {
  const byId = new Map(patients.map((patient) => [patient.id, patient]));
  const expected = {
    "patient-010": "pneumococci-adults",
    "patient-017": "tick-borne-encephalitis",
    "patient-020": "gardasil-9",
    "patient-021": "shingrix",
    "patient-022": "priorix-mmr",
    "patient-025": "arexvy",
    "patient-032": "pneumococci-adults",
    "patient-033": "tick-borne-encephalitis",
    "patient-034": "tick-borne-encephalitis",
    "patient-035": "tick-borne-encephalitis",
    "patient-036": "gardasil-9",
    "patient-037": "cervarix",
    "patient-038": "gardasil-9",
    "patient-039": "cervarix",
    "patient-001": "influenza-adults",
    "patient-002": "influenza-adults",
    "patient-004": "influenza-adults",
    "patient-005": "influenza-adults",
    "patient-007": "influenza-adults",
    "patient-009": "influenza-adults",
    "patient-012": "influenza-adults",
    "patient-013": "influenza-adults",
    "patient-014": "influenza-adults",
    "patient-015": "influenza-adults",
    "patient-016": "influenza-adults",
    "patient-003": "covid19-adults",
    "patient-006": "covid19-adults",
    "patient-008": "covid19-adults",
    "patient-011": "covid19-adults",
  };
  for (const [patientId, algorithmId] of Object.entries(expected)) {
    assert.equal(byId.get(patientId)?.qualificationAlgorithmId, algorithmId, patientId);
  }
});

test("decyzja docelowa wynika z przypadku, a nie z losowego zdarzenia operacyjnego", () => {
  assert.equal(getCaseDecisionChoice("proceed"), "proceed");
  assert.equal(getCaseDecisionChoice("consult"), "consult");
  assert.equal(getCaseDecisionChoice("out_of_scope"), "redirect");
  assert.equal(getCaseDecisionChoice("defer"), "hold");
  assert.equal(getCaseDecisionChoice("need_more_information"), "hold");
});

test("przypadki z algorytmem mają jawne i spójne decyzje docelowe", () => {
  const byId = new Map(patients.map((patient) => [patient.id, patient]));
  const expected = {
    "patient-017": "need_more_information",
    "patient-020": "need_more_information",
    "patient-021": "proceed",
    "patient-022": "defer",
    "patient-025": "proceed",
    "patient-033": "need_more_information",
    "patient-034": "need_more_information",
    "patient-035": "consult",
    "patient-036": "consult",
    "patient-037": "proceed",
    "patient-038": "need_more_information",
    "patient-039": "defer",
  };
  for (const [patientId, outcome] of Object.entries(expected)) {
    assert.equal(byId.get(patientId)?.expectedOutcome, outcome, patientId);
  }
  assert.equal(new Set(patients.map((patient) => patient.id)).size, patients.length, "ID pacjentów muszą być unikalne");
});



test("HPV rozróżnia wiek apteczny, schemat 2- i 3-dawkowy oraz kontynuację produktu", () => {
  for (const algorithmId of ["gardasil-9", "cervarix"]) {
    const algorithm = qualificationAlgorithms.find((item) => item.id === algorithmId);
    assert.ok(algorithm);
    const base = () => {
      const answers = Object.fromEntries(algorithm.questions.map((question) => [question.id, "no"]));
      answers["hpv-adult-18-plus"] = "yes";
      answers["hpv-age-eligible"] = "yes";
      answers["hpv-first-dose-age-under15"] = "yes";
      answers["hpv-previous-doses"] = "no";
      return answers;
    };

    let answers = base();
    let result = evaluateAlgorithm(algorithm, answers);
    assert.equal(result.outcome, "proceed_to_full_assessment");
    assert.ok(result.matchedRuleIds.includes(algorithmId === "gardasil-9" ? "gardasil9-two-dose-schedule" : "cervarix-two-dose-schedule"));

    answers["hpv-first-dose-age-under15"] = "no";
    result = evaluateAlgorithm(algorithm, answers);
    assert.equal(result.outcome, "proceed_to_full_assessment");
    assert.ok(result.matchedRuleIds.includes(algorithmId === "gardasil-9" ? "gardasil9-three-dose-schedule" : "cervarix-three-dose-schedule"));

    answers["hpv-previous-doses"] = "yes";
    answers["hpv-dose-records"] = "yes";
    answers["hpv-same-product"] = "yes";
    result = evaluateAlgorithm(algorithm, answers);
    assert.equal(result.outcome, "proceed_to_full_assessment");
    assert.ok(result.matchedRuleIds.includes("hpv-continue-same-product"));

    answers["hpv-existing-infection"] = "yes";
    result = evaluateAlgorithm(algorithm, answers);
    assert.ok(result.matchedRuleIds.includes("hpv-existing-infection"));

    answers["hpv-syncope"] = "yes";
    result = evaluateAlgorithm(algorithm, answers);
    assert.ok(result.matchedRuleIds.includes("hpv-syncope"));

    answers["hpv-adult-18-plus"] = "no";
    result = evaluateAlgorithm(algorithm, answers);
    assert.equal(result.outcome, "medical_review");
    assert.ok(result.matchedRuleIds.includes("hpv-under-18-pharmacy"));
  }
});

test("algorytm grypy obejmuje kluczowe ścieżki przesiewowe dorosłych", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "influenza-adults");
  assert.ok(algorithm, "brak algorytmu grypy");
  const questionIds = new Set(algorithm.questions.map((question) => question.id));
  for (const id of [
    "adult-18-plus-flu",
    "flu-current-season-dose",
    "age-60-plus-flu",
    "pregnancy-flu",
    "egg-allergy-flu",
    "gbs-after-flu-vaccine",
    "immunosuppression-flu",
    "flu-product-confirmed",
  ]) {
    assert.ok(questionIds.has(id), "brak pytania " + id);
  }
  const ruleIds = new Set(algorithm.rules.map((rule) => rule.id));
  for (const id of [
    "flu-under-18",
    "flu-already-vaccinated-this-season",
    "flu-gbs-within-six-weeks",
    "flu-immunosuppression",
    "flu-product-not-confirmed",
  ]) {
    assert.ok(ruleIds.has(id), "brak reguły " + id);
  }
});

test("alergia na białko jaja nie jest automatycznie regułą blokującą w algorytmie grypy", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "influenza-adults");
  assert.ok(algorithm);
  assert.equal(
    algorithm.rules.some((rule) =>
      rule.outcome === "do_not_vaccinate"
      && rule.when.some((condition) => condition.questionId === "egg-allergy-flu"),
    ),
    false,
  );
});


test("algorytm COVID-19 odzwierciedla program szczepień 2026/2027", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "covid19-adults");
  assert.ok(algorithm, "brak algorytmu COVID-19");
  assert.match(algorithm.product, /Spikevax XFG/);
  const questionIds = new Set(algorithm.questions.map((question) => question.id));
  for (const id of [
    "covid-adult-18-plus",
    "covid-current-season-dose",
    "covid-severe-immunodeficiency",
    "covid-risk-group",
    "covid-pregnancy",
    "covid-myocarditis-history",
    "covid-recent-infection",
    "covid-product-confirmed",
  ]) {
    assert.ok(questionIds.has(id), "brak pytania " + id);
  }
  const ruleIds = new Set(algorithm.rules.map((rule) => rule.id));
  for (const id of [
    "covid-under-18",
    "covid-already-vaccinated-this-season",
    "covid-severe-immunodeficiency-review",
    "covid-myocarditis-after-dose",
    "covid-product-not-confirmed",
  ]) {
    assert.ok(ruleIds.has(id), "brak reguły " + id);
  }
});

test("immunosupresja i ciąża nie są automatycznymi przeciwwskazaniami w algorytmie COVID-19", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "covid19-adults");
  assert.ok(algorithm);
  assert.equal(
    algorithm.rules.some((rule) =>
      rule.outcome === "do_not_vaccinate"
      && rule.when.some((condition) =>
        ["covid-severe-immunodeficiency", "covid-pregnancy", "covid-risk-group"].includes(condition.questionId),
      ),
    ),
    false,
  );
});


test("algorytmy jawnie deklarują ścieżkę, typ szczepionki i produkt", () => {
  for (const algorithm of qualificationAlgorithms) {
    assert.ok(["routine", "post_exposure"].includes(algorithm.pathway), algorithm.id);
    assert.ok(["inactivated", "mrna", "live_attenuated", "recombinant", "conjugate", "polysaccharide", "mixed"].includes(algorithm.vaccineType), algorithm.id);
    assert.ok(algorithm.productId?.trim(), algorithm.id + ": brak productId");
    assert.ok(algorithm.sources.length > 0, algorithm.id + ": brak źródeł");
    for (const source of algorithm.sources) assert.match(source.url, /^https:\/\//, algorithm.id + ": nieprawidłowy URL źródła");
  }
});

test("rejestry rutynowy i poekspozycyjny są rozdzielone", () => {
  assert.ok(routineQualificationAlgorithms.length > 0);
  assert.ok(routineQualificationAlgorithms.every((item) => item.pathway === "routine"));
  assert.ok(postExposureQualificationAlgorithms.every((item) => item.pathway === "post_exposure"));
  assert.equal(qualificationAlgorithms.length, routineQualificationAlgorithms.length + postExposureQualificationAlgorithms.length);
});

test("każda reguła ma uzasadnienie źródłowe i wskazuje istniejące pytania", () => {
  for (const algorithm of qualificationAlgorithms) {
    const ids = new Set(algorithm.questions.map((question) => question.id));
    for (const rule of algorithm.rules) {
      assert.ok(rule.source?.trim(), algorithm.id + "/" + rule.id + ": brak źródła");
      assert.ok(rule.explanation?.trim(), algorithm.id + "/" + rule.id + ": brak uzasadnienia");
      for (const condition of rule.when) assert.ok(ids.has(condition.questionId), algorithm.id + "/" + rule.id);
    }
  }
});

test("HPV i RSV zachowują odrębne algorytmy produktowe", () => {
  for (const [a, b] of [["gardasil-9", "cervarix"], ["abrysvo", "arexvy"]]) {
    const first = qualificationAlgorithms.find((item) => item.id === a);
    const second = qualificationAlgorithms.find((item) => item.id === b);
    assert.ok(first && second);
    assert.notEqual(first.productId, second.productId);
  }
});

test("MMR korzysta ze wspólnej warstwy bezpieczeństwa szczepionek żywych", () => {
  const mmr = qualificationAlgorithms.find((item) => item.id === "priorix-mmr");
  assert.ok(mmr);
  const questions = new Set(mmr.questions.map((item) => item.id));
  for (const id of ["adult-18-plus-mmr", "pregnancy", "severe-immunodeficiency", "blood-products", "recent-live-vaccine", "neomycin", "egg-allergy", "mmr-complete-series"]) assert.ok(questions.has(id), id);
  const rules = new Set(mmr.rules.map((item) => item.id));
  for (const id of ["live-vaccine-pregnancy", "live-vaccine-severe-immunodeficiency", "live-vaccine-blood-products", "mmr-under-18", "priorix-pregnancy", "pregnancy-plans", "priorix-complete-series", "priorix-incomplete-or-no-series", "priorix-neomycin-allergy", "priorix-egg-allergy-review", "priorix-recent-live-vaccine", "priorix-bleeding-risk"]) assert.ok(rules.has(id), id);
});


test("algorytmy krztuśca rozdzielają produkty Tdap i mają odrębny kwestionariusz", () => {
  const adacel = qualificationAlgorithms.find((item) => item.id === "tdap-adacel-adults");
  const boostrix = qualificationAlgorithms.find((item) => item.id === "tdap-boostrix-adults");
  assert.ok(adacel && boostrix);
  assert.equal(adacel.productId, "adacel");
  assert.equal(boostrix.productId, "boostrix");
  assert.notEqual(adacel.productId, boostrix.productId);
  for (const algorithm of [adacel, boostrix]) {
    const questionIds = new Set(algorithm.questions.map((question) => question.id));
    for (const id of [
      "adult-18-plus-pertussis",
      "pregnancy-pertussis",
      "primary-series-complete-pertussis",
      "last-dose-over-10y-pertussis",
      "contact-infant-pertussis",
      "healthcare-worker-pertussis",
      "encephalopathy-after-pertussis",
      "product-confirmed-pertussis",
    ]) assert.ok(questionIds.has(id), algorithm.id + ": brak pytania " + id);
  }
  assert.ok(adacel.questions.some((question) => question.id === "gbs-after-tetanus-toxoid"));
  assert.ok(adacel.questions.some((question) => question.id === "progressive-neuro-disease-pertussis"));
  assert.ok(!boostrix.questions.some((question) => question.id === "progressive-neuro-disease-pertussis"));
  assert.ok(adacel.questions.some((question) => question.id === "adacel-prior-serious-reaction"));
  assert.ok(adacel.questions.some((question) => question.id === "adacel-latex-sensitivity"));
  assert.ok(!boostrix.questions.some((question) => question.id === "adacel-latex-sensitivity"));
  assert.ok(!boostrix.questions.some((question) => question.id === "gbs-after-tetanus-toxoid"));
  assert.ok(!boostrix.questions.some((question) => question.id === "adacel-prior-serious-reaction"));
  assert.ok(boostrix.questions.some((question) => question.id === "boostrix-prior-pertussis-reaction"));
});

test("algorytm krztuśca kieruje ciężarne do POZ i nie utożsamia ciąży z przeciwwskazaniem", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "tdap-boostrix-adults");
  assert.ok(algorithm);
  const rule = algorithm.rules.find((item) => item.id === "pertussis-pregnancy");
  assert.equal(rule?.outcome, "medical_review");
  assert.match(rule?.explanation ?? "", /POZ/);
  assert.notEqual(rule?.outcome, "do_not_vaccinate");
});

test("krztusiec rozróżnia standardowe okno ciąży, wyjątek przedwczesnego porodu i zbyt wczesny termin", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "tdap-boostrix-adults");
  assert.ok(algorithm);
  const base = Object.fromEntries(algorithm.questions.map((question) => [question.id, "no"]));
  base["adult-18-plus-pertussis"] = "yes";
  base["primary-series-complete-pertussis"] = "yes";
  base["last-dose-over-10y-pertussis"] = "no";
  base["pregnancy-pertussis"] = "yes";
  base["pregnancy-week-27-36-pertussis"] = "yes";
  let result = evaluateAlgorithm(algorithm, base);
  assert.equal(result.outcome, "medical_review");
  assert.ok(result.matchedRuleIds.includes("pertussis-pregnancy"));

  base["pregnancy-week-27-36-pertussis"] = "no";
  base["pregnancy-preterm-exception-pertussis"] = "yes";
  result = evaluateAlgorithm(algorithm, base);
  assert.equal(result.outcome, "medical_review");
  assert.ok(result.matchedRuleIds.includes("pertussis-pregnancy-preterm-exception"));

  base["pregnancy-preterm-exception-pertussis"] = "no";
  result = evaluateAlgorithm(algorithm, base);
  assert.equal(result.outcome, "defer_and_reassess");
  assert.ok(result.matchedRuleIds.includes("pertussis-pregnancy-outside-window"));

  base["pregnancy-preterm-exception-pertussis"] = "unknown";
  result = evaluateAlgorithm(algorithm, base);
  assert.equal(result.outcome, "verify_eligibility");
  assert.ok(result.unansweredRequiredQuestions.includes("pregnancy-preterm-exception-pertussis"));
});

test("algorytm krztuśca rozróżnia booster co 10 lat od nieznanego lub niepełnego cyklu", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "tdap-adacel-adults");
  assert.ok(algorithm);
  const answers = {
    "acute-severe-illness": "no",
    "severe-allergy-to-product": "no",
    "uncertain-allergy-history": "no",
    "adult-18-plus-pertussis": "yes",
    "pregnancy-pertussis": "no",
    "primary-series-complete-pertussis": "yes",
    "last-dose-over-10y-pertussis": "yes",
    "contact-infant-pertussis": "yes",
    "healthcare-worker-pertussis": "no",
    "encephalopathy-after-pertussis": "no",
    "gbs-after-tetanus-toxoid": "no",
    "adacel-prior-serious-reaction": "no",
    "adacel-latex-sensitivity": "no",
    "progressive-neuro-disease-pertussis": "no",
    "bleeding-risk": "no",
    "product-confirmed-pertussis": "yes",
  };
  const result = evaluateAlgorithm(algorithm, answers);
  assert.equal(result.outcome, "proceed_to_full_assessment");
  assert.deepEqual(result.matchedRuleIds, ["pertussis-booster-due"]);

  const unknownHistory = evaluateAlgorithm(algorithm, {
    ...answers,
    "primary-series-complete-pertussis": "unknown",
  });
  assert.equal(unknownHistory.outcome, "verify_eligibility");
  assert.deepEqual(unknownHistory.matchedRuleIds, ["pertussis-primary-unknown"]);
});

test("ChPL Adacel i Boostrix różnicują następstwa encefalopatii oraz przeciwwskazania Boostrix po szczepieniu D/T", () => {
  const adacel = qualificationAlgorithms.find((item) => item.id === "tdap-adacel-adults");
  const boostrix = qualificationAlgorithms.find((item) => item.id === "tdap-boostrix-adults");
  assert.ok(adacel);
  assert.ok(boostrix);

  const adacelEncephalopathy = Object.fromEntries(adacel.questions.map((question) => [question.id, "no"]));
  adacelEncephalopathy["adult-18-plus-pertussis"] = "yes";
  adacelEncephalopathy["encephalopathy-after-pertussis"] = "yes";
  const adacelResult = evaluateAlgorithm(adacel, adacelEncephalopathy);
  assert.equal(adacelResult.outcome, "do_not_vaccinate");
  assert.match(adacel.rules.find((rule) => rule.id === "pertussis-encephalopathy").explanation, /przeciwwskazaniem do Adacel/);

  const boostrixEncephalopathy = Object.fromEntries(boostrix.questions.map((question) => [question.id, "no"]));
  boostrixEncephalopathy["adult-18-plus-pertussis"] = "yes";
  boostrixEncephalopathy["encephalopathy-after-pertussis"] = "yes";
  const boostrixResult = evaluateAlgorithm(boostrix, boostrixEncephalopathy);
  assert.equal(boostrixResult.outcome, "do_not_vaccinate");
  assert.match(boostrix.rules.find((rule) => rule.id === "pertussis-encephalopathy").explanation, /kontynuować cykl szczepień przeciw błonicy i tężcowi/);

  const priorComplication = Object.fromEntries(boostrix.questions.map((question) => [question.id, "no"]));
  priorComplication["adult-18-plus-pertussis"] = "yes";
  priorComplication["boostrix-prior-thrombocytopenia-neuro-complication"] = "yes";
  const complicationResult = evaluateAlgorithm(boostrix, priorComplication);
  assert.equal(complicationResult.outcome, "do_not_vaccinate");
  assert.ok(complicationResult.matchedRuleIds.includes("boostrix-prior-thrombocytopenia-neuro-complication"));

  assert.ok(!adacel.questions.some((question) => question.id === "boostrix-prior-thrombocytopenia-neuro-complication"));

  const boostrixReaction = Object.fromEntries(boostrix.questions.map((question) => [question.id, "no"]));
  boostrixReaction["adult-18-plus-pertussis"] = "yes";
  boostrixReaction["boostrix-prior-pertussis-reaction"] = "yes";
  const boostrixReactionResult = evaluateAlgorithm(boostrix, boostrixReaction);
  assert.equal(boostrixReactionResult.outcome, "medical_review");
  assert.ok(boostrixReactionResult.matchedRuleIds.includes("boostrix-prior-pertussis-reaction"));

  const adacelGbs = Object.fromEntries(adacel.questions.map((question) => [question.id, "no"]));
  adacelGbs["adult-18-plus-pertussis"] = "yes";
  adacelGbs["gbs-after-tetanus-toxoid"] = "yes";
  const adacelGbsResult = evaluateAlgorithm(adacel, adacelGbs);
  assert.equal(adacelGbsResult.outcome, "medical_review");
  assert.ok(adacelGbsResult.matchedRuleIds.includes("adacel-gbs-after-tetanus"));

  const adacelReaction = Object.fromEntries(adacel.questions.map((question) => [question.id, "no"]));
  adacelReaction["adult-18-plus-pertussis"] = "yes";
  adacelReaction["adacel-prior-serious-reaction"] = "yes";
  const adacelReactionResult = evaluateAlgorithm(adacel, adacelReaction);
  assert.equal(adacelReactionResult.outcome, "medical_review");
  assert.ok(adacelReactionResult.matchedRuleIds.includes("adacel-prior-serious-reaction"));

  const adacelProgressive = Object.fromEntries(adacel.questions.map((question) => [question.id, "no"]));
  adacelProgressive["adult-18-plus-pertussis"] = "yes";
  adacelProgressive["progressive-neuro-disease-pertussis"] = "yes";
  const adacelProgressiveResult = evaluateAlgorithm(adacel, adacelProgressive);
  assert.equal(adacelProgressiveResult.outcome, "medical_review");
  assert.ok(adacelProgressiveResult.matchedRuleIds.includes("adacel-progressive-neurological"));
  assert.ok(!boostrix.rules.some((rule) => rule.id === "adacel-progressive-neurological"));

  const adacelLatex = Object.fromEntries(adacel.questions.map((question) => [question.id, "no"]));
  adacelLatex["adult-18-plus-pertussis"] = "yes";
  adacelLatex["adacel-latex-sensitivity"] = "yes";
  const adacelLatexResult = evaluateAlgorithm(adacel, adacelLatex);
  assert.equal(adacelLatexResult.outcome, "medical_review");
  assert.ok(adacelLatexResult.matchedRuleIds.includes("adacel-latex-sensitivity"));

  const adacelBleeding = adacel.rules.find((rule) => rule.id === "pertussis-bleeding-risk");
  const boostrixBleeding = boostrix.rules.find((rule) => rule.id === "pertussis-bleeding-risk");
  assert.match(adacelBleeding?.explanation ?? "", /głębokiego podania podskórnego/);
  assert.match(boostrixBleeding?.explanation ?? "", /co najmniej 2 minuty/);
  assert.match(boostrixBleeding?.explanation ?? "", /donaczyniowo/);
});

test("przypadki krztuśca są przypisane do właściwych algorytmów i kwestionariusza", () => {
  const byId = new Map(patients.map((patient) => [patient.id, patient]));
  const expected = {
    "patient-040": ["tdap-adacel-adults", "proceed"],
    "patient-041": ["tdap-boostrix-adults", "consult"],
    "patient-042": ["tdap-boostrix-adults", "need_more_information"],
    "patient-043": ["tdap-adacel-adults", "consult"],
  };
  for (const [id, [algorithmId, outcome]] of Object.entries(expected)) {
    const patient = byId.get(id);
    assert.ok(patient, "brak przypadku " + id);
    assert.equal(patient.qualificationAlgorithmId, algorithmId);
    assert.equal(patient.expectedOutcome, outcome);
    assert.equal(patient.questionnaireId, "pertussis");
    assert.match(patient.questionnaireTitle, /krztusiec/i);
  }
});


test("profilaktyka tężca po zranieniu jest zarejestrowana wyłącznie w ścieżce poekspozycyjnej", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "tetanus-post-exposure-adults");
  assert.ok(algorithm);
  assert.equal(algorithm.pathway, "post_exposure");
  assert.equal(postExposureQualificationAlgorithms.length, 1);
  assert.ok(postExposureQualificationAlgorithms.includes(algorithm));
  assert.ok(!routineQualificationAlgorithms.some((item) => item.id === algorithm.id));
});

test("PEP tężca rozróżnia ryzyko rany i historię szczepień według PSO 2027", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "tetanus-post-exposure-adults");
  assert.ok(algorithm);
  const ids = new Set(algorithm.questions.map((question) => question.id));
  for (const id of [
    "adult-patient", "skin-break", "tetanus-symptoms", "wound-emergency",
    "high-risk-wound", "wound-over-24h", "adult-obesity",
    "severe-immunodeficiency", "primary-series-complete",
    "last-dose-over-10y", "last-dose-5-10y", "last-dose-under-5y",
  ]) assert.ok(ids.has(id), "brak pytania " + id);

  const ruleIds = new Set(algorithm.rules.map((rule) => rule.id));
  for (const id of [
    "incomplete-series-high-risk", "incomplete-series-low-risk",
    "complete-over-10-high-risk", "complete-over-10-low-risk",
    "complete-5-10-high-risk", "complete-5-10-low-risk",
    "complete-under-5-high-risk", "complete-under-5-low-risk",
    "suspected-tetanus-emergency",
  ]) assert.ok(ruleIds.has(id), "brak reguły " + id);
});

test("niepełne szczepienie i rana wysokiego ryzyka wskazują szczepionkę oraz LIT", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "tetanus-post-exposure-adults");
  assert.ok(algorithm);
  const result = evaluateAlgorithm(algorithm, {
    "adult-patient": "yes",
    "skin-break": "yes",
    "tetanus-symptoms": "no",
    "wound-emergency": "no",
    "high-risk-wound": "yes",
    "wound-over-24h": "yes",
    "adult-obesity": "no",
    "severe-immunodeficiency": "no",
    "primary-series-complete": "no",
  });
  assert.equal(result.outcome, "medical_review");
  assert.ok(result.matchedRuleIds.includes("incomplete-series-high-risk"));
  assert.ok(result.matchedRuleIds.includes("lit-dose-500-delayed"));
  assert.match(result.explanation, /LIT 250\/500/);
  assert.match(result.explanation, /0, 1, 6/);
});

test("pełne szczepienie i ostatnia dawka poniżej 5 lat nie oznaczają automatycznej dawki", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "tetanus-post-exposure-adults");
  assert.ok(algorithm);
  const result = evaluateAlgorithm(algorithm, {
    "adult-patient": "yes",
    "skin-break": "yes",
    "tetanus-symptoms": "no",
    "wound-emergency": "no",
    "high-risk-wound": "no",
    "wound-over-24h": "no",
    "adult-obesity": "no",
    "severe-immunodeficiency": "no",
    "primary-series-complete": "yes",
    "last-dose-over-10y": "no",
    "last-dose-5-10y": "no",
    "last-dose-under-5y": "yes",
  });
  assert.equal(result.outcome, "medical_review");
  assert.deepEqual(result.matchedRuleIds, ["complete-under-5-low-risk"]);
  assert.match(result.explanation, /nie wskazuje swoistej immunoprofilaktyki/);
});

test("objawy szczękościsku po zranieniu uruchamiają pilne skierowanie", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "tetanus-post-exposure-adults");
  assert.ok(algorithm);
  const result = evaluateAlgorithm(algorithm, {
    "adult-patient": "yes",
    "skin-break": "yes",
    "tetanus-symptoms": "yes",
  });
  assert.equal(result.outcome, "medical_review");
  assert.deepEqual(result.matchedRuleIds, ["suspected-tetanus-emergency"]);
  assert.match(result.explanation, /112 lub 999/);
});

test("przypadki PEP tężca używają odrębnego kwestionariusza i algorytmu", () => {
  const byId = new Map(patients.map((patient) => [patient.id, patient]));
  const expected = {
    "patient-044": "consult",
    "patient-045": "consult",
    "patient-046": "out_of_scope",
    "patient-047": "consult",
    "patient-048": "consult",
    "patient-049": "out_of_scope",
  };
  for (const [id, outcome] of Object.entries(expected)) {
    const patient = byId.get(id);
    assert.ok(patient, "brak przypadku " + id);
    assert.equal(patient.qualificationAlgorithmId, "tetanus-post-exposure-adults");
    assert.equal(patient.questionnaireId, "tetanus-post-exposure");
    assert.match(patient.questionnaireTitle, /poekspozycyjny/i);
    assert.equal(patient.expectedOutcome, outcome);
  }
});


test("pneumokoki mają osiem przypadków z odpowiedziami pacjenta do rozmowy", () => {
  const cases = patients.filter((patient) => patient.qualificationAlgorithmId === "pneumococci-adults");
  assert.equal(cases.length, 8);
  const algorithm = qualificationAlgorithms.find((item) => item.id === "pneumococci-adults");
  assert.ok(algorithm);

  for (const patient of cases) {
    assert.ok(patient.patientResponses, patient.id + ": brak odpowiedzi pacjenta");
    const answers = Object.fromEntries(
      Object.entries(patient.patientResponses).map(([id, response]) => [id, response.answer]),
    );
    const visible = getVisibleAlgorithmQuestions(algorithm, answers);
    for (const question of visible) {
      const response = patient.patientResponses[question.id];
      assert.ok(response, patient.id + ": brak odpowiedzi dla " + question.id);
      assert.ok(response.response.trim(), patient.id + ": pusta wypowiedź dla " + question.id);
      assert.ok(["yes", "no", "unknown"].includes(response.answer), patient.id + ": nieprawidłowa odpowiedź " + question.id);
    }
  }
});

test("scenariusze pneumokokowe ćwiczą różne ścieżki decyzji algorytmu", () => {
  const byId = new Map(patients.map((patient) => [patient.id, patient]));
  const expected = {
    "patient-010": "verify_eligibility",
    "patient-032": "verify_eligibility",
    "patient-050": "proceed_to_full_assessment",
    "patient-051": "proceed_to_full_assessment",
    "patient-052": "proceed_to_full_assessment",
    "patient-053": "defer_and_reassess",
    "patient-054": "verify_eligibility",
    "patient-055": "medical_review",
  };
  const algorithm = qualificationAlgorithms.find((item) => item.id === "pneumococci-adults");
  assert.ok(algorithm);

  for (const [patientId, outcome] of Object.entries(expected)) {
    const patient = byId.get(patientId);
    assert.ok(patient, "brak przypadku " + patientId);
    const answers = Object.fromEntries(
      Object.entries(patient.patientResponses ?? {}).map(([id, response]) => [id, response.answer]),
    );
    assert.equal(evaluateAlgorithm(algorithm, answers).outcome, outcome, patientId);
  }
});


test("grypa i COVID-19 korzystają z dialogu pacjenta z odpowiedziami przypisanymi do pytań algorytmu", () => {
  for (const algorithmId of ["influenza-adults", "covid19-adults"]) {
    const algorithm = qualificationAlgorithms.find((item) => item.id === algorithmId);
    assert.ok(algorithm, "brak algorytmu " + algorithmId);
    const cases = patients.filter((patient) => patient.qualificationAlgorithmId === algorithmId);
    assert.ok(cases.length > 0);
    for (const patient of cases) {
      assert.ok(patient.patientResponses, patient.id + ": brak odpowiedzi dialogowych");
      const responseIds = new Set(Object.keys(patient.patientResponses));
      for (const question of algorithm.questions) {
        assert.ok(responseIds.has(question.id), patient.id + ": brak odpowiedzi dla " + question.id);
        const response = patient.patientResponses[question.id];
        assert.ok(response.response.trim(), patient.id + ": pusta wypowiedź " + question.id);
        assert.ok(["yes", "no", "unknown"].includes(response.answer), patient.id + ": błędna odpowiedź " + question.id);
      }
    }
  }
});

test("wiek pacjenta jest mapowany bezpośrednio, a brak informacji klinicznej pozostaje unknown", () => {
  const fluCases = patients.filter((patient) => patient.qualificationAlgorithmId === "influenza-adults");
  const covidCases = patients.filter((patient) => patient.qualificationAlgorithmId === "covid19-adults");
  const minor = covidCases.find((patient) => patient.age < 18);
  const adult = fluCases.find((patient) => patient.age >= 18);
  assert.equal(minor?.patientResponses?.["covid-adult-18-plus"].answer, "no");
  assert.equal(adult?.patientResponses?.["adult-18-plus-flu"].answer, "yes");
  assert.equal(adult?.patientResponses?.["flu-product-confirmed"].answer, "unknown");
});


test("Gardasil 9 i Cervarix korzystają z dialogu pacjenta dla wszystkich widocznych pytań", () => {
  for (const algorithmId of ["gardasil-9", "cervarix"]) {
    const algorithm = qualificationAlgorithms.find((item) => item.id === algorithmId);
    assert.ok(algorithm, "brak algorytmu " + algorithmId);
    const cases = patients.filter((patient) => patient.qualificationAlgorithmId === algorithmId);
    assert.ok(cases.length > 0);
    for (const patient of cases) {
      assert.ok(patient.patientResponses, patient.id + ": brak odpowiedzi pacjenta");
      const answers = Object.fromEntries(Object.entries(patient.patientResponses).map(([id, value]) => [id, value.answer]));
      const visible = getVisibleAlgorithmQuestions(algorithm, answers);
      for (const question of visible) {
        const response = patient.patientResponses[question.id];
        assert.ok(response, patient.id + ": brak odpowiedzi dla " + question.id);
        assert.ok(response.response.trim(), patient.id + ": pusta wypowiedź dla " + question.id);
        assert.ok(["yes", "no", "unknown"].includes(response.answer), patient.id + ": nieprawidłowa odpowiedź " + question.id);
      }
    }
  }
});

test("dialog HPV zachowuje rozróżnienie wieku, ciąży i nieznanej dokumentacji", () => {
  const byId = new Map(patients.map((patient) => [patient.id, patient]));
  assert.equal(byId.get("patient-036")?.patientResponses?.["hpv-age-eligible"].answer, "yes");
  assert.equal(byId.get("patient-036")?.patientResponses?.["hpv-first-dose-age-under15"].answer, "yes");
  assert.equal(byId.get("patient-039")?.patientResponses?.["hpv-pregnancy"].answer, "yes");
  assert.equal(byId.get("patient-020")?.patientResponses?.["hpv-previous-doses"].answer, "no");
  assert.equal(byId.get("patient-038")?.patientResponses?.["hpv-pregnancy"].answer, "unknown");
  assert.equal(byId.get("patient-038")?.patientResponses?.["hpv-existing-infection"].answer, "yes");
  assert.equal(byId.get("patient-039")?.patientResponses?.["hpv-pregnancy"].answer, "yes");
  assert.equal(byId.get("patient-039")?.patientResponses?.["hpv-existing-infection"].answer, "unknown");
  assert.equal(byId.get("patient-020")?.patientResponses?.["hpv-funding"].answer, "unknown");
});


test("KZM korzysta z rozmowy pacjenta dla wszystkich widocznych pytań", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "tick-borne-encephalitis");
  assert.ok(algorithm);
  const cases = patients.filter((patient) => patient.qualificationAlgorithmId === "tick-borne-encephalitis");
  assert.equal(cases.length, 4);
  for (const patient of cases) {
    assert.ok(patient.patientResponses, patient.id + ": brak odpowiedzi pacjenta");
    const answers = Object.fromEntries(Object.entries(patient.patientResponses).map(([id, value]) => [id, value.answer]));
    for (const question of getVisibleAlgorithmQuestions(algorithm, answers)) {
      const response = patient.patientResponses[question.id];
      assert.ok(response, patient.id + ": brak odpowiedzi dla " + question.id);
      assert.ok(response.response.trim(), patient.id + ": pusta wypowiedź dla " + question.id);
      assert.ok(["yes", "no", "unknown"].includes(response.answer));
    }
  }
});


test("KZM rozróżnia ścieżkę apteczną dla dorosłych i przeciwwskazania zależne od preparatu", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "tick-borne-encephalitis");
  assert.ok(algorithm);
  const base = () => {
    const answers = Object.fromEntries(algorithm.questions.map((question) => [question.id, "no"]));
    answers["tbe-adult-18-plus"] = "yes";
    answers["tbe-exposure"] = "yes";
    answers["tbe-product"] = "yes";
    answers["tbe-dose-history"] = "no";
    answers["tbe-near-exposure"] = "no";
    return answers;
  };

  const underage = base();
  underage["tbe-adult-18-plus"] = "no";
  assert.equal(evaluateAlgorithm(algorithm, underage).outcome, "medical_review");

  const fsme = base();
  fsme["tbe-fsme-product"] = "yes";
  fsme["tbe-severe-egg-allergy"] = "yes";
  assert.equal(evaluateAlgorithm(algorithm, fsme).outcome, "do_not_vaccinate");

  const encepur = base();
  encepur["tbe-fsme-product"] = "no";
  encepur["tbe-encepur-egg-allergy"] = "yes";
  assert.equal(evaluateAlgorithm(algorithm, encepur).outcome, "medical_review");

  const encepurConfirmedEggAllergy = base();
  encepurConfirmedEggAllergy["tbe-fsme-product"] = "no";
  encepurConfirmedEggAllergy["tbe-encepur-egg-allergy"] = "yes";
  encepurConfirmedEggAllergy["tbe-encepur-confirmed-egg-allergy"] = "yes";
  assert.equal(evaluateAlgorithm(algorithm, encepurConfirmedEggAllergy).outcome, "do_not_vaccinate");

  const encepurUnconfirmedEggAllergy = base();
  encepurUnconfirmedEggAllergy["tbe-fsme-product"] = "no";
  encepurUnconfirmedEggAllergy["tbe-encepur-egg-allergy"] = "yes";
  encepurUnconfirmedEggAllergy["tbe-encepur-confirmed-egg-allergy"] = "no";
  assert.equal(evaluateAlgorithm(algorithm, encepurUnconfirmedEggAllergy).outcome, "medical_review");

  const mildEggAllergyFsme = base();
  mildEggAllergyFsme["tbe-fsme-product"] = "yes";
  mildEggAllergyFsme["tbe-fsme-egg-allergy"] = "yes";
  mildEggAllergyFsme["tbe-severe-egg-allergy"] = "no";
  assert.equal(evaluateAlgorithm(algorithm, mildEggAllergyFsme).outcome, "medical_review");

  const encepurRecentRecovery = base();
  encepurRecentRecovery["tbe-fsme-product"] = "no";
  encepurRecentRecovery["tbe-acute-illness"] = "no";
  encepurRecentRecovery["tbe-encepur-recent-recovery"] = "yes";
  assert.equal(evaluateAlgorithm(algorithm, encepurRecentRecovery).outcome, "defer_and_reassess");

  const encepurRecoveredOver14Days = base();
  encepurRecoveredOver14Days["tbe-fsme-product"] = "no";
  encepurRecoveredOver14Days["tbe-acute-illness"] = "no";
  encepurRecoveredOver14Days["tbe-encepur-recent-recovery"] = "no";
  assert.notEqual(evaluateAlgorithm(algorithm, encepurRecoveredOver14Days).matchedRuleIds.includes("tbe-encepur-recent-recovery"), true);

  const firstDoseFsme = base();
  firstDoseFsme["tbe-fsme-product"] = "yes";
  assert.equal(evaluateAlgorithm(algorithm, firstDoseFsme).outcome, "proceed_to_full_assessment");

  const imminentExposure = base();
  imminentExposure["tbe-fsme-product"] = "yes";
  imminentExposure["tbe-near-exposure"] = "yes";
  assert.equal(evaluateAlgorithm(algorithm, imminentExposure).outcome, "verify_eligibility");
});

test("KZM rozróżnia nieznaną historię dawek, potwierdzony brak szczepień i ciężką alergię na białko jaja", () => {
  const byId = new Map(patients.map((patient) => [patient.id, patient]));
  assert.equal(byId.get("patient-017")?.patientResponses?.["tbe-dose-history"].answer, "unknown");
  assert.equal(byId.get("patient-033")?.patientResponses?.["tbe-dose-history"].answer, "no");
  assert.equal(byId.get("patient-034")?.patientResponses?.["tbe-dose-records"].answer, "no");
  assert.equal(byId.get("patient-035")?.patientResponses?.["tbe-severe-egg-allergy"].answer, "yes");
  assert.equal(byId.get("patient-035")?.patientResponses?.["tbe-near-exposure"].answer, "unknown");
});


test("krztusiec wykorzystuje dialog pacjenta dla obu preparatów Tdap i wszystkich scenariuszy", () => {
  for (const algorithmId of ["tdap-adacel-adults", "tdap-boostrix-adults", "priorix-mmr"]) {
    const algorithm = qualificationAlgorithms.find((item) => item.id === algorithmId);
    assert.ok(algorithm, "brak algorytmu " + algorithmId);
    const cases = patients.filter((patient) => patient.qualificationAlgorithmId === algorithmId);
    assert.ok(cases.length > 0);
    for (const patient of cases) {
      assert.ok(patient.patientResponses, patient.id + ": brak odpowiedzi pacjenta");
      const answers = Object.fromEntries(Object.entries(patient.patientResponses).map(([id, response]) => [id, response.answer]));
      for (const question of getVisibleAlgorithmQuestions(algorithm, answers)) {
        const response = patient.patientResponses[question.id];
        assert.ok(response, patient.id + ": brak odpowiedzi dla " + question.id);
        assert.ok(response.response.trim(), patient.id + ": pusta wypowiedź dla " + question.id);
        assert.ok(["yes", "no", "unknown"].includes(response.answer));
      }
    }
  }
});

test("dialog krztuścowy rozróżnia ciążę, nieznany cykl i przeciwwskazanie neurologiczne", () => {
  const byId = new Map(patients.map((patient) => [patient.id, patient]));
  assert.equal(byId.get("patient-040")?.patientResponses?.["primary-series-complete-pertussis"].answer, "yes");
  assert.equal(byId.get("patient-041")?.patientResponses?.["pregnancy-pertussis"].answer, "yes");
  assert.equal(byId.get("patient-042")?.patientResponses?.["primary-series-complete-pertussis"].answer, "unknown");
  assert.equal(byId.get("patient-043")?.patientResponses?.["encephalopathy-after-pertussis"].answer, "yes");
  assert.equal(byId.get("patient-040")?.patientResponses?.["product-confirmed-pertussis"].answer, "yes");
});


test("RSV ma jawne dialogi pacjentów dla Abrysvo i Arexvy", () => {
  for (const algorithmId of ["abrysvo", "arexvy"]) {
    const algorithm = qualificationAlgorithms.find((item) => item.id === algorithmId);
    assert.ok(algorithm, "brak algorytmu " + algorithmId);
    const cases = patients.filter((patient) => patient.qualificationAlgorithmId === algorithmId);
    assert.ok(cases.length > 0, "brak pacjentów dla " + algorithmId);
    for (const patient of cases) {
      assert.ok(patient.patientResponses, patient.id + ": brak odpowiedzi pacjenta");
      const answers = Object.fromEntries(Object.entries(patient.patientResponses).map(([id, response]) => [id, response.answer]));
      for (const question of getVisibleAlgorithmQuestions(algorithm, answers)) {
        const response = patient.patientResponses[question.id];
        assert.ok(response, patient.id + ": brak odpowiedzi dla " + question.id);
        assert.ok(response.response.trim(), patient.id + ": pusta wypowiedź dla " + question.id);
        assert.ok(["yes", "no", "unknown"].includes(response.answer));
      }
    }
  }
});

test("dialog RSV rozdziela ciążową ścieżkę Abrysvo od Arexvy", () => {
  const byId = new Map(patients.map((patient) => [patient.id, patient]));
  assert.equal(byId.get("patient-056")?.qualificationAlgorithmId, "abrysvo");
  assert.equal(byId.get("patient-056")?.patientResponses?.pregnant.answer, "yes");
  assert.equal(byId.get("patient-056")?.patientResponses?.["gestational-week"].answer, "yes");
  assert.equal(byId.get("patient-057")?.patientResponses?.pregnant.answer, "no");
  assert.equal(byId.get("patient-025")?.patientResponses?.["age-50-plus"].answer, "yes");
  assert.equal(byId.get("patient-025")?.patientResponses?.["pregnancy-arexvy"].answer, "no");
});


test("pytania zależne są czyszczone rekurencyjnie, ale pytania niezależne pozostają", () => {
  const algorithm = makeFixture();
  assert.deepEqual(getDependentQuestionIds(algorithm, "parent"), ["child", "grandchild"]);
  assert.deepEqual(getDependentQuestionIds(algorithm, "child"), ["grandchild"]);
  assert.deepEqual(getDependentQuestionIds(algorithm, "independent"), []);
});

test("wynik algorytmu jest mapowany na jedną decyzję gracza", () => {
  assert.equal(getAlgorithmDecisionChoice("do_not_vaccinate"), "consult");
  assert.equal(getAlgorithmDecisionChoice("defer_and_reassess"), "hold");
  assert.equal(getAlgorithmDecisionChoice("verify_eligibility"), "hold");
  assert.equal(getAlgorithmDecisionChoice("medical_review"), "consult");
  assert.equal(getAlgorithmDecisionChoice("proceed_to_full_assessment"), "proceed");
});

test("scenariusze z dialogiem mają zgodny cel edukacyjny i wynik algorytmu", () => {
  const mismatches = [];
  for (const patient of patients) {
    if (!patient.qualificationAlgorithmId || !patient.patientResponses) continue;
    const algorithm = qualificationAlgorithms.find((item) => item.id === patient.qualificationAlgorithmId);
    if (!algorithm) {
      mismatches.push({ patient: patient.id, issue: "missing algorithm" });
      continue;
    }
    const answers = Object.fromEntries(
      Object.entries(patient.patientResponses).map(([id, response]) => [id, response.answer]),
    );
    const evaluation = evaluateAlgorithm(algorithm, answers);
    const algorithmChoice = getAlgorithmDecisionChoice(evaluation.outcome);
    const caseChoice = getCaseDecisionChoice(patient.expectedOutcome);
    if (!isAlgorithmOutcomeCompatibleWithCase(evaluation.outcome, patient.expectedOutcome)) {
      mismatches.push({
        patient: patient.id,
        algorithm: algorithm.id,
        algorithmOutcome: evaluation.outcome,
        algorithmChoice,
        caseOutcome: patient.expectedOutcome,
        caseChoice,
        matchedRules: evaluation.matchedRuleIds,
        unanswered: evaluation.unansweredRequiredQuestions,
      });
    }
  }
  assert.deepEqual(mismatches, [], "Niespójne scenariusze: " + JSON.stringify(mismatches));
});


test("Shingrix, MMR i PEP tężca korzystają z dialogu dla wszystkich widocznych pytań", () => {
  for (const algorithmId of ["shingrix", "priorix-mmr", "tetanus-post-exposure-adults"]) {
    const algorithm = qualificationAlgorithms.find((item) => item.id === algorithmId);
    assert.ok(algorithm, "brak algorytmu " + algorithmId);
    const cases = patients.filter((patient) => patient.qualificationAlgorithmId === algorithmId);
    assert.ok(cases.length > 0, "brak przypadków dla " + algorithmId);
    for (const patient of cases) {
      assert.ok(patient.patientResponses, patient.id + ": brak odpowiedzi pacjenta");
      const answers = Object.fromEntries(Object.entries(patient.patientResponses).map(([id, response]) => [id, response.answer]));
      for (const question of getVisibleAlgorithmQuestions(algorithm, answers)) {
        const response = patient.patientResponses[question.id];
        assert.ok(response, patient.id + ": brak odpowiedzi dla " + question.id);
        assert.ok(response.response.trim(), patient.id + ": pusta wypowiedź dla " + question.id);
        assert.ok(["yes", "no", "unknown"].includes(response.answer));
      }
    }
  }
});

test("dialog Shingrix, MMR i PEP zachowuje krytyczne rozróżnienia kliniczne", () => {
  const byId = new Map(patients.map((patient) => [patient.id, patient]));
  assert.equal(byId.get("patient-021")?.patientResponses?.["age-50-plus"].answer, "yes");
  assert.equal(byId.get("patient-021")?.patientResponses?.["past-zoster"].answer, "yes");
  assert.equal(byId.get("patient-021")?.patientResponses?.["active-zoster"].answer, "no");
  assert.equal(byId.get("patient-022")?.patientResponses?.["mmr-complete-series"].answer, "unknown");
  assert.equal(byId.get("patient-022")?.patientResponses?.pregnancy.answer, "no");
  assert.equal(byId.get("patient-022")?.patientResponses?.["pregnancy-plans"].answer, "yes");
  assert.equal(byId.get("patient-044")?.patientResponses?.["high-risk-wound"].answer, "yes");
  assert.equal(byId.get("patient-044")?.patientResponses?.["primary-series-complete"].answer, "unknown");
  assert.equal(byId.get("patient-046")?.patientResponses?.["last-dose-under-5y"].answer, "yes");
  assert.equal(byId.get("patient-049")?.patientResponses?.["tetanus-symptoms"].answer, "yes");
});


test("każdy przypadek przypisany do algorytmu ma przygotowane odpowiedzi pacjenta", () => {
  const algorithmCases = patients.filter((patient) => patient.qualificationAlgorithmId);
  assert.ok(algorithmCases.length > 0);
  for (const patient of algorithmCases) {
    assert.ok(patient.patientResponses, patient.id + ": przypadek algorytmiczny nie ma dialogu pacjenta");
  }
});


test("odpowiedzi w wywiadzie mają kontekstowe etykiety zamiast TAK/NIE/NIE WIEM", () => {
  const cases = [
    { id: "pregnant", text: "Czy jest Pani w ciąży?", expected: "jestem w ciąży" },
    { id: "pregnancy-plans", text: "Czy planuje Pani ciążę?", expected: "planuję ciążę" },
    { id: "previous-dose", text: "Czy otrzymał Pan wcześniejszą dawkę?", expected: "byłem/am już szczepiony/a" },
    { id: "pneumo-documentation", text: "Czy ma Pan dokumentację szczepień?", expected: "mam dokumentację" },
    { id: "primary-series-complete", text: "Czy cykl podstawowy jest pełny?", expected: "cykl jest pełny" },
    { id: "tetanus-symptoms", text: "Czy występują objawy tężca?", expected: "mam takie objawy" },
    { id: "high-risk-wound", text: "Czy rana ma cechy wysokiego ryzyka?", expected: "rana ma cechy wysokiego ryzyka" },
    { id: "acute-severe-illness", text: "Czy występuje ostra choroba?", expected: "mam teraz objawy" },
  ];
  for (const question of cases) {
    const options = getInterviewAnswerOptions(question);
    assert.deepEqual(options.map((item) => item.value).sort(), ["no", "unknown", "yes"]);
    assert.ok(options.some((item) => item.label.toLocaleLowerCase("pl").includes(question.expected)), question.id);
    assert.ok(options.every((item) => !["TAK", "NIE", "NIE WIEM"].includes(item.label)));
    assert.ok(options.every((item) => item.hint.trim().length > 0));
  }
});

test("każde pytanie wszystkich algorytmów ma trzy jawne, kontekstowe możliwości interpretacji", () => {
  for (const algorithm of qualificationAlgorithms) {
    for (const question of algorithm.questions) {
      const options = getInterviewAnswerOptions(question);
      assert.equal(options.length, 3, algorithm.id + ": " + question.id);
      assert.equal(new Set(options.map((item) => item.value)).size, 3, algorithm.id + ": " + question.id);
      assert.ok(options.every((item) => item.label.trim() && item.hint.trim()), algorithm.id + ": " + question.id);
      assert.ok(options.every((item) => !["TAK", "NIE", "NIE WIEM"].includes(item.label)), algorithm.id + ": " + question.id);
    }
  }
});


test("pytania z odpowiedzią liczbową lub specyficzną sytuacją nie dostają ogólnej etykiety", () => {
  const cases = [
    { id: "gestational-week", text: "Czy potwierdzono, że pacjentka jest między 24. a 36. tygodniem ciąży?", expected: "między 24. a 36. tygodniem" },
    { id: "abrysvo-age-50-plus", text: "Czy pacjent ma ukończone 50 lat?", expected: "kryterium wieku" },
    { id: "covid-current-season-dose", text: "Czy pacjent otrzymał dawkę w tym sezonie?", expected: "już dawkę w tym sezonie" },
    { id: "flu-recent-infection", text: "Czy pacjent chorował na grypę w tym sezonie?", expected: "chorowałem/am niedawno" },
    { id: "hpv-existing-infection", text: "Czy pacjent ma rozpoznane zakażenie HPV?", expected: "rozpoznane zakażenie hpv" },
    { id: "active-zoster", text: "Czy pacjent ma obecnie aktywny półpasiec?", expected: "obecnie objawy półpaśca" },
    { id: "past-zoster", text: "Czy pacjent przebył półpasiec?", expected: "przebyłem/am półpasiec" },
    { id: "hpv-funding", text: "Czy pacjent ma uprawnienie do finansowania?", expected: "chcę sprawdzić możliwość finansowania" },
    { id: "covid-long-term-care", text: "Czy pacjent mieszka w placówce opieki długoterminowej?", expected: "mieszkam w takiej placówce" },
    { id: "adult-obesity", text: "Czy pacjent ma otyłość?", expected: "mam rozpoznaną otyłość" },
    { id: "blood-products", text: "Czy podano krew lub immunoglobuliny?", expected: "preparat krwi lub immunoglobulinę" },
    { id: "product-confirmed", text: "Czy potwierdzono preparat i jego dokumentację?", expected: "preparat i jego dokumentacja są potwierdzone" },
  ];
  for (const question of cases) {
    const options = getInterviewAnswerOptions(question);
    assert.ok(options.some((item) => item.label.toLocaleLowerCase("pl").includes(question.expected)), question.id);
    assert.ok(!options.every((item) => item.label.includes("ta informacja mnie dotyczy")), question.id + " używa ogólnego fallbacku");
  }
});




test("COVID-19 jawnie rozpoznaje grupy szczególnie wskazane i nie koduje niepotwierdzonego odstępu 3 miesięcy", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "covid19-adults");
  assert.ok(algorithm);
  const base = () => {
    const answers = Object.fromEntries(algorithm.questions.map((question) => [question.id, "no"]));
    answers["covid-adult-18-plus"] = "yes";
    answers["covid-product-confirmed"] = "yes";
    return answers;
  };

  for (const [questionId, ruleId] of [
    ["covid-risk-group", "covid-risk-group-indication"],
    ["covid-pregnancy", "covid-pregnancy-indication"],
    ["covid-healthcare-worker", "covid-healthcare-worker-indication"],
    ["covid-long-term-care", "covid-long-term-care-indication"],
  ]) {
    const answers = base();
    answers[questionId] = "yes";
    const result = evaluateAlgorithm(algorithm, answers);
    assert.equal(result.outcome, "proceed_to_full_assessment", questionId);
    assert.ok(result.matchedRuleIds.includes(ruleId), questionId);
  }

  const recent = base();
  recent["covid-recent-infection"] = "yes";
  const recentResult = evaluateAlgorithm(algorithm, recent);
  assert.equal(recentResult.outcome, "verify_eligibility");
  assert.match(algorithm.rules.find((rule) => rule.id === "covid-recent-infection-review").explanation, /Nie stosuj automatycznie sztywnego odstępu 3 miesięcy/);

  const myocarditis = base();
  myocarditis["covid-myocarditis-history"] = "yes";
  assert.equal(evaluateAlgorithm(algorithm, myocarditis).outcome, "medical_review");

  const doseAlreadyGiven = base();
  doseAlreadyGiven["covid-current-season-dose"] = "yes";
  assert.equal(evaluateAlgorithm(algorithm, doseAlreadyGiven).outcome, "verify_eligibility");
});

test("grypa uwzględnia ciążę, wiek 60+, choroby przewlekłe, alergię na jajo i koadministrację", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "influenza-adults");
  assert.ok(algorithm);
  const base = () => {
    const answers = Object.fromEntries(algorithm.questions.map((question) => [question.id, "no"]));
    answers["adult-18-plus-flu"] = "yes";
    answers["flu-product-confirmed"] = "yes";
    return answers;
  };

  for (const [questionId, ruleId] of [
    ["pregnancy-flu", "flu-pregnancy"],
    ["postpartum-flu", "flu-postpartum"],
    ["age-60-plus-flu", "flu-age-60-plus"],
    ["chronic-risk-flu", "flu-chronic-risk"],
    ["flu-recent-infection", "flu-recent-infection-recovered"],
    ["recent-other-vaccine-flu", "flu-recent-other-vaccine"],
  ]) {
    const answers = base();
    answers[questionId] = "yes";
    const result = evaluateAlgorithm(algorithm, answers);
    assert.equal(result.outcome, "proceed_to_full_assessment", questionId);
    assert.ok(result.matchedRuleIds.includes(ruleId), questionId);
  }

  const eggAllergy = base();
  eggAllergy["egg-allergy-flu"] = "yes";
  const eggResult = evaluateAlgorithm(algorithm, eggAllergy);
  assert.equal(eggResult.outcome, "medical_review");
  assert.ok(eggResult.matchedRuleIds.includes("flu-egg-allergy"));

  const bleeding = base();
  bleeding["bleeding-risk"] = "yes";
  assert.equal(evaluateAlgorithm(algorithm, bleeding).outcome, "medical_review");

  const immune = base();
  immune["immunosuppression-flu"] = "yes";
  assert.equal(evaluateAlgorithm(algorithm, immune).outcome, "medical_review");

  const alreadyVaccinated = base();
  alreadyVaccinated["flu-current-season-dose"] = "yes";
  assert.equal(evaluateAlgorithm(algorithm, alreadyVaccinated).outcome, "verify_eligibility");
});

test("Abrysvo rozróżnia okno ciąży i krajowe kryteria wieku/ryzyka PSO 2027", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "abrysvo");
  assert.ok(algorithm);
  const answers = Object.fromEntries(algorithm.questions.map((question) => [question.id, "no"]));
  answers["adult-18-plus-rsv"] = "yes";
  answers.pregnant = "yes";
  answers["gestational-week"] = "yes";
  let result = evaluateAlgorithm(algorithm, answers);
  assert.equal(result.outcome, "proceed_to_full_assessment");

  answers["gestational-week"] = "no";
  result = evaluateAlgorithm(algorithm, answers);
  assert.equal(result.outcome, "defer_and_reassess");
  assert.ok(result.matchedRuleIds.includes("pregnancy-outside-window"));

  answers["gestational-week"] = "unknown";
  result = evaluateAlgorithm(algorithm, answers);
  assert.equal(result.outcome, "verify_eligibility");
  assert.ok(result.unansweredRequiredQuestions.includes("gestational-week"));

  const adult50 = Object.fromEntries(algorithm.questions.map((question) => [question.id, "no"]));
  adult50["adult-18-plus-rsv"] = "yes";
  adult50["abrysvo-age-50-plus"] = "yes";
  assert.equal(evaluateAlgorithm(algorithm, adult50).outcome, "proceed_to_full_assessment");

  const adultRisk = Object.fromEntries(algorithm.questions.map((question) => [question.id, "no"]));
  adultRisk["adult-18-plus-rsv"] = "yes";
  adultRisk["abrysvo-age-18-plus"] = "yes";
  adultRisk["abrysvo-increased-risk"] = "yes";
  assert.equal(evaluateAlgorithm(algorithm, adultRisk).outcome, "proceed_to_full_assessment");

  const adultNoRisk = Object.fromEntries(algorithm.questions.map((question) => [question.id, "no"]));
  adultNoRisk["adult-18-plus-rsv"] = "yes";
  adultNoRisk["abrysvo-age-18-plus"] = "yes";
  adultNoRisk["abrysvo-increased-risk"] = "no";
  assert.equal(evaluateAlgorithm(algorithm, adultNoRisk).outcome, "verify_eligibility");
});

test("Arexvy uwzględnia rekomendację PSO 2027 dla osób 50+ oraz 18+ z grup ryzyka", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "arexvy");
  assert.ok(algorithm);
  const adult50 = Object.fromEntries(algorithm.questions.map((question) => [question.id, "no"]));
  adult50["adult-18-plus-rsv"] = "yes";
  adult50["age-50-plus"] = "yes";
  assert.equal(evaluateAlgorithm(algorithm, adult50).outcome, "proceed_to_full_assessment");

  const adultRisk = Object.fromEntries(algorithm.questions.map((question) => [question.id, "no"]));
  adultRisk["adult-18-plus-rsv"] = "yes";
  adultRisk["age-18-plus"] = "yes";
  adultRisk["increased-risk"] = "yes";
  assert.equal(evaluateAlgorithm(algorithm, adultRisk).outcome, "proceed_to_full_assessment");

  const adultNoRisk = Object.fromEntries(algorithm.questions.map((question) => [question.id, "no"]));
  adultNoRisk["adult-18-plus-rsv"] = "yes";
  adultNoRisk["age-18-plus"] = "yes";
  adultNoRisk["increased-risk"] = "no";
  assert.equal(evaluateAlgorithm(algorithm, adultNoRisk).outcome, "verify_eligibility");

  const pregnant = Object.fromEntries(algorithm.questions.map((question) => [question.id, "no"]));
  pregnant["pregnancy-arexvy"] = "yes";
  assert.equal(evaluateAlgorithm(algorithm, pregnant).outcome, "medical_review");
});



test("RSV wymaga pełnoletności w aptecznej ścieżce zarówno dla Abrysvo, jak i Arexvy", () => {
  for (const algorithmId of ["abrysvo", "arexvy"]) {
    const algorithm = qualificationAlgorithms.find((item) => item.id === algorithmId);
    assert.ok(algorithm);
    const answers = Object.fromEntries(algorithm.questions.map((question) => [question.id, "no"]));
    answers["adult-18-plus-rsv"] = "no";
    const result = evaluateAlgorithm(algorithm, answers);
    assert.equal(result.outcome, "medical_review");
    assert.ok(
      result.matchedRuleIds.some((id) => ["rsv-under-18-pharmacy", "abrysvo-adult-under-18", "arexvy-under-18"].includes(id)),
      algorithmId,
    );
  }
});

test("RSV uwzględnia odstęp Tdap–Abrysvo i nie traktuje immunosupresji jako przeciwwskazania", () => {
  const abrysvo = qualificationAlgorithms.find((item) => item.id === "abrysvo");
  const arexvy = qualificationAlgorithms.find((item) => item.id === "arexvy");
  assert.ok(abrysvo && arexvy);

  const pregnant = Object.fromEntries(abrysvo.questions.map((question) => [question.id, "no"]));
  pregnant["adult-18-plus-rsv"] = "yes";
  pregnant.pregnant = "yes";
  pregnant["gestational-week"] = "yes";
  pregnant["tdap-recent-or-planned"] = "yes";
  let result = evaluateAlgorithm(abrysvo, pregnant);
  assert.equal(result.outcome, "medical_review");
  assert.ok(result.matchedRuleIds.includes("tdap-rsv-short-interval"));

  pregnant["tdap-recent-or-planned"] = "no";
  result = evaluateAlgorithm(abrysvo, pregnant);
  assert.equal(result.outcome, "proceed_to_full_assessment");

  const abrysvoImmunosuppressed = Object.fromEntries(abrysvo.questions.map((question) => [question.id, "no"]));
  abrysvoImmunosuppressed["adult-18-plus-rsv"] = "yes";
  abrysvoImmunosuppressed["abrysvo-age-50-plus"] = "yes";
  abrysvoImmunosuppressed.immunocompromised = "yes";
  result = evaluateAlgorithm(abrysvo, abrysvoImmunosuppressed);
  assert.equal(result.outcome, "proceed_to_full_assessment");
  assert.ok(result.matchedRuleIds.includes("abrysvo-immunocompromised"));

  const arexvyImmunosuppressed = Object.fromEntries(arexvy.questions.map((question) => [question.id, "no"]));
  arexvyImmunosuppressed["adult-18-plus-rsv"] = "yes";
  arexvyImmunosuppressed["age-50-plus"] = "yes";
  arexvyImmunosuppressed["immunosuppression-arexvy"] = "yes";
  result = evaluateAlgorithm(arexvy, arexvyImmunosuppressed);
  assert.equal(result.outcome, "proceed_to_full_assessment");
  assert.ok(result.matchedRuleIds.includes("arexvy-immunosuppression"));

  const youngAbrysvoImmunosuppressed = Object.fromEntries(abrysvo.questions.map((question) => [question.id, "no"]));
  youngAbrysvoImmunosuppressed["adult-18-plus-rsv"] = "yes";
  youngAbrysvoImmunosuppressed["pregnant"] = "no";
  youngAbrysvoImmunosuppressed["abrysvo-age-50-plus"] = "no";
  youngAbrysvoImmunosuppressed["abrysvo-age-18-plus"] = "yes";
  youngAbrysvoImmunosuppressed["abrysvo-increased-risk"] = "no";
  youngAbrysvoImmunosuppressed.immunocompromised = "yes";
  result = evaluateAlgorithm(abrysvo, youngAbrysvoImmunosuppressed);
  assert.equal(result.outcome, "proceed_to_full_assessment");
  assert.ok(result.matchedRuleIds.includes("abrysvo-immunocompromised"));

  const youngArexvyImmunosuppressed = Object.fromEntries(arexvy.questions.map((question) => [question.id, "no"]));
  youngArexvyImmunosuppressed["adult-18-plus-rsv"] = "yes";
  youngArexvyImmunosuppressed["pregnancy-arexvy"] = "no";
  youngArexvyImmunosuppressed["age-50-plus"] = "no";
  youngArexvyImmunosuppressed["age-18-plus"] = "yes";
  youngArexvyImmunosuppressed["increased-risk"] = "no";
  youngArexvyImmunosuppressed["immunosuppression-arexvy"] = "yes";
  result = evaluateAlgorithm(arexvy, youngArexvyImmunosuppressed);
  assert.equal(result.outcome, "proceed_to_full_assessment");
  assert.ok(result.matchedRuleIds.includes("arexvy-immunosuppression"));
});


test("pneumokoki uwzględniają PSO 2027 u osób 50–64 lata po PCV13 lub PPSV23", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "pneumococci-adults");
  assert.ok(algorithm);

  const afterPcv13 = Object.fromEntries(algorithm.questions.map((question) => [question.id, "no"]));
  afterPcv13["adult-19-plus"] = "yes";
  afterPcv13["age-50-plus-pneumo"] = "yes";
  afterPcv13["any-pneumo-vaccine"] = "yes";
  afterPcv13["prior-pcv13"] = "yes";
  afterPcv13["interval-12m-pneumo"] = "yes";
  afterPcv13["pneumo-documentation"] = "yes";
  let result = evaluateAlgorithm(algorithm, afterPcv13);
  assert.equal(result.outcome, "proceed_to_full_assessment");
  assert.ok(result.matchedRuleIds.includes("pneumo-prior-pcv13-interval-ok"));

  const afterPpsv23 = Object.fromEntries(algorithm.questions.map((question) => [question.id, "no"]));
  afterPpsv23["adult-19-plus"] = "yes";
  afterPpsv23["age-50-plus-pneumo"] = "yes";
  afterPpsv23["any-pneumo-vaccine"] = "yes";
  afterPpsv23["prior-ppsv23"] = "yes";
  afterPpsv23["interval-12m-pneumo"] = "yes";
  afterPpsv23["pneumo-documentation"] = "yes";
  result = evaluateAlgorithm(algorithm, afterPpsv23);
  assert.equal(result.outcome, "proceed_to_full_assessment");
  assert.ok(result.matchedRuleIds.includes("pneumo-prior-ppsv23-interval-ok"));
});


test("podejrzenie tężca wymaga pilnej pomocy także wtedy, gdy pacjent nie pamięta rany", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "tetanus-post-exposure-adults");
  assert.ok(algorithm);
  const answers = Object.fromEntries(algorithm.questions.map((question) => [question.id, "no"]));
  answers["adult-patient"] = "yes";
  answers["skin-break"] = "no";
  answers["tetanus-symptoms"] = "yes";
  const visible = getVisibleAlgorithmQuestions(algorithm, answers).map((question) => question.id);
  assert.ok(visible.includes("tetanus-symptoms"));
  const result = evaluateAlgorithm(algorithm, answers);
  assert.equal(result.outcome, "medical_review");
  assert.ok(result.matchedRuleIds.includes("suspected-tetanus-emergency"));
});

test("PEP tężca wiąże opóźnienie zaopatrzenia i otyłość z oceną dawki LIT", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "tetanus-post-exposure-adults");
  assert.ok(algorithm);
  const answers = Object.fromEntries(algorithm.questions.map((question) => [question.id, "no"]));
  answers["adult-patient"] = "yes";
  answers["skin-break"] = "yes";
  answers["high-risk-wound"] = "yes";
  answers["primary-series-complete"] = "unknown";
  answers["wound-over-24h"] = "yes";
  answers["adult-obesity"] = "yes";
  const result = evaluateAlgorithm(algorithm, answers);
  assert.ok(result.matchedRuleIds.includes("lit-dose-500-obesity"));
  assert.ok(result.matchedRuleIds.includes("lit-dose-500-delayed"));

  answers["high-risk-wound"] = "no";
  const inconsistent = evaluateAlgorithm(algorithm, answers);
  assert.ok(inconsistent.matchedRuleIds.includes("delayed-wound-risk-conflict"));
});

test("kontekstowe odpowiedzi poprawnie rozróżniają okno ciąży i opóźnione zaopatrzenie rany", () => {
  const pregnancy = getInterviewAnswerOptions({ id: "gestational-week", text: "Czy tydzień ciąży mieści się w oknie podania?" });
  assert.ok(pregnancy.some((item) => item.value === "yes" && item.label.includes("24. a 36.")));
  assert.ok(pregnancy.some((item) => item.value === "no" && item.label.includes("poza")));
  assert.ok(pregnancy.some((item) => item.value === "unknown" && item.label.includes("Nie potrafię potwierdzić")));

  const wound = getInterviewAnswerOptions({ id: "wound-over-24h", text: "Czy od zranienia do pierwszego zaopatrzenia minęło ponad 24 godziny?" });
  assert.ok(wound.some((item) => item.value === "yes" && item.label.includes("zaopatrzono z opóźnieniem")));
  assert.ok(wound.some((item) => item.value === "no" && item.label.includes("w ciągu 24 godzin")));
});


test("algorytmy z własną historią szczepień nie zadają drugi raz ogólnego pytania o dawkę", () => {
  for (const id of ["gardasil-9", "cervarix", "tick-borne-encephalitis", "shingrix", "influenza-adults", "covid19-adults", "pneumococci-adults", "tdap-adacel-adults", "tdap-boostrix-adults"]) {
    const algorithm = qualificationAlgorithms.find((item) => item.id === id);
    assert.ok(algorithm, id);
    assert.ok(!algorithm.questions.some((question) => question.id === "previous-dose"), id + " ma zduplikowane pytanie o wcześniejszą dawkę");
  }
});

test("wcześniejsza dawka RSV i pełny schemat MMR wymagają weryfikacji dokumentacji", () => {
  for (const [algorithmId, ruleId] of [
    ["abrysvo", "abrysvo-previous-dose"],
    ["arexvy", "arexvy-previous-dose"],
  ]) {
    const algorithm = qualificationAlgorithms.find((item) => item.id === algorithmId);
    assert.ok(algorithm, algorithmId);
    const rule = algorithm.rules.find((item) => item.id === ruleId);
    assert.ok(rule, ruleId);
    assert.equal(rule.outcome, "verify_eligibility");
    assert.ok(rule.when.some((condition) => condition.questionId === "previous-dose" && condition.answer === "yes"));
  }
  const mmr = qualificationAlgorithms.find((item) => item.id === "priorix-mmr");
  assert.ok(mmr);
  const answers = Object.fromEntries(mmr.questions.map((question) => [question.id, "no"]));
  answers["adult-18-plus-mmr"] = "yes";
  answers["mmr-complete-series"] = "yes";
  assert.equal(evaluateAlgorithm(mmr, answers).outcome, "verify_eligibility");
  answers["mmr-complete-series"] = "no";
  assert.equal(evaluateAlgorithm(mmr, answers).outcome, "proceed_to_full_assessment");
});



test("Priorix odróżnia ciążę, planowanie ciąży i brak pełnego schematu MMR", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "priorix-mmr");
  assert.ok(algorithm);
  const base = () => {
    const answers = Object.fromEntries(algorithm.questions.map((question) => [question.id, "no"]));
    answers["adult-18-plus-mmr"] = "yes";
    answers["mmr-complete-series"] = "no";
    return answers;
  };

  const pregnant = base();
  pregnant.pregnancy = "yes";
  assert.equal(evaluateAlgorithm(algorithm, pregnant).outcome, "do_not_vaccinate");

  const planning = base();
  planning["pregnancy-plans"] = "yes";
  assert.equal(evaluateAlgorithm(algorithm, planning).outcome, "defer_and_reassess");

  const severeImmuneDeficiency = base();
  severeImmuneDeficiency["severe-immunodeficiency"] = "yes";
  severeImmuneDeficiency["priorix-confirmed-severe-immunodeficiency"] = "yes";
  assert.equal(evaluateAlgorithm(algorithm, severeImmuneDeficiency).outcome, "do_not_vaccinate");

  const unknownHistory = base();
  unknownHistory["mmr-complete-series"] = "unknown";
  assert.equal(evaluateAlgorithm(algorithm, unknownHistory).outcome, "verify_eligibility");
});

test("Priorix blokuje potwierdzoną nadwrażliwość na neomycynę i sprawdza odstęp po żywej szczepionce", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "priorix-mmr");
  assert.ok(algorithm);
  const answers = Object.fromEntries(algorithm.questions.map((question) => [question.id, "no"]));
  answers["adult-18-plus-mmr"] = "yes";
  answers["neomycin"] = "yes";
  assert.equal(evaluateAlgorithm(algorithm, answers).outcome, "do_not_vaccinate");

  answers["neomycin"] = "no";
  answers["recent-live-vaccine"] = "yes";
  assert.equal(evaluateAlgorithm(algorithm, answers).outcome, "verify_eligibility");

  answers["recent-live-vaccine"] = "no";
  answers["egg-allergy"] = "yes";
  assert.equal(evaluateAlgorithm(algorithm, answers).outcome, "medical_review");
});



test("Shingrix uwzględnia ryzyko u młodych dorosłych, immunosupresję i przebyty półpasiec", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "shingrix");
  assert.ok(algorithm);
  const base = () => {
    const answers = Object.fromEntries(algorithm.questions.map((question) => [question.id, "no"]));
    answers["shingrix-dose-history"] = "no";
    return answers;
  };

  const youngHighRisk = base();
  youngHighRisk["age-50-plus"] = "no";
  youngHighRisk["age-18-49"] = "yes";
  youngHighRisk["increased-zoster-risk"] = "yes";
  let result = evaluateAlgorithm(algorithm, youngHighRisk);
  assert.equal(result.outcome, "proceed_to_full_assessment");
  assert.ok(result.matchedRuleIds.includes("shingrix-young-adult-risk-indication"));

  const immunosuppressed = base();
  immunosuppressed["age-50-plus"] = "yes";
  immunosuppressed.immunosuppression = "yes";
  result = evaluateAlgorithm(algorithm, immunosuppressed);
  assert.equal(result.outcome, "proceed_to_full_assessment");
  assert.ok(result.matchedRuleIds.includes("shingrix-immunosuppression"));

  const youngImmunosuppressed = base();
  youngImmunosuppressed["age-50-plus"] = "no";
  youngImmunosuppressed["age-18-49"] = "yes";
  youngImmunosuppressed["increased-zoster-risk"] = "no";
  youngImmunosuppressed.immunosuppression = "yes";
  result = evaluateAlgorithm(algorithm, youngImmunosuppressed);
  assert.equal(result.outcome, "proceed_to_full_assessment");
  assert.ok(result.matchedRuleIds.includes("shingrix-immunosuppression"));

  const pastZoster = base();
  pastZoster["age-50-plus"] = "yes";
  pastZoster["past-zoster"] = "yes";
  result = evaluateAlgorithm(algorithm, pastZoster);
  assert.equal(result.outcome, "proceed_to_full_assessment");
  assert.ok(result.matchedRuleIds.includes("shingrix-past-zoster"));

  const activeZoster = base();
  activeZoster["age-50-plus"] = "yes";
  activeZoster["active-zoster"] = "yes";
  assert.equal(evaluateAlgorithm(algorithm, activeZoster).outcome, "defer_and_reassess");

  const pregnancy = base();
  pregnancy["age-50-plus"] = "yes";
  pregnancy["pregnancy-shingrix"] = "yes";
  assert.equal(evaluateAlgorithm(algorithm, pregnancy).outcome, "defer_and_reassess");

  const underage = base();
  underage["age-50-plus"] = "no";
  underage["age-18-49"] = "no";
  assert.equal(evaluateAlgorithm(algorithm, underage).outcome, "medical_review");
});

test("Shingrix nie pozwala automatycznie powtórzyć cyklu bez sprawdzenia wcześniejszych dawek", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "shingrix");
  assert.ok(algorithm);
  const answers = Object.fromEntries(algorithm.questions.map((question) => [question.id, "no"]));
  answers["age-50-plus"] = "yes";
  answers["shingrix-dose-history"] = "yes";
  const priorDose = evaluateAlgorithm(algorithm, answers);
  assert.equal(priorDose.outcome, "verify_eligibility");
  assert.ok(priorDose.matchedRuleIds.includes("shingrix-prior-dose"));

  answers["shingrix-dose-history"] = "no";
  const firstDose = evaluateAlgorithm(algorithm, answers);
  assert.equal(firstDose.outcome, "proceed_to_full_assessment");
  assert.ok(firstDose.matchedRuleIds.includes("shingrix-no-prior-dose"));
});

test("etykiety odpowiedzi odzwierciedlają treść pytań specjalistycznych", () => {
  const cases = [
    { id: "tbe-product", text: "Czy wiadomo, którym preparatem rozpoczęto szczepienie?", expected: "znam nazwę preparatu" },
    { id: "tbe-fsme-product", text: "Czy wybrano FSME-IMMUN?", expected: "to FSME-IMMUN" },
    { id: "pregnancy-flu", text: "Czy pacjentka jest w ciąży lub w połogu?", expected: "w okresie połogu" },
    { id: "tbe-pregnancy", text: "Czy pacjentka jest w ciąży lub karmi piersią?", expected: "karmię piersią" },
    { id: "hpv-first-dose-age-under15", text: "Czy pierwszą dawkę podano przed ukończeniem 15 lat?", expected: "przed 15. urodzinami" },
    { id: "hpv-funding", text: "Czy pacjent chce skorzystać z finansowania?", expected: "chcę sprawdzić możliwość finansowania" },
    { id: "flu-current-season-dose", text: "Czy pacjent otrzymał szczepienie w tym sezonie?", expected: "już dawkę w tym sezonie" },
    { id: "shingrix-dose-history", text: "Czy pacjent otrzymał już dawkę Shingrix?", expected: "co najmniej jedną dawkę Shingrix" },
  ];
  for (const question of cases) {
    const options = getInterviewAnswerOptions(question);
    assert.ok(options.some((item) => item.label.toLocaleLowerCase("pl").includes(question.expected.toLocaleLowerCase("pl"))), question.id);
  }
});


test("KZM nie pozwala automatycznie podać kolejnej dawki bez weryfikacji produktu i historii", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "tick-borne-encephalitis");
  assert.ok(algorithm);
  const answers = Object.fromEntries(algorithm.questions.map((question) => [question.id, "no"]));
  answers["tbe-adult-18-plus"] = "yes";
  answers["tbe-exposure"] = "yes";
  answers["tbe-product"] = "yes";
  answers["tbe-fsme-product"] = "no";
  answers["tbe-dose-history"] = "yes";
  answers["tbe-dose-records"] = "yes";
  const result = evaluateAlgorithm(algorithm, answers);
  assert.equal(result.outcome, "verify_eligibility");
  assert.ok(result.matchedRuleIds.includes("tbe-prior-dose-history"));

  answers["tbe-dose-history"] = "no";
  answers["tbe-dose-records"] = "no";
  assert.notEqual(evaluateAlgorithm(algorithm, answers).matchedRuleIds.includes("tbe-prior-dose-history"), true);
});


test("odpowiedzi na pytania o ciężką alergię nie mylą jej z łagodną lub kontaktową reakcją", () => {
  const neomycin = getInterviewAnswerOptions({ id: "neomycin", text: "Czy wystąpiła ciężka reakcja na neomycynę?" });
  assert.ok(neomycin.some((item) => item.value === "yes" && item.label.includes("ciężka reakcja nadwrażliwości")));
  assert.ok(neomycin.some((item) => item.value === "no" && item.label.includes("kontaktowa reakcja skórna")));

  const egg = getInterviewAnswerOptions({ id: "tbe-severe-egg-allergy", text: "Czy po jajach wystąpiła ciężka reakcja?" });
  assert.ok(egg.some((item) => item.value === "yes" && item.label.includes("ciężka reakcja")));
  assert.ok(egg.some((item) => item.value === "no" && (item.label + " " + item.hint).includes("Zwykła alergia")));
});


test("interpretacja wypowiedzi pacjenta nie zamienia braku wiedzy w odpowiedź NIE", () => {
  const cases = [
    ["Nie wiem, czy otrzymałem szczepienie.", "unknown"],
    ["Nie pamiętam, kiedy była ostatnia dawka.", "unknown"],
    ["Nie potrafię ustalić nazwy preparatu.", "unknown"],
    ["Nie mam dokumentacji szczepień.", "unknown"],
    ["Brak danych o wcześniejszej dawce.", "unknown"],
    ["Nie jestem pewien, czy mam alergię.", "unknown"],
    ["Nigdy nie otrzymałem tej szczepionki.", "no"],
    ["Nie otrzymałem szczepionki w tym sezonie.", "no"],
    ["Nie miałem anafilaksji po szczepieniu.", "no"],
    ["Nie znam alergii na składniki szczepionek.", "unknown"],
    ["Nie mam alergii, ale mam astmę.", "unknown"],
    ["Nie mam cukrzycy, ale mam nadciśnienie.", "unknown"],
    ["Nie mam alergii na leki.", "no"],
    ["Nie wystąpiła gorączka.", "no"],
    ["Tak, otrzymałem dawkę w zeszłym roku.", "yes"],
    ["Mam cukrzycę.", "yes"],
    ["Przyjmuję leki immunosupresyjne.", "yes"],
    ["Wystąpiła reakcja po szczepieniu.", "yes"],
    ["Proszę sprawdzić w dokumentacji.", "unknown"],
    ["", "unknown"],
  ];
  for (const [statement, expected] of cases) {
    assert.equal(classifyPatientStatement(statement), expected, statement);
  }
});


test("mapowanie chorób przewlekłych i immunosupresji rozdziela dwa niezależne fakty", () => {
  const statement = "Mam cukrzycę typu 2 i astmę, ale nie przyjmuję leków immunosupresyjnych.";
  assert.equal(classifyChronicRiskStatement(statement), "yes");
  assert.equal(classifyImmunosuppressionStatement(statement), "no");
});

test("brak chorób przewlekłych i brak immunosupresji są rozpoznawane niezależnie", () => {
  const statement = "Nie choruję przewlekle i nie przyjmuję leków immunosupresyjnych.";
  assert.equal(classifyChronicRiskStatement(statement), "no");
  assert.equal(classifyImmunosuppressionStatement(statement), "no");
  const secondStatement = "Nie zgłaszam chorób przewlekłych ani immunosupresji.";
  assert.equal(classifyChronicRiskStatement(secondStatement), "no");
  assert.equal(classifyImmunosuppressionStatement(secondStatement), "no");
});

test("stan po przeszczepieniu jest odrębnym sygnałem dla pytania o immunosupresję", () => {
  const statement = "Jestem po przeszczepieniu nerki i stale przyjmuję leki immunosupresyjne.";
  assert.equal(classifyImmunosuppressionStatement(statement), "yes");
  assert.equal(classifyChronicRiskStatement(statement), "unknown");
});

test("samo leczenie immunosupresyjne nie potwierdza ciężkiego niedoboru odporności", () => {
  assert.equal(classifyImmunosuppressionStatement("Przyjmuję leki immunosupresyjne."), "yes");
  assert.equal(classifySevereImmunodeficiencyStatement("Przyjmuję leki immunosupresyjne."), "unknown");
  assert.equal(classifySevereImmunodeficiencyStatement("Jestem w trakcie intensywnego leczenia immunosupresyjnego."), "yes");
});

test("mapowanie grypy i COVID-19 wykorzystuje odrębne kryteria kliniczne", () => {
  const patient = {
    age: 45,
    qualificationAlgorithmId: "influenza-adults",
    interviewQuestions: [{ id: "chronic-immune", answer: "Mam cukrzycę, ale nie przyjmuję leków immunosupresyjnych." }],
  };
  const flu = buildAlgorithmPatientResponses(patient);
  assert.equal(flu["chronic-risk-flu"].answer, "yes");
  assert.equal(flu["immunosuppression-flu"].answer, "no");

  const covid = buildAlgorithmPatientResponses({ ...patient, qualificationAlgorithmId: "covid19-adults" });
  assert.equal(covid["covid-risk-group"].answer, "yes");
  assert.equal(covid["covid-severe-immunodeficiency"].answer, "unknown");
});

test("brak precyzyjnych danych o chorobach lub immunosupresji pozostaje nieznany", () => {
  assert.equal(classifyChronicRiskStatement("Nie wiem, czy mam chorobę przewlekłą."), "unknown");
  assert.equal(classifyImmunosuppressionStatement("Nie pamiętam, czy przyjmuję takie leki."), "unknown");
});


test("pneumokoki rozróżniają udokumentowaną historię PCV20 i PCV21", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "pneumococci-adults");
  assert.ok(algorithm);
  const questionIds = new Set(algorithm.questions.map((question) => question.id));
  const ruleIds = new Set(algorithm.rules.map((rule) => rule.id));
  assert.ok(questionIds.has("prior-pcv20"));
  assert.ok(questionIds.has("prior-pcv21"));
  assert.ok(!questionIds.has("prior-pcv20-21"));
  assert.ok(ruleIds.has("pneumo-prior-pcv20"));
  assert.ok(ruleIds.has("pneumo-prior-pcv21"));
  assert.equal(algorithm.productId, "pneumococcal-adult-screening");
});

test("schematy HPV są przypisane do konkretnej ChPL, a nie do wspólnej reguły", () => {
  const gardasil = qualificationAlgorithms.find((item) => item.id === "gardasil-9");
  const cervarix = qualificationAlgorithms.find((item) => item.id === "cervarix");
  assert.ok(gardasil);
  assert.ok(cervarix);
  const gardasilTwo = gardasil.rules.find((rule) => rule.id === "gardasil9-two-dose-schedule");
  const gardasilThree = gardasil.rules.find((rule) => rule.id === "gardasil9-three-dose-schedule");
  const cervarixTwo = cervarix.rules.find((rule) => rule.id === "cervarix-two-dose-schedule");
  const cervarixThree = cervarix.rules.find((rule) => rule.id === "cervarix-three-dose-schedule");
  assert.ok(gardasilTwo);
  assert.ok(gardasilThree);
  assert.ok(cervarixTwo);
  assert.ok(cervarixThree);
  assert.match(gardasilThree.explanation, /0, 2 i 6 miesięcy/);
  assert.match(cervarixThree.explanation, /0, 1 i 6 miesięcy/);
  assert.equal(gardasil.rules.some((rule) => rule.id === "hpv-two-dose-schedule"), false);
  assert.equal(cervarix.rules.some((rule) => rule.id === "hpv-two-dose-schedule"), false);
});
