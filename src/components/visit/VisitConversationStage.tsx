import type { PatientCase } from "../../data/cases/shared";

type Props = {
  patient: PatientCase;
  asked: string[];
  conversationIndex: number;
  onGoBack: () => void;
  onContinue: () => void;
  onFinish: () => void;
};

export function VisitConversationStage({
  patient,
  asked,
  conversationIndex,
  onGoBack,
  onContinue,
  onFinish,
}: Props) {
  const question = patient.interviewQuestions[conversationIndex];
  const progress = patient.interviewQuestions.length > 0
    ? (asked.length / patient.interviewQuestions.length) * 100
    : 0;

  return (
    <>
      <div className="game-section-head">
        <span className="game-eyebrow">KWESTIONARIUSZ I WYWIAD</span>
        <h2>Przeprowadź wywiad zdrowotny</h2>
        <p>Jedno pytanie na raz. Przeczytaj odpowiedź pacjenta i przejdź dalej.</p>
        <span className="conversation-vaccine-label">{patient.questionnaireTitle}</span>
      </div>

      <div className="pharmacy-conversation" aria-live="polite">
        <div className="conversation-counter">
          <span>ROZMOWA Z PACJENTEM</span>
          <strong>
            {Math.min(conversationIndex + 1, patient.interviewQuestions.length)} /{" "}
            {patient.interviewQuestions.length}
          </strong>
        </div>
        <div className="conversation-track">
          <i style={{ width: `${progress}%` }} />
        </div>
        <div className="pharmacist-prompt">
          <span>FARMACEUTA</span>
          <p>
            {question?.question ??
              "Czy mogę zadać jeszcze kilka pytań dotyczących Pani/Pana zdrowia?"}
          </p>
        </div>
        <div className="patient-dialogue patient-reply">
          <span className="dialogue-avatar">🧑🏻</span>
          <div>
            <small>{patient.name} · PACJENT</small>
            <p>„{question?.answer ?? patient.publicIntroduction}”</p>
          </div>
        </div>
        {question && (
          <div className="answer-relevance">
            <strong>Notatka dla farmaceuty</strong>
            {question.relevance}
          </div>
        )}
        <div className="conversation-controls">
          <button
            className="algorithm-back"
            disabled={conversationIndex === 0}
            onClick={onGoBack}
          >
            ← Wróć
          </button>
          {conversationIndex < patient.interviewQuestions.length - 1 ? (
            <button className="game-primary" onClick={onContinue}>
              Zadaj kolejne pytanie →
            </button>
          ) : (
            <button className="game-primary" onClick={onFinish}>
              Zakończ wywiad →
            </button>
          )}
        </div>
        <p className="conversation-hint">
          Nie wypełniasz formularza — prowadzisz rozmowę. Zadawaj pytania, słuchaj
          odpowiedzi i dopytuj, gdy coś jest niejasne.
        </p>
      </div>

    </>
  );
}
