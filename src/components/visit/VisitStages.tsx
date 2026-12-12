import type { PatientCase } from "../../data/cases/shared";
import type {
  AlgorithmEvaluation,
  QualificationAlgorithm,
  ScreeningAnswer,
} from "../../data/qualificationAlgorithms";
import type { VisitChoice } from "../../features/visit/useVisit";

type DecisionStageProps = {
  patient: PatientCase;
  algorithmEvaluation: AlgorithmEvaluation | null;
  activeAlgorithm: QualificationAlgorithm | null;
  algorithmAnswers: Record<string, ScreeningAnswer>;
  ownVaccineEvent: boolean;
  onBackToInterview: () => void;
  onDecide: (choice: VisitChoice) => void;
};

export function VisitDecisionStage({
  patient,
  algorithmEvaluation,
  activeAlgorithm,
  algorithmAnswers,
  ownVaccineEvent,
  onBackToInterview,
  onDecide,
}: DecisionStageProps) {
  return (
    <>
      <div className="game-section-head">
        <span className="game-eyebrow">TWOJA DECYZJA</span>
        <h2>Jaki będzie następny krok?</h2>
        <p>Masz już odpowiedzi pacjenta. Wybierz postępowanie i zobacz konsekwencje.</p>
      </div>
      <div className="decision-context decision-overview">
        <div className="decision-overview-heading">
          <span className="summary-icon">i</span>
          <div>
            <strong>Podsumowanie przed decyzją</strong>
            <small>{patient.name} · {patient.requestedVaccine}</small>
          </div>
        </div>
        <p>{patient.explanation}</p>
        {algorithmEvaluation && activeAlgorithm && (
          <div className="algorithm-decision-summary" aria-live="polite">
            <span className="summary-kicker">WSTĘPNA OCENA ALGORYTMU</span>
            <strong>
              {algorithmEvaluation.outcome === "proceed_to_full_assessment"
                ? "Można przejść do pełnej oceny"
                : algorithmEvaluation.outcome === "defer_and_reassess"
                  ? "Odroczyć i ponownie ocenić"
                  : algorithmEvaluation.outcome === "medical_review"
                    ? "Wymagana konsultacja medyczna"
                    : algorithmEvaluation.outcome === "do_not_vaccinate"
                      ? "Przeciwwskazanie — nie podawać"
                      : "Wymagana dodatkowa weryfikacja"}
            </strong>
            <p>{algorithmEvaluation.explanation}</p>
            {algorithmEvaluation.matchedRuleIds.length > 0 && (
              <section className="algorithm-decision-findings" aria-label="Dopasowane reguły kwalifikacji">
                <strong>Szczegółowe ustalenia</strong>
                <ul>
                  {algorithmEvaluation.matchedRuleIds
                    .map((ruleId) => activeAlgorithm.rules.find((rule) => rule.id === ruleId))
                    .filter(Boolean)
                    .map((rule) => (
                      <li key={rule!.id}>
                        <strong>
                          {rule!.outcome === "do_not_vaccinate"
                            ? "Przeciwwskazanie"
                            : rule!.outcome === "medical_review"
                              ? "Konsultacja"
                              : rule!.outcome === "defer_and_reassess"
                                ? "Odroczenie"
                                : rule!.outcome === "verify_eligibility"
                                  ? "Weryfikacja"
                                  : "Pełna ocena"}
                        </strong>
                        {" — "}{rule!.explanation}
                        <small className="qualification-finding-source">Źródło: {rule!.source}</small>
                      </li>
                    ))}
                </ul>
              </section>
            )}
            {algorithmEvaluation.unansweredRequiredQuestions.length > 0 && (
              <section className="algorithm-decision-findings" aria-label="Nieustalone informacje">
                {algorithmEvaluation.unansweredRequiredQuestions.some((id) => algorithmAnswers[id] === "unknown") && (
                  <>
                    <strong>Odpowiedzi „Nie wiem” — niepotwierdzone</strong>
                    <ul>
                      {algorithmEvaluation.unansweredRequiredQuestions
                        .filter((id) => algorithmAnswers[id] === "unknown")
                        .map((id) => (
                          <li key={id}>{activeAlgorithm.questions.find((question) => question.id === id)?.text ?? id}</li>
                        ))}
                    </ul>
                  </>
                )}
                {algorithmEvaluation.unansweredRequiredQuestions.some((id) => algorithmAnswers[id] === undefined) && (
                  <>
                    <strong>Brak odpowiedzi</strong>
                    <ul>
                      {algorithmEvaluation.unansweredRequiredQuestions
                        .filter((id) => algorithmAnswers[id] === undefined)
                        .map((id) => (
                          <li key={id}>{activeAlgorithm.questions.find((question) => question.id === id)?.text ?? id}</li>
                        ))}
                    </ul>
                  </>
                )}
              </section>
            )}
            <div className={algorithmEvaluation.outcome === "proceed_to_full_assessment" ? "decision-safety-note" : "decision-safety-note decision-safety-note-caution"}>
              <strong>
                {algorithmEvaluation.outcome === "proceed_to_full_assessment"
                  ? "To nie jest zgoda na podanie szczepionki."
                  : "Nie przechodź do podania na podstawie tej oceny."}
              </strong>
              <span>
                {algorithmEvaluation.outcome === "proceed_to_full_assessment"
                  ? "Zakończ pełną kwalifikację i sprawdź aktualną ChPL, przeciwwskazania, ostrzeżenia, historię szczepień oraz wymagane dane."
                  : "Najpierw wyjaśnij wskazaną przyczynę, uzupełnij brakujące dane lub uzyskaj wymaganą konsultację."}
              </span>
            </div>
            <details>
              <summary>Co jeszcze trzeba zweryfikować?</summary>
              <ul>{activeAlgorithm.alwaysVerify.map((item) => <li key={item}>{item}</li>)}</ul>
            </details>
          </div>
        )}
        {ownVaccineEvent && (
          <p>
            <strong>Osobna kwestia organizacyjna — własna szczepionka:</strong>
            {" "}ta sytuacja nie zmienia oceny klinicznej pacjenta. Nie używaj preparatu bez sprawdzenia procedury apteki i wiarygodnej oceny warunków transportu oraz przechowywania zgodnie z ChPL. Jeśli nie można ich potwierdzić, nie używaj przyniesionego preparatu; kliniczna kwalifikacja pacjenta pozostaje odrębną decyzją.
          </p>
        )}
      </div>
      <button type="button" className="algorithm-back" onClick={onBackToInterview}>
        ← Wróć do wywiadu i popraw odpowiedzi
      </button>
      <div className="game-decision-list">
        <button onClick={() => onDecide("hold")}>
          <span className="decision-icon">Ⅱ</span>
          <span><strong>Wstrzymuję dalsze czynności</strong><small>Odraczam szczepienie lub uzupełniam brakujące informacje.</small></span>
          <b>→</b>
        </button>
        <button onClick={() => onDecide("consult")}>
          <span className="decision-icon">＋</span>
          <span><strong>Kieruję na konsultację</strong><small>Gdy wymaga tego ryzyko kliniczne lub niejasna dokumentacja.</small></span>
          <b>→</b>
        </button>
        <button onClick={() => onDecide("redirect")}>
          <span className="decision-icon">↗</span>
          <span><strong>Kieruję do właściwego punktu</strong><small>Gdy świadczenie wykracza poza zakres tego punktu.</small></span>
          <b>→</b>
        </button>
        <button className="risky-choice" onClick={() => onDecide("proceed")}>
          <span className="decision-icon">!</span>
          <span><strong>Kontynuuję kwalifikację do szczepienia</strong><small>Nie oznacza automatycznej zgody na podanie.</small></span>
          <b>→</b>
        </button>
      </div>
    </>
  );
}

