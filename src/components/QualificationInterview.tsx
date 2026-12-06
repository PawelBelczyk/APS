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
  const [factKind, setFactKind] = useState<"condition" | "allergy" | "medication" | "pregnancy" | "illness" | "breastfeeding" | "family-immunodeficiency" | "blood-product" | "blood-product-history-status">("condition");
  const [conditionCode, setConditionCode] = useState("diabetes");
  const [allergen, setAllergen] = useState("");
  const [allergyReaction, setAllergyReaction] = useState("");
  const [medicationName, setMedicationName] = useState("");
  const [medicationIngredient, setMedicationIngredient] = useState("");
  const [medicationPurpose, setMedicationPurpose] = useState("");
  const [pregnancyWeek, setPregnancyWeek] = useState("28");
  const [illnessDescription, setIllnessDescription] = useState("");
  const [breastfeedingValue, setBreastfeedingValue] = useState("yes");
  const [breastfedChildImmunodeficiencyValue, setBreastfedChildImmunodeficiencyValue] = useState("unknown");
  const [breastfedChildEvidenceStatus, setBreastfedChildEvidenceStatus] = useState<"patient_reported" | "documented">("patient_reported");
  const [familyHistoryReported, setFamilyHistoryReported] = useState(true);
  const [familyEvidenceStatus, setFamilyEvidenceStatus] = useState<"patient_reported" | "documented">("patient_reported");
  const [familyImmuneFunctionConfirmed, setFamilyImmuneFunctionConfirmed] = useState(false);
  const [bloodProductKind, setBloodProductKind] = useState<PatientBloodProductKind>("immunoglobulin");
  const [bloodProductName, setBloodProductName] = useState("");
  const [bloodProductDose, setBloodProductDose] = useState("");
  const [bloodProductRoute, setBloodProductRoute] = useState<PatientBloodProductRoute>("unknown");
  const [bloodProductDate, setBloodProductDate] = useState("");
  const [bloodProductDatePrecision, setBloodProductDatePrecision] = useState<"exact" | "approximate">("exact");
  const [bloodProductEvidenceStatus, setBloodProductEvidenceStatus] = useState<"patient_reported" | "documented">("patient_reported");
  const [bloodProductHistoryCompleteness, setBloodProductHistoryCompleteness] = useState<"complete" | "partial" | "unknown">("unknown");
  const [factSaved, setFactSaved] = useState(false);
  const [editingFact, setEditingFact] = useState<{ kind: "condition" | "allergy" | "medication" | "pregnancy" | "illness" | "breastfeeding" | "family-immunodeficiency" | "blood-product" | "blood-product-history-status"; index: number } | null>(null);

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
  const conditionOptions = [
    ["diabetes", "Cukrzyca"], ["asthma", "Astma"], ["copd", "POChP"],
    ["chronic_lung_disease", "Inna przewlekła choroba płuc"],
    ["chronic_heart_disease", "Przewlekła choroba serca"],
    ["chronic_kidney_disease", "Przewlekła choroba nerek"],
    ["chronic_liver_disease", "Przewlekła choroba wątroby"],
    ["immunodeficiency", "Niedobór odporności"],
    ["severe_immunodeficiency", "Potwierdzony ciężki niedobór odporności"],
    ["immunosuppressive_treatment", "Leczenie immunosupresyjne"],
    ["asplenia", "Brak śledziony / asplenia"],
    ["hematopoietic_transplant", "Przeszczepienie komórek krwiotwórczych"],
    ["cochlear_implant", "Implant ślimakowy"], ["csf_leak", "Wyciek płynu mózgowo-rdzeniowego"],
    ["hpv_infection", "Zakażenie HPV"], ["active_tuberculosis", "Czynna gruźlica"], ["active_herpes_zoster", "Aktywny półpasiec"],
    ["history_herpes_zoster", "Przebyte zachorowanie na półpasiec"],
    ["guillain_barre_syndrome", "Zespół Guillaina-Barrégo"],
    ["myocarditis_after_covid_vaccine", "Zapalenie mięśnia sercowego po szczepieniu przeciw COVID-19"],
    ["pericarditis_after_covid_vaccine", "Zapalenie osierdzia po szczepieniu przeciw COVID-19"],
    ["thrombocytopenia", "Małopłytkowość"], ["coagulation_disorder", "Zaburzenia krzepnięcia"],
    ["progressive_neurological_disease", "Postępująca choroba neurologiczna"],
    ["encephalopathy_after_pertussis_vaccine", "Encefalopatia po szczepieniu przeciw krztuścowi"],
    ["guillain_barre_after_tetanus_toxoid", "GBS po anatoksynie tężcowej"],
    ["neurological_disease", "Choroba neurologiczna"],
    ["healthcare_worker", "Pracownik ochrony zdrowia"],
    ["long_term_care_resident", "Mieszkaniec placówki opieki długoterminowej"],
    ["postpartum", "Okres połogu"],
    ["pregnancy_at_risk_of_preterm_birth", "Ciąża z ryzykiem porodu przedwczesnego"],
    ["close_contact_with_infant", "Bliski kontakt z niemowlęciem"],
    ["smoking", "Palenie tytoniu"], ["alcohol_use_disorder", "Zaburzenie używania alkoholu"],
  ];
  function beginEditFact(kind: "condition" | "allergy" | "medication" | "pregnancy" | "illness" | "breastfeeding" | "family-immunodeficiency" | "blood-product" | "blood-product-history-status", index: number) {
    const facts = patient.facts;
    if (!facts) return;
    setFactKind(kind);
    setEditingFact({ kind, index });
    setFactSaved(false);
    if (kind === "condition") setConditionCode(facts.conditions[index]?.value ?? "other");
    if (kind === "allergy") { setAllergen(facts.allergies[index]?.value.allergen ?? ""); setAllergyReaction(facts.allergies[index]?.value.reaction ?? ""); }
    if (kind === "medication") { const value=facts.medications[index]?.value; setMedicationName(value?.name ?? ""); setMedicationIngredient(value?.activeIngredient ?? ""); setMedicationPurpose(value?.purpose ?? ""); }
    if (kind === "pregnancy") setPregnancyWeek(String(facts.pregnancyWeek?.value ?? 28));
    if (kind === "illness") setIllnessDescription(facts.currentIllness?.value ?? "");
    if (kind === "breastfeeding") {
       setBreastfeedingValue(facts.breastfeeding?.value ? "yes" : "no");
       const childFact = facts.breastfedChildImmunodeficiency;
       setBreastfedChildImmunodeficiencyValue(childFact ? childFact.value ? "yes" : "no" : "unknown");
       setBreastfedChildEvidenceStatus(childFact?.status === "documented" ? "documented" : "patient_reported");
     }
    if (kind === "family-immunodeficiency") {
      setFamilyHistoryReported(facts.familyImmunodeficiencyHistory?.value.reported ?? false);
      setFamilyImmuneFunctionConfirmed(facts.familyImmunodeficiencyHistory?.value.patientImmuneFunctionConfirmed ?? false);
      setFamilyEvidenceStatus(facts.familyImmunodeficiencyHistory?.status === "documented" ? "documented" : "patient_reported");
    }
    if (kind === "blood-product-history-status") setBloodProductHistoryCompleteness(facts.bloodProductHistory?.completeness ?? "unknown");
    if (kind === "blood-product") {
      const record = facts.bloodProductHistory?.records[index];
      if (record) {
        setBloodProductKind(record.kind);
        setBloodProductName(record.productName ?? "");
        setBloodProductDose(record.dose ?? "");
        setBloodProductRoute(record.route ?? "unknown");
        setBloodProductDate(record.date.value ?? "");
        setBloodProductDatePrecision(record.date.precision === "approximate" ? "approximate" : "exact");
        setBloodProductEvidenceStatus(record.status === "documented" ? "documented" : "patient_reported");
      }
    }
    document.querySelector<HTMLDetailsElement>(".interview-tools-disclosure")?.setAttribute("open", "");
    document.querySelector<HTMLDetailsElement>(".patient-fact-capture")?.setAttribute("open", "");
    document.querySelector(".patient-fact-capture")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function removePatientFact(kind: "condition" | "allergy" | "medication" | "pregnancy" | "illness" | "breastfeeding" | "family-immunodeficiency" | "blood-product" | "blood-product-history-status", index: number) {
    if (!patient.facts) return;
    const updated = { ...patient.facts };
    if (kind === "condition") updated.conditions = updated.conditions.filter((_, i) => i !== index);
    if (kind === "allergy") updated.allergies = updated.allergies.filter((_, i) => i !== index);
    if (kind === "medication") updated.medications = updated.medications.filter((_, i) => i !== index);
    if (kind === "pregnancy") updated.pregnancyWeek = null;
    if (kind === "illness") updated.currentIllness = null;
    if (kind === "breastfeeding") { updated.breastfeeding = null; updated.breastfedChildImmunodeficiency = null; }
    if (kind === "family-immunodeficiency") updated.familyImmunodeficiencyHistory = null;
    if (kind === "blood-product-history-status") updated.bloodProductHistory = {
      completeness: "unknown",
      records: updated.bloodProductHistory?.records ?? [],
    };
    if (kind === "blood-product") updated.bloodProductHistory = {
      completeness: updated.bloodProductHistory?.completeness ?? "unknown",
      records: (updated.bloodProductHistory?.records ?? []).filter((_, i) => i !== index),
    };
    onUpdatePatientFacts(updated);
    if (editingFact?.kind === kind && editingFact.index === index) setEditingFact(null);
  }

  function savePatientFact() {
    if (editingFact) {
      const facts = patient.facts;
      if (!facts) return;
      const updated = { ...facts };
      const source = { kind: "patient_statement" as const, description: "Informacja skorygowana podczas rozmowy w symulacji.", recordedAt: new Date().toISOString() };
      const makeFact = <T,>(value: T) => ({ value, status: "patient_reported" as const, source });
      if (factKind === "condition") updated.conditions = updated.conditions.map((item, i) => i === editingFact.index ? makeFact(conditionCode as PatientFacts["conditions"][number]["value"]) : item);
      if (factKind === "allergy" && allergen.trim()) updated.allergies = updated.allergies.map((item, i) => i === editingFact.index ? makeFact({ allergen: allergen.trim(), reaction: allergyReaction.trim() || undefined }) : item);
      if (factKind === "medication" && medicationName.trim()) updated.medications = updated.medications.map((item, i) => i === editingFact.index ? makeFact({ name: medicationName.trim(), activeIngredient: medicationIngredient.trim() || undefined, purpose: medicationPurpose.trim() || undefined }) : item);
      if (factKind === "pregnancy" && Number(pregnancyWeek) >= 1 && Number(pregnancyWeek) <= 42) updated.pregnancyWeek = makeFact(Number(pregnancyWeek));
      if (factKind === "illness" && illnessDescription.trim()) updated.currentIllness = makeFact(illnessDescription.trim());
      if (factKind === "breastfeeding") {
         const isBreastfeeding = breastfeedingValue === "yes";
         updated.breastfeeding = makeFact(isBreastfeeding);
         updated.breastfedChildImmunodeficiency = isBreastfeeding && breastfedChildImmunodeficiencyValue !== "unknown"
           ? breastfedChildEvidenceStatus === "documented"
             ? { value: breastfedChildImmunodeficiencyValue === "yes", status: "documented", source: { kind: "medical_record", description: "Informacja o stanie odporności dziecka potwierdzona w dokumentacji medycznej." } }
             : makeFact(breastfedChildImmunodeficiencyValue === "yes")
           : null;
       }
      if (factKind === "family-immunodeficiency") {
        const value = { reported: familyHistoryReported, patientImmuneFunctionConfirmed: familyImmuneFunctionConfirmed };
        updated.familyImmunodeficiencyHistory = familyEvidenceStatus === "documented"
          ? { value, status: "documented", source: { kind: "medical_record", description: "Informacja potwierdzona w dokumentacji medycznej." } }
          : makeFact(value);
      }
      if (factKind === "blood-product") {
        const records = [...(updated.bloodProductHistory?.records ?? [])];
        const date = {
          value: bloodProductDate || null,
          precision: bloodProductDate ? bloodProductDatePrecision : "unknown" as const,
          description: bloodProductDate
            ? bloodProductEvidenceStatus === "documented" ? "Data potwierdzona w dokumentacji." : "Data skorygowana podczas rozmowy."
            : "Data nieustalona.",
        };
        records[editingFact.index] = {
          kind: bloodProductKind,
          productName: bloodProductName.trim() || undefined,
          dose: bloodProductDose.trim() || undefined,
          route: bloodProductRoute,
          date,
          status: bloodProductEvidenceStatus,
          source: bloodProductEvidenceStatus === "documented"
            ? { kind: "medical_record", description: "Produkt i data potwierdzone w dokumentacji medycznej." }
            : source,
        };
        updated.bloodProductHistory = { completeness: updated.bloodProductHistory?.completeness ?? "partial", records };
      }
      if (factKind === "blood-product-history-status") {
        updated.bloodProductHistory = {
          completeness: bloodProductHistoryCompleteness,
          records: updated.bloodProductHistory?.records ?? [],
        };
      }
      onUpdatePatientFacts(updated);
      setEditingFact(null);
      setFactSaved(true);
      return;
    }
    if (factKind === "condition") {
      const option = conditionOptions.find(([code]) => code === conditionCode);
      onRecordPatientFact({ kind: "condition", code: conditionCode, label: option?.[1] ?? conditionCode });
    } else if (factKind === "allergy" && allergen.trim()) {
      onRecordPatientFact({ kind: "allergy", allergen: allergen.trim(), reaction: allergyReaction.trim() });
    } else if (factKind === "medication" && medicationName.trim()) {
      onRecordPatientFact({ kind: "medication", name: medicationName.trim(), activeIngredient: medicationIngredient.trim(), purpose: medicationPurpose.trim() });
    } else if (factKind === "pregnancy" && Number(pregnancyWeek) >= 1 && Number(pregnancyWeek) <= 42) {
      onRecordPatientFact({ kind: "pregnancy", week: Number(pregnancyWeek) });
    } else if (factKind === "illness" && illnessDescription.trim()) {
      onRecordPatientFact({ kind: "illness", description: illnessDescription.trim() });
    } else if (factKind === "breastfeeding") {
      onRecordPatientFact({ kind: "breastfeeding", value: breastfeedingValue === "yes", childImmunodeficiency: breastfeedingValue === "yes" && breastfedChildImmunodeficiencyValue !== "unknown" ? breastfedChildImmunodeficiencyValue === "yes" : null, childEvidenceStatus: breastfedChildEvidenceStatus });
    } else if (factKind === "family-immunodeficiency") {
      onRecordPatientFact({ kind: "family-immunodeficiency", reported: familyHistoryReported, patientImmuneFunctionConfirmed: familyImmuneFunctionConfirmed, evidenceStatus: familyEvidenceStatus });
    } else if (factKind === "blood-product") {
      onRecordPatientFact({ kind: "blood-product", productKind: bloodProductKind, productName: bloodProductName.trim(), dose: bloodProductDose.trim(), route: bloodProductRoute, date: bloodProductDate, precision: bloodProductDatePrecision, evidenceStatus: bloodProductEvidenceStatus });
    } else if (factKind === "blood-product-history-status") {
      onRecordPatientFact({ kind: "blood-product-history-status", completeness: bloodProductHistoryCompleteness });
    } else return;
    setFactSaved(true);
  }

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
