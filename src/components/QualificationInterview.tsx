import { useState } from "react";
import {
  getDependentQuestionIds,
  getVisibleAlgorithmQuestions,
  type AlgorithmEvaluation,
  type QualificationAlgorithm,
  type ScreeningAnswer,
} from "../data/qualificationAlgorithms";
import type { PatientCase } from "../data/cases/shared";
import type { PatientFacts } from "../data/cases/patientFacts";
import { PatientContextSummary, PatientRecordPanel } from "./interview/PatientContext";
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
    | { kind: "medication"; name: string; activeIngredient: string; purpose: string; treatmentStatus: "current" | "past" | "unknown"; immunosuppressiveEffect: "yes" | "no" | "unknown"; systemic: "yes" | "no" | "unknown"; prednisoneEquivalentDailyMg: string; durationDays: string; evidenceStatus: "documented" | "patient_reported" }
    | { kind: "pregnancy"; week: number }
    | { kind: "illness"; description: string }
  ) => void;
};

function getQuestionRecordEvidence(questionId: string, patient: PatientCase) {
  const facts = patient.facts;
  if (!facts) return [];

  if (questionId === "adult-19-plus" || questionId === "age-50-plus-pneumo") {
    return [{
      label: `Wiek w scenariuszu: ${facts.age.value} lat`,
      status: facts.age.status,
      source: facts.age.source.description,
    }];
  }

  if (questionId === "risk-factor-pneumo") {
    return facts.conditions.map((fact) => ({
      label: `Rozpoznanie / czynnik: ${fact.value.replaceAll("_", " ")}`,
      status: fact.status,
      source: fact.source.description,
    }));
  }

  if (questionId === "high-risk-pneumo") {
    const relevant = ["immunodeficiency", "immunosuppressive_treatment", "cochlear_implant", "csf_leak"];
    return facts.conditions.filter((fact) => relevant.includes(fact.value)).map((fact) => ({
      label: `Czynnik wysokiego ryzyka: ${fact.value.replaceAll("_", " ")}`,
      status: fact.status,
      source: fact.source.description,
    }));
  }

  if (questionId === "transplant-pneumo") {
    return facts.conditions.filter((fact) => fact.value === "hematopoietic_transplant").map((fact) => ({
      label: "Przeszczepienie komórek krwiotwórczych",
      status: fact.status,
      source: fact.source.description,
    }));
  }

  if (questionId === "any-pneumo-vaccine" || questionId.startsWith("prior-") || questionId.startsWith("interval-")) {
    const productIds: Record<string, string[]> = {
      "prior-pcv13": ["pcv13"],
      "prior-pcv15": ["pcv15"],
      "prior-ppsv23": ["ppsv23"],
      "prior-pcv20-21": ["pcv20", "pcv21"],
      "prior-pcv10-or-other": ["pcv10", "pcv7", "other"],
    };
    const records = questionId === "any-pneumo-vaccine" || questionId.startsWith("interval-")
      ? facts.vaccinationHistory.records
      : facts.vaccinationHistory.records.filter((record) => (productIds[questionId] ?? []).includes(record.productId));

    return [
      ...records.map((record) => ({
        label: `${record.productName} — ${record.date.description || "data nieustalona"}`,
        status: record.status,
        source: record.source.description,
      })),
      ...(records.length === 0 ? [{
        label: `Brak pasujących wpisów; kompletność historii: ${facts.vaccinationHistory.completeness}`,
        status: "unknown" as const,
        source: "Brak wpisu nie potwierdza, że szczepienia nie było.",
      }] : []),
    ];
  }

  if (questionId === "pneumo-documentation") {
    return [{
      label: `Kompletność historii szczepień: ${facts.vaccinationHistory.completeness}`,
      status: "unknown" as const,
      source: `Dostępne wpisy: ${facts.vaccinationHistory.records.length}. Oceń, czy dokumentacja wystarcza do konkretnej decyzji.`,
    }];
  }

  return [];
}




