import { useState } from "react";
import { getAvailableLearningInterviewQuestionIds, learningCaseInterviews } from "../data/learningCaseInterviews";

type Props = {
  caseId: string;
  onComplete: () => void;
  completed: boolean;
};

const evidenceLabels = {
  patient_report: "Deklaracja pacjenta",
  not_available: "Informacja niepotwierdzona / niedostępna",
  conflicting: "Informacje sprzeczne",
} as const;

export default function InteractivePatientInterview({ caseId, onComplete, completed }: Props) {
  const interview = learningCaseInterviews[caseId];
  const [askedIds, setAskedIds] = useState<string[]>([]);
  const [unlockedIds, setUnlockedIds] = useState<string[]>(interview?.openingQuestionIds ?? []);
  const [activeQuestionId, setActiveQuestionId] = useState<string | null>(null);

  if (!interview) return null;

  const activeQuestion = activeQuestionId ? interview.questions[activeQuestionId] : null;
  const askedQuestions = askedIds.map((id) => interview.questions[id]).filter(Boolean);
  const availableQuestions = getAvailableLearningInterviewQuestionIds(interview, askedIds, unlockedIds);

  function askQuestion(id: string) {
    const question = interview.questions[id];
    if (!question || askedIds.includes(id)) return;
    setActiveQuestionId(id);
    setAskedIds((current) => [...current, id]);
    setUnlockedIds((current) => [...new Set([...current, ...question.followUps])]);
  }

  return (
    <section className="learning-patient-interview" aria-labelledby="learning-interview-title">
      <div className="learning-interview-heading">
        <span className="training-kicker">SYMULACJA ROZMOWY</span>
        <h3 id="learning-interview-title">Jakie pytanie zadasz pacjentowi?</h3>
        <p>Sam wybierasz kolejność. Odpowiedź pacjenta może odblokować pytania uzupełniające.</p>
      </div>

      {completed ? (
        <div className="learning-interview-transcript" aria-label="Przebieg rozmowy">
          {askedQuestions.map((question) => (
            <div className="learning-interview-reply" key={question.id}>
              <span>{question.prompt}</span>
              <p>„{question.response}”</p>
              <small>{evidenceLabels[question.evidence]}</small>
            </div>
          ))}
        </div>
      ) : activeQuestion && (
        <div className="learning-interview-reply" role="status" aria-live="polite">
          <span>ODPOWIEDŹ PACJENTA</span>
          <p>„{activeQuestion.response}”</p>
          <small>{evidenceLabels[activeQuestion.evidence]}</small>
        </div>
      )}

      {!completed && availableQuestions.length > 0 ? (
        <div className="learning-interview-questions" aria-label="Dostępne pytania">
          {availableQuestions.map((id) => (
            <button type="button" key={id} onClick={() => askQuestion(id)}>
              {interview.questions[id].prompt}
            </button>
          ))}
        </div>
      ) : !completed ? (
        <p className="learning-interview-complete" role="status">
          Nie ma już dostępnych pytań w tej ścieżce. Możesz podjąć decyzję na podstawie zebranych informacji i wskazanych braków.
        </p>
      ) : null}

      <div className="learning-interview-footer">
        <small>Zadane pytania: {askedIds.length} · Nieujawnione informacje nie są traktowane jako odpowiedź „nie”.</small>
        {!completed && (
          <button type="button" className="game-primary" disabled={askedIds.length === 0} onClick={onComplete}>
            Zakończ rozmowę i podejmij decyzję
          </button>
        )}
      </div>
    </section>
  );
}
