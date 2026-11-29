export type ScreeningAnswer = "yes" | "no" | "unknown";

export type AlgorithmOutcome =
  | "do_not_vaccinate"
  | "defer_and_reassess"
  | "medical_review"
  | "verify_eligibility"
  | "proceed_to_full_assessment";

export type EvidenceRequirement = "patient_reported_allowed" | "documented";

export type AlgorithmQuestion = {
  id: string;
  /** Minimal evidence level required before patient facts can prefill this question. */
  evidenceRequirement?: EvidenceRequirement;
  text: string;
  purpose: string;
  required?: boolean;
  showWhen?: { questionId: string; answer: ScreeningAnswer };
};

export type AlgorithmRule = {
  id: string;
  when: Array<{ questionId: string; answer: ScreeningAnswer }>;
  outcome: AlgorithmOutcome;
  explanation: string;
  source: string;
};

export type QualificationPathway = "routine" | "post_exposure";
export type VaccineType = "inactivated" | "mrna" | "live_attenuated" | "recombinant" | "conjugate" | "polysaccharide" | "mixed";

export type QualificationAlgorithm = {
  id: string;
  pathway: QualificationPathway;
  vaccineType: VaccineType;
  productId: string;
  vaccine: string;
  product: string;
  version: string;
  checkedAt: string;
  status: "draft_requires_pharmacist_review";
  indicationSummary: string;
  questions: AlgorithmQuestion[];
  rules: AlgorithmRule[];
  alwaysVerify: string[];
  sources: Array<{ label: string; url: string; sections: string[] }>;
  learningPoints?: string[];
};

/** Resolves the evidence level while legacy questions are being migrated to explicit metadata. */
export function requiresDocumentedEvidence(
  question: Pick<AlgorithmQuestion, "evidenceRequirement" | "text" | "purpose">,
): boolean {
  if (question.evidenceRequirement) return question.evidenceRequirement === "documented";
  return /dokument|potwierdz|zweryfikuj/i.test(`${question.text} ${question.purpose}`);
}
