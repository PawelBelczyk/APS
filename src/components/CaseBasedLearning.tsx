import { useEffect, useState } from "react";
import { learningCases } from "../data/learningCases";
import { productSmPCCasesBatch11 } from "../data/productSmPCCasesBatch11";
import { productSmPCCasesBatch12 } from "../data/productSmPCCasesBatch12";
import { productSmPCCasesBatch13 } from "../data/productSmPCCasesBatch13";
import { productSmPCCasesBatch14 } from "../data/productSmPCCasesBatch14";
import { productSmPCCasesBatch15 } from "../data/productSmPCCasesBatch15";
import { productSmPCCasesBatch16 } from "../data/productSmPCCasesBatch16";
import { productSmPCCasesBatch17 } from "../data/productSmPCCasesBatch17";
import { generalVaccinationCases } from "../data/generalVaccinationCases";
import { generalVaccinationCasesBatch02 } from "../data/generalVaccinationCasesBatch02";
import { algorithmReasoningCases } from "../data/algorithmReasoningCases";
import { productSmPCCases } from "../data/productSmPCCases";
import { productSmPCCasesBatch02 } from "../data/productSmPCCasesBatch02";
import { productSmPCCasesBatch03 } from "../data/productSmPCCasesBatch03";
import { productSmPCCasesBatch04 } from "../data/productSmPCCasesBatch04";
import { productSmPCCasesBatch05 } from "../data/productSmPCCasesBatch05";
import { productSmPCCasesBatch06 } from "../data/productSmPCCasesBatch06";
import { productSmPCCasesBatch07 } from "../data/productSmPCCasesBatch07";
import { productSmPCCasesBatch08 } from "../data/productSmPCCasesBatch08";
import { productSmPCCasesBatch09 } from "../data/productSmPCCasesBatch09";
import { productSmPCCasesBatch10 } from "../data/productSmPCCasesBatch10";

// W aktywnej grze zostają szczepienia istotne w typowej praktyce aptecznej.
// Produkty podróżne i rzadkie wskazania pozostają w repozytorium, ale nie są losowane.
const excludedMarginalCaseIds = new Set([
  // Szczepienia typowo związane z podróżami: WZW A / skojarzone WZW A+B, dur, żółta gorączka.
  "chpl-havrix-adult-age-dose", "chpl-havrix-booster-window", "chpl-havrix-travel-timing", "chpl-havrix-mild-infection",
  "chpl-twinrix-adult-indication", "chpl-twinrix-standard-schedule", "chpl-twinrix-accelerated", "chpl-twinrix-postexposure",
  "chpl-stamaril-thymus-history", "chpl-stamaril-age-over-60", "chpl-stamaril-coadmin-typhim", "chpl-stamaril-live-vaccine",
  "chpl-vivotif-age-schedule", "chpl-vivotif-how-to-take", "chpl-vivotif-antibiotic-gap", "chpl-vivotif-malaria-prophylaxis",
  "chpl-typhim-age-single-dose", "chpl-typhim-revaccination", "chpl-typhim-coadmin", "chpl-typhim-immunosuppression",
  // Rzadkie szczepienia podróżne / poekspozycyjne.
  "chpl-ixiaro-adult-accelerated", "chpl-ixiaro-infant-dose", "chpl-ixiaro-bleeding-disorder", "chpl-ixiaro-immunosuppression",
  "chpl-verorab-prep-schedule", "chpl-verorab-pep-rig-window", "chpl-verorab-previously-vaccinated", "chpl-verorab-immunocompromised",
  "chpl-rabipur-two-dose-prep", "chpl-rabipur-immunosuppressed-prep", "chpl-rabipur-pep-immunoglobulin-window", "chpl-rabipur-reconstitution-immediate",
  // Pytania RSV zastąpiono wspólnym przypadkiem o schemacie; usunięto powtórzenia i niski priorytet.
  "chpl-abrysvo-adult-dose", "chpl-arexvy-repeat-dose", "chpl-arexvy-pregnancy-lactation",
  // Preparaty o małej obserwowanej dostępności oraz pytania powielające podstawowe zakresy ochrony.
  "chpl-menquadfi-adult-single-dose", "chpl-menquadfi-serogroup-coverage", "chpl-menquadfi-complement-inhibitor", "chpl-menquadfi-men-a-booster",
  "meningococcal-bexsero-not-acwy", "meningococcal-acwy-not-menb", "meningococcal-menveo-age-indication",
  "meningococcal-acwy-carrier-not-tetanus", "meningococcal-close-contact-prophylaxis",
]);
const allLearningCases = [...learningCases, ...algorithmReasoningCases, ...productSmPCCases, ...productSmPCCasesBatch02, ...productSmPCCasesBatch03, ...productSmPCCasesBatch04, ...productSmPCCasesBatch05, ...productSmPCCasesBatch06, ...productSmPCCasesBatch07, ...productSmPCCasesBatch08, ...productSmPCCasesBatch09, ...productSmPCCasesBatch10, ...productSmPCCasesBatch11, ...productSmPCCasesBatch12, ...productSmPCCasesBatch13, ...productSmPCCasesBatch14, ...productSmPCCasesBatch15, ...productSmPCCasesBatch16, ...productSmPCCasesBatch17, ...generalVaccinationCases, ...generalVaccinationCasesBatch02]
  .filter((item) => !excludedMarginalCaseIds.has(item.id));