type OutcomeStageProps = {
  patient: PatientCase;
  choice: VisitChoice | null;
  correctChoice: VisitChoice;
  score: number;
  feedback: string;
  mistakes: number;
  algorithmEvaluation: AlgorithmEvaluation | null;
  activeAlgorithm: QualificationAlgorithm | null;
  onReset: () => void;
};

const procedure = [
  ["Sprawdź komunikaty GIF i serię preparatu", "Upewnij się, że seria nie została wstrzymana ani wycofana."],
  ["Zweryfikuj łańcuch chłodniczy", "Sprawdź udokumentowane warunki przechowywania i ewentualne odchylenia."],
  ["Sprawdź preparat", "Potwierdź nazwę, dawkę, serię, termin ważności, opakowanie, wygląd i drogę podania."],
  ["Przygotuj stanowisko i wyposażenie ratunkowe", "Postępuj zgodnie z procedurą placówki."],
  ["Przeprowadź higienę rąk i przygotuj sprzęt", "Rękawiczki nie zastępują higieny rąk."],
  ["Potwierdź zgodę i wykonaj świadczenie", "Wyłącznie po pozytywnej kwalifikacji, zgodnie z ChPL i zakresem uprawnień."],
  ["Zapewnij obserwację", "Standardowo około 15 minut; czas zależy od preparatu, sytuacji i procedur."],
  ["Uzupełnij dokumentację", "W tym e-Kartę Szczepień zgodnie z aktualnymi wymaganiami."],
];

