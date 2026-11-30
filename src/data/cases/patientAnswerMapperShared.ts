import { qualificationAlgorithms } from "../qualificationAlgorithms";
import { requiresDocumentedEvidence, type ScreeningAnswer } from "../qualification/types";
const algorithmById = new Map(qualificationAlgorithms.map((algorithm) => [algorithm.id, algorithm]));
export function getAlgorithm(algorithmId: string) {
  return algorithmById.get(algorithmId);
}
export function hasQuestion(algorithmId: string, questionId: string): boolean {
  return algorithmById.get(algorithmId)?.questions.some((question) => question.id === questionId) ?? false;
}
export function setAnswer(answers: Record<string, ScreeningAnswer>, algorithmId: string, questionId: string, answer: ScreeningAnswer): void {
  if (hasQuestion(algorithmId, questionId)) answers[questionId] = answer;
}
export function questionRequiresDocumentation(algorithmId: string, questionId: string): boolean {
  const question = algorithmById.get(algorithmId)?.questions.find((item) => item.id === questionId);
  return question ? requiresDocumentedEvidence(question) : false;
}
export function normalized(value: string): string {
  return value.toLocaleLowerCase("pl-PL").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}
