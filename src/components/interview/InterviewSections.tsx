import type { PatientCase } from "../../data/cases/shared";
import type { PatientBloodProductRoute } from "../../data/cases/patientFacts";
import type { AlgorithmEvaluation, QualificationAlgorithm, ScreeningAnswer } from "../../data/qualificationAlgorithms";
import type { AlgorithmQuestion } from "../../data/qualification/types";

const outcomeLabels: Record<AlgorithmEvaluation["outcome"], string> = {
  do_not_vaccinate: "Przeciwwskazanie — nie podawać",
  defer_and_reassess: "Odroczyć i ponownie ocenić",
  medical_review: "Wymagana konsultacja medyczna",
  verify_eligibility: "Wymagana dodatkowa weryfikacja",
  proceed_to_full_assessment: "Można przejść do pełnej oceny",
};

type FactKind = "condition" | "allergy" | "medication" | "pregnancy" | "illness" | "breastfeeding" | "family-immunodeficiency" | "blood-product" | "blood-product-history-status";
type Evidence = { label: string; status: "documented" | "patient_reported" | "unknown"; source: string };
function getEvidenceStatusLabel(status: Evidence["status"]) {
  if (status === "documented") return "Udokumentowane w scenariuszu";
  if (status === "patient_reported") return "Deklaracja pacjenta — do potwierdzenia";
  return "Niepotwierdzone";
}
const vaccineProducts = [
  { id: "pcv13", name: "Prevenar 13" }, { id: "pcv15", name: "Vaxneuvance" },
  { id: "pcv20", name: "Prevenar 20" }, { id: "pcv21", name: "Capvaxive" },
  { id: "ppsv23", name: "Pneumovax 23" }, { id: "pcv10", name: "Synflorix / PCV10" },
  { id: "other", name: "Inny / nieznany preparat" },
];

type VaccinationHistoryProps = {
  algorithm: QualificationAlgorithm; currentQuestion: AlgorithmQuestion | null; patient: PatientCase;
  vaccineProduct: string; setVaccineProduct: (value: string) => void;
  vaccineDate: string; setVaccineDate: (value: string) => void;
  vaccineDatePrecision: "exact" | "approximate"; setVaccineDatePrecision: (value: "exact" | "approximate") => void;
  vaccinationSaved: boolean; setVaccinationSaved: (value: boolean) => void;
  onRecordVaccination: (record: { productId: string; productName: string; date: string; precision: "exact" | "approximate" }) => void;
};
export function VaccinationHistory(props: VaccinationHistoryProps) {
  const { algorithm, currentQuestion, patient, vaccineProduct, setVaccineProduct, vaccineDate, setVaccineDate, vaccineDatePrecision, setVaccineDatePrecision, vaccinationSaved, setVaccinationSaved, onRecordVaccination } = props;
  return (<>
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
  </>);
}

