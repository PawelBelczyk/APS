import test from "node:test";
import assert from "node:assert/strict";
import { patients } from "../src/data/patients.ts";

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
