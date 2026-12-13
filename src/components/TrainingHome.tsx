import { useState } from "react";
import CaseBasedLearning from "./CaseBasedLearning";
import { learningTracks } from "../data/learningCurriculum";

type View = "home" | "lesson" | "cases";

const PROGRESS_KEY = "aps-academy-completed-lessons-v1";

function readCompletedLessons(): string[] {
  try {
    const saved = JSON.parse(window.localStorage.getItem(PROGRESS_KEY) ?? "[]");
    return Array.isArray(saved) ? saved.filter((item): item is string => typeof item === "string") : [];
  } catch {
    return [];
  }
}

export default function TrainingHome() {
  const [view, setView] = useState<View>("home");
  const [trackId, setTrackId] = useState(learningTracks[0].id);
  const [lessonIndex, setLessonIndex] = useState(0);
  const [answer, setAnswer] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [completedLessons, setCompletedLessons] = useState<string[]>(readCompletedLessons);

  const track = learningTracks.find((item) => item.id === trackId) ?? learningTracks[0];
  const lesson = track.lessons[lessonIndex];
  const isLastLesson = lessonIndex === track.lessons.length - 1;
  const isCorrect = answer === track.knowledgeCheck.correctOption;
  const trackLessonKeys = track.lessons.map((_, index) => `${track.id}:${index}`);
  const lessonCompleted = trackLessonKeys.every((key) => completedLessons.includes(key));
  const totalLessons = learningTracks.reduce((sum, item) => sum + item.lessons.length, 0);

  function completeLesson() {
    if (!checked || !isCorrect || lessonCompleted) return;
    const next = [...new Set([...completedLessons, ...trackLessonKeys])];
    setCompletedLessons(next);
    try {
      window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(next));
    } catch {
      // Progress remains available for the current session.
    }
  }

  function openTrack(id: string) {
    setTrackId(id);
    setLessonIndex(0);
    setAnswer(null);
    setChecked(false);
    setView("lesson");
  }

  function changeLesson(index: number) {
    setLessonIndex(index);
    setAnswer(null);
    setChecked(false);
  }

  function backToHome() {
    setAnswer(null);
    setChecked(false);
    setView("home");
  }

  return (
    <main className="academy" id="main-content">
      <a className="academy-skip-link" href="#main-content">Przejdź do głównej treści</a>
      <header className="academy-header">
        <button className="academy-logo" type="button" onClick={backToHome} aria-label="Wróć do strony głównej APS Academy">
          <span className="academy-logo-mark">+</span>
          <strong>APS Academy</strong>
        </button>
      </header>

      {view === "home" && (
        <section className="academy-home">
          <h1>Nauka szczepień dla farmaceutów</h1>
          <p className="academy-intro">Wybierz temat i ucz się w krótkich lekcjach.</p>
          <p className="academy-progress-summary" aria-live="polite">
            Postęp: {completedLessons.length} z {totalLessons} lekcji
          </p>
          <div className="academy-module-list">
            {learningTracks.map((item) => {
              const done = item.lessons.filter((_, index) => completedLessons.includes(`${item.id}:${index}`)).length;
              return (
                <button className="academy-module" type="button" key={item.id} onClick={() => openTrack(item.id)}>
                  <span className="academy-module-copy">
                    <strong>{item.title}</strong>
                    <small>{item.purpose}</small>
                    <small>{done === item.lessons.length ? "Ukończono" : `${done}/${item.lessons.length} lekcji`}</small>
                  </span>
                  <span className="academy-module-arrow" aria-hidden="true">→</span>
                </button>
              );
            })}
            <button className="academy-module academy-cases-link" type="button" onClick={() => setView("cases")}>
              <span className="academy-module-copy">
                <strong>Przypadki z praktyki</strong>
                <small>Ćwicz podejmowanie decyzji na przykładach.</small>
              </span>
              <span className="academy-module-arrow" aria-hidden="true">→</span>
            </button>
          </div>
          <details className="academy-source-list">
            <summary>Źródła</summary>
            <a href="https://www.nfz.gov.pl/aktualnosci/aktualnosci-centrali/szczepienia-w-aptece-2026-pelna-lista-szczepien-dla-doroslych-finansowanych-przez-nfz,8892.html" target="_blank" rel="noreferrer">NFZ — szczepienia w aptekach 2026</a>
            <a href="https://www.gov.pl/web/gis/program-szczepien-ochronnych-na-2026-rok" target="_blank" rel="noreferrer">GIS — PSO 2026</a>
            <a href="https://rejestrymedyczne.ezdrowie.gov.pl/rpl/search/public" target="_blank" rel="noreferrer">Rejestr Produktów Leczniczych — ChPL</a>
          </details>
        </section>
      )}

      {view === "lesson" && (
        <section className="academy-learning">
          <button className="academy-back" type="button" onClick={backToHome}>← Moduły</button>
          <h1>{track.title}</h1>
          <div className="academy-lesson-progress" aria-label={`Lekcja ${lessonIndex + 1} z ${track.lessons.length}`}>
            <span style={{ width: `${((lessonIndex + 1) / (track.lessons.length + 1)) * 100}%` }} />
          </div>
          <p className="academy-step-label">
            Lekcja {lessonIndex + 1} z {track.lessons.length}{lessonCompleted ? " · Ukończono" : ""}
          </p>
          <article className="academy-lesson-card">
            <h2>{lesson.title}</h2>
            <p>{lesson.explanation}</p>
            <h3>Zapamiętaj</h3>
            <ul>{lesson.keyPoints.map((point) => <li key={point}>{point}</li>)}</ul>
            <div className="academy-practice-note">
              <strong>W praktyce</strong>
              <p>{track.practice}</p>
            </div>
          </article>

          {!isLastLesson ? (
            <div className="academy-lesson-navigation">
              <button className="academy-back" type="button" disabled={lessonIndex === 0} onClick={() => changeLesson(lessonIndex - 1)}>← Wstecz</button>
              <button className="academy-primary" type="button" onClick={() => changeLesson(lessonIndex + 1)}>Dalej →</button>
            </div>
          ) : (
            <section className="academy-quiz">
              <h2>{track.knowledgeCheck.question}</h2>
              <div className="academy-answers">
                {track.knowledgeCheck.options.map((option, index) => (
                  <label className={answer === index ? "academy-answer is-selected" : "academy-answer"} key={option}>
                    <input type="radio" name={track.id} checked={answer === index} disabled={checked} onChange={() => setAnswer(index)} />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
              <button className="academy-primary" type="button" disabled={answer === null || checked} onClick={() => setChecked(true)}>Sprawdź</button>
              {checked && (
                <div className={isCorrect ? "academy-feedback is-correct" : "academy-feedback"}>
                  <strong>{isCorrect ? "Dobra odpowiedź." : "Spróbuj jeszcze raz."}</strong>
                  <p><b>Prawidłowa odpowiedź:</b> {track.knowledgeCheck.options[track.knowledgeCheck.correctOption]}</p>
                  <p>{track.knowledgeCheck.explanation}</p>
                  <p><b>Ważne:</b> {track.evidenceBoundary}</p>
                  {isCorrect && (
                    <button className="academy-primary" type="button" onClick={completeLesson} disabled={lessonCompleted}>
                      {lessonCompleted ? "Moduł ukończony ✓" : "Zakończ moduł"}
                    </button>
                  )}
                  <div className="academy-quiz-actions">
                    <button className="academy-back" type="button" onClick={() => { setAnswer(null); setChecked(false); }}>Powtórz quiz</button>
                    <button className="academy-back" type="button" onClick={backToHome}>Moduły</button>
                  </div>
                </div>
              )}
            </section>
          )}
        </section>
      )}

      {view === "cases" && (
        <section className="academy-learning academy-cases-view">
          <button className="academy-back" type="button" onClick={backToHome}>← Moduły</button>
          <CaseBasedLearning />
        </section>
      )}

      <footer className="academy-footer">
        APS Academy · Materiał edukacyjny. W praktyce stosuj aktualne dokumenty i procedury.
      </footer>
    </main>
  );
}
