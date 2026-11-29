import { useState } from "react";
import { getVisibleAlgorithmQuestions, type AlgorithmEvaluation, type QualificationAlgorithm, type ScreeningAnswer } from "../data/qualificationAlgorithms";
import type { PatientCase } from "../data/cases/shared";

type Props = {
  algorithm: QualificationAlgorithm;
  patient: PatientCase;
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

const questionTileLabels: Record<string, string> = {
  "acute-severe-illness": "Samopoczucie i gorączka",
  "severe-allergy-to-product": "Ciężka reakcja alergiczna",
  "uncertain-allergy-history": "Historia alergii",
  "bleeding-risk": "Krzepnięcie i leki",
  "adult-19-plus": "Wiek pacjenta",
  "age-50-plus-pneumo": "Wiek 50+",
  "risk-factor-pneumo": "Choroby przewlekłe i ryzyko",
  "high-risk-pneumo": "Czynniki wysokiego ryzyka",
  "transplant-pneumo": "Przeszczepienie",
  "any-pneumo-vaccine": "Wcześniejsze szczepienia",
  "prior-pcv13": "Prevenar 13",
  "prior-pcv15": "Vaxneuvance",
  "prior-ppsv23": "Pneumovax 23",
  "prior-pcv20-21": "Prevenar 20 / Capvaxive",
  "prior-pcv10-or-other": "Inny preparat lub niepewna historia",
  "interval-12m-pneumo": "Odstęp 12 miesięcy",
  "interval-8w-pneumo": "Odstęp 8 tygodni",
  "pneumo-documentation": "Dokumentacja szczepień",
};

const outcomeLabels: Record<AlgorithmEvaluation["outcome"], string> = {
  do_not_vaccinate: "Nie podawać — przeciwwskazanie do wyjaśnienia",
  defer_and_reassess: "Odroczyć i ponownie ocenić",
  medical_review: "Wymagana konsultacja medyczna",
  verify_eligibility: "Wymagana dodatkowa weryfikacja",
  proceed_to_full_assessment: "Można przejść do pełnej oceny",
};

function PneumococcalConversation({ algorithm, patient, answers, onAnswer, evaluation, allAnswered, onContinue }: Props) {
  const [selectedQuestionId, setSelectedQuestionId] = useState<string | null>(null);
  const [askedQuestionIds, setAskedQuestionIds] = useState<string[]>([]);
  const visibleQuestions = getVisibleAlgorithmQuestions(algorithm, answers);
  const unansweredQuestions = visibleQuestions.filter((question) => answers[question.id] === undefined);
  const selectedQuestion = visibleQuestions.find((question) => question.id === selectedQuestionId);
  const selectedResponse = selectedQuestion
    ? patient.patientResponses?.[selectedQuestion.id] ?? {
      answer: "unknown" as const,
      response: "Nie potrafię teraz odpowiedzieć. Musimy to sprawdzić w dokumentacji.",
    }
    : null;
  const answeredCount = visibleQuestions.filter((question) => answers[question.id] !== undefined).length;
  const hasUnknown = visibleQuestions.some((question) => answers[question.id] === "unknown");

  function savePatientResponse() {
    if (!selectedQuestion || !selectedResponse) return;
    const clearIds = new Set<string>();
    let changed = true;
    while (changed) {
      changed = false;
      for (const question of algorithm.questions) {
        if (question.showWhen && (question.showWhen.questionId === selectedQuestion.id || clearIds.has(question.showWhen.questionId)) && !clearIds.has(question.id)) {
          clearIds.add(question.id);
          changed = true;
        }
      }
    }
    onAnswer(selectedQuestion.id, selectedResponse.answer, [...clearIds]);
    setAskedQuestionIds((current) => current.includes(selectedQuestion.id) ? current : [...current, selectedQuestion.id]);
    setSelectedQuestionId(null);
  }

  return <section className="algorithm-module">
    <div className="game-section-head">
      <span className="game-eyebrow">ROZMOWA · PNEUMOKOKI</span>
      <h2>Przeprowadź wywiad z pacjentem</h2>
      <p>To Ty prowadzisz rozmowę. Wybierz pytanie, wysłuchaj odpowiedzi i zdecyduj, o co warto dopytać.</p>
    </div>
    <div className="algorithm-product-note">
      <strong>{algorithm.product}</strong>
      <span>{algorithm.indicationSummary}</span>
      <small>Wersja edukacyjna · {algorithm.checkedAt} · wymaga sprawdzenia aktualnej polskiej ChPL.</small>
      {algorithm.learningPoints && <ul className="algorithm-learning-points">{algorithm.learningPoints.map((point) => <li key={point}>{point}</li>)}</ul>}
    </div>

    <div className="patient-dialogue">
      <span className="dialogue-avatar">🧑🏻</span>
      <div><small>{patient.name} · PACJENT</small><p>„{patient.publicIntroduction}”</p></div>
    </div>

    <div className="algorithm-progress">
      <span>INFORMACJE ZEBRANE W WYWIADZIE</span>
      <strong>{answeredCount}/{visibleQuestions.length}</strong>
      <div><i style={{ width: (answeredCount / Math.max(visibleQuestions.length, 1) * 100) + "%" }} /></div>
    </div>

    {askedQuestionIds.length > 0 && <details className="pneumo-dialogue-history">
      <summary>
        <span>Historia rozmowy</span>
        <b>{askedQuestionIds.length} {askedQuestionIds.length === 1 ? "odpowiedź" : askedQuestionIds.length < 5 ? "odpowiedzi" : "odpowiedzi"}</b>
        <i aria-hidden="true">⌄</i>
      </summary>
      <div className="pneumo-history-content" aria-live="polite">
        {askedQuestionIds.map((id) => {
          const question = algorithm.questions.find((item) => item.id === id);
          const response = patient.patientResponses?.[id]?.response ?? "Nie udało się ustalić tej informacji.";
          return question ? <article className="pneumo-history-item" key={id}>
            <span>FARMACEUTA</span><p>{question.text}</p>
            <span>PACJENT</span><p>„{response}”</p>
          </article> : null;
        })}
      </div>
    </details>}

    {!allAnswered && <>
      {selectedQuestion && selectedResponse ? <article className="algorithm-current-question pneumo-selected-question">
        <span className="algorithm-question-purpose">FARMACEUTA PYTA</span>
        <h3>{selectedQuestion.text}</h3>
        <div className="patient-dialogue patient-reply">
          <span className="dialogue-avatar">🧑🏻</span>
          <div><small>{patient.name} · PACJENT</small><p>„{selectedResponse.response}”</p></div>
        </div>
        <div className="answer-relevance"><strong>Znaczenie kliniczne</strong>{selectedQuestion.purpose}</div>
        <button type="button" className="game-primary" onClick={savePatientResponse}>Zapisz odpowiedź w wywiadzie →</button>
      </article> : <div className="pneumo-question-picker">
        <div className="pneumo-picker-heading">
          <strong>O co chcesz zapytać?</strong>
          <span>{unansweredQuestions.length} dostępnych pytań</span>
        </div>
        <div className="pneumo-question-grid">
          {unansweredQuestions.map((question, index) => <button type="button" className="pneumo-question-choice" key={question.id} onClick={() => setSelectedQuestionId(question.id)} aria-label={"Zapytaj pacjenta: " + question.text}>
            <span>{index + 1}</span>
            <strong>{questionTileLabels[question.id] ?? question.text}</strong>
            <small>{question.purpose}</small>
            <b>Zapytaj <i aria-hidden="true">→</i></b>
          </button>)}
        </div>
      </div>}
      {selectedQuestion && <button type="button" className="algorithm-back" onClick={() => setSelectedQuestionId(null)}>← Wybierz inne pytanie</button>}
    </>}

    {allAnswered && <div className={hasUnknown || evaluation.outcome !== "proceed_to_full_assessment" ? "algorithm-result caution" : "algorithm-result"}>
      <strong>{outcomeLabels[evaluation.outcome]}</strong>
      <p>{evaluation.explanation}</p>
      {evaluation.matchedRuleIds.length > 0 && <small>Powód: {evaluation.matchedRuleIds.join(", ")}</small>}
      {hasUnknown && <small>Odpowiedź „NIE WIEM” pozostaje nierozstrzygnięta — nie traktuj jej jak „NIE”.</small>}
      <div className="algorithm-footnote">
        <strong>Przed decyzją sprawdź:</strong>
        <ul>{algorithm.alwaysVerify.map((item) => <li key={item}>{item}</li>)}</ul>
        <div className="algorithm-source-links">{algorithm.sources.map((source) => <a key={source.url} href={source.url} target="_blank" rel="noreferrer">{source.label} ↗</a>)}</div>
      </div>
      <div className="algorithm-result-actions">
        <span>Wywiad zakończony: {answeredCount} informacji</span>
        <button className="game-primary" onClick={onContinue}>Przejdź do decyzji →</button>
      </div>
    </div>}
  </section>;
}

export default function QualificationInterview({ algorithm, patient, answers, onAnswer, evaluation, allAnswered, onContinue }: Props) {
  const [currentIndex, setCurrentIndex] = useState(0);
  if (algorithm.id === "pneumococci-adults") {
    return <PneumococcalConversation
      algorithm={algorithm}
      patient={patient}
      answers={answers}
      onAnswer={onAnswer}
      evaluation={evaluation}
      allAnswered={allAnswered}
      onContinue={onContinue}
    />;
  }

  const visibleQuestions = getVisibleAlgorithmQuestions(algorithm, answers);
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
