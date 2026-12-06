import test from "node:test";
import assert from "node:assert/strict";
import { getInterviewHistoryEntries } from "../src/components/interview/interviewHistory.ts";

test("historia rozróżnia rozmowę od danych wstępnie uzupełnionych z profilu", () => {
  const questions = [{ id: "age" }, { id: "allergy" }, { id: "vaccination-history" }];
  const answers = { age: "yes", allergy: "unknown", "vaccination-history": "no" };
  const facts = [{ questionId: "allergy", answer: "unknown", response: "Nie pamiętam.", source: { description: "Deklaracja pacjenta." } }];
  assert.deepEqual(getInterviewHistoryEntries(questions, answers, facts), [
    { id: "age", answer: "yes", source: "profile" },
    { id: "allergy", answer: "unknown", source: "conversation", response: "Nie pamiętam.", sourceDescription: "Deklaracja pacjenta." },
    { id: "vaccination-history", answer: "no", source: "profile" },
  ]);
});

test("historia pomija brak odpowiedzi i ukryte pytania", () => {
  const visible = [{ id: "parent" }, { id: "independent" }];
  assert.deepEqual(getInterviewHistoryEntries(visible, { parent: "no", hiddenChild: "yes", independent: undefined }), [{ id: "parent", answer: "no", source: "profile" }]);
});

test("nieznana odpowiedź pozostaje jawnie nieustalona", () => {
  const entries = getInterviewHistoryEntries([{ id: "allergy" }], { allergy: "unknown" });
  assert.equal(entries[0].answer, "unknown");
});
