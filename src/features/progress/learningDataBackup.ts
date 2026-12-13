import {
  LEARNING_PROGRESS_STORAGE_KEY,
  parseLearningProgress,
} from "./learningProgress";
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
