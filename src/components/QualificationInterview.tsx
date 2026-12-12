import { useEffect, useState } from "react";
import {
  getDependentQuestionIds,
  getVisibleAlgorithmQuestions,
  type AlgorithmEvaluation,
  type QualificationAlgorithm,
  type ScreeningAnswer,
} from "../data/qualificationAlgorithms";
import type { PatientCase } from "../data/cases/shared";
import type { PatientFacts, PatientBloodProductKind, PatientBloodProductRoute } from "../data/cases/patientFacts";
import { PatientContextSummary, PatientRecordPanel } from "./interview/PatientContext";
import { usePatientFactEditor } from "./interview/usePatientFactEditor";
import { getInterviewHistoryEntries } from "./interview/interviewHistory";
import { getPatientFactEvidence } from "../data/cases/patientFactEvidence";
import { InterviewQuestion, InterviewSummary, PatientFactEditor, VaccinationHistory } from "./interview/InterviewSections";

type Props = {
  algorithm: QualificationAlgorithm;
  patient: PatientCase;
  answers: Record<string, ScreeningAnswer>;
  onAnswer: (questionId: string, answer: ScreeningAnswer, clearQuestionIds: string[]) => void;
  evaluation: AlgorithmEvaluation;
  allAnswered: boolean;
  onContinue: () => void;
  onRecordVaccination: (record: { productId: string; productName: string; date: string; precision: "exact" | "approximate" }) => void;
  onUpdatePatientFacts: (facts: PatientFacts) => void;
  onRecordPatientFact: (fact:
    | { kind: "condition"; code: string; label: string }
    | { kind: "allergy"; allergen: string; reaction: string }
    | { kind: "medication"; name: string; activeIngredient: string; purpose: string }
    | { kind: "pregnancy"; week: number }
    | { kind: "illness"; description: string }
    | { kind: "breastfeeding"; value: boolean; childImmunodeficiency?: boolean | null; childEvidenceStatus?: "patient_reported" | "documented" }
    | { kind: "family-immunodeficiency"; reported: boolean; patientImmuneFunctionConfirmed: boolean; evidenceStatus: "patient_reported" | "documented" }
    | { kind: "blood-product"; productKind: PatientBloodProductKind; productName: string; dose?: string; route?: PatientBloodProductRoute; date: string; precision: "exact" | "approximate"; evidenceStatus: "patient_reported" | "documented" }
    | { kind: "blood-product-history-status"; completeness: "complete" | "partial" | "unknown" }
  ) => void;
};

