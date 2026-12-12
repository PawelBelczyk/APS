import test from "node:test";
import assert from "node:assert/strict";
import { learningCases } from "../src/data/learningCases.ts";
import {
  createEmptyLearningCaseProgress,
  parseLearningCaseProgress,
  recordLearningCaseAnswer,
  summarizeLearningCaseProgress,
} from "../src/features/progress/learningCaseProgress.ts";

test("case-based curriculum contains complete, distinct learning scenarios", () => {
  assert.ok(learningCases.length >= 4);
  assert.equal(new Set(learningCases.map((item) => item.id)).size, learningCases.length);

  for (const item of learningCases) {
    assert.ok(item.title.trim());
    assert.ok(item.competency.trim());
    assert.ok(item.brief.length >= 80);
    assert.ok(item.task.trim());
    assert.ok(item.options.length >= 3);
    assert.ok(item.options.every((option) => option.label.trim() && option.feedback.trim()));
    assert.ok(item.correctOption >= 0 && item.correctOption < item.options.length);
    assert.ok(item.explanation.length >= 100);
    assert.ok(item.takeaway.trim());
    assert.ok(item.boundary.trim());
  }
});

test("case progress records attempts and rejects unknown case identifiers", () => {
  const empty = createEmptyLearningCaseProgress();
  const first = recordLearningCaseAnswer(empty, learningCases[0].id, true, "2026-12-12T12:00:00.000Z");
  const second = recordLearningCaseAnswer(first, learningCases[0].id, false, "2026-12-12T12:01:00.000Z");

  assert.equal(second.cases[learningCases[0].id].attempts, 2);
  assert.equal(second.cases[learningCases[0].id].correct, 1);
  assert.equal(recordLearningCaseAnswer(second, "unknown-case", true), second);
  assert.deepEqual(summarizeLearningCaseProgress(second), { attemptedCases: 1, attempts: 2, correct: 1 });
});

test("case progress parser safely migrates malformed or unknown data to an empty model", () => {
  assert.deepEqual(parseLearningCaseProgress("{broken"), createEmptyLearningCaseProgress());
  assert.deepEqual(parseLearningCaseProgress(JSON.stringify({ version: 9, cases: {} })), createEmptyLearningCaseProgress());
  const parsed = parseLearningCaseProgress(JSON.stringify({
    version: 1,
    cases: {
      [learningCases[0].id]: { attempts: 2, correct: 1, lastAttemptAt: "2026-12-12" },
      unknown: { attempts: 99, correct: 99, lastAttemptAt: "2026-12-12" },
    },
  }));
  assert.equal(Object.keys(parsed.cases).length, 1);
});
