import type { PatientCase } from "./shared";
import type { ScreeningAnswer } from "../qualification/types";
import { setAnswer } from "./patientAnswerMapper.shared";
export function mapAgeAnswers(patient: PatientCase, algorithmId: string): Record<string, ScreeningAnswer> {
  const age = patient.facts?.age.value ?? patient.age;
  const answers: Record<string, ScreeningAnswer> = {};
  const thresholds: Array<[string, (value: number) => boolean]> = [
    ["adult-19-plus", (value) => value >= 19],
    ["adult-18-plus-flu", (value) => value >= 18],
    ["covid-adult-18-plus", (value) => value >= 18],
    ["hpv-adult-18-plus", (value) => value >= 18],
    ["hpv-age-eligible", (value) => value >= 9],
    ["hpv-adult-over26", (value) => value >= 27],
    ["adult-18-plus-rsv", (value) => value >= 18],
    ["tbe-adult-18-plus", (value) => value >= 18],
    ["adult-18-plus-mmr", (value) => value >= 18],
    ["adult-18-plus-pertussis", (value) => value >= 18],
    ["adult-patient", (value) => value >= 18],
    ["age-50-plus-pneumo", (value) => value >= 50],
    ["age-60-plus-flu", (value) => value >= 60],
    ["age-50-plus", (value) => value >= 50],
    ["age-18-49", (value) => value >= 18 && value < 50],
    ["abrysvo-age-50-plus", (value) => value >= 50],
    ["abrysvo-age-18-plus", (value) => value >= 18],
    ["age-18-plus", (value) => value >= 18],
  ];
  for (const [questionId, predicate] of thresholds) {
    setAnswer(answers, algorithmId, questionId, predicate(age) ? "yes" : "no");
  }
  return answers;
}
