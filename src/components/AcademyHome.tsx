import { useMemo, useState } from "react";
import { learningTracks } from "../data/learningCurriculum";
import { learningCases } from "../data/learningCases";

type Props = {
  onStart: (patientId?: string) => void;
};

type View = "home" | "lessons" | "cases";

function readCompletedLessons(): string[] {
  try {
    const value = JSON.parse(window.localStorage.getItem("aps-academy-v2-lessons") ?? "[]");
    return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
  } catch {
    return [];
  }
}

export default function AcademyHome({ onStart }: Props) {
  const [view, setView] = useState<View>("home");
  const [trackIndex, setTrackIndex] = useState(0);
  const [lessonIndex, setLessonIndex] = useState(0);
  const [caseIndex, setCaseIndex] = useState(0);
  const [answer, setAnswer] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [knowledgeAnswer, setKnowledgeAnswer] = useState<number | null>(null);
  const [knowledgeChecked, setKnowledgeChecked] = useState(false);
  const [completedLessons, setCompletedLessons] = useState<string[]>(readCompletedLessons);
  const track = learningTracks[trackIndex];
  const lesson = track.lessons[lessonIndex];
  const currentCase = learningCases[caseIndex];
  const totalLessons = useMemo(() => learningTracks.reduce((sum, item) => sum + item.lessons.length, 0), []);
  const completedCount = completedLessons.length;

  function markLessonComplete() {
    const id = `${track.id}:${lessonIndex}`;
    const next = completedLessons.includes(id) ? completedLessons : [...completedLessons, id];
    setCompletedLessons(next);
    try {
      window.localStorage.setItem("aps-academy-v2-lessons", JSON.stringify(next));
    } catch {
      // Learning remains available when local storage is unavailable.
    }
  }

  function openCases() {
    setView("cases");
    setAnswer(null);
    setChecked(false);
  }

  return (
    <section className="academy-v2" aria-label="Akademia APS">
      <header className="academy-v2-header">
        <a className="academy-v2-brand" href="#academy-start" onClick={(event) => { event.preventDefault(); setView("home"); }}>
          <span className="academy-v2-mark" aria-hidden="true">+</span>
          <span><strong>APS Academy</strong><small>AKADEMIA SZCZEPIEŃ DLA FARMACEUTÓW</small></span>
        </a>
        <span className="academy-v2-status">TRYB EDUKACYJNY</span>
      </header>

      <nav className="academy-v2-nav" aria-label="Główna nawigacja">
        <button type="button" className={view === "home" ? "is-active" : ""} onClick={() => setView("home")}>Start</button>
        <button type="button" className={view === "lessons" ? "is-active" : ""} onClick={() => setView("lessons")}>Lekcje</button>
        <button type="button" className={view === "cases" ? "is-active" : ""} onClick={openCases}>Przypadki</button>
      </nav>

      {view === "home" && (
        <div className="academy-v2-home" id="academy-start">
          <div className="academy-v2-welcome">
            <span className="academy-v2-eyebrow">WIEDZA, KTÓRA PRZYDAJE SIĘ W APTECE</span>
            <h1>Ucz się szczepień<br />krok po kroku.</h1>
            <p>Krótkie lekcje i realistyczne przypadki. Ćwicz rozumowanie, poznawaj źródła i ucz się rozpoznawać sytuacje wymagające konsultacji.</p>
            <button className="academy-v2-primary" type="button" onClick={() => onStart()}>Rozpocznij symulację <span aria-hidden="true">→</span></button>
          </div>

          <div className="academy-v2-next">
            <div className="academy-v2-section-heading"><span>NASTĘPNY KROK</span><small>Możesz zacząć od dowolnego obszaru</small></div>
            <button type="button" className="academy-v2-action-card" onClick={() => setView("lessons")}>
              <span className="academy-v2-card-icon" aria-hidden="true">01</span>
              <span><strong>Krótka lekcja</strong><small>{completedCount} z {totalLessons} ukończonych · 3–5 min</small></span>
              <span className="academy-v2-arrow" aria-hidden="true">→</span>
            </button>
            <button type="button" className="academy-v2-action-card" onClick={openCases}>
              <span className="academy-v2-card-icon" aria-hidden="true">02</span>
              <span><strong>Sprawdź rozumowanie</strong><small>{learningCases.length} krótkich przypadków · ok. 3 min</small></span>
              <span className="academy-v2-arrow" aria-hidden="true">→</span>
            </button>
          </div>

          <div className="academy-v2-progress">
            <div><span className="academy-v2-eyebrow">TWÓJ POSTĘP</span><strong>{completedCount} / {totalLessons}</strong><small>ukończonych lekcji</small></div>
            <div className="academy-v2-progress-track" role="progressbar" aria-label="Ukończone lekcje" aria-valuemin={0} aria-valuemax={totalLessons} aria-valuenow={Math.min(completedCount, totalLessons)}><span style={{ width: `${Math.min(100, (completedCount / totalLessons) * 100)}%` }} /></div>
          </div>
        </div>
      )}

      {view === "lessons" && (
        <div className="academy-v2-learning">
          <button type="button" className="academy-v2-back" onClick={() => setView("home")}>← Wróć do startu</button>
          <span className="academy-v2-eyebrow">LEKCJE · {trackIndex + 1} Z {learningTracks.length} MODUŁÓW</span>
          <h1>{track.title}</h1>
          <p className="academy-v2-lead">{track.purpose}</p>
          <div className="academy-v2-track-picker" aria-label="Wybierz moduł">
            {learningTracks.map((item, index) => (
              <button type="button" key={item.id} className={index === trackIndex ? "is-active" : ""} onClick={() => { setTrackIndex(index); setLessonIndex(0); }}>
                <span>{String(index + 1).padStart(2, "0")}</span>{item.title}
              </button>
            ))}
          </div>
          <article className="academy-v2-lesson">
            <div className="academy-v2-lesson-meta"><span>LEKCJA {lessonIndex + 1} / {track.lessons.length}</span><span>{completedLessons.includes(`${track.id}:${lessonIndex}`) ? "✓ UKOŃCZONA" : "3–5 MIN"}</span></div>
            <h2>{lesson.title}</h2>
            <p>{lesson.explanation}</p>
            <h3>Zapamiętaj</h3>
            <ul>{lesson.keyPoints.map((point) => <li key={point}>{point}</li>)}</ul>
            <section className="academy-v2-knowledge-check" aria-labelledby="academy-knowledge-question">\n              <h3>Sprawdź, czy rozumiesz</h3>\n              <p id="academy-knowledge-question">{track.knowledgeCheck.question}</p>\n              <div className="academy-v2-options">\n                {track.knowledgeCheck.options.map((option, index) => (\n                  <button type="button" key={option} className={knowledgeAnswer === index ? "is-selected" : ""} aria-pressed={knowledgeAnswer === index} disabled={knowledgeChecked} onClick={() => setKnowledgeAnswer(index)}>\n                    <span>{String.fromCharCode(65 + index)}</span>{option}\n                  </button>\n                ))}\n              </div>\n              {!knowledgeChecked ? (\n                <button type="button" className="academy-v2-complete" disabled={knowledgeAnswer === null} onClick={() => setKnowledgeChecked(true)}>Sprawdź odpowiedź</button>\n              ) : (\n                <div className="academy-v2-feedback" role="status">\n                  <strong>{knowledgeAnswer === track.knowledgeCheck.correctOption ? "Dobra odpowiedź." : "Wróć do najważniejszych punktów."}</strong>\n                  <p>{track.knowledgeCheck.explanation}</p>\n                </div>\n              )}\n            </section>\n            <div className="academy-v2-learning-context">\n              <strong>Cel nauki</strong>\n              <ul>{track.objectives.map((objective) => <li key={objective}>{objective}</li>)}</ul>\n              <p><strong>Ćwiczenie:</strong> {track.practice}</p>\n              <p><strong>Granica wiedzy:</strong> {track.evidenceBoundary}</p>\n            </div>\n            <button type="button" className="academy-v2-complete" disabled={!knowledgeChecked} onClick={markLessonComplete}>
              {completedLessons.includes(`${track.id}:${lessonIndex}`) ? "Lekcja ukończona ✓" : "Oznacz lekcję jako ukończoną"}
            </button>
            <div className="academy-v2-lesson-navigation">
              <button type="button" disabled={lessonIndex === 0} onClick={() => { setLessonIndex((index) => index - 1); setKnowledgeAnswer(null); setKnowledgeChecked(false); }}>← Poprzednia</button>
              <button type="button" onClick={() => {
                if (lessonIndex < track.lessons.length - 1) setLessonIndex((index) => index + 1);
                else if (trackIndex < learningTracks.length - 1) { setTrackIndex((index) => index + 1); setLessonIndex(0); }
                else setView("cases");
              }}>Następna lekcja →</button>
            </div>
          </article>
          <p className="academy-v2-boundary">Treści mają charakter edukacyjny. Nie zastępują aktualnej ChPL, procedur placówki ani konsultacji klinicznej.</p>
        </div>
      )}

      {view === "cases" && (
        <div className="academy-v2-learning">
          <button type="button" className="academy-v2-back" onClick={() => setView("home")}>← Wróć do startu</button>
          <span className="academy-v2-eyebrow">PRZYPADEK {caseIndex + 1} Z {learningCases.length}</span>
          <h1>{currentCase.title}</h1>
          <p className="academy-v2-lead">{currentCase.competency} · {currentCase.estimatedMinutes} min</p>
          <article className="academy-v2-case">
            <p>{currentCase.brief}</p>
            <h2>{currentCase.task}</h2>
            <div className="academy-v2-options">
              {currentCase.options.map((option, index) => (
                <button type="button" key={option.label} className={answer === index ? "is-selected" : ""} aria-pressed={answer === index} disabled={checked} onClick={() => setAnswer(index)}>
                  <span>{String.fromCharCode(65 + index)}</span>{option.label}
                </button>
              ))}
            </div>
            {!checked ? (
              <button type="button" className="academy-v2-primary" disabled={answer === null} onClick={() => setChecked(true)}>Sprawdź odpowiedź</button>
            ) : (
              <div className="academy-v2-feedback" role="status">
                <strong>{answer === currentCase.correctOption ? "Dobra odpowiedź." : "Sprawdź, co warto poprawić."}</strong>
                <p>{currentCase.options[answer!].feedback}</p>
                <p>{currentCase.explanation}</p>
                <strong>Zapamiętaj: {currentCase.takeaway}</strong>
                <small>{currentCase.boundary}</small>
              </div>
            )}
            <div className="academy-v2-lesson-navigation">
              <button type="button" disabled={caseIndex === 0} onClick={() => { setCaseIndex((index) => index - 1); setAnswer(null); setChecked(false); }}>← Poprzedni</button>
              <button type="button" disabled={!checked || caseIndex === learningCases.length - 1} onClick={() => { setCaseIndex((index) => index + 1); setAnswer(null); setChecked(false); }}>Następny przypadek →</button>
            </div>
          </article>
        </div>
      )}
      <footer className="academy-v2-footer">APS Academy · Symulator edukacyjny. Nie służy do podejmowania rzeczywistych decyzji klinicznych.</footer>
    </section>
  );
}
