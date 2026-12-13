import { useEffect, useState } from "react";
import {
  loadLearningProgress,
  markQuestionSeen,
  recordQuestionAnswer,
  saveLearningProgress,
  selectNextQuestion,
} from "../features/learning-engine";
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
import { generalVaccinationCasesBatch03 } from "../data/generalVaccinationCasesBatch03";
import { generalVaccinationCasesBatch04 } from "../data/generalVaccinationCasesBatch04";
import { generalVaccinationCasesBatch05 } from "../data/generalVaccinationCasesBatch05";
import { generalVaccinationCasesBatch06 } from "../data/generalVaccinationCasesBatch06";
import { generalVaccinationCasesBatch07 } from "../data/generalVaccinationCasesBatch07";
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
  // Powtórzenia kompetencyjne: zostają bardziej konkretne przypadki produktowe lub praktyczne.
  "reasoning-rsv-pregnancy-window",
  "reasoning-rsv-tdap-spacing",
  "reasoning-live-immunosuppression",
  "reasoning-product-source-mismatch",
  // Preparaty o małej obserwowanej dostępności oraz pytania powielające podstawowe zakresy ochrony.
  "chpl-menquadfi-adult-single-dose", "chpl-menquadfi-serogroup-coverage", "chpl-menquadfi-complement-inhibitor", "chpl-menquadfi-men-a-booster",
  "meningococcal-bexsero-not-acwy", "meningococcal-acwy-not-menb", "meningococcal-menveo-age-indication",
  "meningococcal-acwy-carrier-not-tetanus", "meningococcal-close-contact-prophylaxis",
]);
const allLearningCases = [...learningCases, ...algorithmReasoningCases, ...productSmPCCases, ...productSmPCCasesBatch02, ...productSmPCCasesBatch03, ...productSmPCCasesBatch04, ...productSmPCCasesBatch05, ...productSmPCCasesBatch06, ...productSmPCCasesBatch07, ...productSmPCCasesBatch08, ...productSmPCCasesBatch09, ...productSmPCCasesBatch10, ...productSmPCCasesBatch11, ...productSmPCCasesBatch12, ...productSmPCCasesBatch13, ...productSmPCCasesBatch14, ...productSmPCCasesBatch15, ...productSmPCCasesBatch16, ...productSmPCCasesBatch17, ...generalVaccinationCases, ...generalVaccinationCasesBatch02, ...generalVaccinationCasesBatch03, ...generalVaccinationCasesBatch04, ...generalVaccinationCasesBatch05, ...generalVaccinationCasesBatch06, ...generalVaccinationCasesBatch07]
  .filter((item) => !excludedMarginalCaseIds.has(item.id));

export default function CaseBasedLearning() {
  const [learningProgress, setLearningProgress] = useState(() => loadLearningProgress());
  const [selectedId, setSelectedId] = useState(() => selectNextQuestion(allLearningCases, learningProgress)?.id ?? allLearningCases[0]?.id ?? "");
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const activeCase = allLearningCases.find((item) => item.id === selectedId) ?? allLearningCases[0];
  const isCorrect = selectedOption === activeCase.correctOption;

  useEffect(() => {
    if (!activeCase) return;
    setLearningProgress((current) => {
      const next = markQuestionSeen(current, activeCase);
      saveLearningProgress(next);
      return next;
    });
  }, [activeCase]);

  function checkAnswer() {
    if (selectedOption === null || checked) return;
    setChecked(true);
    setLearningProgress((current) => {
      const next = recordQuestionAnswer(current, activeCase.id, selectedOption === activeCase.correctOption);
      saveLearningProgress(next);
      return next;
    });
  }

  function chooseAnotherCase() {
    const nextCase = selectNextQuestion(allLearningCases, learningProgress);
    if (nextCase) setSelectedId(nextCase.id);
    setSelectedOption(null);
    setChecked(false);
  }

  return (
    <section className="academy-question-screen" aria-labelledby="academy-case-title">
      <header className="academy-question-header">
        <div className="academy-question-brand">
          <span className="academy-logo-mark">+</span>
          <strong>APS Academy</strong>
        </div>
        <span className="academy-question-caption">NAUKA SZCZEPIEŃ</span>
      </header>

      <article className="academy-game-card">
        <div className="academy-game-category">{activeCase.competency}</div>
        <h1 id="academy-case-title">{activeCase.title}</h1>
        <p className="academy-game-story">{activeCase.brief}</p>
        <h2 className="academy-question-task">{activeCase.task}</h2>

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
                disabled={checked}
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
          <button className="academy-primary academy-game-check" type="button" disabled={selectedOption === null} onClick={checkAnswer}>
            Sprawdź odpowiedź
          </button>
        ) : (
          <div className={isCorrect ? "academy-game-feedback is-correct" : "academy-game-feedback is-wrong"} role="status" aria-live="polite">
            <div className="academy-game-feedback-title">
              <strong>{isCorrect ? "Dobrze!" : "Nie tym razem. Zapamiętaj:"}</strong>
              <span>{isCorrect ? "✓" : "💡"}</span>
            </div>
            <p>{activeCase.options[selectedOption!].feedback}</p>
            <div className="academy-game-explanation">
              <strong>Najważniejsze</strong>
              <p>{activeCase.takeaway}</p>
            </div>
            <details className="academy-game-more">
              <summary>Pełne wyjaśnienie i źródła</summary>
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
              Następne pytanie →
            </button>
          </div>
        )}
      </article>
      <p className="academy-question-disclaimer">Materiał edukacyjny. Nie zastępuje aktualnej ChPL ani procedur zawodowych.</p>
    </section>
  );
}
