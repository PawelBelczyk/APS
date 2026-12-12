export type LearningTrackAttempt = {
  attempts: number;
  correctAnswers: number;
  lastAttemptAt: string;
};

export type LearningTrackProgress = {
  version: 2;
  tracks: Record<string, LearningTrackAttempt>;
  completedLessons: Record<string, string[]>;
};

export type LearningTrackProgressSummary = {
  attemptedTracks: number;
  totalAttempts: number;
  correctAnswers: number;
};

export const LEARNING_TRACK_PROGRESS_STORAGE_KEY = "aps.learning-track-progress.v1";

export function createEmptyLearningTrackProgress(): LearningTrackProgress {
  return { version: 2, tracks: {}, completedLessons: {} };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isNonNegativeInteger(value: unknown): value is number {
  return typeof value === "number" && Number.isInteger(value) && value >= 0;
}

/** Invalid or partially corrupted browser data is ignored without breaking the Academy. */
export function parseLearningTrackProgress(serialized: string | null): LearningTrackProgress {
  if (!serialized) return createEmptyLearningTrackProgress();

  try {
    const parsed: unknown = JSON.parse(serialized);
    if (!isRecord(parsed) || (parsed.version !== 1 && parsed.version !== 2) || !isRecord(parsed.tracks)) {
      return createEmptyLearningTrackProgress();
    }

    const tracks: Record<string, LearningTrackAttempt> = {};
    for (const [trackId, value] of Object.entries(parsed.tracks)) {
      if (
        !isRecord(value) ||
        !isNonNegativeInteger(value.attempts) ||
        !isNonNegativeInteger(value.correctAnswers) ||
        value.correctAnswers > value.attempts ||
        typeof value.lastAttemptAt !== "string"
      ) continue;

      tracks[trackId] = {
        attempts: value.attempts,
        correctAnswers: value.correctAnswers,
        lastAttemptAt: value.lastAttemptAt,
      };
    }

    const completedLessons: Record<string, string[]> = {};
    if (parsed.version === 2 && isRecord(parsed.completedLessons)) {
      for (const [trackId, lessons] of Object.entries(parsed.completedLessons)) {
        if (Array.isArray(lessons)) {
          completedLessons[trackId] = [...new Set(lessons.filter(
            (lessonId): lessonId is string => typeof lessonId === "string" && lessonId.length > 0,
          ))];
        }
      }
    }

    return { version: 2, tracks, completedLessons };
  } catch {
    return createEmptyLearningTrackProgress();
  }
}

export function recordLearningTrackAnswer(
  progress: LearningTrackProgress,
  trackId: string,
  correct: boolean,
  attemptedAt = new Date().toISOString(),
): LearningTrackProgress {
  const previous = progress.tracks[trackId] ?? {
    attempts: 0,
    correctAnswers: 0,
    lastAttemptAt: attemptedAt,
  };

  return {
    ...progress,
    version: 2,
    tracks: {
      ...progress.tracks,
      [trackId]: {
        attempts: previous.attempts + 1,
        correctAnswers: previous.correctAnswers + (correct ? 1 : 0),
        lastAttemptAt: attemptedAt,
      },
    },
  };
}

export function setLearningLessonCompleted(
  progress: LearningTrackProgress,
  trackId: string,
  lessonId: string,
  completed: boolean,
): LearningTrackProgress {
  const current = progress.completedLessons[trackId] ?? [];
  const next = completed ? [...new Set([...current, lessonId])] : current.filter((id) => id !== lessonId);
  return {
    ...progress,
    version: 2,
    completedLessons: { ...progress.completedLessons, [trackId]: next },
  };
}

export function summarizeLearningTrackProgress(
  progress: LearningTrackProgress,
): LearningTrackProgressSummary {
  return Object.values(progress.tracks).reduce<LearningTrackProgressSummary>(
    (summary, track) => ({
      attemptedTracks: summary.attemptedTracks + (track.attempts > 0 ? 1 : 0),
      totalAttempts: summary.totalAttempts + track.attempts,
      correctAnswers: summary.correctAnswers + track.correctAnswers,
    }),
    { attemptedTracks: 0, totalAttempts: 0, correctAnswers: 0 },
  );
}