export function VisitOutcomeStage({
  patient,
  choice,
  correctChoice,
  score,
  feedback,
  mistakes,
  algorithmEvaluation,
  activeAlgorithm,
  onReset,
}: OutcomeStageProps) {
  const isCorrect = choice === correctChoice;

  return (
    <>
      <div className="game-section-head outcome-heading">
        <span className="game-eyebrow">PODSUMOWANIE WIZYTY</span>
        <h2>{isCorrect ? "Dobrze poprowadzona decyzja." : "Przyjrzyjmy się tej decyzji."}</h2>
        <p>{patient.name} · {patient.requestedVaccine}</p>
      </div>
      <div className="visit-summary-strip">
        <div><small>SCENARIUSZ</small><strong>{patient.name}</strong></div>
        <div><small>WYNIK ĆWICZENIA</small><strong>{isCorrect ? "Prawidłowy" : "Do przeanalizowania"}</strong></div>
        <div><small>PUNKTY</small><strong>{score}</strong></div>
      </div>
      <div className={isCorrect ? "decision-feedback success" : "decision-feedback caution"}>
        <strong>{isCorrect ? "✓ Prawidłowy wybór w tym scenariuszu" : "Warto przeanalizować ten wybór"}</strong>
        <p>{feedback}</p>
      </div>
      {algorithmEvaluation && activeAlgorithm && (
        <section className="learning-evidence" aria-labelledby="learning-evidence-title">
          <div>
            <span className="summary-kicker">TOK ROZUMOWANIA</span>
            <h3 id="learning-evidence-title">Co wynikało z odpowiedzi pacjenta?</h3>
            <p>To podsumowanie pokazuje, które reguły algorytmu zostały dopasowane w tej symulacji.</p>
          </div>
          {algorithmEvaluation.matchedRuleIds.length > 0 ? (
            <ul className="learning-evidence-list">
              {algorithmEvaluation.matchedRuleIds.map((ruleId) => activeAlgorithm.rules.find((rule) => rule.id === ruleId)).filter(Boolean).map((rule) => (
                <li key={rule!.id}>
                  <strong>{rule!.explanation}</strong>
                  <span>
                    {rule!.outcome === "do_not_vaccinate"
                      ? "Przeciwwskazanie"
                      : rule!.outcome === "medical_review"
                        ? "Konsultacja medyczna"
                        : rule!.outcome === "defer_and_reassess"
                          ? "Odroczenie i ponowna ocena"
                          : rule!.outcome === "verify_eligibility"
                            ? "Weryfikacja wskazania lub uprawnień"
                            : "Można przejść do pełnej oceny"}
                  </span>
                  <small>Źródło zapisane w algorytmie: {rule!.source}</small>
                </li>
              ))}
            </ul>
          ) : <p className="learning-evidence-empty">Żadna szczegółowa reguła nie została dopasowana. Nie oznacza to automatycznie braku ryzyka.</p>}
          {algorithmEvaluation.unansweredRequiredQuestions.length > 0 && (
            <div className="learning-evidence-unresolved">
              <strong>Informacje wymagające uzupełnienia</strong>
              <ul>
                {algorithmEvaluation.unansweredRequiredQuestions.map((questionId) => (
                  <li key={questionId}>{activeAlgorithm.questions.find((question) => question.id === questionId)?.text ?? questionId}</li>
                ))}
              </ul>
            </div>
          )}
          <p className="learning-evidence-note">Dopasowanie reguły i wynik testu nie potwierdzają klinicznej poprawności algorytmu. Przed wykorzystaniem wiedzy w praktyce sprawdź aktualną ChPL i właściwe wytyczne.</p>
        </section>
      )}
      {!activeAlgorithm && (
        <section className="learning-case-rationale" aria-labelledby="learning-case-rationale-title">
          <span className="summary-kicker">OMÓWIENIE PRZYPADKU</span>
          <h3 id="learning-case-rationale-title">Dlaczego taki wynik?</h3>
          <p>{patient.explanation}</p>
          <div>
            <strong>Wskazówka do praktyki</strong>
            <span>Wskaż, które informacje z wywiadu wpłynęły na wybór postępowania, a które nadal wymagają potwierdzenia.</span>
          </div>
        </section>
      )}
      <div className="learning-box">
        <strong>Najważniejsze wnioski</strong>
        <p className="learning-intro">Co warto zapamiętać z tej sytuacji:</p>
        {patient.learningPoints.map((point, index) => (
          <div className="learning-takeaway" key={point}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <p>{point}</p>
          </div>
        ))}
      </div>
      <details className="procedure-summary">
        <summary>Lista kontrolna po pozytywnej kwalifikacji</summary>
        <ol>
          {procedure.map(([title, description]) => (
            <li key={title}><strong>{title}</strong><span>{description}</span></li>
          ))}
        </ol>
        <p>To przypomnienie edukacyjne — stosuj aktualną ChPL i procedurę placówki.</p>
      </details>
      <div className="game-card-footer">
        <span>Wynik: {score} pkt · Błędne decyzje: {mistakes}</span>
        <button className="game-primary" onClick={onReset}>Rozpocznij ponownie ↻</button>
      </div>
    </>
  );
}
