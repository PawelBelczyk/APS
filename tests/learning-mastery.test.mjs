import test from "node:test";
import assert from "node:assert/strict";
import { learningCases } from "../src/data/learningCases.ts";
import {
  createEmptyLearningMasteryState,
  getAdaptiveLearningQueue,
  parseLearningMasteryState,
  recordLearningMasteryAnswer,
  summarizeCompetencyWeaknesses,
} from "../src/features/progress/learningMastery.ts";

const day = 86_400_000;
const at = (offset = 0) => new Date(Date.parse("2026-12-01T10:00:00.000Z") + offset * day).toISOString();

test("records the exact incorrect option and schedules a near-term retry", () => {
  const state = recordLearningMasteryAnswer(createEmptyLearningMasteryState(), learningCases[0].id, 0, 2, at());
  const attempt = state.cases[learningCases[0].id];
  assert.equal(attempt.attempts, 1);
  assert.equal(attempt.correct, 0);
  assert.equal(attempt.wrongOptions["0"], 1);
  assert.equal(attempt.consecutiveCorrect, 0);
  assert.equal(attempt.intervalDays, 1);
  assert.equal(attempt.nextReviewAt, at(1));
});

test("increases spaced-repetition intervals only after consecutive correct answers", () => {
  let state = createEmptyLearningMasteryState();
  const id = learningCases[0].id;
  state = recordLearningMasteryAnswer(state, id, 2, 2, at());
  assert.equal(state.cases[id].intervalDays, 1);
  state = recordLearningMasteryAnswer(state, id, 2, 2, at(1));
  assert.equal(state.cases[id].intervalDays, 3);
  state = recordLearningMasteryAnswer(state, id, 2, 2, at(4));
  assert.equal(state.cases[id].intervalDays, 7);
  state = recordLearningMasteryAnswer(state, id, 0, 2, at(11));
  assert.equal(state.cases[id].consecutiveCorrect, 0);
  assert.equal(state.cases[id].intervalDays, 1);
  assert.equal(state.cases[id].wrongOptions["0"], 1);
});

test("adaptive queue prioritizes overdue cases and actual repeated errors", () => {
  let state = createEmptyLearningMasteryState();
  state = recordLearningMasteryAnswer(state, learningCases[0].id, 0, 2, at(-5));
  state = recordLearningMasteryAnswer(state, learningCases[1].id, 1, 1, at(-5));
  state = recordLearningMasteryAnswer(state, learningCases[1].id, 0, 1, at(-4));
  state = recordLearningMasteryAnswer(state, learningCases[1].id, 0, 1, at(-3));
  const queue = getAdaptiveLearningQueue(learningCases, state, at());
  assert.equal(queue[0].id, learningCases[1].id);
  assert.equal(queue[0].wrongAnswers, 2);
  assert.ok(queue.every((item) => item.overdue));
});

test("mastered cases leave the queue until their scheduled review is due", () => {
  let state = createEmptyLearningMasteryState();
  const id = learningCases[0].id;
  state = recordLearningMasteryAnswer(state, id, 2, 2, at());
  state = recordLearningMasteryAnswer(state, id, 2, 2, at(1));
  assert.deepEqual(getAdaptiveLearningQueue(learningCases, state, at(2)), []);
  assert.equal(getAdaptiveLearningQueue(learningCases, state, at(4))[0].id, id);
});

test("summarizes weak competencies from recorded errors, not guessed skill scores", () => {
  let state = createEmptyLearningMasteryState();
  state = recordLearningMasteryAnswer(state, learningCases[0].id, 0, 2, at());
  state = recordLearningMasteryAnswer(state, learningCases[1].id, 0, 1, at());
  const summary = summarizeCompetencyWeaknesses(learningCases, state);
  assert.equal(summary[0].attempts, 1);
  assert.equal(summary[0].wrongAnswers, 1);
  assert.equal(summary[0].errorRate, 1);
});

test("invalid or corrupted persisted mastery data is safely discarded", () => {
  assert.deepEqual(parseLearningMasteryState("{broken", learningCases), createEmptyLearningMasteryState());
  const valid = recordLearningMasteryAnswer(createEmptyLearningMasteryState(), learningCases[0].id, 0, 2, at());
  const restored = parseLearningMasteryState(JSON.stringify(valid), learningCases);
  assert.deepEqual(restored, valid);
  const corrupted = JSON.stringify({ ...valid, cases: {
    ...valid.cases,
    unknown: valid.cases[learningCases[0].id],
    "product-monograph-mismatch": { attempts: -1 },
  } });
  assert.deepEqual(parseLearningMasteryState(corrupted, learningCases), valid);
});
