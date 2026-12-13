import test from "node:test";
import assert from "node:assert/strict";
import {
  getAvailableLearningInterviewQuestionIds,
  learningCaseInterviews,
} from "../src/data/learningCaseInterviews.ts";

test("every interactive learning interview has valid opening and follow-up question links", () => {
  for (const [caseId, interview] of Object.entries(learningCaseInterviews)) {
    assert.ok(interview.openingQuestionIds.length >= 2, caseId);
    for (const id of [...interview.openingQuestionIds, ...Object.keys(interview.questions)]) {
      assert.ok(interview.questions[id], `${caseId}: missing question ${id}`);
    }
    for (const question of Object.values(interview.questions)) {
      assert.ok(question.prompt.trim().length > 0);
      assert.ok(question.response.trim().length > 0);
      assert.ok(["patient_report", "not_available", "conflicting"].includes(question.evidence));
      for (const followUp of question.followUps) {
        assert.ok(interview.questions[followUp], `${caseId}: missing follow-up ${followUp}`);
      }
    }
  }
});

test("asking a question unlocks only its follow-ups and removes the asked question", () => {
  const interview = learningCaseInterviews["reported-severe-reaction"];
  const initial = getAvailableLearningInterviewQuestionIds(interview, [], interview.openingQuestionIds);
  assert.deepEqual(initial, ["symptoms", "product", "records"]);

  const afterSymptoms = getAvailableLearningInterviewQuestionIds(
    interview,
    ["symptoms"],
    [...interview.openingQuestionIds, ...interview.questions.symptoms.followUps],
  );
  assert.deepEqual(afterSymptoms, ["product", "records", "timing", "treatment"]);
});

test("missing documentation remains explicitly unavailable, not a negative clinical answer", () => {
  const interview = learningCaseInterviews["missing-vaccination-record"];
  const records = interview.questions.records;
  assert.equal(records.evidence, "not_available");
  assert.match(records.response, /Nie mam teraz dokumentu/);
  assert.deepEqual(records.followUps, ["retrieve"]);
});

test("conflicting sources remain visible and are not silently reconciled", () => {
  const interview = learningCaseInterviews["conflicting-information"];
  assert.equal(interview.questions["document-date"].evidence, "conflicting");
  assert.equal(interview.questions["document-identity"].evidence, "not_available");
  assert.deepEqual(interview.questions.verify.followUps, []);
});

test("learning case decisions remain gated until the interview is completed", async () => {
  const { readFile } = await import("node:fs/promises");
  const source = await readFile(new URL("../src/components/CaseBasedLearning.tsx", import.meta.url), "utf8");
  assert.match(source, /<InteractivePatientInterview key=\{activeCase.id\} caseId=\{activeCase.id\}/);
  assert.match(source, /Boolean\(learningCaseInterviews\[activeCase.id\]\) && !interviewComplete/);
});

test("completed interview keeps the collected dialogue visible for decision review", async () => {
  const { readFile } = await import("node:fs/promises");
  const source = await readFile(new URL("../src/components/InteractivePatientInterview.tsx", import.meta.url), "utf8");
  assert.match(source, /completed \? \(/);
  assert.match(source, /askedQuestions\.map/);
  assert.match(source, /Przebieg rozmowy/);
});