type PatientFactEditorProps = {
  editingFact: { kind: FactKind; index: number } | null; factKind: FactKind;
  setFactKind: (value: FactKind) => void; factSaved: boolean; setFactSaved: (value: boolean) => void;
  conditionCode: string; setConditionCode: (value: string) => void; allergen: string; setAllergen: (value: string) => void;
  allergyReaction: string; setAllergyReaction: (value: string) => void; medicationName: string; setMedicationName: (value: string) => void;
  medicationIngredient: string; setMedicationIngredient: (value: string) => void; medicationPurpose: string; setMedicationPurpose: (value: string) => void;
  pregnancyWeek: string; setPregnancyWeek: (value: string) => void; illnessDescription: string; setIllnessDescription: (value: string) => void;
  breastfeedingValue: string; setBreastfeedingValue: (value: string) => void;
  breastfedChildImmunodeficiencyValue: string; setBreastfedChildImmunodeficiencyValue: (value: string) => void;
  breastfedChildEvidenceStatus: "patient_reported" | "documented"; setBreastfedChildEvidenceStatus: (value: "patient_reported" | "documented") => void;
  familyHistoryReported: boolean; setFamilyHistoryReported: (value: boolean) => void;
  familyEvidenceStatus: "patient_reported" | "documented"; setFamilyEvidenceStatus: (value: "patient_reported" | "documented") => void;
  familyImmuneFunctionConfirmed: boolean; setFamilyImmuneFunctionConfirmed: (value: boolean) => void;
  bloodProductKind: string; setBloodProductKind: (value: string) => void;
  bloodProductName: string; setBloodProductName: (value: string) => void;
  bloodProductDose: string; setBloodProductDose: (value: string) => void;
  bloodProductRoute: PatientBloodProductRoute; setBloodProductRoute: (value: PatientBloodProductRoute) => void;
  bloodProductDate: string; setBloodProductDate: (value: string) => void;
  bloodProductDatePrecision: "exact" | "approximate"; setBloodProductDatePrecision: (value: "exact" | "approximate") => void;
  bloodProductEvidenceStatus: "patient_reported" | "documented"; setBloodProductEvidenceStatus: (value: "patient_reported" | "documented") => void;
  bloodProductHistoryCompleteness: "complete" | "partial" | "unknown"; setBloodProductHistoryCompleteness: (value: "complete" | "partial" | "unknown") => void;
  conditionOptions: string[][]; onSave: () => void; onCancelEdit: () => void;
};
export function PatientFactEditor(props: PatientFactEditorProps) {
  const { editingFact, factKind, setFactKind, factSaved, setFactSaved, conditionCode, setConditionCode, allergen, setAllergen, allergyReaction, setAllergyReaction, medicationName, setMedicationName, medicationIngredient, setMedicationIngredient, medicationPurpose, setMedicationPurpose, pregnancyWeek, setPregnancyWeek, illnessDescription, setIllnessDescription, breastfeedingValue, setBreastfeedingValue, breastfedChildImmunodeficiencyValue, setBreastfedChildImmunodeficiencyValue, breastfedChildEvidenceStatus, setBreastfedChildEvidenceStatus, familyHistoryReported, setFamilyHistoryReported, familyEvidenceStatus, setFamilyEvidenceStatus, familyImmuneFunctionConfirmed, setFamilyImmuneFunctionConfirmed, bloodProductKind, setBloodProductKind, bloodProductName, setBloodProductName, bloodProductDose, setBloodProductDose, bloodProductRoute, setBloodProductRoute, bloodProductDate, setBloodProductDate, bloodProductDatePrecision, setBloodProductDatePrecision, bloodProductEvidenceStatus, setBloodProductEvidenceStatus, bloodProductHistoryCompleteness, setBloodProductHistoryCompleteness, conditionOptions, onSave, onCancelEdit } = props;
  return (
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
              <option value="breastfeeding">Karmienie piersią</option>
              <option value="family-immunodeficiency">Rodzinny wywiad niedoboru odporności</option>
              <option value="blood-product">Transfuzja / produkt krwiopochodny</option>
              <option value="blood-product-history-status">Kompletność historii produktów krwiopochodnych</option>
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
          {factKind === "breastfeeding" && <>
             <label className="interview-fact-field"><span>Czy pacjentka karmi piersią?</span><select value={breastfeedingValue} onChange={(event) => { setBreastfeedingValue(event.target.value); setFactSaved(false); }}><option value="yes">Tak</option><option value="no">Nie</option></select></label>
             {breastfeedingValue === "yes" && <>
               <label className="interview-fact-field"><span>Czy u karmionego dziecka występuje potwierdzony lub podejrzewany niedobór odporności?</span><select value={breastfedChildImmunodeficiencyValue} onChange={(event) => { setBreastfedChildImmunodeficiencyValue(event.target.value); setFactSaved(false); }}><option value="unknown">Nie ustalono</option><option value="yes">Tak</option><option value="no">Nie</option></select></label>
               {breastfedChildImmunodeficiencyValue !== "unknown" && <label className="interview-fact-field"><span>Źródło informacji o stanie dziecka</span><select value={breastfedChildEvidenceStatus} onChange={(event) => { setBreastfedChildEvidenceStatus(event.target.value as "patient_reported" | "documented"); setFactSaved(false); }}><option value="patient_reported">Deklaracja pacjentki</option><option value="documented">Potwierdzone w dokumentacji</option></select></label>}
               <small>To odrębna informacja od samego karmienia piersią. Dla pytania Priorix wymagana jest weryfikacja dokumentacji dziecka.</small>
             </>}
           </>}
          {factKind === "family-immunodeficiency" && <>
            <label className="interview-fact-field"><span>Czy w rodzinie występował wrodzony lub dziedziczny niedobór odporności?</span><select value={familyHistoryReported ? "yes" : "no"} onChange={(event) => { setFamilyHistoryReported(event.target.value === "yes"); setFactSaved(false); }}><option value="yes">Tak</option><option value="no">Nie</option></select></label>
            <label className="interview-fact-field"><span>Czy prawidłowa czynność układu odpornościowego pacjenta została potwierdzona?</span><select value={familyImmuneFunctionConfirmed ? "yes" : "no"} onChange={(event) => { setFamilyImmuneFunctionConfirmed(event.target.value === "yes"); setFactSaved(false); }}><option value="no">Nie / niepotwierdzona</option><option value="yes">Tak, potwierdzona</option></select></label>
            <label className="interview-fact-field"><span>Źródło informacji</span><select value={familyEvidenceStatus} onChange={(event) => { setFamilyEvidenceStatus(event.target.value as "patient_reported" | "documented"); setFactSaved(false); }}><option value="patient_reported">Deklaracja pacjenta</option><option value="documented">Potwierdzone w dokumentacji</option></select></label>
            <small>Sama deklaracja nie potwierdza prawidłowej czynności układu odpornościowego.</small>
          </>}
          {factKind === "blood-product" && <>
            <label className="interview-fact-field"><span>Rodzaj produktu</span><select value={bloodProductKind} onChange={(event) => { setBloodProductKind(event.target.value); setFactSaved(false); }}>
              <option value="whole_blood">Krew pełna</option><option value="red_cells">Koncentrat krwinek czerwonych</option><option value="plasma">Osocze</option><option value="platelets">Płytki krwi</option><option value="immunoglobulin">Immunoglobulina</option><option value="varicella_zoster_immunoglobulin">Immunoglobulina anty-VZV (VZIG)</option><option value="other">Inny / nieustalony produkt</option>
            </select></label>
            <label className="interview-fact-field"><span>Nazwa preparatu (jeśli znana)</span><input value={bloodProductName} onChange={(event) => { setBloodProductName(event.target.value); setFactSaved(false); }} placeholder="Np. Octagam, Privigen" /></label>
            <label className="interview-fact-field"><span>Dawka / objętość (jeśli znana)</span><input value={bloodProductDose} onChange={(event) => { setBloodProductDose(event.target.value); setFactSaved(false); }} placeholder="Np. 400 mg/kg, 250 ml, 2 jednostki" /></label>
            <label className="interview-fact-field"><span>Droga podania</span><select value={bloodProductRoute} onChange={(event) => { setBloodProductRoute(event.target.value as PatientBloodProductRoute); setFactSaved(false); }}><option value="unknown">Nieustalona</option><option value="intravenous">Dożylna</option><option value="intramuscular">Domięśniowa</option><option value="subcutaneous">Podskórna</option><option value="other">Inna / nieznana</option></select></label>
            <label className="interview-fact-field"><span>Data podania</span><input type="date" value={bloodProductDate} onChange={(event) => { setBloodProductDate(event.target.value); setFactSaved(false); }} /></label>
            <label className="interview-fact-field"><span>Dokładność daty</span><select value={bloodProductDatePrecision} onChange={(event) => { setBloodProductDatePrecision(event.target.value as "exact" | "approximate"); setFactSaved(false); }}><option value="exact">Dokładna</option><option value="approximate">Przybliżona</option></select></label>
            <label className="interview-fact-field"><span>Źródło informacji</span><select value={bloodProductEvidenceStatus} onChange={(event) => { setBloodProductEvidenceStatus(event.target.value as "patient_reported" | "documented"); setFactSaved(false); }}><option value="patient_reported">Deklaracja pacjenta</option><option value="documented">Potwierdzone w dokumentacji</option></select></label>
            <small>Bez dokładnej daty algorytm nie wyliczy bezpiecznego odstępu. Deklaracja pacjenta nie zastępuje dokumentacji produktu, dawki, drogi podania i daty.</small>
          </>}
          {factKind === "blood-product-history-status" && <label className="interview-fact-field"><span>Czy historia produktów krwiopochodnych została sprawdzona?</span><select value={bloodProductHistoryCompleteness} onChange={(event) => { setBloodProductHistoryCompleteness(event.target.value as "complete" | "partial" | "unknown"); setFactSaved(false); }}><option value="unknown">Nieustalona</option><option value="partial">Częściowa</option><option value="complete">Tak, kompletna historia została sprawdzona</option></select></label>}
          <button type="button" className="game-primary" onClick={onSave}>{editingFact ? "Zapisz zmiany" : "Zapisz w profilu pacjenta"}</button>{editingFact && <button type="button" className="algorithm-back" onClick={onCancelEdit}>Anuluj edycję</button>}
          {factSaved && <small role="status">Zapisano. Zachowano źródło, status potwierdzenia i zakres kompletności historii; dane zostaną uwzględnione w ponownej ocenie.</small>}
        </div>
      </details>
  );
}

