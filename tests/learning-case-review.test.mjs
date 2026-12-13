import test from "node:test";
import assert from "node:assert/strict";
import { learningCases } from "../src/data/learningCases.ts";
import { createEmptyLearningCaseProgress, recordLearningCaseAnswer } from "../src/features/progress/learningCaseProgress.ts";
import { getLearningCasesForReview } from "../src/features/progress/learningCaseReview.ts";

test("adaptive review prioritizes attempted cases below the accuracy threshold", () => {
  let progress = createEmptyLearningCaseProgress();
  progress = recordLearningCaseAnswer(progress, learningCases[0].id, false);
  progress = recordLearningCaseAnswer(progress, learningCases[1].id, true);
  progress = recordLearningCaseAnswer(progress, learningCases[1].id, false);
  progress = recordLearningCaseAnswer(progress, learningCases[2].id, true);

  const review = getLearningCasesForReview(learningCases, progress);
  assert.deepEqual(review.map((item) => item.id), [learningCases[0].id, learningCases[1].id]);
  assert.equal(review[0].accuracy, 0);
  assert.equal(review[1].accuracy, 0.5);
  assert.equal(review[1].attempts, 2);
});

test("adaptive review excludes unattempted and mastered cases", () => {
  let progress = createEmptyLearningCaseProgress();
  progress = recordLearningCaseAnswer(progress, learningCases[0].id, true);
  progress = recordLearningCaseAnswer(progress, learningCases[0].id, true);
  progress = recordLearningCaseAnswer(progress, learningCases[0].id, true);
  assert.deepEqual(getLearningCasesForReview(learningCases, progress), []);
  assert.deepEqual(getLearningCasesForReview(learningCases, progress, 1), []);
});

test("adaptive review handles empty progress and invalid thresholds", () => {
  const empty = createEmptyLearningCaseProgress();
  assert.deepEqual(getLearningCasesForReview(learningCases, empty), []);
  const progress = recordLearningCaseAnswer(empty, learningCases[0].id, false);
  assert.deepEqual(getLearningCasesForReview(learningCases, progress, 0), []);
});

test("case-based learning asks learners to articulate reasoning before revealing feedback", async () => {
  const { readFile } = await import("node:fs/promises");
  const source = await readFile(new URL("../src/components/CaseBasedLearning.tsx", import.meta.url), "utf8");
  assert.match(source, /Zanim sprawdzisz odpowiedź: dlaczego wybierasz ten krok/);
  assert.match(source, /value={reasoning}/);
  assert.match(source, /disabled={checked}/);
  assert.match(source, /Twoje uzasadnienie/);
  assert.match(source, /maxLength=\{500\}/);
});
