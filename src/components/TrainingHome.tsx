import { useEffect, useRef, useState } from "react";
import CaseBasedLearning from "./CaseBasedLearning";
import type { PatientCase } from "../data/cases/shared";
import type { LearningProgress } from "../features/progress/learningProgress";
import {
  createLearningProgressBackup,
  parseLearningProgressBackup,
  restoreLearningProgressBackup,
} from "../features/progress/learningDataBackup";
import {
  getScenariosForReview,
  summarizeLearningProgress,
} from "../features/progress/learningProgress";
import { learningTracks } from "../data/learningCurriculum";
import {
  createEmptyLearningTrackProgress,
  LEARNING_TRACK_PROGRESS_STORAGE_KEY,
  parseLearningTrackProgress,
  recordLearningTrackAnswer,
  setLearningLessonCompleted,
  summarizeLearningTrackProgress,
} from "../features/progress/learningTrackProgress";

function readLearningTrackProgress() {
  if (typeof window === "undefined") return createEmptyLearningTrackProgress();

  try {
    return parseLearningTrackProgress(window.localStorage.getItem(LEARNING_TRACK_PROGRESS_STORAGE_KEY));
  } catch {
    return createEmptyLearningTrackProgress();
  }
}

type Props = {
  patients: PatientCase[];
  selectedPatientId: string;
  learningProgress: LearningProgress;
  onSelectPatient: (patientId: string) => void;
  onStart: (patientId?: string) => void;
};

