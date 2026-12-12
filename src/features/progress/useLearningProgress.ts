import { useEffect, useState } from "react";
import {
  createEmptyLearningProgress,
  LEARNING_PROGRESS_STORAGE_KEY,
  parseLearningProgress,
  recordScenarioCompletion,
} from "./learningProgress";
import type { LearningProgress } from "./learningProgress";

export function useLearningProgress() {
  const [progress, setProgress] = useState<LearningProgress>(() => {
    if (typeof window === "undefined") return createEmptyLearningProgress();

    try {
      return parseLearningProgress(window.localStorage.getItem(LEARNING_PROGRESS_STORAGE_KEY));
    } catch {
      return createEmptyLearningProgress();
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(LEARNING_PROGRESS_STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Storage may be disabled or full. Training must remain usable without persistence.
    }
  }, [progress]);

  function recordCompletion(
    scenarioId: string,
    correct: boolean,
    score: number,
    mistakes: number,
  ) {
    setProgress((current) =>
      recordScenarioCompletion(current, scenarioId, correct, score, mistakes),
    );
  }

  return { progress, recordCompletion };
}
