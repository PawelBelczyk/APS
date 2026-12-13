import test from "node:test";
import assert from "node:assert/strict";
import { validateQualificationAlgorithm, validateQualificationAlgorithmRegistry } from "../src/data/qualification/validateAlgorithm.ts";
import { qualificationAlgorithms } from "../src/data/qualificationAlgorithms.ts";

function fixture() {
  return {
    id: "validator-fixture",
    pathway: "routine",
    vaccineType: "inactivated",
    productId: "fixture-product",
    vaccine: "Test",
    product: "Test product",
    version: "1.0.0",
    checkedAt: "2026-11-29",
    status: "draft_requires_pharmacist_review",
    indicationSummary: "Test fixture only.",
    questions: [
      { id: "root", evidenceRequirement: "patient_reported_allowed", text: "Czy?", purpose: "Test." },
      { id: "child", evidenceRequirement: "documented", text: "Czy nadal?", purpose: "Test.", showWhen: { questionId: "root", answer: "yes" } },
    ],
    rules: [
      { id: "rule-1", when: [{ questionId: "root", answer: "yes" }], outcome: "verify_eligibility", explanation: "Verify.", source: "Test source" },
    ],
    alwaysVerify: ["Sprawdź aktualną ChPL."],
    sources: [{ label: "Test", url: "https://example.org", sections: ["test"] }],
  };
}



test("rejestr algorytmów musi być niepusty i mieć unikalne identyfikatory", () => {
  assert.equal(validateQualificationAlgorithmRegistry([])[0].code, "empty-algorithm-registry");
  const duplicate = fixture();
  const issues = validateQualificationAlgorithmRegistry([fixture(), duplicate]);
  assert.ok(issues.some((issue) => issue.code === "duplicate-algorithm-id"));
  assert.deepEqual(validateQualificationAlgorithmRegistry([fixture(), { ...fixture(), id: "another-id" }]), []);
});

test("rejestr produkcyjny nie zawiera powtórzonych identyfikatorów algorytmów", () => {
  assert.deepEqual(validateQualificationAlgorithmRegistry(qualificationAlgorithms), []);
});

test("wymaga kompletnego metadanych algorytmu i nie pozwala podnieść statusu walidacji", () => {
  const value = fixture();
  value.id = " ";
  value.version = "";
  value.pathway = "unknown";
  value.vaccineType = "experimental";
  value.status = "clinically_validated";
  value.indicationSummary = " ";
  const codes = validateQualificationAlgorithm(value).map((issue) => issue.code);
  assert.ok(codes.includes("missing-algorithm-id"));
  assert.ok(codes.includes("missing-algorithm-version"));
  assert.ok(codes.includes("invalid-algorithm-pathway"));
  assert.ok(codes.includes("invalid-vaccine-type"));
  assert.ok(codes.includes("invalid-algorithm-status"));
  assert.ok(codes.includes("missing-indication-summary"));
});

test("wymaga identyfikatorów pytań i reguł", () => {
  const value = fixture();
  value.questions[0].id = " ";
  value.rules[0].id = "";
  const codes = validateQualificationAlgorithm(value).map((issue) => issue.code);
  assert.ok(codes.includes("empty-question-id"));
  assert.ok(codes.includes("empty-rule-id"));
});

test("odrzuca nieprawidłowy adres źródła i pusty zakres sekcji", () => {
  const value = fixture();
  value.sources[0].url = "javascript:alert(1)";
  value.sources[0].sections = [""];
  const codes = validateQualificationAlgorithm(value).map((issue) => issue.code);
  assert.ok(codes.includes("invalid-source-url"));
  assert.ok(codes.includes("missing-source-metadata"));
});

test("akceptuje poprawną strukturę algorytmu", () => {
  assert.deepEqual(validateQualificationAlgorithm(fixture()), []);
});

test("odrzuca zastępczy identyfikator produktu", () => {
  const value = fixture();
  value.productId = "product-to-be-confirmed-hepatitis-a";
  assert.ok(
    validateQualificationAlgorithm(value).some((issue) => issue.code === "placeholder-product-id"),
  );
});

test("wymaga jawnego poziomu potwierdzenia dla każdego pytania", () => {
  const value = fixture();
  delete value.questions[0].evidenceRequirement;
  assert.ok(validateQualificationAlgorithm(value).some((issue) => issue.code === "invalid-evidence-requirement"));
});

test("odrzuca nieobsługiwany poziom potwierdzenia", () => {
  const value = fixture();
  value.questions[0].evidenceRequirement = "inferred";
  assert.ok(validateQualificationAlgorithm(value).some((issue) => issue.code === "invalid-evidence-requirement"));
});

