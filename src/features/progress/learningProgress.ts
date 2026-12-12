export type ScenarioLearningProgress = {
  attempts: number;
  correctDecisions: number;
  totalScore: number;
  totalMistakes: number;
  bestScore: number;
  lastCompletedAt: string;
};

export type LearningProgress = {
  version: 1;
  scenarios: Record<string, ScenarioLearningProgress>;
};

export type LearningProgressSummary = {
  attemptedScenarios: number;
  totalAttempts: number;
  correctDecisions: number;
  totalScore: number;
  totalMistakes: number;
};

export const LEARNING_PROGRESS_STORAGE_KEY = "aps.learning-progress.v1";

export function createEmptyLearningProgress(): LearningProgress {
  return { version: 1, scenarios: {} };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isNonNegativeInteger(value: unknown): value is number {
  return typeof value === "number" && Number.isInteger(value) && value >= 0;
}

/** Invalid, old, or partially corrupted browser data is ignored safely. */
export function parseLearningProgress(serialized: string | null): LearningProgress {
  if (!serialized) return createEmptyLearningProgress();

  try {
    const parsed: unknown = JSON.parse(serialized);
    if (!isRecord(parsed) || parsed.version !== 1 || !isRecord(parsed.scenarios)) {
      return createEmptyLearningProgress();
    }

    const scenarios: Record<string, ScenarioLearningProgress> = {};
    for (const [scenarioId, value] of Object.entries(parsed.scenarios)) {
      if (
        !isRecord(value) ||
        !isNonNegativeInteger(value.attempts) ||
        !isNonNegativeInteger(value.correctDecisions) ||
        !isNonNegativeInteger(value.totalScore) ||
        !isNonNegativeInteger(value.totalMistakes) ||
        !isNonNegativeInteger(value.bestScore) ||
        typeof value.lastCompletedAt !== "string" ||
        value.correctDecisions > value.attempts
      ) {
        continue;
      }

      scenarios[scenarioId] = {
        attempts: value.attempts,
        correctDecisions: value.correctDecisions,
        totalScore: value.totalScore,
        totalMistakes: value.totalMistakes,
        bestScore: value.bestScore,
        lastCompletedAt: value.lastCompletedAt,
      };
    }

    return { version: 1, scenarios };
  } catch {
    return createEmptyLearningProgress();
  }
}

export function recordScenarioCompletion(
  progress: LearningProgress,
  scenarioId: string,
  correct: boolean,
  score: number,
  mistakes: number,
  completedAt = new Date().toISOString(),
): LearningProgress {
  const previous = progress.scenarios[scenarioId] ?? {
    attempts: 0,
    correctDecisions: 0,
    totalScore: 0,
    totalMistakes: 0,
    bestScore: 0,
    lastCompletedAt: completedAt,
  };

  return {
    version: 1,
    scenarios: {
      ...progress.scenarios,
      [scenarioId]: {
        attempts: previous.attempts + 1,
        correctDecisions: previous.correctDecisions + (correct ? 1 : 0),
        totalScore: previous.totalScore + Math.max(0, score),
        totalMistakes: previous.totalMistakes + Math.max(0, mistakes),
        bestScore: Math.max(previous.bestScore, Math.max(0, score)),
        lastCompletedAt: completedAt,
      },
    },
  };
}

/**
 * Returns scenarios whose recorded decision accuracy is below the review threshold.
 * This is a revision aid, not a measure of overall clinical competence.
 */
export function getScenariosForReview(
  progress: LearningProgress,
  scenarioIds: string[],
  minimumAccuracy = 0.8,
): string[] {
  return scenarioIds.filter((scenarioId) => {
    const item = progress.scenarios[scenarioId];
    return Boolean(
      item &&
      item.attempts > 0 &&
      item.correctDecisions / item.attempts < minimumAccuracy,
    );
  });
}

export function summarizeLearningProgress(
  progress: LearningProgress,
): LearningProgressSummary {
  const entries = Object.values(progress.scenarios);

  return entries.reduce<LearningProgressSummary>(
    (summary, item) => ({
      attemptedScenarios: summary.attemptedScenarios + (item.attempts > 0 ? 1 : 0),
      totalAttempts: summary.totalAttempts + item.attempts,
      correctDecisions: summary.correctDecisions + item.correctDecisions,
      totalScore: summary.totalScore + item.totalScore,
      totalMistakes: summary.totalMistakes + item.totalMistakes,
    }),
    {
      attemptedScenarios: 0,
      totalAttempts: 0,
      correctDecisions: 0,
      totalScore: 0,
      totalMistakes: 0,
    },
  );
}
