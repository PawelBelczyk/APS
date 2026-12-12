import test from "node:test";
import assert from "node:assert/strict";
import { learningTracks } from "../src/data/learningCurriculum.ts";

test("program edukacyjny ma unikalne moduły i mierzalne cele nauczania", () => {
  assert.ok(learningTracks.length >= 5);
  assert.equal(new Set(learningTracks.map((track) => track.id)).size, learningTracks.length);

  for (const track of learningTracks) {
    assert.ok(track.title.trim().length > 0);
    assert.ok(track.purpose.trim().length > 0);
    assert.ok(track.objectives.length >= 3);
    assert.ok(track.objectives.every((objective) => objective.trim().length > 0));
    assert.ok(track.practice.trim().length > 0);
    assert.ok(track.evidenceBoundary.trim().length > 0);
  }
});

test("program odróżnia edukację od dokumentacji i decyzji klinicznej", () => {
  const text = learningTracks.map((track) => track.evidenceBoundary).join(" ").toLowerCase();
  assert.match(text, /edukacyjn/);
  assert.match(text, /chpl/);
  assert.match(text, /p1/);
});
