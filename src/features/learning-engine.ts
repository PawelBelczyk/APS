import type { LearningCase } from "../data/learningCases";

export const LEARNING_PROGRESS_KEY = "aps-academy-learning-progress-v1";
const MAX_RECENT_QUESTIONS = 8;
const MAX_HISTORY_ENTRIES = 200;
const REVIEW_INTERVAL_DAYS = [1, 3, 7, 14, 30] as const;

export type QuestionProgress = {
  attempts: number;
  correct: number;
  incorrect: number;
  streak: number;
  intervalDays: number;
  dueAt: number | null;
  lastSeenAt: number | null;
  lastAnsweredAt: number | null;
  lastWasCorrect: boolean | null;
  masteredAt: number | null;
};

export type LearningProgress = {
  version: 1;
  questions: Record<string, QuestionProgress>;
  recentQuestionIds: string[];
  recentCompetencies: string[];
  history: Array<{ questionId: string; correct: boolean; answeredAt: number }>;
  session: { startedAt: number; answered: number; correct: number };
  updatedAt: number;
};

type StorageLike = Pick<Storage, "getItem" | "setItem">;

function emptyQuestionProgress(): QuestionProgress {
  return {
    attempts: 0,
    correct: 0,
    incorrect: 0,
    streak: 0,
    intervalDays: 0,
    dueAt: null,
    lastSeenAt: null,
    lastAnsweredAt: null,
    lastWasCorrect: null,
    masteredAt: null,
  };
}

export function createEmptyLearningProgress(now = Date.now()): LearningProgress {
  return {
    version: 1,
    questions: {},
    recentQuestionIds: [],
    recentCompetencies: [],
    history: [],
    session: { startedAt: now, answered: 0, correct: 0 },
    updatedAt: now,
  };
}