function QualificationInterview({ algorithm, patient, answers, onAnswer, evaluation, allAnswered, onContinue, onRecordVaccination, onRecordPatientFact, onUpdatePatientFacts }: Props) {
  const [selectedQuestionId, setSelectedQuestionId] = useState<string | null>(null);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [vaccineProduct, setVaccineProduct] = useState("pcv13");
  const [vaccineDate, setVaccineDate] = useState("");
  const [vaccineDatePrecision, setVaccineDatePrecision] = useState<"exact" | "approximate">("approximate");
  const [vaccinationSaved, setVaccinationSaved] = useState(false);
  const {
    factKind, setFactKind, conditionCode, setConditionCode, allergen, setAllergen,
    allergyReaction, setAllergyReaction, medicationName, setMedicationName,
    medicationIngredient, setMedicationIngredient, medicationPurpose, setMedicationPurpose,
    pregnancyWeek, setPregnancyWeek, illnessDescription, setIllnessDescription,
    breastfeedingValue, setBreastfeedingValue, breastfedChildImmunodeficiencyValue,
    setBreastfedChildImmunodeficiencyValue, breastfedChildEvidenceStatus, setBreastfedChildEvidenceStatus,
    familyHistoryReported, setFamilyHistoryReported, familyEvidenceStatus, setFamilyEvidenceStatus,
    familyImmuneFunctionConfirmed, setFamilyImmuneFunctionConfirmed, bloodProductKind, setBloodProductKind,
    bloodProductName, setBloodProductName, bloodProductDose, setBloodProductDose,
    bloodProductRoute, setBloodProductRoute, bloodProductDate, setBloodProductDate,
    bloodProductDatePrecision, setBloodProductDatePrecision, bloodProductEvidenceStatus,
    setBloodProductEvidenceStatus, bloodProductHistoryCompleteness, setBloodProductHistoryCompleteness,
    factSaved, setFactSaved, editingFact, setEditingFact, conditionOptions,
    beginEditFact, removePatientFact, savePatientFact,
  } = usePatientFactEditor({ patient, onUpdatePatientFacts, onRecordPatientFact });


  const visibleQuestions = getVisibleAlgorithmQuestions(algorithm, answers);
  const requiredQuestions = visibleQuestions.filter((question) => question.required !== false);
  const answeredCount = requiredQuestions.filter((question) => answers[question.id] !== undefined).length;
  const confirmedCount = requiredQuestions.filter((question) => answers[question.id] === "yes" || answers[question.id] === "no").length;
  const unknownCount = requiredQuestions.filter((question) => answers[question.id] === "unknown").length;
  const nextQuestion = requiredQuestions.find((question) => answers[question.id] === undefined);
  const selectedQuestion = selectedQuestionId
    ? visibleQuestions.find((question) => question.id === selectedQuestionId) ?? null
    : null;
  const currentQuestion = selectedQuestion ?? nextQuestion;
  const patientResponse = currentQuestion
    ? patient.patientResponses?.[currentQuestion.id] ?? {
        answer: answers[currentQuestion.id] === "yes" || answers[currentQuestion.id] === "no"
          ? answers[currentQuestion.id]
          : "unknown" as const,
        response: answers[currentQuestion.id] === "yes" || answers[currentQuestion.id] === "no"
          ? "Ta odpowiedź została wstępnie uzupełniona z profilu pacjenta lub danych scenariusza. Sprawdź źródło i aktualność przed jej potwierdzeniem."
          : "Nie mam teraz tej informacji. Musimy sprawdzić dokumentację.",
      }
    : null;
  const questionEvidence = currentQuestion
    ? getPatientFactEvidence(currentQuestion.id, patient)
    : [];
  const hasUnknown = visibleQuestions.some((question) => answers[question.id] === "unknown");

  useEffect(() => {
    if (hasUnknown) setHistoryOpen(true);
  }, [hasUnknown]);
  const historyEntries = getInterviewHistoryEntries(visibleQuestions, answers, patient.facts?.interviewAnswers ?? []);

  function saveInformation(answer: ScreeningAnswer) {
    if (!currentQuestion) return;
    const previousAnswer = answers[currentQuestion.id];
    const clearIds = previousAnswer !== answer
      ? getDependentQuestionIds(algorithm, currentQuestion.id)
      : [];

    onAnswer(currentQuestion.id, answer, clearIds);
    setSelectedQuestionId(null);
  }

  function editInformation(questionId: string) {
    setSelectedQuestionId(questionId);
    setHistoryOpen(false);
  }

  const isEditing = selectedQuestion !== null;


  return (
    <section className="algorithm-module">
      <div className="game-section-head">
        <span className="game-eyebrow">ROZMOWA · {algorithm.vaccine}</span>
        <h2>Porozmawiaj z pacjentem</h2>
        <p>Zadawaj po jednym pytaniu. Zapisuj konkretne informacje, które przekazuje pacjent — bez zgadywania i bez oceniania ich na TAK lub NIE.</p>
      </div>

      <div className="algorithm-product-note">
        <strong>{algorithm.product}</strong>
        <span>{algorithm.indicationSummary}</span>
        <small>Materiał edukacyjny · {algorithm.checkedAt} · algorytm wymaga weryfikacji przez farmaceutę.</small>
      </div>

      <div className="patient-dialogue">
        <span className="dialogue-avatar">🧑🏻</span>
        <div>
          <small>{patient.name} · PACJENT</small>
          <p>„{patient.publicIntroduction}”</p>
        </div>
      </div>

      <InterviewQuestion
        allAnswered={allAnswered} isEditing={isEditing} currentQuestion={currentQuestion ?? null}
        patientResponse={patientResponse} patient={patient} questionEvidence={questionEvidence}
        answeredCount={answeredCount} requiredQuestions={requiredQuestions}
        onSaveInformation={saveInformation} onReturnToCurrent={() => setSelectedQuestionId(null)}
      />

      <details className="interview-tools-disclosure">
        <summary>
          <span>Profil pacjenta i narzędzia</span>
          <small>Dokumentacja, historia szczepień i dodatkowe informacje</small>
        </summary>
        <div className="interview-tools-content">
          {patient.facts && (
            <div className="training-context-disclosure">
              <div className="training-context-content">
                <PatientContextSummary patient={patient} />
                <PatientRecordPanel
                  patient={patient}
                  algorithm={algorithm}
                  onEditFact={beginEditFact}
                  onRemoveFact={removePatientFact}
                />
              </div>
            </div>
          )}

          <VaccinationHistory
            algorithm={algorithm} currentQuestion={currentQuestion ?? null} patient={patient}
            vaccineProduct={vaccineProduct} setVaccineProduct={setVaccineProduct}
            vaccineDate={vaccineDate} setVaccineDate={setVaccineDate}
            vaccineDatePrecision={vaccineDatePrecision} setVaccineDatePrecision={setVaccineDatePrecision}
            vaccinationSaved={vaccinationSaved} setVaccinationSaved={setVaccinationSaved}
            onRecordVaccination={onRecordVaccination}
          />

          <PatientFactEditor
            editingFact={editingFact} factKind={factKind} setFactKind={setFactKind}
            factSaved={factSaved} setFactSaved={setFactSaved} conditionCode={conditionCode} setConditionCode={setConditionCode}
            allergen={allergen} setAllergen={setAllergen} allergyReaction={allergyReaction} setAllergyReaction={setAllergyReaction}
            medicationName={medicationName} setMedicationName={setMedicationName}
            medicationIngredient={medicationIngredient} setMedicationIngredient={setMedicationIngredient}
            medicationPurpose={medicationPurpose} setMedicationPurpose={setMedicationPurpose}
            pregnancyWeek={pregnancyWeek} setPregnancyWeek={setPregnancyWeek}
            illnessDescription={illnessDescription} setIllnessDescription={setIllnessDescription}
            breastfeedingValue={breastfeedingValue} setBreastfeedingValue={setBreastfeedingValue}
            breastfedChildImmunodeficiencyValue={breastfedChildImmunodeficiencyValue} setBreastfedChildImmunodeficiencyValue={setBreastfedChildImmunodeficiencyValue}
            breastfedChildEvidenceStatus={breastfedChildEvidenceStatus} setBreastfedChildEvidenceStatus={setBreastfedChildEvidenceStatus}
            familyHistoryReported={familyHistoryReported} setFamilyHistoryReported={setFamilyHistoryReported}
            familyEvidenceStatus={familyEvidenceStatus} setFamilyEvidenceStatus={setFamilyEvidenceStatus}
            familyImmuneFunctionConfirmed={familyImmuneFunctionConfirmed} setFamilyImmuneFunctionConfirmed={setFamilyImmuneFunctionConfirmed}
            bloodProductKind={bloodProductKind} setBloodProductKind={(value) => setBloodProductKind(value as PatientBloodProductKind)}
            bloodProductName={bloodProductName} setBloodProductName={setBloodProductName}
            bloodProductDose={bloodProductDose} setBloodProductDose={setBloodProductDose}
            bloodProductRoute={bloodProductRoute} setBloodProductRoute={setBloodProductRoute}
            bloodProductDate={bloodProductDate} setBloodProductDate={setBloodProductDate}
            bloodProductDatePrecision={bloodProductDatePrecision} setBloodProductDatePrecision={setBloodProductDatePrecision}
            bloodProductEvidenceStatus={bloodProductEvidenceStatus} setBloodProductEvidenceStatus={setBloodProductEvidenceStatus}
            bloodProductHistoryCompleteness={bloodProductHistoryCompleteness} setBloodProductHistoryCompleteness={setBloodProductHistoryCompleteness}
            conditionOptions={conditionOptions} onSave={savePatientFact}
            onCancelEdit={() => { setEditingFact(null); setFactSaved(false); }}
          />
        </div>
      </details>

      <InterviewSummary
        answeredCount={answeredCount} confirmedCount={confirmedCount} unknownCount={unknownCount} requiredQuestions={requiredQuestions} historyEntries={historyEntries}
        historyOpen={historyOpen} setHistoryOpen={setHistoryOpen} visibleQuestions={visibleQuestions}
        answers={answers} patient={patient} editInformation={editInformation}
        allAnswered={allAnswered} isEditing={isEditing} hasUnknown={hasUnknown}
        evaluation={evaluation} algorithm={algorithm} currentQuestion={currentQuestion ?? null} onContinue={onContinue}
      />
    </section>
  );
}

export default QualificationInterview;