test("wymaga nazwy produktu", () => {
  const value = fixture();
  value.product = " ";
  assert.ok(
    validateQualificationAlgorithm(value).some((issue) => issue.code === "missing-product-name"),
  );
});

test("wykrywa powtórzone identyfikatory pytań", () => {
  const value = fixture();
  value.questions.push({ ...value.questions[0] });
  assert.ok(validateQualificationAlgorithm(value).some((issue) => issue.code === "duplicate-question-id"));
});

test("wykrywa puste treści pytania", () => {
  const value = fixture();
  value.questions[0].text = " ";
  assert.ok(validateQualificationAlgorithm(value).some((issue) => issue.code === "empty-question-text"));
});

test("wykrywa brak pytania nadrzędnego", () => {
  const value = fixture();
  value.questions[1].showWhen.questionId = "missing";
  assert.ok(validateQualificationAlgorithm(value).some((issue) => issue.code === "missing-parent-question"));
});

test("wykrywa cykliczne zależności pytań", () => {
  const value = fixture();
  value.questions[0].showWhen = { questionId: "child", answer: "yes" };
  assert.ok(validateQualificationAlgorithm(value).some((issue) => issue.code === "cyclic-question-dependency"));
});

test("wykrywa powtórzone identyfikatory reguł", () => {
  const value = fixture();
  value.rules.push({ ...value.rules[0] });
  assert.ok(validateQualificationAlgorithm(value).some((issue) => issue.code === "duplicate-rule-id"));
});

test("wykrywa odwołanie reguły do nieistniejącego pytania", () => {
  const value = fixture();
  value.rules[0].when[0].questionId = "missing";
  assert.ok(validateQualificationAlgorithm(value).some((issue) => issue.code === "unknown-rule-question"));
});

test("wykrywa regułę bez warunków", () => {
  const value = fixture();
  value.rules[0].when = [];
  assert.ok(validateQualificationAlgorithm(value).some((issue) => issue.code === "empty-rule-conditions"));
});

test("wykrywa brak uzasadnienia i źródła reguły", () => {
  const value = fixture();
  value.rules[0].explanation = "";
  value.rules[0].source = "";
  const codes = validateQualificationAlgorithm(value).map((issue) => issue.code);
  assert.ok(codes.includes("empty-rule-explanation"));
  assert.ok(codes.includes("empty-rule-source"));
});

test("wymaga daty weryfikacji, checklisty i źródeł", () => {
  const value = fixture();
  value.checkedAt = "29-11-2026";
  value.alwaysVerify = [];
  value.sources = [];
  const codes = validateQualificationAlgorithm(value).map((issue) => issue.code);
  assert.ok(codes.includes("invalid-review-date"));
  assert.ok(codes.includes("missing-verification-checklist"));
  assert.ok(codes.includes("missing-source-metadata"));
});

test("wszystkie algorytmy z rejestru przechodzą kontrolę strukturalną", () => {
  const failures = qualificationAlgorithms.flatMap((algorithm) =>
    validateQualificationAlgorithm(algorithm).map((issue) => ({
      algorithm: algorithm.id,
      ...issue,
    })),
  );
  assert.deepEqual(failures, [], JSON.stringify(failures, null, 2));
});

test("wykrywa warunek reguły sprzeczny z warunkiem widoczności pytania", () => {
  const value = fixture();
  value.rules = [{
    id: "child-hidden",
    when: [
      { questionId: "root", answer: "no" },
      { questionId: "child", answer: "yes" },
    ],
    outcome: "verify_eligibility",
    explanation: "Verify.",
    source: "Test source",
  }];
  assert.ok(validateQualificationAlgorithm(value).some(
    (issue) => issue.code === "rule-condition-conflicts-with-visibility",
  ));
});

test("akceptuje regułę z pełnym łańcuchem zależności", () => {
  const value = fixture();
  value.rules = [{
    id: "child-with-parent",
    when: [
      { questionId: "root", answer: "yes" },
      { questionId: "child", answer: "yes" },
    ],
    outcome: "verify_eligibility",
    explanation: "Verify.",
    source: "Test source",
  }];
  assert.deepEqual(validateQualificationAlgorithm(value), []);
});

test("akceptuje regułę dla widocznego pytania warunkowego bez zbędnego powtarzania warunku rodzica", () => {
  const value = fixture();
  value.rules = [{
    id: "child-only",
    when: [{ questionId: "child", answer: "yes" }],
    outcome: "verify_eligibility",
    explanation: "Verify.",
    source: "Test source",
  }];
  assert.deepEqual(validateQualificationAlgorithm(value), []);
});