export default function TrainingHome({ patients, selectedPatientId, learningProgress, onSelectPatient, onStart }: Props) {
  const [knowledgeAnswers, setKnowledgeAnswers] = useState<Record<string, number>>({});
  const [checkedTracks, setCheckedTracks] = useState<Record<string, boolean>>({});
  const [trackProgress, setTrackProgress] = useState(readLearningTrackProgress);
  const [backupStatus, setBackupStatus] = useState("");
  const [showCurriculum, setShowCurriculum] = useState(false);
  const [activeArea, setActiveArea] = useState<"learning" | "simulation" | "progress">("simulation");
  const backupFileInputRef = useRef<HTMLInputElement>(null);
  const patient = patients.find((item) => item.id === selectedPatientId) ?? patients[0];
  const progressSummary = summarizeLearningProgress(learningProgress);
  const trackProgressSummary = summarizeLearningTrackProgress(trackProgress);
  const completedLessonCount = learningTracks.reduce(
    (total, track) =>
      total + track.lessons.filter((_, lessonIndex) =>
        trackProgress.completedLessons[track.id]?.includes(track.id + ":" + lessonIndex),
      ).length,
    0,
  );
  const totalLessonCount = learningTracks.reduce((total, track) => total + track.lessons.length, 0);
  const selectedProgress = patient ? learningProgress.scenarios[patient.id] : undefined;
  const reviewScenarioIds = getScenariosForReview(learningProgress, patients.map((item) => item.id));
  const reviewPatients = patients.filter((item) => reviewScenarioIds.includes(item.id));

  useEffect(() => {
    try {
      window.localStorage.setItem(LEARNING_TRACK_PROGRESS_STORAGE_KEY, JSON.stringify(trackProgress));
    } catch {
      // The learning experience remains usable when browser storage is unavailable.
    }
  }, [trackProgress]);

  return (
    <section className="training-home">
      <div className="training-home-heading">
        <div>
          <span className="game-eyebrow">AKADEMIA APS · PRAKTYCZNA EDUKACJA FARMACEUTY</span>
          <h1>Akademia szczepień dla farmaceutów</h1>
          <p>Krótka nauka, realistyczne przypadki i bezpieczne ćwiczenie rozmowy z pacjentem.</p>
        </div>
        <div className="training-time">
          <strong>10–15</strong>
          <span>min treningu</span>
        </div>
      </div>

      <nav className="academy-primary-nav" aria-label="Główne obszary akademii">
        <button type="button" className={activeArea === "learning" ? "is-active" : ""} aria-current={activeArea === "learning" ? "page" : undefined} onClick={() => setActiveArea("learning")}><strong>Nauka</strong><small>Lekcje i quizy</small></button>
        <button type="button" className={activeArea === "simulation" ? "is-active" : ""} aria-current={activeArea === "simulation" ? "page" : undefined} onClick={() => setActiveArea("simulation")}><strong>Symulacja</strong><small>Rozmowa i decyzja</small></button>
        <button type="button" className={activeArea === "progress" ? "is-active" : ""} aria-current={activeArea === "progress" ? "page" : undefined} onClick={() => setActiveArea("progress")}><strong>Moje postępy</strong><small>Wyniki i powtórki</small></button>
      </nav>

      {activeArea === "simulation" && <>
      <section className="training-quick-start" aria-labelledby="training-quick-start-title">
        <span className="training-kicker">ZACZNIJ TUTAJ</span>
        <h2 id="training-quick-start-title">Od czego chcesz zacząć?</h2>
        <p>Wybierz symulację albo najpierw przejrzyj krótkie lekcje. Całość odbywa się na fikcyjnych przypadkach.</p>
        <div className="training-quick-actions">
          <button className="game-primary" type="button" onClick={() => onStart(patient?.id)}>Rozpocznij symulację <span>→</span></button>
          <button className="training-secondary-action" type="button" aria-expanded={showCurriculum} onClick={() => setShowCurriculum((open) => !open)}>{showCurriculum ? "Ukryj lekcje" : "Przejdź do lekcji"}</button>
        </div>
      </section>
      </>}

      {activeArea === "learning" && <>
      <details className="training-section-disclosure" open={showCurriculum} onToggle={(event) => setShowCurriculum(event.currentTarget.open)}>
        <summary><span>Lekcje i podstawy</span><small>{totalLessonCount} krótkich lekcji</small></summary>
      <section className="training-curriculum" aria-labelledby="training-curriculum-title">
        <div className="training-method-heading">
          <span className="training-kicker">ŚCIEŻKA NAUKI</span>
          <h2 id="training-curriculum-title">Najpierw zrozum podstawy</h2>
          <p>Każdy moduł zawiera krótkie lekcje, praktyczne wskazówki i pytanie kontrolne z wyjaśnieniem.</p>
        </div>
        {(trackProgressSummary.totalAttempts > 0 || completedLessonCount > 0) && (
          <p className="training-track-overview" aria-live="polite">
            Lekcje: {completedLessonCount} / {totalLessonCount} przeczytanych · Quizy: {trackProgressSummary.attemptedTracks} / {learningTracks.length} modułów ·
            {" "}{trackProgressSummary.correctAnswers} / {trackProgressSummary.totalAttempts} poprawnych odpowiedzi
          </p>
        )}
        <div className="training-curriculum-grid">
          {learningTracks.map((track, index) => (
            <article className="training-curriculum-item" key={track.id}>
              <span className="training-curriculum-number">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h3>{track.title}</h3>
                <p>{track.purpose}</p>
                {trackProgress.tracks[track.id] && (
                  <p className="training-track-progress">
                    Quiz: {trackProgress.tracks[track.id].correctAnswers} / {trackProgress.tracks[track.id].attempts} poprawnych
                  </p>
                )}
                <details className="training-curriculum-details">
                  <summary>Otwórz moduł · {track.lessons.length} lekcje</summary>
                  <div className="training-module-content">
                    <div>
                      <h4>Czego się nauczysz</h4>
                      <ul>{track.objectives.map((objective) => <li key={objective}>{objective}</li>)}</ul>
                    </div>
                    {track.lessons.map((lesson, lessonIndex) => (
                      <article className="training-lesson" key={lesson.title}>
                        <span className="training-kicker">LEKCJA {lessonIndex + 1}</span>
                        <h4>{lesson.title}</h4>
                        <p>{lesson.explanation}</p>
                        <ul>{lesson.keyPoints.map((point) => <li key={point}>{point}</li>)}</ul>
                        <button
                          className="training-lesson-complete"
                          type="button"
                          aria-pressed={trackProgress.completedLessons[track.id]?.includes(track.id + ":" + lessonIndex) ?? false}
                          onClick={() => {
                            const lessonId = track.id + ":" + lessonIndex;
                            const completed = trackProgress.completedLessons[track.id]?.includes(lessonId) ?? false;
                            setTrackProgress((current) =>
                              setLearningLessonCompleted(current, track.id, lessonId, !completed),
                            );
                          }}
                        >
                          {trackProgress.completedLessons[track.id]?.includes(track.id + ":" + lessonIndex)
                            ? "✓ Przeczytana · cofnij"
                            : "Oznacz jako przeczytaną"}
                        </button>
                      </article>
                    ))}
                    <div className="training-knowledge-check">
                      <span className="training-kicker">SPRAWDŹ WIEDZĘ</span>
                      <h4>{track.knowledgeCheck.question}</h4>
                      <fieldset className="training-knowledge-options">
                        <legend className="visually-hidden">Wybierz odpowiedź</legend>
                        {track.knowledgeCheck.options.map((option, optionIndex) => (
                          <label key={option} className="training-knowledge-option">
                            <input
                              type="radio"
                              name={`knowledge-${track.id}`}
                              value={optionIndex}
                              checked={knowledgeAnswers[track.id] === optionIndex}
                              onChange={() => {
                                setKnowledgeAnswers((current) => ({ ...current, [track.id]: optionIndex }));
                                setCheckedTracks((current) => ({ ...current, [track.id]: false }));
                              }}
                            />
                            <span>{option}</span>
                          </label>
                        ))}
                      </fieldset>
                      <button
                        className="game-primary"
                        type="button"
                        disabled={knowledgeAnswers[track.id] === undefined}
                        onClick={() => {
                          const correct = knowledgeAnswers[track.id] === track.knowledgeCheck.correctOption;
                          setTrackProgress((current) => recordLearningTrackAnswer(current, track.id, correct));
                          setCheckedTracks((current) => ({ ...current, [track.id]: true }));
                        }}
                      >
                        Sprawdź odpowiedź
                      </button>
                      {checkedTracks[track.id] && (
                        <div className="training-knowledge-feedback" role="status" aria-live="polite">
                          <strong>{knowledgeAnswers[track.id] === track.knowledgeCheck.correctOption ? "Dobra odpowiedź." : "Wróć do wyjaśnienia."}</strong>
                          <p><strong>Prawidłowa odpowiedź:</strong> {track.knowledgeCheck.options[track.knowledgeCheck.correctOption]}</p>
                          <p>{track.knowledgeCheck.explanation}</p>
                        </div>
                      )}
                    </div>
                    <p><strong>Ćwiczenie:</strong> {track.practice}</p>
                    <p className="training-curriculum-boundary"><strong>Granica zastosowania:</strong> {track.evidenceBoundary}</p>
                  </div>
                </details>
              </div>
            </article>
          ))}
        </div>
      </section>
      </details>

      <details className="training-section-disclosure">
        <summary><span>Ćwiczenia z krótkimi przypadkami</span><small>Sprawdź rozumowanie</small></summary>
        <CaseBasedLearning />
      </details>

      </>}

      {activeArea === "simulation" && <>
      {patients.length > 0 && (
        <details className="training-section-disclosure training-scenario-picker">
          <summary><span>Wybierz inny scenariusz</span><small>{patients.length} dostępnych przypadków</small></summary>
        <section className="training-case-picker">
          <div className="training-case-picker-heading">
            <div>
              <span className="training-kicker">NASTĘPNY KROK · PRAKTYKA</span>
              <h2>Sprawdź wiedzę w przypadku klinicznym</h2>
            </div>
            <span className="training-case-count">{patients.length} przypadków</span>
          </div>
          <label className="training-select-label" htmlFor="training-patient">
            Przypadek szkoleniowy
            <select id="training-patient" value={patient?.id ?? ""} onChange={(event) => onSelectPatient(event.target.value)}>
              {patients.map((item, index) => (
                <option key={item.id} value={item.id}>{index + 1}. {item.requestedVaccine} · {item.age} lat · {item.name}</option>
              ))}
            </select>
          </label>

          {patient && (
            <article className="training-patient-preview">
              <div className="training-patient-avatar" aria-hidden="true">{patient.name.split(" ").map((part) => part[0]).join("").slice(0, 2)}</div>
              <div className="training-patient-copy">
                <span className="training-kicker">PACJENT</span>
                <h3>{patient.name}, {patient.age} lat</h3>
                <p className="training-vaccine-label">{patient.requestedVaccine}</p>
                <p className="training-patient-intro">„{patient.publicIntroduction}”</p>
                {selectedProgress && <p className="training-patient-progress">Twoje próby: {selectedProgress.attempts} · poprawne decyzje: {selectedProgress.correctDecisions} · najlepszy wynik: {selectedProgress.bestScore} pkt</p>}
              </div>
            </article>
          )}

        </section>
        </details>
      )}

      </>}

      {activeArea === "progress" && <>
      {reviewPatients.length > 0 && (
        <section className="training-review-card" aria-labelledby="training-review-title">
          <div>
            <span className="training-kicker">WARTO WRÓCIĆ</span>
            <h2 id="training-review-title">Przypadki do powtórki</h2>
            <p>W tych scenariuszach skuteczność wyboru kolejnego kroku jest niższa niż 80%. Powtórz je, aby utrwalić rozumowanie.</p>
          </div>
          <ul>
            {reviewPatients.map((item) => {
              const stats = learningProgress.scenarios[item.id];
              const accuracy = Math.round((stats.correctDecisions / stats.attempts) * 100);
              return (
                <li key={item.id}>
                  <span><strong>{item.requestedVaccine}</strong><small>{item.name} · {stats.attempts} prób</small></span>
                  <span className="training-review-accuracy">{accuracy}%</span>
                  <button type="button" onClick={() => onStart(item.id)}>Powtórz →</button>
                </li>
              );
            })}
          </ul>
          <small>Wskaźnik dotyczy wyłącznie końcowego wyboru w scenariuszu — nie ocenia całej kompetencji klinicznej.</small>
        </section>
      )}

      {progressSummary.totalAttempts > 0 && <section className="training-progress-card" aria-label="Zapisany postęp nauki">
        <div><span className="training-kicker">TWÓJ POSTĘP</span><strong>{progressSummary.attemptedScenarios} / {patients.length} przypadków przećwiczonych</strong></div>
        <div className="training-progress-stats">
          <span><b>{progressSummary.totalAttempts}</b> ukończonych prób</span>
          <span><b>{progressSummary.correctDecisions}</b> poprawnych decyzji</span>
          <span><b>{progressSummary.totalScore}</b> zdobytych punktów</span>
        </div>
        <small>Dane są zapisywane lokalnie w tej przeglądarce. Nie są wysyłane na serwer.</small>
      </section>}

      <section className="training-progress-export" aria-label="Kopia zapasowa postępów">
        <div>
          <strong>Zachowaj swoje postępy</strong>
          <p>Pobierz kopię quizów, ukończonych lekcji i ćwiczeń. Plik nie zawiera danych pacjentów.</p>
        </div>
        <div className="training-progress-export-actions">
          <button
            className="academy-review-toggle"
            type="button"
            onClick={() => {
              try {
                const backup = createLearningProgressBackup(window.localStorage);
                const blob = new Blob([backup], { type: "application/json" });
                const url = URL.createObjectURL(blob);
                const link = document.createElement("a");
                link.href = url;
                link.download = `akademia-aps-postepy-${new Date().toISOString().slice(0, 10)}.json`;
                document.body.append(link);
                link.click();
                link.remove();
                URL.revokeObjectURL(url);
                setBackupStatus("Kopia postępów została przygotowana do pobrania.");
              } catch {
                setBackupStatus("Nie udało się przygotować kopii w tej przeglądarce.");
              }
            }}
          >
            Pobierz kopię postępów
          </button>
          <button
            className="academy-review-toggle"
            type="button"
            onClick={() => backupFileInputRef.current?.click()}
          >
            Przywróć kopię
          </button>
        </div>
        <input
          ref={backupFileInputRef}
          className="visually-hidden"
          type="file"
          accept="application/json,.json"
          aria-label="Wybierz kopię postępów"
          onChange={async (event) => {
            const input = event.currentTarget;
            const file = input.files?.[0];
            if (!file) return;

            try {
              if (file.size > 1_000_000) {
                setBackupStatus("Plik jest zbyt duży. Wybierz kopię nieprzekraczającą 1 MB.");
                return;
              }

              const backup = parseLearningProgressBackup(await file.text());
              if (!backup) {
                setBackupStatus("Plik nie jest prawidłową kopią postępów Akademii APS.");
                return;
              }

              if (!window.confirm("Przywrócenie zastąpi postępy zapisane obecnie w tej przeglądarce. Kontynuować?")) {
                setBackupStatus("Przywracanie anulowano. Obecne postępy nie zostały zmienione.");
                return;
              }

              restoreLearningProgressBackup(window.localStorage, backup);
              window.location.reload();
            } catch {
              setBackupStatus("Nie udało się przywrócić kopii. Sprawdź dostępność pamięci przeglądarki.");
            } finally {
              input.value = "";
            }
          }}
        />
        {backupStatus && <p role="status">{backupStatus}</p>}
      </section>

      </>}

      <p className="training-home-note">To ćwiczenie edukacyjne. Czas treningu nie jest limitem kwalifikacji ani wykonania świadczenia. W praktyce niezbędne czynności, obserwacja i dokumentacja muszą zmieścić się w organizacji pracy punktu, bez pomijania wymagań bezpieczeństwa.</p>
    </section>
  );
}
