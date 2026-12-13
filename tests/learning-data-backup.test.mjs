import test from "node:test";
import assert from "node:assert/strict";
import {
  createLearningProgressBackup,
  LEARNING_BACKUP_FORMAT,
  parseLearningProgressBackup,
} from "../src/features/progress/learningDataBackup.ts";
import { LEARNING_PROGRESS_STORAGE_KEY } from "../src/features/progress/learningProgress.ts";
import { LEARNING_TRACK_PROGRESS_STORAGE_KEY } from "../src/features/progress/learningTrackProgress.ts";
import { LEARNING_CASE_PROGRESS_STORAGE_KEY } from "../src/features/progress/learningCaseProgress.ts";

test("backup contains all learning progress stores and excludes patient data", () => {
  const values = new Map([
    [
      LEARNING_PROGRESS_STORAGE_KEY,
      JSON.stringify({
        version: 1,
        scenarios: {
          "scenario-a": {
            attempts: 2,
            correctDecisions: 1,
            totalScore: 10,
            totalMistakes: 1,
            bestScore: 10,
            lastCompletedAt: "2026-12-13T08:00:00.000Z",
          },
        },
      }),
    ],
    [
      LEARNING_TRACK_PROGRESS_STORAGE_KEY,
      JSON.stringify({
        version: 2,
        tracks: {},
        completedLessons: { "track-a": ["track-a:0"] },
      }),
    ],
    [LEARNING_CASE_PROGRESS_STORAGE_KEY, JSON.stringify({ version: 1, cases: {} })],
  ]);
  const backup = JSON.parse(
    createLearningProgressBackup(
      { getItem: (key) => values.get(key) ?? null },
      "2026-12-13T09:00:00.000Z",
    ),
  );

  assert.equal(backup.format, LEARNING_BACKUP_FORMAT);
  assert.equal(backup.version, 1);
  assert.equal(backup.exportedAt, "2026-12-13T09:00:00.000Z");
  assert.equal(backup.includesPatientData, false);
  assert.equal(backup.progress.scenarios.scenarios["scenario-a"].attempts, 2);
  assert.deepEqual(backup.progress.tracks.completedLessons["track-a"], ["track-a:0"]);
  assert.deepEqual(backup.progress.cases.cases, {});
  assert.equal(JSON.stringify(backup).includes("patient"), false);
});

test("backup remains valid when browser storage is unavailable or corrupted", () => {
  const backup = JSON.parse(
    createLearningProgressBackup({
      getItem: () => {
        throw new Error("storage blocked");
      },
    }),
  );

  assert.deepEqual(backup.progress.scenarios.scenarios, {});
  assert.deepEqual(backup.progress.tracks.tracks, {});
  assert.deepEqual(backup.progress.cases.cases, {});

  const corrupted = JSON.parse(
    createLearningProgressBackup({
      getItem: () => "{broken",
    }),
  );
  assert.deepEqual(corrupted.progress.scenarios.scenarios, {});
  assert.deepEqual(corrupted.progress.tracks.tracks, {});
  assert.deepEqual(corrupted.progress.cases.cases, {});
});

test("backup import accepts a valid export and rejects unknown or unsafe formats", () => {
  const serialized = createLearningProgressBackup(
    { getItem: () => null },
    "2026-12-13T09:00:00.000Z",
  );
  const parsed = parseLearningProgressBackup(serialized);

  assert.equal(parsed?.format, LEARNING_BACKUP_FORMAT);
  assert.deepEqual(parsed?.progress.scenarios.scenarios, {});
  assert.deepEqual(parsed?.progress.tracks.tracks, {});
  assert.deepEqual(parsed?.progress.cases.cases, {});
  assert.equal(parseLearningProgressBackup("{broken"), null);

  const unsafe = JSON.parse(serialized);
  unsafe.includesPatientData = true;
  assert.equal(parseLearningProgressBackup(JSON.stringify(unsafe)), null);

  const unsupported = JSON.parse(serialized);
  unsupported.version = 2;
  assert.equal(parseLearningProgressBackup(JSON.stringify(unsupported)), null);
});
