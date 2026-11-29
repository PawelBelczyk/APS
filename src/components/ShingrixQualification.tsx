import type { AlgorithmEvaluation, QualificationAlgorithm, ScreeningAnswer } from "../data/qualificationAlgorithms";

type Props = {
  algorithm: QualificationAlgorithm;
  answers: Record<string, ScreeningAnswer>;
  onAnswer: (questionId: string, answer: ScreeningAnswer) => void;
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
  const visibleQuestions = algorithm.questions.filter((question) => !question.showWhen || answers[question.showWhen.questionId] === question.showWhen.answer);
  const answeredCount = visibleQuestions.filter((question) => answers[question.id] !== undefined).length;
  const hasUnknown = visibleQuestions.some((question) => answers[question.id] === "unknown");

  return <section className="algorithm-module">
    <div className="game-section-head">
      <span className="game-eyebrow">ALGORYTM PREPARATU · {algorithm.product.toUpperCase()}</span>
      <h2>Wywiad kwalifikacyjny — szczepienie przeciw półpaścowi</h2>
      <p>Odpowiadaj na podstawie informacji uzyskanych od pacjenta i dokumentacji. Pytania warunkowe pojawią się zależnie od wcześniejszych odpowiedzi.</p>
    </div>
    <div className="algorithm-product-note">
      <strong>{algorithm.product} · wersja robocza {algorithm.version}</strong>
      <span>{algorithm.indicationSummary}</span>
      <small>Status: projekt edukacyjny wymagający weryfikacji przez farmaceutę. Data przeglądu źródeł: {algorithm.checkedAt}.</small>
    </div>
    <div className="algorithm-progress">
      <span>POSTĘP WYWIADU</span><strong>{answeredCount}/{visibleQuestions.length}</strong>
      <div><i style={{ width: (answeredCount / Math.max(visibleQuestions.length, 1) * 100) + "%" }} /></div>
    </div>
    <div className="algorithm-question-list">
      {visibleQuestions.map((question, index) => <article className="algorithm-question" key={question.id}>
        <div className="algorithm-question-heading"><span>{index + 1}</span><strong>{question.text}</strong></div>
        <p>{question.purpose}</p>
        <div className="algorithm-answer-options" role="group" aria-label={"Odpowiedź: " + question.text}>
          {answerOptions.map((option) => <button type="button" key={option.value}
            className={answers[question.id] === option.value ? "selected" : ""}
            aria-pressed={answers[question.id] === option.value}
            onClick={() => onAnswer(question.id, option.value)}>{option.label}</button>)}
        </div>
      </article>)}
    </div>
    <div className={hasUnknown || evaluation.outcome !== "proceed_to_full_assessment" ? "algorithm-result caution" : "algorithm-result"}>
      <strong>{outcomeLabels[evaluation.outcome]}</strong>
      <p>{evaluation.explanation}</p>
      {evaluation.matchedRuleIds.length > 0 && <small>Uruchomione reguły: {evaluation.matchedRuleIds.join(", ")}</small>}
      {hasUnknown && <small>Odpowiedź „NIE WIEM” nie jest równoznaczna z „NIE” — wymaga wyjaśnienia.</small>}
    </div>
    <div className="algorithm-footnote">
      <strong>Przed podjęciem decyzji zawsze zweryfikuj:</strong>
      <ul>{algorithm.alwaysVerify.map((item) => <li key={item}>{item}</li>)}</ul>
      <p>To nie jest kompletna kwalifikacja. Sprawdź aktualną polską ChPL konkretnego opakowania, wskazanie, dokumentację dawek, stan pacjenta i zakres uprawnień.</p>
      <div className="algorithm-source-links"><strong>Źródła do weryfikacji</strong>{algorithm.sources.map((source) => <a key={source.url} href={source.url} target="_blank" rel="noreferrer">{source.label} · pkt {source.sections.join(", ")} ↗</a>)}</div>
    </div>
    <div className="game-card-footer">
      <span>{answeredCount} z {visibleQuestions.length} odpowiedzi · „NIE WIEM” wymaga wyjaśnienia</span>
      <button className="game-primary" disabled={!allAnswered} onClick={onContinue}>Przejdź do decyzji →</button>
    </div>
  </section>;
}
