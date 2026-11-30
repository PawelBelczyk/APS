import test from "node:test";
import assert from "node:assert/strict";
import { getInterviewHistoryIds } from "../src/components/interview/interviewHistory.ts";

test("historia rozmowy pokazuje odpowiedzi wstępnie zmapowane z profilu pacjenta", () => {
  const questions = [{ id: "age" }, { id: "allergy" }, { id: "vaccination-history" }];
  const answers = { age: "yes", allergy: "unknown" };
  assert.deepEqual(getInterviewHistoryIds(questions, answers), ["age", "allergy"]);
});

test("historia nie pokazuje pytań bez odpowiedzi ani ukrytych pytań", () => {
  const visibleQuestions = [{ id: "parent" }, { id: "independent" }];
  const answers = { parent: "no", hiddenChild: "yes", independent: undefined };
  assert.deepEqual(getInterviewHistoryIds(visibleQuestions, answers), ["parent"]);
});
