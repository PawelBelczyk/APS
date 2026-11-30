/**
 * Returns answered questions in the same order as the active algorithm.
 * Includes answers mapped from the patient's existing profile, not only
 * questions explicitly asked during the current dialogue.
 */
export function getInterviewHistoryIds(
  visibleQuestions: readonly { id: string }[],
  answers: Readonly<Record<string, unknown>>,
): string[] {
  return visibleQuestions
    .filter((question) => answers[question.id] !== undefined)
    .map((question) => question.id);
}
