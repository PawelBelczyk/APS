import type { PatientCase } from "../../data/cases/shared";

type Props = {
  patient: PatientCase;
  asked: string[];
  conversationIndex: number;
  onGoBack: () => void;
  onContinue: () => void;
  onFinish: () => void;
  onTakeDecision: () => void;
};

export function VisitConversationStage({
  patient,
  asked,
  conversationIndex,
  onGoBack,
  onContinue,
  onFinish,
  onTakeDecision,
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
        <p>
          Przejdź przez wszystkie obszary. Odpowiedzi pacjenta odsłaniają informacje
          istotne dla dalszej oceny.
        </p>
        <div className="questionnaire-banner">
          <span>FORMULARZ DLA TEGO SZCZEPIENIA</span>
          <strong>{patient.questionnaireTitle}</strong>
          <small>
            Wersja edukacyjna — odpowiedzi pacjenta są częścią symulowanego przypadku.
          </small>
        </div>
      </div>

      <div className="patient-dialogue">
        <span className="dialogue-avatar">🧑🏻</span>
        <div>
          <small>{patient.name} · PACJENT</small>
          <p>„{patient.publicIntroduction}”</p>
        </div>
      </div>

      <div className="questionnaire-progress">
        <span>POSTĘP KWESTIONARIUSZA</span>
        <strong>
          {asked.length}/{patient.interviewQuestions.length}
        </strong>
        <div>
          <i style={{ width: `${progress}%` }} />
        </div>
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

      <div className="game-card-footer">
        <span>
          {asked.length} z {patient.interviewQuestions.length} informacji zebranych
        </span>
        <button
          className="game-primary"
          disabled={asked.length !== patient.interviewQuestions.length}
          onClick={onTakeDecision}
        >
          Podejmij decyzję →
        </button>
      </div>
    </>
  );
}