type InterviewQuestionProps = {
  allAnswered: boolean; isEditing: boolean; currentQuestion: AlgorithmQuestion | null;
  patientResponse: { answer: ScreeningAnswer; response: string } | null; patient: PatientCase;
  questionEvidence: Evidence[]; answeredCount: number; requiredQuestions: AlgorithmQuestion[];
  onSaveInformation: (answer: ScreeningAnswer) => void; onReturnToCurrent: () => void;
};
export function InterviewQuestion(props: InterviewQuestionProps) {
  const { allAnswered, isEditing, currentQuestion, patientResponse, patient, questionEvidence, answeredCount, requiredQuestions, onSaveInformation, onReturnToCurrent } = props;
  return (<>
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

          <div className="interview-answer-prompt">Zapisz odpowiedź</div>
          <div className="algorithm-answer-options contextual-answer-options" role="group" aria-label="Zapis informacji z rozmowy">
            {patientResponse.answer === "unknown" ? (
              <button type="button" onClick={() => onSaveInformation("unknown")}>
                <strong>Oznacz jako nieustalone</strong>
                <small>Wrócisz do tej informacji, gdy będzie można ją potwierdzić.</small>
              </button>
            ) : (
              <>
                <button type="button" onClick={() => onSaveInformation(patientResponse.answer)}>
                  <strong>Zapisz odpowiedź</strong>
                  <small>Dodaj informację przekazaną przez pacjenta.</small>
                </button>
                <button type="button" onClick={() => onSaveInformation("unknown")}>
                  <strong>Nie wiem / do sprawdzenia</strong>
                  <small>Nie zgaduj — pozostaw informację nieustaloną.</small>
                </button>
              </>
            )}
          </div>

          {isEditing && (
            <button type="button" className="algorithm-back" onClick={() => onReturnToCurrent()}>
              Wróć do bieżącego pytania
            </button>
          )}
        </article>
      )}
  </>);
}

