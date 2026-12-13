import test from "node:test";
import assert from "node:assert/strict";
import { qualificationAlgorithms, evaluateAlgorithm } from "../src/data/qualificationAlgorithms.ts";

test("Vivotif acute illness deferral follows SmPC without an invented 38.5 C threshold", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "typhoid-vivotif-adults");
  assert.ok(algorithm);
  const acute = algorithm.questions.find((question) => question.id === "vivotif-acute-gi");
  assert.ok(acute);
  assert.match(acute.text, /ostra choroba przebiegająca z gorączką/);
  assert.doesNotMatch(acute.text, /38,5/);
  assert.equal(evaluateAlgorithm(algorithm, { "vivotif-acute-gi": "yes" }).outcome, "defer_and_reassess");
});

test("Vivotif immunodeficiency contraindication requires documented evidence", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "typhoid-vivotif-adults");
  assert.ok(algorithm);
  const question = algorithm.questions.find((item) => item.id === "vivotif-immunosuppression");
  assert.ok(question);
  assert.equal(question.evidenceRequirement, "documented");
  assert.equal(evaluateAlgorithm(algorithm, { "vivotif-immunosuppression": "yes" }).outcome, "do_not_vaccinate");
});

test("Vivotif product path retains oral Ty21a schedule and booster source", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "typhoid-vivotif-adults");
  assert.ok(algorithm);
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("dniach 1, 3 i 5")));
  assert.ok(algorithm.alwaysVerify.some((item) => item.includes("3 lata")));
  assert.ok(algorithm.sources.some((source) => source.url.includes("/38609/characteristic")));
});
