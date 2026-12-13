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

  function backToModules() {
    setAnswer(null);
    setChecked(false);
    setView("home");
  }

  return (
    <main className="academy" id="main-content">
      <a className="academy-skip-link" href="#main-content">Przejdź do głównej treści</a>
      <header className="academy-header">
        <a className="academy-logo" href="/" onClick={(event) => { event.preventDefault(); backToModules(); }}>
          <span className="academy-logo-mark">+</span>
          <span><strong>APS Academy</strong><small>NAUKA SZCZEPIEŃ DLA FARMACEUTÓW</small></span>
        </a>
        <span className="academy-header-note">Krótko. Praktycznie. Zrozumiale.</span>
      </header>

      <aside className="academy-safety">
        Materiał edukacyjny oparty na fikcyjnych przykładach. Nie zastępuje aktualnej ChPL, zaleceń ani procedur obowiązujących w placówce.
      </aside>

      {view === "home" && (
        <section className="academy-home">
          <p className="academy-eyebrow">AKADEMIA SZCZEPIEŃ</p>
          <h1>Ucz się szczepień krok po kroku.</h1>
          <p className="academy-intro">Wybierz temat, poznaj najważniejsze zasady, sprawdź wiedzę i przećwicz ją na przykładach.</p>

          <div className="academy-section-heading">
            <div><h2>Moduły nauki</h2><p>Każdy moduł kończy się krótkim sprawdzianem.</p></div>
          </div>
          <p className="academy-progress-summary" aria-live="polite">Ukończono {completedLessons.length} z {totalLessons} lekcji.</p>
          <div className="academy-module-list">
            {learningTracks.map((item, index) => (
              <button className="academy-module" type="button" key={item.id} onClick={() => openTrack(item.id)}>
                <span className="academy-module-number">{String(index + 1).padStart(2, "0")}</span>
                <span className="academy-module-copy"><strong>{item.title}</strong><small>{item.purpose}</small><small>{item.lessons.length} krótkie lekcje · quiz · {item.lessons.filter((_, lessonNumber) => completedLessons.includes(`${item.id}:${lessonNumber}`)).length}/{item.lessons.length} ukończone</small></span>
                <span className="academy-module-arrow" aria-hidden="true">→</span>
              </button>
            ))}
          </div>

          <section className="academy-practice-entry">
            <div><p className="academy-eyebrow">ZASTOSUJ WIEDZĘ</p><h2>Przypadki z praktyki</h2><p>Przeanalizuj sytuację, wybierz najlepszy krok i poznaj uzasadnienie.</p></div>
            <button className="academy-primary" type="button" onClick={() => setView("cases")}>Przejdź do ćwiczeń <span aria-hidden="true">→</span></button>
          </section>

          <details className="academy-source-list">
            <summary>Oficjalne źródła i dokumenty</summary>
            <a href="https://www.nfz.gov.pl/aktualnosci/aktualnosci-centrali/szczepienia-w-aptece-2026-pelna-lista-szczepien-dla-doroslych-finansowanych-przez-nfz,8892.html" target="_blank" rel="noreferrer">NFZ — wykaz szczepień realizowanych w aptekach w 2026 r.</a>
            <a href="https://www.gov.pl/web/gis/program-szczepien-ochronnych-na-2026-rok" target="_blank" rel="noreferrer">GIS — Program Szczepień Ochronnych 2026</a>
            <a href="https://rejestrymedyczne.ezdrowie.gov.pl/rpl/search/public" target="_blank" rel="noreferrer">Rejestr Produktów Leczniczych — aktualne ChPL</a>
            <p>Przed wykorzystaniem informacji sprawdź datę, wersję dokumentu i to, czy dotyczy właściwego produktu. Materiały APS mają charakter edukacyjny.</p>
          </details>
        </section>
      )}

      {view === "lesson" && (
        <section className="academy-learning">
          <button className="academy-back" type="button" onClick={backToModules}>← Wszystkie moduły</button>
          <p className="academy-eyebrow">{track.title.toUpperCase()}</p>
          <h1>{track.title}</h1>
          <p className="academy-intro">{track.purpose}</p>

          <details className="academy-objectives">
            <summary>Po ukończeniu modułu potrafisz</summary>
            <ul>{track.objectives.map((objective) => <li key={objective}>{objective}</li>)}</ul>
          </details>

          <div className="academy-lesson-progress"><span style={{ width: `${((lessonIndex + 1) / (track.lessons.length + 1)) * 100}%` }} /></div>
          <p className="academy-step-label">LEKCJA {lessonIndex + 1} Z {track.lessons.length}{lessonCompleted ? " · UKOŃCZONA" : ""}</p>
          <article className="academy-lesson-card">
            <h2>{lesson.title}</h2>
            <p>{lesson.explanation}</p>
            <h3>Zapamiętaj</h3>
            <ul>{lesson.keyPoints.map((point) => <li key={point}>{point}</li>)}</ul>
            <div className="academy-practice-note">
              <strong>Przełóż to na praktykę</strong>
              <p>{track.practice}</p>
            </div>
          </article>

          {!isLastLesson ? (
            <div className="academy-lesson-navigation">
              <button className="academy-back" type="button" disabled={lessonIndex === 0} onClick={() => changeLesson(lessonIndex - 1)}>← Poprzednia lekcja</button>
              <button className="academy-primary" type="button" onClick={() => changeLesson(lessonIndex + 1)}>Następna lekcja <span aria-hidden="true">→</span></button>
            </div>
          ) : (
            <section className="academy-quiz">
              <p className="academy-eyebrow">SPRAWDŹ, CZY ROZUMIESZ</p>
              <h2>{track.knowledgeCheck.question}</h2>
              <div className="academy-answers">
                {track.knowledgeCheck.options.map((option, index) => (
                  <label className={answer === index ? "academy-answer is-selected" : "academy-answer"} key={option}>
                    <input type="radio" name={track.id} checked={answer === index} disabled={checked} onChange={() => setAnswer(index)} />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
              <button className="academy-primary" type="button" disabled={answer === null || checked} onClick={() => setChecked(true)}>Sprawdź odpowiedź</button>
              {checked && (
                <div className={isCorrect ? "academy-feedback is-correct" : "academy-feedback"}>
                  <strong>{isCorrect ? "Dobra odpowiedź." : "Wróć do tej zasady."}</strong>
                  <p><b>Prawidłowa odpowiedź:</b> {track.knowledgeCheck.options[track.knowledgeCheck.correctOption]}</p>
                  <p>{track.knowledgeCheck.explanation}</p>
                  <p><b>Granica zastosowania:</b> {track.evidenceBoundary}</p>
                  {isCorrect && (
                    <button className="academy-primary" type="button" onClick={completeLesson} disabled={lessonCompleted}>
                      {lessonCompleted ? "Moduł ukończony ✓" : "Ukończ moduł"}
                    </button>
                  )}
                  <div className="academy-quiz-actions">
                    <button className="academy-back" type="button" onClick={() => { setAnswer(null); setChecked(false); }}>Spróbuj ponownie</button>
                    <button className="academy-back" type="button" onClick={backToModules}>Wróć do modułów</button>
                  </div>
                </div>
              )}
            </section>
          )}
        </section>
      )}

      {view === "cases" && (
        <section className="academy-learning academy-cases-view">
          <button className="academy-back" type="button" onClick={backToModules}>← Wróć do nauki</button>
          <CaseBasedLearning />
        </section>
      )}

      <footer className="academy-footer">APS Academy · Nauka i ćwiczenia dla farmaceutów</footer>
    </main>
  );
}
