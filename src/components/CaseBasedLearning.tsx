import { useEffect, useState } from "react";
import { learningCases } from "../data/learningCases";
import {
  createEmptyLearningCaseProgress,
  LEARNING_CASE_PROGRESS_STORAGE_KEY,
  parseLearningCaseProgress,
  recordLearningCaseAnswer,
  summarizeLearningCaseProgress,
} from "../features/progress/learningCaseProgress";
import { getLearningCasesForReview } from "../features/progress/learningCaseReview";

function readProgress() {
  if (typeof window === "undefined") return createEmptyLearningCaseProgress();
  try {
    return parseLearningCaseProgress(window.localStorage.getItem(LEARNING_CASE_PROGRESS_STORAGE_KEY));
  } catch {
    return createEmptyLearningCaseProgress();
  }
}

export default function CaseBasedLearning() {
  const [selectedId, setSelectedId] = useState(learningCases[0].id);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [reviewMode, setReviewMode] = useState(false);
  const [progress, setProgress] = useState(readProgress);
  const activeCase = learningCases.find((item) => item.id === selectedId) ?? learningCases[0];
  const summary = summarizeLearningCaseProgress(progress);
  const stats = progress.cases[activeCase.id];
  const isCorrect = selectedOption === activeCase.correctOption;
  const reviewQueue = getLearningCasesForReview(learningCases, progress);
  const visibleCases = reviewMode
    ? learningCases.filter((item) => reviewQueue.some((review) => review.id === item.id))
    : learningCases;
  const reviewPosition = reviewQueue.findIndex((item) => item.id === activeCase.id);
  const accuracy = summary.attempts > 0 ? Math.round((summary.correct / summary.attempts) * 100) : null;

  useEffect(() => {
    try {
      window.localStorage.setItem(LEARNING_CASE_PROGRESS_STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // The cases remain available if browser storage is disabled.
    }
  }, [progress]);

  function selectCase(id: string) {
    setSelectedId(id);
    setSelectedOption(null);
    setChecked(false);
  }

  function toggleReviewMode() {
    if (!reviewMode && reviewQueue.length > 0) {
      selectCase(reviewQueue[0].id);
    }
    setReviewMode((current) => !current);
  }

  function moveToNextReviewCase() {
    if (reviewQueue.length === 0) return;
    const next = reviewQueue[(reviewPosition + 1) % reviewQueue.length];
    selectCase(next.id);
  }

  return (
    <section className="academy-case-learning" aria-labelledby="academy-case-title">
      <div className="academy-case-heading">
        <div>
          <span className="training-kicker">NAUKA PRZEZ PRZYPADKI</span>
          <h2 id="academy-case-title">Podejmuj decyzje na podstawie dowodów</h2>
          <p>Krótkie scenariusze rozwijają analizę informacji, ocenę źródeł i rozpoznawanie granic pewności. Każdy kończy się omówieniem odpowiedzi.</p>
        </div>
        <div className="academy-case-summary" aria-live="polite">
          <strong>{summary.attemptedCases}/{learningCases.length}</strong>
          <span>przypadków przećwiczonych</span>
          <small>{summary.correct}/{summary.attempts} poprawnych odpowiedzi{accuracy === null ? "" : ` · ${accuracy}%`}</small>
          <button type="button" className="academy-review-toggle" onClick={toggleReviewMode} disabled={reviewQueue.length === 0 && !reviewMode}>
            {reviewMode ? "Pokaż wszystkie" : `Powtórz trudne (${reviewQueue.length})`}
          </button>
        </div>
      </div>

      {reviewMode && (
        <p className="academy-review-note" role="status">
          Tryb powtórki: pokazujesz przypadki, w których dotychczasowa skuteczność jest niższa niż 80%. Najpierw wyświetlane są najtrudniejsze.
        </p>
      )}

      <div className="academy-case-tabs" role="group" aria-label="Wybierz przypadek edukacyjny">
        {visibleCases.map((item) => {
          const index = learningCases.findIndex((candidate) => candidate.id === item.id);
          const itemStats = progress.cases[item.id];
          return (
            <button
              type="button"
              key={item.id}
              className={selectedId === item.id ? "academy-case-tab is-active" : "academy-case-tab"}
              aria-pressed={selectedId === item.id}
              onClick={() => selectCase(item.id)}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{item.title}</strong>
              <small>{itemStats ? `${itemStats.correct}/${itemStats.attempts} poprawnych` : `${item.estimatedMinutes} min`}</small>
            </button>
          );
        })}
      </div>

      <article className="academy-case-card">
        <div className="academy-case-meta">
          <span>{activeCase.competency}</span>
          <span>{activeCase.estimatedMinutes} min</span>
          {stats && <span>Próby: {stats.attempts}</span>}
          {reviewMode && reviewPosition >= 0 && <span>Powtórka {reviewPosition + 1}/{reviewQueue.length}</span>}
        </div>
        <p className="academy-case-brief">{activeCase.brief}</p>
        <h3>{activeCase.task}</h3>
        <fieldset className="academy-case-options" disabled={checked}>
          <legend className="visually-hidden">Wybierz najlepszą odpowiedź</legend>
          {activeCase.options.map((option, index) => (
            <label className={selectedOption === index ? "academy-case-option is-selected" : "academy-case-option"} key={option.label}>
              <input
                type="radio"
                name={`academy-case-${activeCase.id}`}
                checked={selectedOption === index}
                onChange={() => {
                  setSelectedOption(index);
                  setChecked(false);
                }}
              />
              <span>{option.label}</span>
            </label>
          ))}
        </fieldset>
        <div className="academy-case-actions">
          <button
            className="game-primary academy-case-submit"
            type="button"
            disabled={selectedOption === null || checked}
            onClick={() => {
              if (selectedOption === null) return;
              setProgress((current) => recordLearningCaseAnswer(current, activeCase.id, isCorrect));
              setChecked(true);
            }}
          >
            Sprawdź odpowiedź
          </button>
          {reviewMode && reviewQueue.length > 1 && (
            <button type="button" className="academy-review-next" onClick={moveToNextReviewCase}>
              Następny trudny przypadek →
            </button>
          )}
        </div>

        {checked && selectedOption !== null && (
          <div className={isCorrect ? "academy-case-feedback is-correct" : "academy-case-feedback is-review"} role="status" aria-live="polite">
            <strong>{isCorrect ? "Dobrze — właściwie rozpoznano problem." : "Warto przeanalizować ten przypadek ponownie."}</strong>
            <p>{activeCase.options[selectedOption].feedback}</p>
            <p>{activeCase.explanation}</p>
            <div><b>Zapamiętaj:</b> {activeCase.takeaway}</div>
          </div>
        )}
        <p className="academy-case-boundary"><strong>Granica zastosowania:</strong> {activeCase.boundary}</p>
      </article>
    </section>
  );
}
