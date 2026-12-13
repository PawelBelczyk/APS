import test from "node:test";
import assert from "node:assert/strict";
import {
  LEARNING_PROGRESS_KEY,
  createEmptyLearningProgress,
  loadLearningProgress,
  markQuestionSeen,
  recordQuestionAnswer,
  saveLearningProgress,
  selectNextQuestion,
} from "../src/features/learning-engine.ts";

const cases = [
  { id: "new-a", competency: "A" },
  { id: "new-b", competency: "B" },
  { id: "new-c", competency: "C" },
].map((item) => ({ ...item, title: item.id }));

function memoryStorage(initial = null) {
  let value = initial;
  return {
    getItem: (key) => key === LEARNING_PROGRESS_KEY ? value : null,
    setItem: (key, next) => { if (key === LEARNING_PROGRESS_KEY) value = next; },
  };
}

test("learning progress survives save and reload", () => {
  const storage = memoryStorage();
  const initial = createEmptyLearningProgress(100);
  const seen = markQuestionSeen(initial, cases[0], 110);
  const answered = recordQuestionAnswer(seen, cases[0].id, true, 120);
  saveLearningProgress(answered, storage);

  const restored = loadLearningProgress(storage, 130);
  assert.equal(restored.questions["new-a"].attempts, 1);
  assert.equal(restored.questions["new-a"].correct, 1);
  assert.equal(restored.questions["new-a"].dueAt, 120 + 24 * 60 * 60 * 1000);
  assert.equal(restored.history.length, 1);
});

test("wrong answers are recorded and scheduled for an early retry", () => {
  const result = recordQuestionAnswer(createEmptyLearningProgress(0), "new-a", false, 1_000);
  assert.equal(result.questions["new-a"].incorrect, 1);
  assert.equal(result.questions["new-a"].streak, 0);
  assert.equal(result.questions["new-a"].dueAt, 121_000);
  assert.equal(result.session.answered, 1);
  assert.equal(result.session.correct, 0);
});

test("correct answers increase spaced-repetition intervals and mastery", () => {
  let state = createEmptyLearningProgress(0);
  for (let attempt = 0; attempt < 3; attempt += 1) {
    state = recordQuestionAnswer(state, "new-a", true, attempt * 1_000);
  }
  assert.equal(state.questions["new-a"].streak, 3);
  assert.equal(state.questions["new-a"].intervalDays, 7);
  assert.equal(state.questions["new-a"].masteredAt, 2_000);
});

test("selector favors new questions and avoids the immediately previous question", () => {
  const state = markQuestionSeen(createEmptyLearningProgress(0), cases[0], 1);
  const selected = selectNextQuestion(cases, state, 2, () => 0);
  assert.ok(selected);
  assert.notEqual(selected.id, "new-a");
  assert.equal(selected.id, "new-b");
});

test("selector can prioritize previously missed and due-review buckets", () => {
  let state = createEmptyLearningProgress(0);
  state = recordQuestionAnswer(state, "new-a", false, 1);
  state = recordQuestionAnswer(state, "new-b", true, 1);
  const failed = selectNextQuestion(cases, state, 200_000, () => 0.6);
  assert.equal(failed?.id, "new-a");

  state = recordQuestionAnswer(state, "new-a", true, 300_000);
  const due = selectNextQuestion(cases, state, 300_000 + 2 * 24 * 60 * 60 * 1000, () => 0.9);
  assert.ok(due);
  assert.notEqual(due.id, "new-c");
});

test("corrupted local data safely falls back to an empty state", () => {
  const restored = loadLearningProgress(memoryStorage("{not-json"), 42);
  assert.equal(restored.version, 1);
  assert.deepEqual(restored.questions, {});
  assert.equal(restored.updatedAt, 42);
});
