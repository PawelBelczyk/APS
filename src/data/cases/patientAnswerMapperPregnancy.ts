import type { PatientFacts } from "./patientFacts";
import type { ScreeningAnswer } from "../qualification/types";
import { questionRequiresDocumentation, setAnswer } from "./patientAnswerMapperShared";
export function mapPregnancyAnswers(facts: PatientFacts, algorithmId: string): Record<string, ScreeningAnswer> {
  const answers: Record<string, ScreeningAnswer> = {};
  const pregnancy = facts.pregnancyWeek;
  if (!pregnancy || pregnancy.status === "unknown") return answers;

  // Nieprawidłowy tydzień ciąży nie może automatycznie potwierdzać ciąży ani okna szczepienia.
  if (!Number.isInteger(pregnancy.value) || pregnancy.value < 1 || pregnancy.value > 42) return answers;

  const canUseFact = (questionId: string) =>
    pregnancy.status === "documented" || !questionRequiresDocumentation(algorithmId, questionId);

  // Deklaracja pacjentki może uruchomić wstępny przesiew, ale nie może
  // wypełnić pytania wymagającego potwierdzenia dokumentacją.
  for (const questionId of [
    "pregnancy", "pregnancy-flu", "covid-pregnancy", "hpv-pregnancy",
    "pregnant", "pregnancy-arexvy", "pregnancy-shingrix",
    "pregnancy-pertussis", "tbe-pregnancy",
  ]) {
    if (canUseFact(questionId)) setAnswer(answers, algorithmId, questionId, "yes");
  }

  const ranges: Array<[string, boolean]> = [
    ["gestational-week", pregnancy.value >= 24 && pregnancy.value <= 36],
    ["pregnancy-week-27-36-pertussis", pregnancy.value >= 27 && pregnancy.value <= 36],
  ];
  for (const [questionId, matches] of ranges) {
    if (canUseFact(questionId)) setAnswer(answers, algorithmId, questionId, matches ? "yes" : "no");
  }
  if (pregnancy.value >= 20
    && facts.conditions.some((fact) => fact.status === "documented" && fact.value === "pregnancy_at_risk_of_preterm_birth")) {
    setAnswer(answers, algorithmId, "pregnancy-preterm-exception-pertussis", "yes");
  }
  return answers;
}
