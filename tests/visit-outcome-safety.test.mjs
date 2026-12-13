import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("post-qualification procedure checklist is only rendered after a correct proceed decision", async () => {
  const source = await readFile(new URL("../src/components/visit/VisitStages.tsx", import.meta.url), "utf8");
  assert.match(source, /\{isCorrect && choice === "proceed" && \(/);
  assert.match(source, /<summary>Lista kontrolna po pozytywnej kwalifikacji<\/summary>/);
});