import { awardAcademyXp, getAcademyStats, readGamification, saveGamification } from "../features/progress/academyGamification";
import { learningCaseInterviews } from "../data/learningCaseInterviews";
import InteractivePatientInterview from "./InteractivePatientInterview";
import {
  createEmptyLearningCaseProgress,
  LEARNING_CASE_PROGRESS_STORAGE_KEY,
  parseLearningCaseProgress,
  recordLearningCaseAnswer,
  summarizeLearningCaseProgress,
} from "../features/progress/learningCaseProgress";

function readProgress() {
  if (typeof window === "undefined") return createEmptyLearningCaseProgress();
  try {
    return parseLearningCaseProgress(window.localStorage.getItem(LEARNING_CASE_PROGRESS_STORAGE_KEY));
  } catch {
    return createEmptyLearningCaseProgress();
  }
}

function randomCaseId(excludeId?: string) {
  const available = allLearningCases.filter((item) => item.id !== excludeId);
  const pool = available.length ? available : allLearningCases;
  return pool[Math.floor(Math.random() * pool.length)].id;
}

export default function CaseBasedLearning() {
  const [selectedId, setSelectedId] = useState(() => randomCaseId());
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [reasoning, setReasoning] = useState("");
  const [checked, setChecked] = useState(false);
  const [interviewComplete, setInterviewComplete] = useState(false);
  const [progress, setProgress] = useState(readProgress);
  const [gamification, setGamification] = useState(readGamification);
  const academyStats = getAcademyStats(gamification);
  const activeCase = allLearningCases.find((item) => item.id === selectedId) ?? allLearningCases[0];
  const summary = summarizeLearningCaseProgress(progress);
  const isCorrect = selectedOption === activeCase.correctOption;
  const interviewRequired = Boolean(learningCaseInterviews[activeCase.id]);
  const interviewPending = Boolean(learningCaseInterviews[activeCase.id]) && !interviewComplete;
  const canAnswer = !interviewPending;

  useEffect(() => {
    try {
      window.localStorage.setItem(LEARNING_CASE_PROGRESS_STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Learning remains available if browser storage is disabled.
    }
  }, [progress]);

  function chooseAnotherCase() {
    setSelectedId(randomCaseId(activeCase.id));
    setSelectedOption(null);
    setReasoning("");
    setChecked(false);
    setInterviewComplete(false);
  }

  function checkAnswer() {
    if (selectedOption === null || checked || !canAnswer) return;
    setProgress((current) => recordLearningCaseAnswer(current, activeCase.id, isCorrect));
    if (isCorrect) {
      setGamification((current) => {
        const next = awardAcademyXp(current, 10);
        saveGamification(next);
        return next;
      });
    }
    setChecked(true);
  }

  return (
    <section className="academy-case-game" aria-labelledby="academy-case-title">
      <div className="academy-game-topline">
        <div>
          <span className="academy-game-eyebrow">WYZWANIE PRAKTYCZNE</span>
          <h2 id="academy-case-title">Co zrobisz w aptece?</h2>
        </div>
        <div className="academy-game-stats" aria-live="polite">
          <span title="Łączna liczba punktów">⭐ {academyStats.totalXp} XP</span>
          <span title="Dni nauki z rzędu">🔥 {academyStats.streak}</span>
        </div>
      </div>

      <div className="academy-game-progress" aria-label={`Przećwiczono ${summary.attemptedCases} z ${allLearningCases.length} przypadków`}>
        <span style={{ width: `${(summary.attemptedCases / allLearningCases.length) * 100}%` }} />
      </div>
      <p className="academy-game-count">{summary.attemptedCases} z {allLearningCases.length} przypadków poznanych · poprawna odpowiedź = 10 XP</p>

      <article className="academy-game-card">
        <div className="academy-game-category">{activeCase.competency}</div>
        <h3>{activeCase.title}</h3>
        <p className="academy-game-story">{activeCase.brief}</p>

        {interviewRequired && (
          <InteractivePatientInterview key={activeCase.id} caseId={activeCase.id}
            completed={interviewComplete}
            onComplete={() => setInterviewComplete(true)}
          />
        )}

        <h4>{activeCase.task}</h4>
        <label className="academy-reasoning-label" htmlFor="academy-case-reasoning">Zanim sprawdzisz odpowiedź: dlaczego wybierasz ten krok?</label>
        <textarea id="academy-case-reasoning" className="academy-reasoning-input" value={reasoning} disabled={checked} maxLength={500} onChange={(event) => setReasoning(event.target.value)} placeholder="Twoje uzasadnienie (opcjonalnie)…" />
        <div className="academy-game-options" role="group" aria-label="Wybierz odpowiedź">
          {activeCase.options.map((option, index) => {
            const stateClass = checked
              ? index === activeCase.correctOption
                ? " is-correct"
                : selectedOption === index
                  ? " is-wrong"
                  : ""
              : selectedOption === index ? " is-selected" : "";
            return (
              <button
                type="button"
                className={`academy-game-option${stateClass}`}
                key={option.label}
                disabled={checked || !canAnswer}
                onClick={() => setSelectedOption(index)}
              >
                <span className="academy-game-option-letter">{String.fromCharCode(65 + index)}</span>
                <span>{option.label}</span>
                {checked && index === activeCase.correctOption && <span className="academy-game-option-mark">✓</span>}
                {checked && selectedOption === index && !isCorrect && <span className="academy-game-option-mark">×</span>}
              </button>
            );
          })}
        </div>

        {!checked ? (
          <button className="academy-primary academy-game-check" type="button" disabled={selectedOption === null || !canAnswer} onClick={checkAnswer}>
            Sprawdź
          </button>
        ) : (
          <div className={isCorrect ? "academy-game-feedback is-correct" : "academy-game-feedback is-wrong"} role="status" aria-live="polite">
            <div className="academy-game-feedback-title">
              <strong>{isCorrect ? "Świetnie! +10 XP" : "Dobra lekcja — spróbuj zapamiętać"}</strong>
              <span>{isCorrect ? "🎉" : "💡"}</span>
            </div>
            <p>{activeCase.options[selectedOption!].feedback}</p>
            <div className="academy-game-explanation">
              <strong>Zapamiętaj</strong>
              <p>{activeCase.takeaway}</p>
            </div>
            <details className="academy-game-more">
              <summary>Dlaczego tak?</summary>
              <p>{activeCase.explanation}</p>
              <small>{activeCase.boundary}</small>
              {activeCase.sources?.length ? (
                <div className="academy-case-sources" aria-label="Źródła">
                  <strong>Źródła</strong>
                  {activeCase.sources.map((source) => (
                    <a key={source.label} href={source.url} target="_blank" rel="noopener noreferrer">{source.label} ↗</a>
                  ))}
                </div>
              ) : null}
            </details>
            <button className="academy-primary academy-game-next" type="button" onClick={chooseAnotherCase}>
              Losuj następny przypadek →
            </button>
          </div>
        )}
      </article>
    </section>
  );
}
