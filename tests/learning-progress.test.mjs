import test from "node:test";
import assert from "node:assert/strict";
import {
  createEmptyLearningProgress,
  getScenariosForReview,
  parseLearningProgress,
  recordScenarioCompletion,
  summarizeLearningProgress,
} from "../src/features/progress/learningProgress.ts";
import {
  createEmptyLearningTrackProgress,
  parseLearningTrackProgress,
  recordLearningTrackAnswer,
  summarizeLearningTrackProgress,
} from "../src/features/progress/learningTrackProgress.ts";

test("learning progress is versioned and safely ignores invalid storage", () => {
  assert.deepEqual(parseLearningProgress(null), createEmptyLearningProgress());
  assert.deepEqual(parseLearningProgress("{broken"), createEmptyLearningProgress());
  assert.deepEqual(
    parseLearningProgress(JSON.stringify({ version: 2, scenarios: {} })),
    createEmptyLearningProgress(),
  );
});

test("learning progress records attempts and aggregates totals", () => {
  const first = recordScenarioCompletion(
    createEmptyLearningProgress(),
    "case-a",
    true,
    10,
    0,
    "2026-12-12T12:00:00.000Z",
  );
  const second = recordScenarioCompletion(
    first,
    "case-a",
    false,
    0,
    1,
    "2026-12-12T13:00:00.000Z",
  );
  const third = recordScenarioCompletion(
    second,
    "case-b",
    true,
    20,
    0,
    "2026-12-12T14:00:00.000Z",
  );

  assert.deepEqual(third.scenarios["case-a"], {
    attempts: 2,
    correctDecisions: 1,
    totalScore: 10,
    totalMistakes: 1,
    bestScore: 10,
    lastCompletedAt: "2026-12-12T13:00:00.000Z",
  });
  assert.deepEqual(summarizeLearningProgress(third), {
    attemptedScenarios: 2,
    totalAttempts: 3,
    correctDecisions: 2,
    totalScore: 30,
    totalMistakes: 1,
  });
});


test("review queue contains only attempted scenarios below the accuracy threshold", () => {
  let progress = createEmptyLearningProgress();
  progress = recordScenarioCompletion(progress, "needs-review", false, 0, 1, "2026-12-12T10:00:00.000Z");
  progress = recordScenarioCompletion(progress, "needs-review", true, 10, 0, "2026-12-12T11:00:00.000Z");
  progress = recordScenarioCompletion(progress, "mastered", true, 10, 0, "2026-12-12T12:00:00.000Z");

  assert.deepEqual(
    getScenariosForReview(progress, ["needs-review", "mastered", "not-attempted"]),
    ["needs-review"],
  );
  assert.deepEqual(getScenariosForReview(progress, ["needs-review"], 0.5), []);
});


test("learning track progress safely parses and ignores invalid browser data", () => {
  assert.deepEqual(parseLearningTrackProgress(null), createEmptyLearningTrackProgress());
  assert.deepEqual(parseLearningTrackProgress("{broken"), createEmptyLearningTrackProgress());
  assert.deepEqual(
    parseLearningTrackProgress(JSON.stringify({ version: 2, tracks: {} })),
    createEmptyLearningTrackProgress(),
  );
});

test("learning track progress records quiz answers and aggregates results", () => {
  const first = recordLearningTrackAnswer(
    createEmptyLearningTrackProgress(),
    "patient-interview",
    true,
    "2026-12-12T12:00:00.000Z",
  );
  const second = recordLearningTrackAnswer(
    first,
    "patient-interview",
    false,
    "2026-12-12T13:00:00.000Z",
  );
  const third = recordLearningTrackAnswer(
    second,
    "product-knowledge",
    true,
    "2026-12-12T14:00:00.000Z",
  );

  assert.deepEqual(third.tracks["patient-interview"], {
    attempts: 2,
    correctAnswers: 1,
    lastAttemptAt: "2026-12-12T13:00:00.000Z",
  });
  assert.deepEqual(summarizeLearningTrackProgress(third), {
    attemptedTracks: 2,
    totalAttempts: 3,
    correctAnswers: 2,
  });
});
