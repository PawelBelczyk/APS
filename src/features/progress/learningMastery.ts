import type { LearningCase } from "../../data/learningCases";

export type LearningMasteryAttempt = {
  attempts: number;
  correct: number;
  consecutiveCorrect: number;
  wrongOptions: Record<string, number>;
  lastAttemptAt: string;
  nextReviewAt: string;
  intervalDays: number;
};

export type LearningMasteryState = {
  version: 1;
  cases: Record<string, LearningMasteryAttempt>;
};

export const LEARNING_MASTERY_STORAGE_KEY = "aps.learning-mastery.v1";
const REVIEW_INTERVALS_DAYS = [1, 3, 7, 14, 30] as const;

export function createEmptyLearningMasteryState(): LearningMasteryState {
  return { version: 1, cases: {} };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isNonNegativeInteger(value: unknown): value is number {
  return typeof value === "number" && Number.isSafeInteger(value) && value >= 0;
}

function isValidDate(value: unknown): value is string {
  return typeof value === "string" && Number.isFinite(Date.parse(value));
}

export function parseLearningMasteryState(serialized: string | null, cases: LearningCase[]): LearningMasteryState {
  if (!serialized) return createEmptyLearningMasteryState();
  try {
    const parsed: unknown = JSON.parse(serialized);
    if (!isRecord(parsed) || parsed.version !== 1 || !isRecord(parsed.cases)) {
      return createEmptyLearningMasteryState();
    }
    const validIds = new Set(cases.map((item) => item.id));
    const result: Record<string, LearningMasteryAttempt> = {};
    for (const [id, value] of Object.entries(parsed.cases)) {
      if (!validIds.has(id) || !isRecord(value) || !isNonNegativeInteger(value.attempts) ||
        !isNonNegativeInteger(value.correct) || value.correct > value.attempts ||
        !isNonNegativeInteger(value.consecutiveCorrect) || value.consecutiveCorrect > value.correct ||
        !isRecord(value.wrongOptions) || !isValidDate(value.lastAttemptAt) ||
        !isValidDate(value.nextReviewAt) || !isNonNegativeInteger(value.intervalDays)) continue;
      const wrongOptions: Record<string, number> = {};
      for (const [option, count] of Object.entries(value.wrongOptions)) {
        if (/^\\d+$/.test(option) && isNonNegativeInteger(count)) wrongOptions[option] = count;
      }
      result[id] = {
        attempts: value.attempts,
        correct: value.correct,
        consecutiveCorrect: value.consecutiveCorrect,
        wrongOptions,
        lastAttemptAt: value.lastAttemptAt,
        nextReviewAt: value.nextReviewAt,
        intervalDays: value.intervalDays,
      };
    }
    return { version: 1, cases: result };
  } catch {
    return createEmptyLearningMasteryState();
  }
}

export function recordLearningMasteryAnswer(
  state: LearningMasteryState,
  caseId: string,
  selectedOption: number,
  correctOption: number,
  attemptedAt = new Date().toISOString(),
): LearningMasteryState {
  if (!Number.isSafeInteger(selectedOption) || selectedOption < 0 ||
    !Number.isSafeInteger(correctOption) || correctOption < 0 ||
    !Number.isFinite(Date.parse(attemptedAt))) return state;
  const previous = state.cases[caseId] ?? {
    attempts: 0, correct: 0, consecutiveCorrect: 0, wrongOptions: {},
    lastAttemptAt: attemptedAt, nextReviewAt: attemptedAt, intervalDays: 0,
  };
  const isCorrect = selectedOption === correctOption;
  const consecutiveCorrect = isCorrect ? previous.consecutiveCorrect + 1 : 0;
  const intervalDays = isCorrect
    ? REVIEW_INTERVALS_DAYS[Math.min(consecutiveCorrect - 1, REVIEW_INTERVALS_DAYS.length - 1)]
    : 1;
  const nextReviewAt = new Date(Date.parse(attemptedAt) + intervalDays * 86_400_000).toISOString();
  const wrongOptions = isCorrect ? previous.wrongOptions : {
    ...previous.wrongOptions,
    [String(selectedOption)]: (previous.wrongOptions[String(selectedOption)] ?? 0) + 1,
  };
  return {
    version: 1,
    cases: {
      ...state.cases,
      [caseId]: {
        attempts: previous.attempts + 1,
        correct: previous.correct + (isCorrect ? 1 : 0),
        consecutiveCorrect,
        wrongOptions,
        lastAttemptAt: attemptedAt,
        nextReviewAt,
        intervalDays,
      },
    },
  };
}

export type AdaptiveLearningQueueItem = {
  id: string;
  accuracy: number;
  attempts: number;
  wrongAnswers: number;
  dueAt: string;
  overdue: boolean;
};

export function getAdaptiveLearningQueue(
  cases: LearningCase[],
  state: LearningMasteryState,
  now = new Date().toISOString(),
): AdaptiveLearningQueueItem[] {
  const nowMs = Date.parse(now);
  if (!Number.isFinite(nowMs)) return [];
  return cases.flatMap((item) => {
    const attempt = state.cases[item.id];
    if (!attempt || attempt.attempts === 0) return [];
    const accuracy = attempt.correct / attempt.attempts;
    const overdue = Date.parse(attempt.nextReviewAt) <= nowMs;
    if (!overdue && accuracy >= 0.8 && attempt.consecutiveCorrect >= 2) return [];
    return [{
      id: item.id,
      accuracy,
      attempts: attempt.attempts,
      wrongAnswers: attempt.attempts - attempt.correct,
      dueAt: attempt.nextReviewAt,
      overdue,
    }];
  }).sort((a, b) =>
    Number(b.overdue) - Number(a.overdue) ||
    b.wrongAnswers - a.wrongAnswers ||
    a.accuracy - b.accuracy ||
    Date.parse(a.dueAt) - Date.parse(b.dueAt)
  );
}

export function summarizeCompetencyWeaknesses(
  cases: LearningCase[],
  state: LearningMasteryState,
) {
  const groups = new Map<string, { competency: string; attempts: number; wrongAnswers: number; caseIds: string[] }>();
  for (const item of cases) {
    const attempt = state.cases[item.id];
    if (!attempt) continue;
    const group = groups.get(item.competency) ?? {
      competency: item.competency, attempts: 0, wrongAnswers: 0, caseIds: [],
    };
    group.attempts += attempt.attempts;
    group.wrongAnswers += attempt.attempts - attempt.correct;
    group.caseIds.push(item.id);
    groups.set(item.competency, group);
  }
  return [...groups.values()]
    .filter((group) => group.attempts > 0)
    .map((group) => ({ ...group, errorRate: group.wrongAnswers / group.attempts }))
    .sort((a, b) => b.errorRate - a.errorRate || b.wrongAnswers - a.wrongAnswers);
}
