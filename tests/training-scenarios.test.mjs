import test from "node:test";
import assert from "node:assert/strict";
import { patients } from "../src/data/patients.ts";
import { learningTracks } from "../src/data/learningCurriculum.ts";

test("training scenarios have unique identifiers and a consistent metadata contract", () => {
  const ids = patients.map((scenario) => scenario.id);
  assert.equal(new Set(ids).size, ids.length, "scenario identifiers must be unique");

  for (const scenario of patients) {
    assert.equal(scenario.scenario.schemaVersion, 1);
    assert.equal(scenario.scenario.kind, "educational_case");
    assert.equal(scenario.scenario.category, scenario.questionnaireId);
    assert.deepEqual(scenario.scenario.learningObjectives, scenario.learningPoints);
    assert.ok(scenario.scenario.tags.length > 0);
    assert.ok(scenario.scenario.tags.every((tag) => tag.trim().length > 0));
  }
});

test("each learning track contains complete lessons and a valid knowledge check", () => {
  assert.ok(learningTracks.length >= 6, "the core learning path should cover six competencies");
  const trackIds = learningTracks.map((track) => track.id);
  assert.equal(new Set(trackIds).size, trackIds.length, "learning track IDs must be unique");

  for (const track of learningTracks) {
    assert.ok(track.title.trim().length > 0);
    assert.ok(track.purpose.trim().length > 0);
    assert.ok(track.objectives.length >= 3);
    assert.ok(track.lessons.length >= 2, `${track.id} must contain at least two lessons`);

    const lessonsAreComplete = track.lessons.every((lesson) => {
      const titleIsPresent = lesson.title.trim().length > 0;
      const explanationIsSufficient = lesson.explanation.trim().length >= 100;
      const keyPointsAreComplete =
        lesson.keyPoints.length >= 2 &&
        lesson.keyPoints.every((point) => point.trim().length > 0);

      return titleIsPresent && explanationIsSufficient && keyPointsAreComplete;
    });
    assert.ok(lessonsAreComplete, `${track.id} contains an incomplete lesson`);

    const check = track.knowledgeCheck;
    assert.ok(check.question.trim().length > 0);
    assert.ok(check.options.length >= 3);
    assert.ok(Number.isInteger(check.correctOption));
    assert.ok(check.correctOption >= 0 && check.correctOption < check.options.length);
    assert.ok(check.explanation.trim().length >= 40);
    assert.ok(track.practice.trim().length > 0);
    assert.ok(track.evidenceBoundary.trim().length > 0);
  }
});
