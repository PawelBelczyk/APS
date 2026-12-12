import { useMemo, useState, type Dispatch, type SetStateAction } from "react";
import { getAlgorithmDecisionChoice, getCaseDecisionChoice } from "../../data/caseDecision";
import {
  evaluateAlgorithm,
  getVisibleAlgorithmQuestions,
  qualificationAlgorithms,
  type ScreeningAnswer,
} from "../../data/qualificationAlgorithms";
import { getKnownPatientAnswers } from "../../data/cases/knownPatientAnswers";
import type { PatientFacts } from "../../data/cases/patientFacts";
import type { PatientCase } from "../../data/cases/shared";
import { createVisitSessionResetState } from "./visitSession";
import { useLearningProgress } from "../progress/useLearningProgress";

export type VisitPhase = "welcome" | "conversation" | "decision" | "outcome";
export type VisitChoice = "hold" | "consult" | "proceed" | "redirect";

export function useVisit(
  patient: PatientCase,
  patientFactsOverrides: Record<string, PatientFacts>,
  setPatientFactsOverrides: Dispatch<SetStateAction<Record<string, PatientFacts>>>,
) {
  const [algorithmAnswers, setAlgorithmAnswers] = useState<Record<string, ScreeningAnswer>>(
    () => getKnownPatientAnswers(patient),
  );
  const [phase, setPhase] = useState<VisitPhase>("welcome");
  const [asked, setAsked] = useState<string[]>([]);
  const [conversationIndex, setConversationIndex] = useState(0);
  const [choice, setChoice] = useState<VisitChoice | null>(null);
  const [feedback, setFeedback] = useState("");
  const [score, setScore] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [decisionPointAwarded, setDecisionPointAwarded] = useState(false);
  const [decisionMistakeRecorded, setDecisionMistakeRecorded] = useState(false);
  const [ownVaccineEvent, setOwnVaccineEvent] = useState(() => Math.random() < 0.3);
  const [completionRecorded, setCompletionRecorded] = useState(false);
  const { progress: learningProgress, recordCompletion } = useLearningProgress();

  const activeAlgorithm = patient.qualificationAlgorithmId
    ? qualificationAlgorithms.find((item) => item.id === patient.qualificationAlgorithmId) ?? null
    : null;
  const algorithmVisibleQuestions = activeAlgorithm
    ? getVisibleAlgorithmQuestions(activeAlgorithm, algorithmAnswers)
    : [];
  const algorithmAllAnswered = algorithmVisibleQuestions.length > 0
    && algorithmVisibleQuestions.every((item) => item.required === false || algorithmAnswers[item.id] !== undefined);
  const algorithmEvaluation = activeAlgorithm ? evaluateAlgorithm(activeAlgorithm, algorithmAnswers) : null;

  const correctChoice: VisitChoice = algorithmEvaluation
    ? getAlgorithmDecisionChoice(algorithmEvaluation.outcome)
    : getCaseDecisionChoice(patient.expectedOutcome);
  const conversationProgress = activeAlgorithm
    ? algorithmVisibleQuestions.filter((item) => algorithmAnswers[item.id] !== undefined).length / Math.max(algorithmVisibleQuestions.length, 1)
    : asked.length / patient.interviewQuestions.length;
  const progress = useMemo(
    () => Math.round(conversationProgress * 75 + (phase === "decision" || phase === "outcome" ? 25 : 0)),
    [conversationProgress, phase],
  );

  function ask(id: string) {
    setAsked((current) => current.includes(id) ? current : [...current, id]);
  }

  function continueConversation() {
    const currentQuestion = patient.interviewQuestions[conversationIndex];
    if (!currentQuestion) return;
    ask(currentQuestion.id);
    setConversationIndex((index) => Math.min(index + 1, patient.interviewQuestions.length - 1));
  }

  function goBackToPreviousQuestion() {
    setConversationIndex((index) => Math.max(index - 1, 0));
  }

  function finishConversation() {
    const currentQuestion = patient.interviewQuestions[conversationIndex];
    if (currentQuestion) ask(currentQuestion.id);
    setPhase("decision");
  }

  function decide(value: VisitChoice) {
    if (completionRecorded) return;
    setCompletionRecorded(true);
    setChoice(value);
    const correct = value === correctChoice;
    recordCompletion(
      patient.id,
      correct,
      score + (correct && !decisionPointAwarded ? 10 : 0),
      mistakes + (!correct && !decisionMistakeRecorded ? 1 : 0),
    );
    if (correct) {
      if (!decisionPointAwarded) {
        setScore((n) => n + 10);
        setDecisionPointAwarded(true);
      }
      setFeedback(
        value === "consult"
          ? "Prawidłowo. W tym przypadku potrzebna jest indywidualna konsultacja i weryfikacja dokumentacji przed podjęciem decyzji."
          : value === "redirect"
            ? "Prawidłowo. Najpierw trzeba potwierdzić właściwy zakres świadczenia i skierować pacjenta do odpowiedniego miejsca."
            : value === "proceed"
              ? "Prawidłowo — scenariusz pozwala kontynuować pełną kwalifikację, ale nie oznacza automatycznej zgody na podanie. Sprawdź preparat, ChPL i uprawnienia."
              : algorithmEvaluation?.outcome === "defer_and_reassess"
                ? "Prawidłowo. Odrocz dalsze postępowanie i ponownie oceń pacjenta po ustąpieniu przyczyny lub upływie wymaganego odstępu."
                : "Prawidłowo. Wstrzymaj dalsze czynności do czasu uzupełnienia danych i weryfikacji wskazania, historii szczepień oraz dokumentacji.",
      );
      if (ownVaccineEvent) {
        setFeedback((current) => current + " Dodatkowo: nie używaj automatycznie preparatu przyniesionego przez pacjenta. Niezależnie od decyzji klinicznej oceń procedurę apteki i możliwość wiarygodnego potwierdzenia warunków transportu/przechowywania zgodnie z ChPL; w razie wątpliwości nie używaj tego preparatu.");
      }
    } else {
      if (!decisionMistakeRecorded) {
        setMistakes((n) => n + 1);
        setDecisionMistakeRecorded(true);
      }
      setFeedback(
        value === "proceed"
          ? "Nie przechodź do podania. W tym przypadku istnieje nierozstrzygnięty problem kliniczny lub formalny."
          : "To ostrożna decyzja, ale nie jest najlepiej dopasowana do tego przypadku. Przeanalizuj wskazówki i uzasadnienie.",
      );
    }
    setPhase("outcome");
  }

  function resetSessionState() {
    const nextSession = createVisitSessionResetState(Math.random() < 0.3);
    setPhase(nextSession.phase);
    setAsked(nextSession.asked);
    setConversationIndex(nextSession.conversationIndex);
    setChoice(nextSession.choice);
    setFeedback(nextSession.feedback);
    setScore(nextSession.score);
    setMistakes(nextSession.mistakes);
    setDecisionPointAwarded(nextSession.decisionPointAwarded);
    setDecisionMistakeRecorded(nextSession.decisionMistakeRecorded);
    setOwnVaccineEvent(nextSession.ownVaccineEvent);
    setCompletionRecorded(false);
  }

  function reset() {
    resetSessionState();
    setAlgorithmAnswers(getKnownPatientAnswers({
      ...patient,
      facts: patientFactsOverrides[patient.id] ?? patient.facts,
    }));
  }

  function selectPatient(nextPatient: PatientCase) {
    setAlgorithmAnswers(getKnownPatientAnswers({
      ...nextPatient,
      facts: patientFactsOverrides[nextPatient.id] ?? nextPatient.facts,
    }));
    resetSessionState();
  }

  function updatePatientFacts(updatedFacts: PatientFacts, nextAnswers: Record<string, ScreeningAnswer>) {
    setPatientFactsOverrides((current) => ({ ...current, [patient.id]: updatedFacts }));
    setAlgorithmAnswers(nextAnswers);
  }

  function recordAnswer(
    questionId: string,
    answer: ScreeningAnswer,
    clearIds: string[],
    updatedFacts: PatientFacts,
  ) {
    setPatientFactsOverrides((current) => ({ ...current, [patient.id]: updatedFacts }));
    setAlgorithmAnswers((current) => {
      const next = { ...current };
      clearIds.forEach((id) => delete next[id]);
      next[questionId] = answer;
      return next;
    });
  }

  return {
    algorithmAnswers,
    setAlgorithmAnswers,
    learningProgress,
    activeAlgorithm,
    algorithmVisibleQuestions,
    algorithmAllAnswered,
    algorithmEvaluation,
    phase,
    setPhase,
    asked,
    conversationIndex,
    choice,
    feedback,
    score,
    mistakes,
    ownVaccineEvent,
    progress,
    correctChoice,
    continueConversation,
    goBackToPreviousQuestion,
    finishConversation,
    decide,
    reset,
    selectPatient,
    updatePatientFacts,
    recordAnswer,
  };
}
