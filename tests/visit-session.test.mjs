import test from "node:test";
import assert from "node:assert/strict";
import { createVisitSessionResetState } from "../src/features/visit/visitSession.ts";

test("nowa sesja zaczyna bez wyniku, błędów i pozostałości poprzedniej decyzji", () => {
  assert.deepEqual(createVisitSessionResetState(false), {
    phase: "welcome",
    asked: [],
    conversationIndex: 0,
    choice: null,
    feedback: "",
    score: 0,
    mistakes: 0,
    decisionPointAwarded: false,
    decisionMistakeRecorded: false,
    ownVaccineEvent: false,
  });
});

test("zdarzenie organizacyjne jest przekazywane niezależnie od stanu klinicznego", () => {
  assert.equal(createVisitSessionResetState(true).ownVaccineEvent, true);
  assert.equal(createVisitSessionResetState(false).ownVaccineEvent, false);
});

test("kolejne sesje nie współdzielą historii pytań", () => {
  const first = createVisitSessionResetState(false);
  const second = createVisitSessionResetState(true);
  first.asked.push("question-a");
  assert.deepEqual(second.asked, []);
  assert.notStrictEqual(first.asked, second.asked);
});
