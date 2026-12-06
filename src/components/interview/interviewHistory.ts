export type InterviewHistoryEntry = {
  id: string;
  answer: "yes" | "no" | "unknown";
  source: "conversation" | "profile";
  response?: string;
  sourceDescription?: string;
};

type InterviewFact = {
  questionId: string;
  answer: "yes" | "no" | "unknown";
  response: string;
  source?: { description?: string };
};

/** Distinguishes dialogue answers from profile-prefilled scenario data. */
export function getInterviewHistoryEntries(visibleQuestions: readonly { id: string }[], answers: Readonly<Record<string, unknown>>, interviewFacts: readonly InterviewFact[] = []): InterviewHistoryEntry[] {
  const factsByQuestion = new Map(interviewFacts.map((fact) => [fact.questionId, fact]));
  return visibleQuestions.flatMap((question) => {
    const answer = answers[question.id];
    if (answer !== "yes" && answer !== "no" && answer !== "unknown") return [];
    const fact = factsByQuestion.get(question.id);
    return [{ id: question.id, answer, source: fact ? "conversation" as const : "profile" as const, ...(fact ? { response: fact.response, sourceDescription: fact.source?.description } : {}) }];
  });
}
