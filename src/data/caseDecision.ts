import type { QualificationOutcome } from "./cases/shared";
import type { AlgorithmOutcome } from "./qualification/types";

export type CaseDecisionChoice = "hold" | "consult" | "proceed" | "redirect";

/**
 * Maps the authored clinical learning objective of a patient case
 * to the choice the learner is expected to make.
 * Random operational events must never be passed into this function.
 */
export function getCaseDecisionChoice(outcome: QualificationOutcome): CaseDecisionChoice {
  switch (outcome) {
    case "consult":
      return "consult";
    case "out_of_scope":
      return "redirect";
    case "proceed":
      return "proceed";
    case "defer":
    case "need_more_information":
    default:
      return "hold";
  }
}


/** Przekłada wynik przesiewowego algorytmu na decyzję ocenianą w symulatorze. */
export function getAlgorithmDecisionChoice(outcome: AlgorithmOutcome): CaseDecisionChoice {
  switch (outcome) {
    case "medical_review":
    case "do_not_vaccinate":
      return "consult";
    case "proceed_to_full_assessment":
      return "proceed";
    case "defer_and_reassess":
    case "verify_eligibility":
    default:
      return "hold";
  }
}


/**
 * A qualification outcome is intentionally broader than the final operational
 * action. For example, medical_review may mean consultation or urgent referral.
 */
export function isAlgorithmOutcomeCompatibleWithCase(
  algorithmOutcome: AlgorithmOutcome,
  caseOutcome: QualificationOutcome,
): boolean {
  const choice = getCaseDecisionChoice(caseOutcome);
  switch (algorithmOutcome) {
    case "proceed_to_full_assessment":
      return choice === "proceed";
    case "defer_and_reassess":
      return choice === "hold";
    case "verify_eligibility":
      return choice === "hold" || choice === "consult" || choice === "redirect";
    case "medical_review":
      return choice === "consult" || choice === "redirect";
    case "do_not_vaccinate":
      return choice === "hold" || choice === "consult";
    default:
      return false;
  }
}