type InterviewSummaryProps = {
  answeredCount: number; confirmedCount: number; unknownCount: number; requiredQuestions: AlgorithmQuestion[]; historyEntries: import("./interviewHistory").InterviewHistoryEntry[];
  historyOpen: boolean; setHistoryOpen: (open: boolean) => void;
  visibleQuestions: AlgorithmQuestion[]; answers: Record<string, ScreeningAnswer>; patient: PatientCase;
  editInformation: (questionId: string) => void;
  allAnswered: boolean; isEditing: boolean; hasUnknown: boolean;
  evaluation: AlgorithmEvaluation; algorithm: QualificationAlgorithm; currentQuestion: AlgorithmQuestion | null;
  onContinue: () => void;
};
export function InterviewSummary(props: InterviewSummaryProps) {
  const { answeredCount, confirmedCount, unknownCount, requiredQuestions, historyEntries, historyOpen, setHistoryOpen, visibleQuestions, answers, patient, editInformation, allAnswered, isEditing, hasUnknown, evaluation, algorithm, currentQuestion, onContinue } = props;
  const matchedRules = algorithm.rules.filter((rule) => evaluation.matchedRuleIds.includes(rule.id));
  const findingGroups: Array<{ outcome: AlgorithmEvaluation["outcome"]; label: string }> = [
    { outcome: "do_not_vaccinate", label: "Przeciwwskazania — nie podawać" },
    { outcome: "medical_review", label: "Wymagana konsultacja medyczna" },
    { outcome: "defer_and_reassess", label: "Odroczenie i ponowna ocena" },
    { outcome: "verify_eligibility", label: "Dodatkowa weryfikacja" },
    { outcome: "proceed_to_full_assessment", label: "Warunki przejścia do pełnej oceny" },
  ];
  const unknownQuestionIds = evaluation.unansweredRequiredQuestions.filter((id) => answers[id] === "unknown");
  const missingQuestionIds = evaluation.unansweredRequiredQuestions.filter((id) => answers[id] === undefined);
  const questionText = (id: string) => algorithm.questions.find((question) => question.id === id)?.text ?? id;
  return (<>
<div className="algorithm-progress">
        <span>ODPOWIEDZI ZEBRANE</span>
        <strong>{answeredCount}/{requiredQuestions.length}</strong><small>{confirmedCount} potwierdzonych · {unknownCount} nieustalonych</small>
        <div><i style={{ width: (answeredCount / Math.max(requiredQuestions.length, 1) * 100) + "%" }} /></div>
      </div>

      {historyEntries.length > 0 && (
        <details className="pneumo-dialogue-history" open={historyOpen} onToggle={(event) => setHistoryOpen(event.currentTarget.open)}>
          <summary>
            <span>Historia odpowiedzi</span>
            <b>{historyEntries.length}</b>
            <i aria-hidden="true">⌄</i>
          </summary>
          <div className="pneumo-history-content" aria-live="polite">
            {historyEntries.map((entry) => {
              const id = entry.id;
              const question = visibleQuestions.find((item) => item.id === id);
              if (!question) return null;
              const savedFact = patient.facts?.interviewAnswers?.find((fact) => fact.questionId === id);
              const response = entry.response ?? patient.patientResponses?.[id]?.response;
              const unresolved = entry.answer === "unknown";
              const answerLabel = entry.answer === "yes" ? "Tak" : entry.answer === "no" ? "Nie" : "Nieustalone";
              return (
                <article className="pneumo-history-item" key={id}>
                  <span>{question.text}</span>
                  {entry.source === "conversation" && response ? <p>„{response}”</p> : <p>Odpowiedź: <strong>{answerLabel}</strong></p>}
                  <small>{entry.source === "conversation" ? "Zapisano podczas rozmowy · " + (savedFact?.source.description ?? "deklaracja pacjenta") : "Wstępnie uzupełniono z profilu / danych scenariusza — sprawdź źródło i aktualność."}{unresolved ? " · wymaga wyjaśnienia" : ""}</small>
                  <button type="button" className="algorithm-back" onClick={() => editInformation(id)}>Sprawdź / zmień</button>
                </article>
              );
            })}
          </div>
        </details>
      )}
{allAnswered && !isEditing && (
        <div className={hasUnknown || evaluation.outcome !== "proceed_to_full_assessment" ? "algorithm-result caution" : "algorithm-result"}>
          <strong>{outcomeLabels[evaluation.outcome]}</strong>
          <p>{evaluation.explanation}</p>
          {evaluation.outcome === "proceed_to_full_assessment" && (
            <p className="algorithm-safety-note"><strong>Ważne:</strong> to nie jest zgoda na podanie szczepionki. Przed podaniem zakończ pełną kwalifikację, zweryfikuj aktualną ChPL, przeciwwskazania, ostrzeżenia, historię szczepień i wymagane dane pacjenta.</p>
          )}
          {(matchedRules.length > 0 || evaluation.unansweredRequiredQuestions.length > 0 || evaluation.outcome !== "proceed_to_full_assessment") && (
            <section className="qualification-findings" aria-label="Szczegółowe ustalenia">
              <strong>Ustalenia wymagające uwzględnienia</strong>
              {matchedRules.length === 0 && (
                <div className="qualification-finding-group">
                  <h4>{findingGroups.find((group) => group.outcome === evaluation.outcome)?.label ?? outcomeLabels[evaluation.outcome]}</h4>
                  <article className={"qualification-finding qualification-finding-" + evaluation.outcome}>
                    <p>{evaluation.explanation}</p>
                  </article>
                </div>
              )}
              {findingGroups.map((group) => {
                const groupRules = matchedRules.filter((rule) => rule.outcome === group.outcome);
                if (groupRules.length === 0) return null;
                return (
                  <div className="qualification-finding-group" key={group.outcome}>
                    <h4>{group.label}</h4>
                    {groupRules.map((rule) => (
                      <article className={"qualification-finding qualification-finding-" + rule.outcome} key={rule.id}>
                        <p>{rule.explanation}</p>
                        <small className="qualification-finding-source">Źródło: {rule.source}</small>
                      </article>
                    ))}
                  </div>
                );
              })}
              {unknownQuestionIds.length > 0 && (
                <div className="qualification-finding qualification-finding-verify_eligibility">
                  <small>Odpowiedzi „Nie wiem” — informacja nie została potwierdzona</small>
                  <ul>{unknownQuestionIds.map((id) => <li key={id}>{questionText(id)}</li>)}</ul>
                </div>
              )}
              {missingQuestionIds.length > 0 && (
                <div className="qualification-finding qualification-finding-verify_eligibility">
                  <small>Brak odpowiedzi — wymagane przed zakończeniem wywiadu</small>
                  <ul>{missingQuestionIds.map((id) => <li key={id}>{questionText(id)}</li>)}</ul>
                </div>
              )}
            </section>
          )}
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
  </>);
}
