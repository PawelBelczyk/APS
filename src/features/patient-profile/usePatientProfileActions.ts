import type { Dispatch, SetStateAction } from "react";
import type { PatientCase } from "../../data/cases/shared";
import { createScenarioPatientFacts, type PatientFacts } from "../../data/cases/patientFacts";
import { getKnownPatientAnswers } from "../../data/cases/knownPatientAnswers";
import { getInterviewResponseText } from "../../components/interview/interviewHistory";
import {
  addPatientReportedFact,
  addPatientReportedVaccination,
  removeSupersededInterviewAnswers,
  type PatientProfileInput,
} from "./patientProfileUpdates";
import type { ScreeningAnswer } from "../../data/qualificationAlgorithms";

type Props = {
  patient: PatientCase;
  patientFactsOverrides: Record<string, PatientFacts>;
  setPatientFactsOverrides: Dispatch<SetStateAction<Record<string, PatientFacts>>>;
  setAlgorithmAnswers: Dispatch<SetStateAction<Record<string, ScreeningAnswer>>>;
  recordAnswer: (
    questionId: string,
    answer: ScreeningAnswer,
    clearIds: string[],
    updatedFacts: PatientFacts,
  ) => void;
};

export function usePatientProfileActions({
  patient,
  patientFactsOverrides,
  setPatientFactsOverrides,
  setAlgorithmAnswers,
  recordAnswer,
}: Props) {
  function getCurrentFacts(): PatientFacts {
    return (
      patientFactsOverrides[patient.id] ??
      patient.facts ??
      createScenarioPatientFacts({ age: patient.age })
    );
  }

  function saveFacts(facts: PatientFacts) {
    setPatientFactsOverrides((current) => ({
      ...current,
      [patient.id]: facts,
    }));
  }

  function onRecordVaccination(record: {
    productId: string;
    productName: string;
    date: string;
    precision: "exact" | "approximate";
  }) {
    const updatedFacts = addPatientReportedVaccination(getCurrentFacts(), record);
    const updatedPatient = { ...patient, facts: updatedFacts };
    saveFacts(updatedFacts);

    // Patient report updates known product history but does not establish a complete documented history.
    setAlgorithmAnswers((current) => ({
      ...current,
      ...getKnownPatientAnswers(updatedPatient),
    }));
  }

  function onUpdatePatientFacts(updatedFacts: PatientFacts) {
    const withoutStaleAnswers = { ...updatedFacts, interviewAnswers: [] };
    const mappedAnswers = getKnownPatientAnswers({
      ...patient,
      facts: withoutStaleAnswers,
    });
    const cleanedFacts = removeSupersededInterviewAnswers(updatedFacts, mappedAnswers);
    const updatedPatient = { ...patient, facts: cleanedFacts };

    saveFacts(cleanedFacts);
    setAlgorithmAnswers(getKnownPatientAnswers(updatedPatient));
  }

  function onRecordPatientFact(fact: PatientProfileInput) {
    const updatedFacts = addPatientReportedFact(getCurrentFacts(), fact);

    // Structural facts replace older interview answers only where the mapper has a supported mapping.
    const patientWithoutInterviewOverrides = {
      ...patient,
      facts: { ...updatedFacts, interviewAnswers: [] },
    };
    const mappedAnswers = getKnownPatientAnswers(patientWithoutInterviewOverrides);
    const cleanedFacts = removeSupersededInterviewAnswers(updatedFacts, mappedAnswers);
    const updatedPatient = { ...patient, facts: cleanedFacts };

    saveFacts(cleanedFacts);
    setAlgorithmAnswers(getKnownPatientAnswers(updatedPatient));
  }

  function onAnswer(
    questionId: string,
    answer: ScreeningAnswer,
    clearIds: string[],
  ) {
    const currentFacts = getCurrentFacts();
    const response = getInterviewResponseText(
      answer,
      patient.patientResponses?.[questionId],
    );
    const retainedInterviewAnswers = (currentFacts.interviewAnswers ?? []).filter(
      (fact) => fact.questionId !== questionId && !clearIds.includes(fact.questionId),
    );
    const updatedFacts: PatientFacts = {
      ...currentFacts,
      interviewAnswers: [
        ...retainedInterviewAnswers,
        {
          questionId,
          answer,
          response,
          status: "patient_reported",
          source: {
            kind: "patient_statement",
            description: "Odpowiedź pacjenta zapisana podczas rozmowy w symulacji.",
          },
        },
      ],
    };

    recordAnswer(questionId, answer, clearIds, updatedFacts);
  }

  return {
    onRecordVaccination,
    onUpdatePatientFacts,
    onRecordPatientFact,
    onAnswer,
  };
}
