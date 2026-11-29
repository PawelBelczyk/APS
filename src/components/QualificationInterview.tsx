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

function getEvidenceStatusLabel(status: "documented" | "patient_reported" | "unknown") {
  if (status === "documented") return "Udokumentowane w scenariuszu";
  if (status === "patient_reported") return "Deklaracja pacjenta — do potwierdzenia";
  return "Niepotwierdzone";
}

const outcomeLabels: Record<AlgorithmEvaluation["outcome"], string> = {
  do_not_vaccinate: "Nie podawać — przeciwwskazanie do wyjaśnienia",
  defer_and_reassess: "Odroczyć i ponownie ocenić",
  medical_review: "Wymagana konsultacja medyczna",
  verify_eligibility: "Wymagana dodatkowa weryfikacja",
  proceed_to_full_assessment: "Można przejść do pełnej oceny",
};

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
  const [pregnancyWeek, setPregnancyWeek] = useState("28");
  const [illnessDescription, setIllnessDescription] = useState("");
  const [factSaved, setFactSaved] = useState(false);
  const [editingFact, setEditingFact] = useState<{ kind: "condition" | "allergy" | "medication" | "pregnancy" | "illness"; index: number } | null>(null);
  const vaccineProducts = [
    { id: "pcv13", name: "Prevenar 13" },
    { id: "pcv15", name: "Vaxneuvance" },
    { id: "pcv20", name: "Prevenar 20" },
    { id: "pcv21", name: "Capvaxive" },
    { id: "ppsv23", name: "Pneumovax 23" },
    { id: "pcv10", name: "Synflorix / PCV10" },
    { id: "other", name: "Inny / nieznany preparat" },
  ];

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
    if (kind === "medication") { const value=facts.medications[index]?.value; setMedicationName(value?.name ?? ""); setMedicationIngredient(value?.activeIngredient ?? ""); setMedicationPurpose(value?.purpose ?? ""); }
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
      if (factKind === "medication" && medicationName.trim()) updated.medications = updated.medications.map((item, i) => i === editingFact.index ? makeFact({ name: medicationName.trim(), activeIngredient: medicationIngredient.trim() || undefined, purpose: medicationPurpose.trim() || undefined }) : item);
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
      onRecordPatientFact({ kind: "medication", name: medicationName.trim(), activeIngredient: medicationIngredient.trim(), purpose: medicationPurpose.trim() });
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

      {patient.facts && (
        <section className="patient-context-strip" aria-label="Najważniejsze informacje o pacjencie">
          <div className="patient-context-heading">
            <span className="patient-context-avatar">👤</span>
            <div><strong>{patient.name}</strong><small>{patient.facts.age.value} lat · {patient.requestedVaccine}</small></div>
            <span className="patient-context-caption">KONTEKST WIZYTY</span>
          </div>
          <div className="patient-context-facts">
            <div><span>Rozpoznania</span><strong>{patient.facts.conditions.length}</strong><small>{patient.facts.conditions.length ? patient.facts.conditions.slice(0,2).map((fact) => fact.value.replaceAll("_"," ")).join(" · ") : "Brak wpisów"}</small></div>
            <div><span>Alergie</span><strong>{patient.facts.allergies.length}</strong><small>{patient.facts.allergies.length ? patient.facts.allergies.slice(0,2).map((fact) => fact.value.allergen).join(" · ") : "Brak wpisów"}</small></div>
            <div><span>Leki</span><strong>{patient.facts.medications.length}</strong><small>{patient.facts.medications.length ? patient.facts.medications.slice(0,2).map((fact) => fact.value.name).join(" · ") : "Brak wpisów"}</small></div>
            <div><span>Szczepienia</span><strong>{patient.facts.vaccinationHistory.records.length}</strong><small>{patient.facts.vaccinationHistory.completeness === "complete" ? "Historia kompletna w scenariuszu" : patient.facts.vaccinationHistory.completeness === "partial" ? "Historia częściowa" : "Historia nieustalona"}</small></div>
          </div>
          {(patient.facts.pregnancyWeek || patient.facts.currentIllness) && <div className="patient-context-alerts">
            {patient.facts.pregnancyWeek && <span>Ciąża: {patient.facts.pregnancyWeek.value}. tydzień</span>}
            {patient.facts.currentIllness && <span>Aktualne dolegliwości: {patient.facts.currentIllness.value}</span>}
          </div>}
          <small className="patient-context-footnote">Wpisy mogą pochodzić z dokumentacji lub deklaracji pacjenta. Puste pole nie oznacza wykluczenia danego czynnika.</small>
        </section>
      )}

      {patient.facts && (
        <details className="pneumo-dialogue-history patient-record-panel">
          <summary><span>Pełny profil i źródła informacji</span><i aria-hidden="true">⌄</i></summary>
          <div className="pneumo-history-content">
            <p><strong>Profil pacjenta w symulacji.</strong> Zawiera dane scenariusza i informacje zapisane podczas rozmowy. Każdy wpis zachowuje źródło; brak wpisu nie oznacza braku choroby, alergii ani szczepienia.</p>
            <article className="pneumo-history-item">
              <span>Wiek</span>
              <p>{patient.facts.age.value} lat</p>
              <small>{patient.facts.age.status === "documented" ? "Dane udokumentowane" : patient.facts.age.status === "patient_reported" ? "Podane przez pacjenta — do potwierdzenia" : "Niepotwierdzone"}</small>
            </article>
            {patient.facts.conditions.map((fact, index) => (
              <article className="pneumo-history-item" key={"condition-" + index}>
                <span>Rozpoznanie: {fact.value.replaceAll("_", " ")}</span>
                <small>{fact.status === "documented" ? "Dane udokumentowane" : fact.status === "patient_reported" ? "Podane przez pacjenta — do potwierdzenia" : "Niepotwierdzone"}</small>
                <div className="patient-fact-actions"><button type="button" onClick={() => beginEditFact("condition", index)}>Edytuj</button><button type="button" onClick={() => removePatientFact("condition", index)}>Usuń</button></div>
              </article>
            ))}
            {patient.facts.allergies.map((fact, index) => (
              <article className="pneumo-history-item" key={"allergy-" + index}>
                <span>Alergia: {fact.value.allergen}</span>
                {fact.value.reaction && <p>Reakcja: {fact.value.reaction}</p>}
                <small>{fact.status === "documented" ? "Dane udokumentowane" : fact.status === "patient_reported" ? "Podane przez pacjenta — do potwierdzenia" : "Niepotwierdzone"}</small>
                <div className="patient-fact-actions"><button type="button" onClick={() => beginEditFact("allergy", index)}>Edytuj</button><button type="button" onClick={() => removePatientFact("allergy", index)}>Usuń</button></div>
              </article>
            ))}
            {patient.facts.medications.map((fact, index) => (
              <article className="pneumo-history-item" key={"medication-" + index}>
                <span>Lek: {fact.value.name}</span>
                {fact.value.purpose && <p>Cel stosowania: {fact.value.purpose}</p>}
                <small>{fact.status === "documented" ? "Dane udokumentowane" : fact.status === "patient_reported" ? "Podane przez pacjenta — do potwierdzenia" : "Niepotwierdzone"}</small>
                <div className="patient-fact-actions"><button type="button" onClick={() => beginEditFact("medication", index)}>Edytuj</button><button type="button" onClick={() => removePatientFact("medication", index)}>Usuń</button></div>
              </article>
            ))}
            {patient.facts.pregnancyWeek && (
              <article className="pneumo-history-item">
                <span>Ciąża: {patient.facts.pregnancyWeek.value}. tydzień</span>
                <small>{patient.facts.pregnancyWeek.status === "documented" ? "Dane udokumentowane" : "Podane przez pacjentkę — do potwierdzenia"}</small><div className="patient-fact-actions"><button type="button" onClick={() => beginEditFact("pregnancy", 0)}>Edytuj</button><button type="button" onClick={() => removePatientFact("pregnancy", 0)}>Usuń</button></div>
              </article>
            )}
            {patient.facts.currentIllness && (
              <article className="pneumo-history-item">
                <span>Aktualny stan zdrowia: {patient.facts.currentIllness.value}</span>
                <small>{patient.facts.currentIllness.status === "documented" ? "Dane udokumentowane" : "Podane przez pacjenta — do potwierdzenia"}</small><div className="patient-fact-actions"><button type="button" onClick={() => beginEditFact("illness", 0)}>Edytuj</button><button type="button" onClick={() => removePatientFact("illness", 0)}>Usuń</button></div>
              </article>
            )}
            <strong>Historia szczepień</strong>
            {patient.facts.vaccinationHistory.records.length > 0
              ? patient.facts.vaccinationHistory.records.map((record, index) => (
                <article className="pneumo-history-item" key={"record-" + index}>
                  <span>{record.productName}</span>
                  <p>{record.date.description || "Data nieustalona"}</p>
                  <small>{record.status === "documented" ? "Szczepienie udokumentowane" : record.status === "patient_reported" ? "Deklaracja pacjenta — do potwierdzenia" : "Status nieznany"}</small>
                </article>
              ))
              : <p>Brak wpisów w dostępnej historii. Nie oznacza to potwierdzenia, że pacjent nie był szczepiony.</p>}
            <small>Kompletność historii szczepień: {patient.facts.vaccinationHistory.completeness === "complete" ? "sprawdzona w scenariuszu" : patient.facts.vaccinationHistory.completeness === "partial" ? "częściowa" : "nieustalona"}.</small>
            {(patient.facts.interviewAnswers?.length ?? 0) > 0 && (
              <>
                <strong>Odpowiedzi zapisane z rozmów</strong>
                {patient.facts.interviewAnswers!.map((fact) => (
                  <article className="pneumo-history-item" key={fact.questionId}>
                    <span>{algorithm.questions.find((question) => question.id === fact.questionId)?.text ?? fact.questionId}</span>
                    <p>„{fact.response}”</p>
                    <small>{fact.status === "patient_reported" ? "Deklaracja pacjenta" : "Źródło nieustalone"} · {fact.source.description}</small>
                  </article>
                ))}
              </>
            )}
          </div>
        </details>
      )}

      {algorithm.id === "pneumococci-adults" && currentQuestion
        && ["any-pneumo-vaccine", "prior-pcv13", "prior-pcv15", "prior-ppsv23", "prior-pcv20-21", "prior-pcv10-or-other", "interval-12m-pneumo", "interval-8w-pneumo"].includes(currentQuestion.id) && (
        <details className="pneumo-dialogue-history">
          <summary><span>Zapisz wcześniejsze szczepienie</span><i aria-hidden="true">⌄</i></summary>
          <div className="pneumo-history-content">
            <p>Jeśli pacjent wspomina o wcześniejszej dawce, zapisz nazwę preparatu i datę. Deklaracja pozostanie oznaczona jako niepotwierdzona do czasu sprawdzenia dokumentacji.</p>
            <label className="interview-fact-field">
              <span>Preparat</span>
              <select value={vaccineProduct} onChange={(event) => { setVaccineProduct(event.target.value); setVaccinationSaved(false); }}>
                {vaccineProducts.map((product) => <option key={product.id} value={product.id}>{product.name}</option>)}
              </select>
            </label>
            <label className="interview-fact-field">
              <span>Data podania (jeśli znana)</span>
              <input type="date" value={vaccineDate} onChange={(event) => { setVaccineDate(event.target.value); setVaccinationSaved(false); }} />
            </label>
            <label className="interview-fact-field">
              <span>Dokładność daty</span>
              <select value={vaccineDatePrecision} onChange={(event) => setVaccineDatePrecision(event.target.value as "exact" | "approximate")}>
                <option value="exact">Dokładna</option>
                <option value="approximate">Przybliżona</option>
              </select>
            </label>
            <button type="button" className="game-primary" onClick={() => {
              const product = vaccineProducts.find((item) => item.id === vaccineProduct)!;
              onRecordVaccination({ productId: product.id, productName: product.name, date: vaccineDate, precision: vaccineDatePrecision });
              setVaccinationSaved(true);
            }}>Zapisz w historii pacjenta</button>
            {vaccinationSaved && <small role="status">Zapisano deklarację pacjenta. Wymaga potwierdzenia dokumentacją.</small>}
            {(patient.facts?.vaccinationHistory.records.length ?? 0) > 0 && (
              <div className="pneumo-history-content">
                <strong>Wpisy w historii szczepień</strong>
                {patient.facts!.vaccinationHistory.records.map((record, index) => (
                  <article className="pneumo-history-item" key={record.productId + index}>
                    <span>{record.productName}</span>
                    <p>{record.date.description || "Data nieustalona"}</p>
                    <small>{record.status === "documented" ? "Udokumentowane" : record.status === "patient_reported" ? "Deklaracja pacjenta — do potwierdzenia" : "Nieznane"}</small>
                  </article>
                ))}
              </div>
            )}
          </div>
        </details>
      )}

      <details className="pneumo-dialogue-history patient-fact-capture">
        <summary><span>Dodaj szczegół do profilu pacjenta</span><i aria-hidden="true">⌄</i></summary>
        <div className="pneumo-history-content">
          <p>Zapisz konkretną informację, którą pacjent właśnie przekazał. Zostanie oznaczona jako deklaracja pacjenta, nie jako potwierdzona dokumentacja.</p>
          <label className="interview-fact-field">
            <span>{editingFact ? "Poprawiasz zapisany fakt" : "Co chcesz zapisać?"}</span>
            <select value={factKind} onChange={(event) => { setFactKind(event.target.value as typeof factKind); setFactSaved(false); }}>
              <option value="condition">Choroba lub czynnik ryzyka</option>
              <option value="allergy">Alergia i reakcja</option>
              <option value="medication">Przyjmowany lek</option>
              <option value="pregnancy">Ciąża — tydzień</option>
              <option value="illness">Aktualna choroba / infekcja</option>
            </select>
          </label>
          {factKind === "condition" && <>
            <label className="interview-fact-field"><span>Rozpoznanie / czynnik</span>
              <select value={conditionCode} onChange={(event) => { setConditionCode(event.target.value); setFactSaved(false); }}>
                {conditionOptions.map(([code, label]) => <option key={code} value={code}>{label}</option>)}
              </select>
            </label>
            <small>Wybierz konkretną informację — nie łącz różnych chorób w jedną kategorię.</small>
          </>}
          {factKind === "allergy" && <>
            <label className="interview-fact-field"><span>Na co pacjent jest uczulony?</span><input value={allergen} onChange={(event) => { setAllergen(event.target.value); setFactSaved(false); }} placeholder="Np. białko jaja, neomycyna" /></label>
            <label className="interview-fact-field"><span>Jaka była reakcja?</span><input value={allergyReaction} onChange={(event) => { setAllergyReaction(event.target.value); setFactSaved(false); }} placeholder="Np. wysypka, obrzęk, anafilaksja" /></label>
          </>}
          {factKind === "medication" && <>
            <label className="interview-fact-field"><span>Nazwa leku</span><input value={medicationName} onChange={(event) => { setMedicationName(event.target.value); setFactSaved(false); }} placeholder="Np. Metotreksat" /></label>
            <label className="interview-fact-field"><span>Substancja czynna (jeśli znana)</span><input value={medicationIngredient} onChange={(event) => { setMedicationIngredient(event.target.value); setFactSaved(false); }} placeholder="Np. metotreksat" /></label>
            <label className="interview-fact-field"><span>Powód stosowania (opcjonalnie)</span><input value={medicationPurpose} onChange={(event) => { setMedicationPurpose(event.target.value); setFactSaved(false); }} placeholder="Np. choroba autoimmunologiczna" /></label>
          </>}
          {factKind === "pregnancy" && <label className="interview-fact-field"><span>Tydzień ciąży</span><input type="number" min="1" max="42" value={pregnancyWeek} onChange={(event) => { setPregnancyWeek(event.target.value); setFactSaved(false); }} /></label>}
          {factKind === "illness" && <label className="interview-fact-field"><span>Co dolega pacjentowi?</span><input value={illnessDescription} onChange={(event) => { setIllnessDescription(event.target.value); setFactSaved(false); }} placeholder="Np. gorączka 38,5°C i dreszcze" /></label>}
          <button type="button" className="game-primary" onClick={savePatientFact}>{editingFact ? "Zapisz zmiany" : "Zapisz w profilu pacjenta"}</button>{editingFact && <button type="button" className="algorithm-back" onClick={() => { setEditingFact(null); setFactSaved(false); }}>Anuluj edycję</button>}
          {factSaved && <small role="status">Zapisano. Informacja została oznaczona jako deklaracja pacjenta i uwzględniona w ponownej ocenie dostępnych danych.</small>}
        </div>
      </details>

      <div className="algorithm-progress">
        <span>USTALONE INFORMACJE</span>
        <strong>{answeredCount}/{requiredQuestions.length}</strong>
        <div><i style={{ width: (answeredCount / Math.max(requiredQuestions.length, 1) * 100) + "%" }} /></div>
      </div>

      {historyIds.length > 0 && (
        <details className="pneumo-dialogue-history" open={historyOpen} onToggle={(event) => setHistoryOpen(event.currentTarget.open)}>
          <summary>
            <span>Ustalone informacje</span>
            <b>{historyIds.length}</b>
            <i aria-hidden="true">⌄</i>
          </summary>
          <div className="pneumo-history-content" aria-live="polite">
            {historyIds.map((id) => {
              const question = visibleQuestions.find((item) => item.id === id);
              if (!question) return null;
              const savedFact = patient.facts?.interviewAnswers?.find((fact) => fact.questionId === id);
              const response = savedFact?.response ?? patient.patientResponses?.[id]?.response ?? "Informacja nie została ustalona.";
              const unresolved = answers[id] === "unknown";
              return (
                <article className="pneumo-history-item" key={id}>
                  <span>{question.text}</span>
                  <p>„{response}”</p>
                  <small>{unresolved ? "Do potwierdzenia" : "Zapisano z rozmowy"}</small>
                  <button type="button" className="algorithm-back" onClick={() => editInformation(id)}>Zmień / sprawdź</button>
                </article>
              );
            })}
          </div>
        </details>
      )}

      {(!allAnswered || isEditing) && currentQuestion && patientResponse && (
        <article className="algorithm-current-question pneumo-selected-question">
          <div className="pneumo-picker-heading">
            <strong>{isEditing ? "Sprawdź wcześniejszą informację" : "Kolejne pytanie"}</strong>
            <span>{isEditing ? "Edycja" : `Pytanie ${answeredCount + 1} z ${requiredQuestions.length}`}</span>
          </div>
          <span className="algorithm-question-purpose">FARMACEUTA PYTA</span>
          <h3>{currentQuestion.text}</h3>

          {questionEvidence.length > 0 && (
            <div className="answer-relevance patient-record-evidence">
              <strong>Informacje dostępne przed rozmową</strong>
              <ul>
                {questionEvidence.map((item, index) => (
                  <li key={item.label + index}>
                    <span>{item.label}</span>
                    <small>{getEvidenceStatusLabel(item.status)} · {item.source}</small>
                  </li>
                ))}
              </ul>
              <small>To kontekst do oceny, a nie automatyczna odpowiedź. Sprawdź aktualność i przydatność danych dla tego pytania.</small>
            </div>
          )}

          <div className="patient-dialogue patient-reply">
            <span className="dialogue-avatar">🧑🏻</span>
            <div>
              <small>{patient.name} · PACJENT</small>
              <p>„{patientResponse.response}”</p>
            </div>
          </div>

          <div className="answer-relevance">
            <strong>Na co zwrócić uwagę</strong>
            {currentQuestion.purpose}
          </div>

          <div className="interview-answer-prompt">Jak zapisujesz tę odpowiedź?</div>
          <div className="algorithm-answer-options contextual-answer-options" role="group" aria-label="Zapis informacji z rozmowy">
            <button type="button" onClick={() => saveInformation(patientResponse.answer)}>
              <strong>Zapisz odpowiedź pacjenta</strong>
              <small>Pacjent potwierdził informację. Dodaj ją do wywiadu.</small>
            </button>
            <button type="button" onClick={() => saveInformation("unknown")}>
              <strong>Nie mam tej informacji</strong>
              <small>Oznacz jako nieustaloną i wróć do niej później.</small>
            </button>
          </div>

          {isEditing && (
            <button type="button" className="algorithm-back" onClick={() => setSelectedQuestionId(null)}>
              Wróć do bieżącego pytania
            </button>
          )}
        </article>
      )}

      {allAnswered && !isEditing && (
        <div className={hasUnknown || evaluation.outcome !== "proceed_to_full_assessment" ? "algorithm-result caution" : "algorithm-result"}>
          <strong>{outcomeLabels[evaluation.outcome]}</strong>
          <p>{evaluation.explanation}</p>
          {evaluation.matchedRuleIds.length > 0 && <small>Uwzględnione reguły: {evaluation.matchedRuleIds.join(", ")}</small>}
          {hasUnknown && <small>Co najmniej jedna informacja nie została ustalona. Nie traktuj jej jako potwierdzenia braku danego czynnika.</small>}
          <div className="algorithm-footnote">
            <strong>Przed decyzją sprawdź:</strong>
            <ul>{algorithm.alwaysVerify.map((item) => <li key={item}>{item}</li>)}</ul>
            <div className="algorithm-source-links">
              {algorithm.sources.map((source) => <a key={source.url} href={source.url} target="_blank" rel="noreferrer">{source.label} ↗</a>)}
            </div>
          </div>
          <div className="algorithm-result-actions">
            <span>Wywiad zakończony · {answeredCount} informacji</span>
            <button type="button" className="algorithm-back" onClick={() => {
              const firstAnswered = requiredQuestions.find((question) => answers[question.id] !== undefined);
              if (firstAnswered) editInformation(firstAnswered.id);
            }}>← Sprawdź / zmień informacje</button>
            <button type="button" className="game-primary" onClick={onContinue}>Przejdź do decyzji →</button>
          </div>
        </div>
      )}

      {!allAnswered && !currentQuestion && (
        <div className="algorithm-result caution">
          <strong>Brakuje informacji do dalszej oceny</strong>
          <p>Nie można przejść dalej, dopóki wymagane pytania nie zostaną wyjaśnione.</p>
        </div>
      )}
    </section>
  );
}

export default QualificationInterview;
