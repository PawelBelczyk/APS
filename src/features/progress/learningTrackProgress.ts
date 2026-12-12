export type LearningTrackAttempt = {
  attempts: number;
  correctAnswers: number;
  lastAttemptAt: string;
};

export type LearningTrackProgress = {
  version: 1;
  tracks: Record<string, LearningTrackAttempt>;
};

export type LearningTrackProgressSummary = {
  attemptedTracks: number;
  totalAttempts: number;
  correctAnswers: number;
};

export const LEARNING_TRACK_PROGRESS_STORAGE_KEY = "aps.learning-track-progress.v1";

export function createEmptyLearningTrackProgress(): LearningTrackProgress {
  return { version: 1, tracks: {} };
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
    if (!isRecord(parsed) || parsed.version !== 1 || !isRecord(parsed.tracks)) {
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
      ) {
        continue;
      }

      tracks[trackId] = {
        attempts: value.attempts,
        correctAnswers: value.correctAnswers,
        lastAttemptAt: value.lastAttemptAt,
      };
    }

    return { version: 1, tracks };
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
    version: 1,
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
