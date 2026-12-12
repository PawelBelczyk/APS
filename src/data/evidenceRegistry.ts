import { qualificationAlgorithms } from "./qualificationAlgorithms";
import type { QualificationAlgorithm } from "./qualification/types";

export type EvidenceRegistryEntry = {
  id: string;
  label: string;
  url?: string;
  sections: string[];
  sourceKind: "document" | "rule_citation";
  algorithmIds: string[];
  algorithmVersions: string[];
  declaredReviewDates: string[];
  ruleReferences: Array<{ algorithmId: string; ruleId: string }>;
  reviewStatus: "pending_independent_review";
};

function normalize(value: string): string {
  return value.trim().toLocaleLowerCase("pl").replace(/\s+/g, " ");
}

function makeId(key: string): string {
  const slug = key
    .toLocaleLowerCase("pl")
    .replace(/^https?:\/\//, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 64);

  return `evidence-${slug || "reference"}`;
}

/**
 * Builds one auditable index from linked algorithm documents and rule citations.
 * Dates are algorithm-declared review dates, not proof that the external source
 * itself was independently checked.
 */
export function buildEvidenceRegistry(
  algorithms: QualificationAlgorithm[],
): EvidenceRegistryEntry[] {
  const entries = new Map<string, EvidenceRegistryEntry>();

  const ensure = (
    key: string,
    details: Pick<EvidenceRegistryEntry, "label" | "url" | "sections" | "sourceKind">,
    algorithm: QualificationAlgorithm,
  ) => {
    let entry = entries.get(key);

    if (!entry) {
      entry = {
        id: makeId(key),
        label: details.label,
        url: details.url,
        sections: [],
        sourceKind: details.sourceKind,
        algorithmIds: [],
        algorithmVersions: [],
        declaredReviewDates: [],
        ruleReferences: [],
        reviewStatus: "pending_independent_review",
      };
      entries.set(key, entry);
    }

    entry.sections = [...new Set([...entry.sections, ...details.sections])];

    if (!entry.algorithmIds.includes(algorithm.id)) {
      entry.algorithmIds.push(algorithm.id);
    }
    if (!entry.algorithmVersions.includes(algorithm.version)) {
      entry.algorithmVersions.push(algorithm.version);
    }
    if (!entry.declaredReviewDates.includes(algorithm.checkedAt)) {
      entry.declaredReviewDates.push(algorithm.checkedAt);
    }

    return entry;
  };

  for (const algorithm of algorithms) {
    for (const source of algorithm.sources) {
      const key = source.url
        ? `url:${source.url}`
        : `label:${normalize(source.label)}`;

      ensure(
        key,
        {
          label: source.label,
          url: source.url,
          sections: source.sections,
          sourceKind: "document",
        },
        algorithm,
      );
    }

    for (const rule of algorithm.rules) {
      const citation = rule.source.trim();
      if (!citation) continue;

      const linkedSource = algorithm.sources.find(
        (source) =>
          normalize(source.label) === normalize(citation) ||
          normalize(citation).includes(normalize(source.label)),
      );
      const key = linkedSource?.url
        ? `url:${linkedSource.url}`
        : `citation:${normalize(citation)}`;

      const entry = ensure(
        key,
        {
          label: linkedSource?.label ?? citation,
          url: linkedSource?.url,
          sections: linkedSource?.sections ?? [],
          sourceKind: linkedSource ? "document" : "rule_citation",
        },
        algorithm,
      );

      if (
        !entry.ruleReferences.some(
          (item) => item.algorithmId === algorithm.id && item.ruleId === rule.id,
        )
      ) {
        entry.ruleReferences.push({ algorithmId: algorithm.id, ruleId: rule.id });
      }
    }
  }

  return [...entries.values()].sort((a, b) => a.label.localeCompare(b.label, "pl"));
}

export const evidenceRegistry = buildEvidenceRegistry(qualificationAlgorithms);

export function getEvidenceForAlgorithm(algorithmId: string): EvidenceRegistryEntry[] {
  return evidenceRegistry.filter((entry) => entry.algorithmIds.includes(algorithmId));
}
