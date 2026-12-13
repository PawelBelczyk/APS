import { useEffect, useState } from "react";
import { learningCases } from "../data/learningCases";
import { learningCaseInterviews } from "../data/learningCaseInterviews";
import InteractivePatientInterview from "./InteractivePatientInterview";
import {
  createEmptyLearningCaseProgress,
  LEARNING_CASE_PROGRESS_STORAGE_KEY,
  parseLearningCaseProgress,
  recordLearningCaseAnswer,
  summarizeLearningCaseProgress,
} from "../features/progress/learningCaseProgress";
import {
  createEmptyLearningMasteryState,
  getAdaptiveLearningQueue,
  LEARNING_MASTERY_STORAGE_KEY,
  parseLearningMasteryState,
  recordLearningMasteryAnswer,
  summarizeCompetencyWeaknesses,
} from "../features/progress/learningMastery";

function readMastery() {
  if (typeof window === "undefined") return createEmptyLearningMasteryState();
  try {
    return parseLearningMasteryState(window.localStorage.getItem(LEARNING_MASTERY_STORAGE_KEY), learningCases);
  } catch {
    return createEmptyLearningMasteryState();
  }
}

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
  const [interviewComplete, setInterviewComplete] = useState(false);
  const [reasoning, setReasoning] = useState("");
  const [reviewMode, setReviewMode] = useState(false);
  const [progress, setProgress] = useState(readProgress);
  const [mastery, setMastery] = useState(readMastery);
  const activeCase = learningCases.find((item) => item.id === selectedId) ?? learningCases[0];
  const summary = summarizeLearningCaseProgress(progress);
  const stats = progress.cases[activeCase.id];
  const isCorrect = selectedOption === activeCase.correctOption;
  const reviewQueue = getAdaptiveLearningQueue(learningCases, mastery);
  const competencyWeaknesses = summarizeCompetencyWeaknesses(learningCases, mastery);
  const masteryAttempts = Object.values(mastery.cases).reduce((total, item) => total + item.attempts, 0);
  const masteryErrors = Object.values(mastery.cases).reduce((total, item) => total + item.attempts - item.correct, 0);
  const visibleCases = reviewMode
    ? learningCases.filter((item) => reviewQueue.some((review) => review.id === item.id))
    : learningCases;
  const reviewPosition = reviewQueue.findIndex((item) => item.id === activeCase.id);
  const visibleCasePosition = visibleCases.findIndex((item) => item.id === activeCase.id);
  const accuracy = summary.attempts > 0 ? Math.round((summary.correct / summary.attempts) * 100) : null;

  useEffect(() => {
    try {
      window.localStorage.setItem(LEARNING_CASE_PROGRESS_STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // The cases remain available if browser storage is disabled.
    }
  }, [progress]);

  useEffect(() => {
    try {
      window.localStorage.setItem(LEARNING_MASTERY_STORAGE_KEY, JSON.stringify(mastery));
    } catch {
      // Learning remains available when browser storage is disabled.
    }
  }, [mastery]);

  function selectCase(id: string) {
    setSelectedId(id);
    setSelectedOption(null);
    setChecked(false);
    setInterviewComplete(false);
    setReasoning("");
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
          <h2 id="academy-case-title">Ćwicz właściwe postępowanie</h2>
          <p>Przeczytaj sytuację, wybierz najlepszy kolejny krok i sprawdź, jak wykorzystać tę wiedzę w aptece.</p>
        </div>
        <div className="academy-case-summary" aria-live="polite">
          <strong>{summary.attemptedCases}/{learningCases.length}</strong>
          <span>przypadków przećwiczonych</span>
          <small>{summary.correct}/{summary.attempts} poprawnych odpowiedzi{accuracy === null ? "" : ` · ${accuracy}%`}</small>
          <small>{masteryAttempts} prób adaptacyjnych · {masteryErrors} błędów do utrwalenia</small>
          <button type="button" className="academy-review-toggle" onClick={toggleReviewMode} disabled={reviewQueue.length === 0 && !reviewMode}>
            {reviewMode ? "Pokaż wszystkie" : `Powtórz trudne (${reviewQueue.length})`}
          </button>
        </div>
      </div>

      {competencyWeaknesses.length > 0 && (
        <section className="academy-mastery-overview" aria-label="Obszary do utrwalenia">
          <div className="academy-mastery-overview-heading">
            <strong>Obszary do utrwalenia</strong>
            <span>Na podstawie zapisanych odpowiedzi, nie deklarowanej samooceny.</span>
          </div>
          <ul>
            {competencyWeaknesses.slice(0, 3).map((item) => (
              <li key={item.competency}>
                <span>{item.competency}</span>
                <strong>{item.wrongAnswers}/{item.attempts} błędnych</strong>
              </li>
            ))}
          </ul>
        </section>
      )}

      {reviewMode && (
        <p className="academy-review-note" role="status">
          <strong>Tryb powtórki:</strong> wracasz do przypadków, w których wcześniej najtrudniej było wybrać właściwy krok.
        </p>
      )}

      <nav className="academy-case-navigation" aria-label="Nawigacja po przypadkach">
        <button type="button" className="academy-review-next" disabled={visibleCasePosition <= 0} onClick={() => selectCase(visibleCases[visibleCasePosition - 1]?.id ?? activeCase.id)}>← Poprzedni</button>
        <strong>Przypadek {visibleCasePosition + 1} z {visibleCases.length}: {activeCase.title}</strong>
        <button type="button" className="academy-review-next" disabled={visibleCasePosition >= visibleCases.length - 1} onClick={() => selectCase(visibleCases[visibleCasePosition + 1]?.id ?? activeCase.id)}>Następny →</button>
      </nav>

      <article className="academy-case-card">
        <div className="academy-case-meta">
          <span>{activeCase.competency}</span>
          <span>{activeCase.estimatedMinutes} min</span>
          {stats && <span>Próby: {stats.attempts}</span>}
          {reviewMode && reviewPosition >= 0 && <span>Powtórka {reviewPosition + 1}/{reviewQueue.length}</span>}
          {mastery.cases[activeCase.id] && <span>Skuteczność: {Math.round((mastery.cases[activeCase.id].correct / mastery.cases[activeCase.id].attempts) * 100)}%</span>}
        </div>
        <p className="academy-case-brief">{activeCase.brief}</p>
        {mastery.cases[activeCase.id] && (
          <section className="academy-case-mastery" aria-label="Historia nauki tego przypadku">
            <div><span>Próby</span><strong>{mastery.cases[activeCase.id].attempts}</strong></div>
            <div><span>Błędne odpowiedzi</span><strong>{mastery.cases[activeCase.id].attempts - mastery.cases[activeCase.id].correct}</strong></div>
            <div><span>Kolejna powtórka</span><strong>{new Date(mastery.cases[activeCase.id].nextReviewAt).toLocaleDateString("pl-PL")}</strong></div>
            {Object.keys(mastery.cases[activeCase.id].wrongOptions).length > 0 && (
              <div className="academy-case-wrong-options">
                <span>Wcześniejsze błędne wybory</span>
                <ul>{Object.entries(mastery.cases[activeCase.id].wrongOptions).map(([index, count]) => (
                  <li key={index}>{activeCase.options[Number(index)]?.label ?? "Nieznana odpowiedź"} · {count}×</li>
                ))}</ul>
              </div>
            )}
          </section>
        )}
        {learningCaseInterviews[activeCase.id] && (
          <InteractivePatientInterview key={activeCase.id} caseId={activeCase.id} completed={interviewComplete} onComplete={() => setInterviewComplete(true)} />
        )}
        <h3>{activeCase.task}</h3>
        <fieldset className="academy-case-options" disabled={checked || (Boolean(learningCaseInterviews[activeCase.id]) && !interviewComplete)}>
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
        <section className="academy-case-reasoning" aria-labelledby="academy-case-reasoning-title">
          <label htmlFor="academy-case-reasoning-input" id="academy-case-reasoning-title">
            Zanim sprawdzisz odpowiedź: dlaczego wybierasz ten krok?
          </label>
          <textarea
            id="academy-case-reasoning-input"
            value={reasoning}
            onChange={(event) => setReasoning(event.target.value)}
            disabled={checked}
            maxLength={500}
            rows={3}
            placeholder="Zapisz krótko, które informacje z przypadku wpłynęły na Twoją decyzję…"
          />
          <small>To ćwiczenie refleksji — treść pozostaje w tej sesji i nie jest oceniana automatycznie.</small>
        </section>
        <div className="academy-case-actions">
          <button
            className="game-primary academy-case-submit"
            type="button"
            disabled={selectedOption === null || checked || (Boolean(learningCaseInterviews[activeCase.id]) && !interviewComplete)}
            onClick={() => {
              if (selectedOption === null) return;
              setProgress((current) => recordLearningCaseAnswer(current, activeCase.id, isCorrect));
              setMastery((current) => recordLearningMasteryAnswer(current, activeCase.id, selectedOption, activeCase.correctOption));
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
            {reasoning.trim() && (
              <div className="academy-case-feedback-section academy-case-self-reflection">
                <b>Twoje uzasadnienie</b>
                <p>{reasoning.trim()}</p>
              </div>
            )}
            <strong>{isCorrect ? "Dobrze — wybrano właściwy krok." : "To dobry moment, żeby utrwalić właściwe postępowanie."}</strong>
            <div className="academy-case-feedback-section">
              <b>Co oznacza Twoja odpowiedź?</b>
              <p>{activeCase.options[selectedOption].feedback}</p>
            </div>
            {!isCorrect && (
              <div className="academy-case-feedback-section academy-case-correct-answer">
                <b>Właściwy krok:</b>
                <p>{activeCase.options[activeCase.correctOption].label}</p>
                <p>{activeCase.options[activeCase.correctOption].feedback}</p>
              </div>
            )}
            <div className="academy-case-feedback-section">
              <b>Jak postąpić w praktyce?</b>
              <p>{activeCase.takeaway}</p>
            </div>
            <div className="academy-case-feedback-section">
              <b>Dlaczego?</b>
              <p>{activeCase.explanation}</p>
            </div>
          </div>
        )}
        <p className="academy-case-boundary"><strong>Ważne:</strong> {activeCase.boundary}</p>
      </article>
    </section>
  );
}
