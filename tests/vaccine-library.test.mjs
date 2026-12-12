import test from "node:test";
import assert from "node:assert/strict";
import { qualificationAlgorithms } from "../src/data/qualificationAlgorithms.ts";

test("the educational vaccine library contains unique, explicitly draft algorithms", () => {
  assert.ok(qualificationAlgorithms.length > 0);
  const ids = qualificationAlgorithms.map((algorithm) => algorithm.id);
  assert.equal(new Set(ids).size, ids.length);

  for (const algorithm of qualificationAlgorithms) {
    assert.equal(algorithm.status, "draft_requires_pharmacist_review");
    assert.ok(algorithm.vaccine.trim().length > 0);
    assert.ok(algorithm.product.trim().length > 0);
    assert.ok(["routine", "post_exposure"].includes(algorithm.pathway));
    assert.ok(Array.isArray(algorithm.sources));
    assert.ok(Array.isArray(algorithm.questions));
    assert.ok(Array.isArray(algorithm.rules));
  }
});

test("algorithm source URLs are either absent or valid HTTP(S) links", () => {
  for (const algorithm of qualificationAlgorithms) {
    for (const source of algorithm.sources) {
      if (source.url) {
        assert.match(source.url, /^https?:\/\//);
      }
    }
  }
});