function QualificationInterview({ algorithm, patient, answers, onAnswer, evaluation, allAnswered, onContinue, onRecordVaccination, onRecordPatientFact, onUpdatePatientFacts }: Props) {
  const [selectedQuestionId, setSelectedQuestionId] = useState<string | null>(null);
  const [askedQuestionIds, setAskedQuestionIds] = useState<string[]>([]);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [vaccineProduct, setVaccineProduct] = useState("pcv13");
  const [vaccineDate, setVaccineDate] = useState("");
  const [vaccineDatePrecision, setVaccineDatePrecision] = useState<"exact" | "approximate">("approximate");
  const [vaccinationSaved, setVaccinationSaved] = useState(false);
  const [factKind, setFactKind] = useState<"condition" | "allergy" | "medication" | "pregnancy" | "illness">("condition");
  const [conditionCode, setConditionCode] = useState("diabetes");
  const [allergen, setAllergen] = useState("");
  const [allergyReaction, setAllergyReaction] = useState("");
  const [medicationName, setMedicationName] = useState("");
  const [medicationIngredient, setMedicationIngredient] = useState("");
  const [medicationPurpose, setMedicationPurpose] = useState("");
  const [medicationTreatmentStatus, setMedicationTreatmentStatus] = useState<"current" | "past" | "unknown">("unknown");
  const [medicationImmunosuppressiveEffect, setMedicationImmunosuppressiveEffect] = useState<"yes" | "no" | "unknown">("unknown");
  const [medicationSystemic, setMedicationSystemic] = useState<"yes" | "no" | "unknown">("unknown");
  const [medicationPrednisoneEquivalent, setMedicationPrednisoneEquivalent] = useState("");
  const [medicationDurationDays, setMedicationDurationDays] = useState("");
  const [medicationEvidenceStatus, setMedicationEvidenceStatus] = useState<"documented" | "patient_reported">("patient_reported");
  const [pregnancyWeek, setPregnancyWeek] = useState("28");
  const [illnessDescription, setIllnessDescription] = useState("");
  const [factSaved, setFactSaved] = useState(false);
  const [editingFact, setEditingFact] = useState<{ kind: "condition" | "allergy" | "medication" | "pregnancy" | "illness"; index: number } | null>(null);

  const visibleQuestions = getVisibleAlgorithmQuestions(algorithm, answers);
  const requiredQuestions = visibleQuestions.filter((question) => question.required !== false);
  const answeredCount = requiredQuestions.filter((question) => answers[question.id] !== undefined).length;
  const nextQuestion = requiredQuestions.find((question) => answers[question.id] === undefined);
  const selectedQuestion = selectedQuestionId
    ? visibleQuestions.find((question) => question.id === selectedQuestionId) ?? null
    : null;
  const currentQuestion = selectedQuestion ?? nextQuestion;
  const patientResponse = currentQuestion
    ? patient.patientResponses?.[currentQuestion.id] ?? {
        answer: "unknown" as const,
        response: "Nie mam teraz tej informacji. Musimy sprawdzić dokumentację.",
      }
    : null;
  const questionEvidence = currentQuestion && algorithm.id === "pneumococci-adults"
    ? getQuestionRecordEvidence(currentQuestion.id, patient)
    : [];
  const hasUnknown = visibleQuestions.some((question) => answers[question.id] === "unknown");
  const savedInterviewIds = (patient.facts?.interviewAnswers ?? []).map((fact) => fact.questionId);
  const historyIds = [...new Set([...savedInterviewIds, ...askedQuestionIds])]
    .filter((id) => visibleQuestions.some((question) => question.id === id));

  function saveInformation(answer: ScreeningAnswer) {
    if (!currentQuestion) return;
    const previousAnswer = answers[currentQuestion.id];
    const clearIds = previousAnswer !== answer
      ? getDependentQuestionIds(algorithm, currentQuestion.id)
      : [];

    onAnswer(currentQuestion.id, answer, clearIds);
    setAskedQuestionIds((current) => {
      const next = new Set(current);
      clearIds.forEach((id) => next.delete(id));
      next.add(currentQuestion.id);
      return [...next];
    });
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
    ["hpv_infection", "Zakażenie HPV"], ["active_herpes_zoster", "Aktywny półpasiec"],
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
  function beginEditFact(kind: "condition" | "allergy" | "medication" | "pregnancy" | "illness", index: number) {
    const facts = patient.facts;
    if (!facts) return;
    setFactKind(kind);
    setEditingFact({ kind, index });
    setFactSaved(false);
    if (kind === "condition") setConditionCode(facts.conditions[index]?.value ?? "other");
    if (kind === "allergy") { setAllergen(facts.allergies[index]?.value.allergen ?? ""); setAllergyReaction(facts.allergies[index]?.value.reaction ?? ""); }
    if (kind === "medication") {
      const fact = facts.medications[index];
      const value = fact?.value;
      setMedicationName(value?.name ?? "");
      setMedicationIngredient(value?.activeIngredient ?? "");
      setMedicationPurpose(value?.purpose ?? "");
      setMedicationTreatmentStatus(value?.treatmentStatus ?? "unknown");
      setMedicationImmunosuppressiveEffect(value?.immunosuppressiveEffect ?? "unknown");
      setMedicationSystemic(value?.systemic === true ? "yes" : value?.systemic === false ? "no" : "unknown");
      setMedicationPrednisoneEquivalent(value?.prednisoneEquivalentDailyMg === undefined ? "" : String(value.prednisoneEquivalentDailyMg));
      setMedicationDurationDays(value?.durationDays === undefined ? "" : String(value.durationDays));
      setMedicationEvidenceStatus(fact?.status === "documented" ? "documented" : "patient_reported");
    }
    if (kind === "pregnancy") setPregnancyWeek(String(facts.pregnancyWeek?.value ?? 28));
    if (kind === "illness") setIllnessDescription(facts.currentIllness?.value ?? "");
    document.querySelector(".patient-fact-capture")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function removePatientFact(kind: "condition" | "allergy" | "medication" | "pregnancy" | "illness", index: number) {
    if (!patient.facts) return;
    const updated = { ...patient.facts };
    if (kind === "condition") updated.conditions = updated.conditions.filter((_, i) => i !== index);
    if (kind === "allergy") updated.allergies = updated.allergies.filter((_, i) => i !== index);
    if (kind === "medication") updated.medications = updated.medications.filter((_, i) => i !== index);
    if (kind === "pregnancy") updated.pregnancyWeek = null;
    if (kind === "illness") updated.currentIllness = null;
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
      if (factKind === "medication" && medicationName.trim()) updated.medications = updated.medications.map((item, i) => i === editingFact.index ? {
        value: {
          name: medicationName.trim(),
          activeIngredient: medicationIngredient.trim() || undefined,
          purpose: medicationPurpose.trim() || undefined,
          treatmentStatus: medicationTreatmentStatus,
          immunosuppressiveEffect: medicationImmunosuppressiveEffect,
          systemic: medicationSystemic === "unknown" ? undefined : medicationSystemic === "yes",
          prednisoneEquivalentDailyMg: medicationPrednisoneEquivalent.trim() ? Number(medicationPrednisoneEquivalent) : undefined,
          durationDays: medicationDurationDays.trim() ? Number(medicationDurationDays) : undefined,
        },
        status: medicationEvidenceStatus,
        source: medicationEvidenceStatus === "documented"
          ? { kind: "medical_record" as const, description: "Informacja zweryfikowana przez farmaceutę w dokumentacji.", recordedAt: new Date().toISOString() }
          : { kind: "patient_statement" as const, description: "Informacja przekazana przez pacjenta podczas rozmowy w symulacji.", recordedAt: new Date().toISOString() },
      } : item);
      if (factKind === "pregnancy" && Number(pregnancyWeek) >= 1 && Number(pregnancyWeek) <= 42) updated.pregnancyWeek = makeFact(Number(pregnancyWeek));
      if (factKind === "illness" && illnessDescription.trim()) updated.currentIllness = makeFact(illnessDescription.trim());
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
      onRecordPatientFact({
        kind: "medication",
        name: medicationName.trim(),
        activeIngredient: medicationIngredient.trim(),
        purpose: medicationPurpose.trim(),
        treatmentStatus: medicationTreatmentStatus,
        immunosuppressiveEffect: medicationImmunosuppressiveEffect,
        systemic: medicationSystemic,
        prednisoneEquivalentDailyMg: medicationPrednisoneEquivalent,
        durationDays: medicationDurationDays,
        evidenceStatus: medicationEvidenceStatus,
      });
    } else if (factKind === "pregnancy" && Number(pregnancyWeek) >= 1 && Number(pregnancyWeek) <= 42) {
      onRecordPatientFact({ kind: "pregnancy", week: Number(pregnancyWeek) });
    } else if (factKind === "illness" && illnessDescription.trim()) {
      onRecordPatientFact({ kind: "illness", description: illnessDescription.trim() });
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

      {patient.facts && <PatientContextSummary patient={patient} />}

      {patient.facts && (
        <PatientRecordPanel
          patient={patient}
          algorithm={algorithm}
          onEditFact={beginEditFact}
          onRemoveFact={removePatientFact}
        />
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
        medicationTreatmentStatus={medicationTreatmentStatus} setMedicationTreatmentStatus={setMedicationTreatmentStatus}
        medicationImmunosuppressiveEffect={medicationImmunosuppressiveEffect} setMedicationImmunosuppressiveEffect={setMedicationImmunosuppressiveEffect}
        medicationSystemic={medicationSystemic} setMedicationSystemic={setMedicationSystemic}
        medicationPrednisoneEquivalent={medicationPrednisoneEquivalent} setMedicationPrednisoneEquivalent={setMedicationPrednisoneEquivalent}
        medicationDurationDays={medicationDurationDays} setMedicationDurationDays={setMedicationDurationDays}
        medicationEvidenceStatus={medicationEvidenceStatus} setMedicationEvidenceStatus={setMedicationEvidenceStatus}
        pregnancyWeek={pregnancyWeek} setPregnancyWeek={setPregnancyWeek}
        illnessDescription={illnessDescription} setIllnessDescription={setIllnessDescription}
        conditionOptions={conditionOptions} onSave={savePatientFact}
        onCancelEdit={() => { setEditingFact(null); setFactSaved(false); }}
      />

      <InterviewSummary
        answeredCount={answeredCount} requiredQuestions={requiredQuestions} historyIds={historyIds}
        historyOpen={historyOpen} setHistoryOpen={setHistoryOpen} visibleQuestions={visibleQuestions}
        answers={answers} patient={patient} editInformation={editInformation}
        allAnswered={allAnswered} isEditing={isEditing} hasUnknown={hasUnknown}
        evaluation={evaluation} algorithm={algorithm} currentQuestion={currentQuestion ?? null} onContinue={onContinue}
      />

      <InterviewQuestion
        allAnswered={allAnswered} isEditing={isEditing} currentQuestion={currentQuestion ?? null}
        patientResponse={patientResponse} patient={patient} questionEvidence={questionEvidence}
        answeredCount={answeredCount} requiredQuestions={requiredQuestions}
        onSaveInformation={saveInformation} onReturnToCurrent={() => setSelectedQuestionId(null)}
      />
    </section>
  );
}

export default QualificationInterview;
