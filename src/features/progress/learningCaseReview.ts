import type { LearningCase } from "../../data/learningCases";
import type { LearningCaseProgress } from "./learningCaseProgress";

export type LearningCaseReviewItem = {
  id: string;
  accuracy: number;
  attempts: number;
};

export function getLearningCasesForReview(
  cases: LearningCase[],
  progress: LearningCaseProgress,
  accuracyThreshold = 0.8,
): LearningCaseReviewItem[] {
  return cases
    .flatMap((item) => {
      const result = progress.cases[item.id];
      if (!result || result.attempts === 0) return [];
      return [{
        id: item.id,
        accuracy: result.correct / result.attempts,
        attempts: result.attempts,
      }];
    })
    .filter((item) => item.accuracy < accuracyThreshold)
    .sort((a, b) => a.accuracy - b.accuracy || b.attempts - a.attempts);
}