function getStorage(storage?: StorageLike): StorageLike | null {
  if (storage) return storage;
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

export function loadLearningProgress(storage?: StorageLike, now = Date.now()): LearningProgress {
  const target = getStorage(storage);
  if (!target) return createEmptyLearningProgress(now);

  try {
    const raw = target.getItem(LEARNING_PROGRESS_KEY);
    if (!raw) return createEmptyLearningProgress(now);
    const parsed: unknown = JSON.parse(raw);
    if (
      !parsed ||
      typeof parsed !== "object" ||
      (parsed as LearningProgress).version !== 1 ||
      typeof (parsed as LearningProgress).questions !== "object"
    ) {
      return createEmptyLearningProgress(now);
    }
    const state = parsed as LearningProgress;
    return {
      ...createEmptyLearningProgress(now),
      ...state,
      recentQuestionIds: Array.isArray(state.recentQuestionIds) ? state.recentQuestionIds.slice(-MAX_RECENT_QUESTIONS) : [],
      recentCompetencies: Array.isArray(state.recentCompetencies) ? state.recentCompetencies.slice(-2) : [],
      history: Array.isArray(state.history) ? state.history.slice(-MAX_HISTORY_ENTRIES) : [],
      session: state.session && typeof state.session.answered === "number"
        ? state.session
        : { startedAt: now, answered: 0, correct: 0 },
    };
  } catch {
    return createEmptyLearningProgress(now);
  }
}

export function saveLearningProgress(state: LearningProgress, storage?: StorageLike): void {
  const target = getStorage(storage);
  if (!target) return;
  try {
    target.setItem(LEARNING_PROGRESS_KEY, JSON.stringify(state));
  } catch {
    // Learning continues for this session if storage is unavailable or full.
  }
}

export function markQuestionSeen(
  state: LearningProgress,
  question: LearningCase,
  now = Date.now(),
): LearningProgress {
  const previous = state.questions[question.id] ?? emptyQuestionProgress();
  return {
    ...state,
    questions: {
      ...state.questions,
      [question.id]: { ...previous, lastSeenAt: now },
    },
    recentQuestionIds: [...state.recentQuestionIds.filter((id) => id !== question.id), question.id].slice(-MAX_RECENT_QUESTIONS),
    recentCompetencies: [...state.recentCompetencies, question.competency].slice(-2),
    updatedAt: now,
  };
}

export function recordQuestionAnswer(
  state: LearningProgress,
  questionId: string,
  isCorrect: boolean,
  now = Date.now(),
): LearningProgress {
  const previous = state.questions[questionId] ?? emptyQuestionProgress();
  const streak = isCorrect ? previous.streak + 1 : 0;
  const intervalDays = isCorrect
    ? REVIEW_INTERVAL_DAYS[Math.min(streak - 1, REVIEW_INTERVAL_DAYS.length - 1)]
    : 0;
  const dueAt = isCorrect ? now + intervalDays * 24 * 60 * 60 * 1000 : now + 2 * 60 * 1000;
  const question: QuestionProgress = {
    ...previous,
    attempts: previous.attempts + 1,
    correct: previous.correct + (isCorrect ? 1 : 0),
    incorrect: previous.incorrect + (isCorrect ? 0 : 1),
    streak,
    intervalDays,
    dueAt,
    lastAnsweredAt: now,
    lastWasCorrect: isCorrect,
    masteredAt: streak >= 3 ? now : null,
  };

  return {
    ...state,
    questions: { ...state.questions, [questionId]: question },
    history: [...state.history, { questionId, correct: isCorrect, answeredAt: now }].slice(-MAX_HISTORY_ENTRIES),
    session: {
      ...state.session,
      answered: state.session.answered + 1,
      correct: state.session.correct + (isCorrect ? 1 : 0),
    },
    updatedAt: now,
  };
}

function pick<T>(items: T[], random: () => number): T | undefined {
  if (items.length === 0) return undefined;
  return items[Math.min(items.length - 1, Math.floor(random() * items.length))];
}

export function selectNextQuestion(
  cases: LearningCase[],
  state: LearningProgress,
  now = Date.now(),
  random = Math.random,
): LearningCase | undefined {
  if (cases.length === 0) return undefined;

  const recent = new Set(state.recentQuestionIds);
  const recentCompetencies = state.recentCompetencies.slice(-2);
  const eligible = cases.filter((item) => item.id !== state.recentQuestionIds.at(-1));
  const notRecentlySeen = eligible.filter((item) => !recent.has(item.id));
  const base = notRecentlySeen.length > 0 ? notRecentlySeen : eligible.length > 0 ? eligible : cases;
  const diversified = base.filter((item) => !recentCompetencies.every((competency) => competency === item.competency));
  const pool = diversified.length > 0 ? diversified : base;

  const newQuestions = pool.filter((item) => (state.questions[item.id]?.attempts ?? 0) === 0);
  const failedQuestions = pool.filter((item) => state.questions[item.id]?.lastWasCorrect === false);
  const dueQuestions = pool.filter((item) => {
    const progress = state.questions[item.id];
    return Boolean(progress && progress.attempts > 0 && progress.lastWasCorrect !== false && progress.dueAt !== null && progress.dueAt <= now);
  });

  // Desired mix: 50% new, 30% previously missed, 20% scheduled reviews.
  const availableBuckets = [
    { items: newQuestions, weight: 50 },
    { items: failedQuestions, weight: 30 },
    { items: dueQuestions, weight: 20 },
  ].filter((bucket) => bucket.items.length > 0);
  const totalWeight = availableBuckets.reduce((total, bucket) => total + bucket.weight, 0);
  let roll = random() * totalWeight;
  for (const bucket of availableBuckets) {
    roll -= bucket.weight;
    if (roll < 0) return pick(bucket.items, random);
  }

  return pick(pool, random);
}

export function getLearningSummary(state: LearningProgress) {
  const progress = Object.values(state.questions);
  const attempted = progress.filter((item) => item.attempts > 0);
  return {
    attemptedQuestions: attempted.length,
    masteredQuestions: attempted.filter((item) => item.streak >= 3).length,
    dueQuestions: attempted.filter((item) => item.dueAt !== null && item.dueAt <= Date.now()).length,
    totalAnswers: state.history.length,
    accuracy: state.session.answered > 0 ? Math.round((state.session.correct / state.session.answered) * 100) : 0,
  };
}
