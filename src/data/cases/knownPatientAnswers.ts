import type { PatientCase } from "./shared";
import type { ScreeningAnswer } from "../qualification/types";
import { mapAgeAnswers } from "./patientAnswerMapperAge";
import { mapConditionAnswers } from "./patientAnswerMapperConditions";
import { mapAllergyAnswers } from "./patientAnswerMapperAllergies";
import { mapMedicationAnswers } from "./patientAnswerMapperMedications";
import { mapPregnancyAnswers } from "./patientAnswerMapperPregnancy";
import { mapCurrentIllnessAnswers } from "./patientAnswerMapperIllness";
import { mapVaccinationAnswers } from "./patientAnswerMapperVaccination";
import { hasQuestion } from "./patientAnswerMapperShared";

/** Jawne mapowanie faktów pacjenta na pytania aktywnego algorytmu. */
export function getKnownPatientAnswers(patient: PatientCase): Record<string, ScreeningAnswer> {
  const algorithmId = patient.qualificationAlgorithmId ?? "";
  const answers = mapAgeAnswers(patient, algorithmId);
  const facts = patient.facts;
  if (!facts) return answers;
  Object.assign(answers, mapConditionAnswers(facts, algorithmId));
  Object.assign(answers, mapAllergyAnswers(facts, algorithmId));
  Object.assign(answers, mapMedicationAnswers(facts, algorithmId));
  Object.assign(answers, mapPregnancyAnswers(facts, algorithmId));
  Object.assign(answers, mapCurrentIllnessAnswers(facts, algorithmId));
  Object.assign(answers, mapVaccinationAnswers(facts, algorithmId));
  // Ręczne odpowiedzi z bieżącego wywiadu mają pierwszeństwo, ale nie są przenoszone między algorytmami.
  for (const interviewFact of facts.interviewAnswers ?? []) {
    if (hasQuestion(algorithmId, interviewFact.questionId)) answers[interviewFact.questionId] = interviewFact.answer;
  }
  return answers;
}
