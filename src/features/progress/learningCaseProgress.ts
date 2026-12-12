import { learningCases } from "../../data/learningCases";

export type LearningCaseAttempt = {
  attempts: number;
  correct: number;
  lastAttemptAt: string;
};

export type LearningCaseProgress = {
  version: 1;
  cases: Record<string, LearningCaseAttempt>;
};

export const LEARNING_CASE_PROGRESS_STORAGE_KEY = "aps.learning-case-progress.v1";

export function createEmptyLearningCaseProgress(): LearningCaseProgress {
  return { version: 1, cases: {} };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isCount(value: unknown): value is number {
  return typeof value === "number" && Number.isSafeInteger(value) && value >= 0;
}

export function parseLearningCaseProgress(serialized: string | null): LearningCaseProgress {
  if (!serialized) return createEmptyLearningCaseProgress();

  try {
    const parsed: unknown = JSON.parse(serialized);
    if (!isRecord(parsed) || parsed.version !== 1 || !isRecord(parsed.cases)) {
      return createEmptyLearningCaseProgress();
    }

    const validIds = new Set(learningCases.map((item) => item.id));
    const cases: Record<string, LearningCaseAttempt> = {};
    for (const [id, value] of Object.entries(parsed.cases)) {
      if (
        !validIds.has(id) ||
        !isRecord(value) ||
        !isCount(value.attempts) ||
        !isCount(value.correct) ||
        value.correct > value.attempts ||
        typeof value.lastAttemptAt !== "string"
      ) continue;

      cases[id] = {
        attempts: value.attempts,
        correct: value.correct,
        lastAttemptAt: value.lastAttemptAt,
      };
    }

    return { version: 1, cases };
  } catch {
    return createEmptyLearningCaseProgress();
  }
}

export function recordLearningCaseAnswer(
  progress: LearningCaseProgress,
  caseId: string,
  correct: boolean,
  attemptedAt = new Date().toISOString(),
): LearningCaseProgress {
  if (!learningCases.some((item) => item.id === caseId)) return progress;
  const previous = progress.cases[caseId] ?? { attempts: 0, correct: 0, lastAttemptAt: attemptedAt };

  return {
    version: 1,
    cases: {
      ...progress.cases,
      [caseId]: {
        attempts: previous.attempts + 1,
        correct: previous.correct + (correct ? 1 : 0),
        lastAttemptAt: attemptedAt,
      },
    },
  };
}

export function summarizeLearningCaseProgress(progress: LearningCaseProgress) {
  return Object.values(progress.cases).reduce(
    (summary, item) => ({
      attemptedCases: summary.attemptedCases + (item.attempts > 0 ? 1 : 0),
      attempts: summary.attempts + item.attempts,
      correct: summary.correct + item.correct,
    }),
    { attemptedCases: 0, attempts: 0, correct: 0 },
  );
}
