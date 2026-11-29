import { useState } from "react";
import type { AlgorithmEvaluation, QualificationAlgorithm, ScreeningAnswer } from "../data/qualificationAlgorithms";

type Props = {
  algorithm: QualificationAlgorithm;
  answers: Record<string, ScreeningAnswer>;
  onAnswer: (questionId: string, answer: ScreeningAnswer, clearQuestionIds: string[]) => void;
  evaluation: AlgorithmEvaluation;
  allAnswered: boolean;
  onContinue: () => void;
};

const answerOptions: Array<{ value: ScreeningAnswer; label: string }> = [
  { value: "yes", label: "TAK" },
  { value: "no", label: "NIE" },
  { value: "unknown", label: "NIE WIEM" },
];

const outcomeLabels: Record<AlgorithmEvaluation["outcome"], string> = {
  do_not_vaccinate: "Nie podawać — przeciwwskazanie do wyjaśnienia",
  defer_and_reassess: "Odroczyć i ponownie ocenić",
  medical_review: "Wymagana konsultacja medyczna",
  verify_eligibility: "Wymagana dodatkowa weryfikacja",
  proceed_to_full_assessment: "Można przejść do pełnej oceny",
};

export default function ShingrixQualification({ algorithm, answers, onAnswer, evaluation, allAnswered, onContinue }: Props) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const visibleQuestions = algorithm.questions.filter((question) => !question.showWhen || answers[question.showWhen.questionId] === question.showWhen.answer);
  const currentQuestion = visibleQuestions[Math.min(currentIndex, Math.max(visibleQuestions.length - 1, 0))];
  const answeredCount = visibleQuestions.filter((question) => answers[question.id] !== undefined).length;
  const hasUnknown = visibleQuestions.some((question) => answers[question.id] === "unknown");

  function chooseAnswer(answer: ScreeningAnswer) {
    if (!currentQuestion) return;
    const clearIds = new Set<string>();
    let changed = true;
    while (changed) {
      changed = false;
      for (const question of algorithm.questions) {
        if (question.showWhen && (question.showWhen.questionId === currentQuestion.id || clearIds.has(question.showWhen.questionId)) && !clearIds.has(question.id)) {
          clearIds.add(question.id);
          changed = true;
        }
      }
    }
    onAnswer(currentQuestion.id, answer, [...clearIds]);
    setCurrentIndex((index) => index + 1);
  }

  return <section className="algorithm-module">
    <div className="game-section-head">
      <span className="game-eyebrow">WYWIAD · {algorithm.product.toUpperCase()}</span>
      <h2>Krótki wywiad kwalifikacyjny</h2>
      <p>Jedno pytanie na ekranie. Wybierz odpowiedź pacjenta, a przejdziemy dalej.</p>
    </div>
    <div className="algorithm-product-note">
      <strong>{algorithm.product}</strong>
      <span>{algorithm.indicationSummary}</span>
      <small>Wersja edukacyjna · {algorithm.checkedAt} · wymaga sprawdzenia aktualnej polskiej ChPL.</small>
      {algorithm.learningPoints && <ul className="algorithm-learning-points">{algorithm.learningPoints.map((point) => <li key={point}>{point}</li>)}</ul>}
    </div>
    {!allAnswered && currentQuestion && <>
      <div className="algorithm-progress">
        <span>PYTANIE {Math.min(currentIndex + 1, visibleQuestions.length)} Z {visibleQuestions.length}</span>
        <strong>{answeredCount}/{visibleQuestions.length}</strong>
        <div><i style={{ width: (answeredCount / Math.max(visibleQuestions.length, 1) * 100) + "%" }} /></div>
      </div>
      <article className="algorithm-current-question">
        <span className="algorithm-question-purpose">DLACZEGO O TO PYTAMY?</span>
        <h3>{currentQuestion.text}</h3>
        <p>{currentQuestion.purpose}</p>
        <div className="algorithm-answer-options" role="group" aria-label={"Odpowiedź: " + currentQuestion.text}>
          {answerOptions.map((option) => <button type="button" key={option.value}
            className={answers[currentQuestion.id] === option.value ? "selected" : ""}
            aria-pressed={answers[currentQuestion.id] === option.value}
            onClick={() => chooseAnswer(option.value)}>{option.label}</button>)}
        </div>
      </article>
      <div className="algorithm-navigation">
        <button type="button" className="algorithm-back" disabled={currentIndex === 0} onClick={() => setCurrentIndex((index) => Math.max(0, index - 1))}>← Wstecz</button>
        <span>Odpowiedź zapisuje się po wybraniu przycisku.</span>
      </div>
    </>}
    {allAnswered && <div className={hasUnknown || evaluation.outcome !== "proceed_to_full_assessment" ? "algorithm-result caution" : "algorithm-result"}>
      <strong>{outcomeLabels[evaluation.outcome]}</strong>
      <p>{evaluation.explanation}</p>
      {evaluation.matchedRuleIds.length > 0 && <small>Powód: {evaluation.matchedRuleIds.join(", ")}</small>}
      {hasUnknown && <small>Odpowiedź „NIE WIEM” wymaga wyjaśnienia — nie traktuj jej jak „NIE”.</small>}
      <div className="algorithm-footnote">
        <strong>Przed decyzją sprawdź:</strong>
        <ul>{algorithm.alwaysVerify.map((item) => <li key={item}>{item}</li>)}</ul>
        <div className="algorithm-source-links">{algorithm.sources.map((source) => <a key={source.url} href={source.url} target="_blank" rel="noreferrer">{source.label} ↗</a>)}</div>
      </div>
      <div className="algorithm-result-actions">
        <button type="button" className="algorithm-back" onClick={() => setCurrentIndex(Math.max(visibleQuestions.length - 1, 0))}>← Wróć do pytań</button>
        <button className="game-primary" onClick={onContinue}>Przejdź do decyzji →</button>
      </div>
    </div>}
  </section>;
}
