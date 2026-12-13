import { LEARNING_PROGRESS_STORAGE_KEY, parseLearningProgress } from "./learningProgress";
import {
  LEARNING_TRACK_PROGRESS_STORAGE_KEY,
  parseLearningTrackProgress,
} from "./learningTrackProgress";
import {
  LEARNING_CASE_PROGRESS_STORAGE_KEY,
  parseLearningCaseProgress,
} from "./learningCaseProgress";

export const LEARNING_BACKUP_FORMAT = "akademia-aps-learning-progress";

export type LearningProgressStorage = Pick<Storage, "getItem">;

export type LearningProgressBackup = {
  format: typeof LEARNING_BACKUP_FORMAT;
  version: 1;
  exportedAt: string;
  includesPatientData: false;
  progress: {
    scenarios: ReturnType<typeof parseLearningProgress>;
    tracks: ReturnType<typeof parseLearningTrackProgress>;
    cases: ReturnType<typeof parseLearningCaseProgress>;
  };
};

function readStorageValue(
  storage: LearningProgressStorage,
  key: string,
): string | null {
  try {
    return storage.getItem(key);
  } catch {
    return null;
  }
}

/** Creates a portable backup of learning statistics only; patient profiles are excluded. */
export function createLearningProgressBackup(
  storage: LearningProgressStorage,
  exportedAt = new Date().toISOString(),
): string {
  const backup: LearningProgressBackup = {
    format: LEARNING_BACKUP_FORMAT,
    version: 1,
    exportedAt,
    includesPatientData: false,
    progress: {
      scenarios: parseLearningProgress(
        readStorageValue(storage, LEARNING_PROGRESS_STORAGE_KEY),
      ),
      tracks: parseLearningTrackProgress(
        readStorageValue(storage, LEARNING_TRACK_PROGRESS_STORAGE_KEY),
      ),
      cases: parseLearningCaseProgress(
        readStorageValue(storage, LEARNING_CASE_PROGRESS_STORAGE_KEY),
      ),
    },
  };

  return JSON.stringify(backup, null, 2);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/** Validates and normalizes a backup before it can replace browser learning progress. */
export function parseLearningProgressBackup(
  serialized: string,
): LearningProgressBackup | null {
  try {
    const parsed: unknown = JSON.parse(serialized);
    if (
      !isRecord(parsed) ||
      parsed.format !== LEARNING_BACKUP_FORMAT ||
      parsed.version !== 1 ||
      typeof parsed.exportedAt !== "string" ||
      !Number.isFinite(Date.parse(parsed.exportedAt)) ||
      parsed.includesPatientData !== false ||
      !isRecord(parsed.progress)
    ) {
      return null;
    }

    const { scenarios, tracks, cases } = parsed.progress;
    if (
      !isRecord(scenarios) ||
      scenarios.version !== 1 ||
      !isRecord(tracks) ||
      (tracks.version !== 1 && tracks.version !== 2) ||
      !isRecord(cases) ||
      cases.version !== 1
    ) {
      return null;
    }

    return {
      format: LEARNING_BACKUP_FORMAT,
      version: 1,
      exportedAt: parsed.exportedAt,
      includesPatientData: false,
      progress: {
        scenarios: parseLearningProgress(JSON.stringify(scenarios)),
        tracks: parseLearningTrackProgress(JSON.stringify(tracks)),
        cases: parseLearningCaseProgress(JSON.stringify(cases)),
      },
    };
  } catch {
    return null;
  }
}


export type LearningProgressWritableStorage = Pick<
  Storage,
  "getItem" | "setItem" | "removeItem"
>;

/**
 * Restores all learning stores together. If a browser quota/security error occurs
 * during a write, previously stored values are restored before the error is rethrown.
 */
export function restoreLearningProgressBackup(
  storage: LearningProgressWritableStorage,
  backup: LearningProgressBackup,
): void {
  const entries = [
    [LEARNING_PROGRESS_STORAGE_KEY, JSON.stringify(backup.progress.scenarios)],
    [LEARNING_TRACK_PROGRESS_STORAGE_KEY, JSON.stringify(backup.progress.tracks)],
    [LEARNING_CASE_PROGRESS_STORAGE_KEY, JSON.stringify(backup.progress.cases)],
  ] as const;

  const previous = entries.map(([key]) => [key, storage.getItem(key)] as const);

  try {
    for (const [key, value] of entries) {
      storage.setItem(key, value);
    }
  } catch (error) {
    for (const [key, value] of previous) {
      try {
        if (value === null) storage.removeItem(key);
        else storage.setItem(key, value);
      } catch {
        // Best-effort rollback; preserve the original storage error for the UI.
      }
    }
    throw error;
  }
}
