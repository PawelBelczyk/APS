import test from "node:test";
import assert from "node:assert/strict";
import { qualificationAlgorithms } from "../src/data/qualificationAlgorithms.ts";
import {
  buildEvidenceRegistry,
  getEvidenceForAlgorithm,
} from "../src/data/evidenceRegistry.ts";

test("evidence registry consolidates URLs and retains algorithm provenance", () => {
  const registry = buildEvidenceRegistry(qualificationAlgorithms);
  const linkedDocuments = registry.filter((entry) => entry.url);
  const urls = linkedDocuments.map((entry) => entry.url);

  assert.equal(new Set(urls).size, urls.length);
  assert.ok(registry.length > 0);

  for (const entry of registry) {
    assert.equal(entry.reviewStatus, "pending_independent_review");
    assert.ok(entry.algorithmIds.length > 0);
    assert.ok(entry.algorithmVersions.length > 0);
    assert.ok(entry.declaredReviewDates.length > 0);
  }
});

test("algorithm evidence lookup includes rule citations", () => {
  const algorithm = qualificationAlgorithms.find((item) =>
    item.rules.some((rule) => rule.source.trim()),
  );

  assert.ok(algorithm);

  const entries = getEvidenceForAlgorithm(algorithm.id);
  assert.ok(entries.length > 0);
  assert.ok(
    entries.some((entry) =>
      entry.ruleReferences.some((reference) => reference.algorithmId === algorithm.id),
    ),
  );
});
