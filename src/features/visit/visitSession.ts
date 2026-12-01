export type VisitSessionResetState = {
  phase: "welcome";
  asked: string[];
  conversationIndex: number;
  choice: null;
  feedback: string;
  score: number;
  mistakes: number;
  decisionPointAwarded: boolean;
  decisionMistakeRecorded: boolean;
  ownVaccineEvent: boolean;
};

/**
 * Creates a clean session state whenever a learner starts over or selects
 * another patient. The operational event is supplied independently from
 * the patient's clinical case and never affects qualification logic.
 */
export function createVisitSessionResetState(ownVaccineEvent: boolean): VisitSessionResetState {
  return {
    phase: "welcome",
    asked: [],
    conversationIndex: 0,
    choice: null,
    feedback: "",
    score: 0,
    mistakes: 0,
    decisionPointAwarded: false,
    decisionMistakeRecorded: false,
    ownVaccineEvent,
  };
}
