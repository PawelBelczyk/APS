import type { PatientCase } from "../../data/cases/shared";
import type { AlgorithmEvaluation, QualificationAlgorithm, ScreeningAnswer } from "../../data/qualificationAlgorithms";
import type { AlgorithmQuestion } from "../../data/qualification/types";

const outcomeLabels: Record<AlgorithmEvaluation["outcome"], string> = {
  do_not_vaccinate: "Nie podawać — przeciwwskazanie do wyjaśnienia",
  defer_and_reassess: "Odroczyć i ponownie ocenić",
  medical_review: "Wymagana konsultacja medyczna",
  verify_eligibility: "Wymagana dodatkowa weryfikacja",
  proceed_to_full_assessment: "Można przejść do pełnej oceny",
};

type FactKind = "condition" | "allergy" | "medication" | "pregnancy" | "illness";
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
  medicationTreatmentStatus: "current" | "past" | "unknown"; setMedicationTreatmentStatus: (value: "current" | "past" | "unknown") => void;
  medicationImmunosuppressiveEffect: "yes" | "no" | "unknown"; setMedicationImmunosuppressiveEffect: (value: "yes" | "no" | "unknown") => void;
  medicationSystemic: "yes" | "no" | "unknown"; setMedicationSystemic: (value: "yes" | "no" | "unknown") => void;
  medicationPrednisoneEquivalent: string; setMedicationPrednisoneEquivalent: (value: string) => void;
  medicationDurationDays: string; setMedicationDurationDays: (value: string) => void;
  medicationEvidenceStatus: "documented" | "patient_reported"; setMedicationEvidenceStatus: (value: "documented" | "patient_reported") => void;
  pregnancyWeek: string; setPregnancyWeek: (value: string) => void; illnessDescription: string; setIllnessDescription: (value: string) => void;
  conditionOptions: string[][]; onSave: () => void; onCancelEdit: () => void;
};
export function PatientFactEditor(props: PatientFactEditorProps) {
  const { editingFact, factKind, setFactKind, factSaved, setFactSaved, conditionCode, setConditionCode, allergen, setAllergen, allergyReaction, setAllergyReaction, medicationName, setMedicationName, medicationIngredient, setMedicationIngredient, medicationPurpose, setMedicationPurpose, medicationTreatmentStatus, setMedicationTreatmentStatus, medicationImmunosuppressiveEffect, setMedicationImmunosuppressiveEffect, medicationSystemic, setMedicationSystemic, medicationPrednisoneEquivalent, setMedicationPrednisoneEquivalent, medicationDurationDays, setMedicationDurationDays, medicationEvidenceStatus, setMedicationEvidenceStatus, pregnancyWeek, setPregnancyWeek, illnessDescription, setIllnessDescription, conditionOptions, onSave, onCancelEdit } = props;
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
            <label className="interview-fact-field"><span>Czy pacjent nadal przyjmuje ten lek?</span><select value={medicationTreatmentStatus} onChange={(event) => { setMedicationTreatmentStatus(event.target.value as typeof medicationTreatmentStatus); setFactSaved(false); }}><option value="unknown">Nie ustalono</option><option value="current">Tak, aktualnie</option><option value="past">Nie, stosował wcześniej</option></select></label>
            <label className="interview-fact-field"><span>Ocena działania immunosupresyjnego w tym schemacie</span><select value={medicationImmunosuppressiveEffect} onChange={(event) => { setMedicationImmunosuppressiveEffect(event.target.value as typeof medicationImmunosuppressiveEffect); setFactSaved(false); }}><option value="unknown">Nie ustalono</option><option value="yes">Tak — potwierdzono po ocenie schematu</option><option value="no">Nie — oceniono, że nie dotyczy</option></select></label>
            <small>Nie oceniaj działania immunosupresyjnego wyłącznie na podstawie nazwy leku. Uwzględnij wskazanie, dawkę, drogę i czas stosowania oraz aktualne zalecenia.</small>
            <label className="interview-fact-field"><span>Droga podania glikokortykosteroidu</span><select value={medicationSystemic} onChange={(event) => { setMedicationSystemic(event.target.value as typeof medicationSystemic); setFactSaved(false); }}><option value="unknown">Nie ustalono</option><option value="yes">Ogólnoustrojowa</option><option value="no">Miejscowa / wziewna / inna</option></select></label>
            <label className="interview-fact-field"><span>Dawka w przeliczeniu na prednizon (mg/dobę), jeśli ustalona</span><input type="number" min="0" step="0.1" value={medicationPrednisoneEquivalent} onChange={(event) => { setMedicationPrednisoneEquivalent(event.target.value); setFactSaved(false); }} placeholder="Nieustalona" /></label>
            <label className="interview-fact-field"><span>Czas stosowania (dni)</span><input type="number" min="0" step="1" value={medicationDurationDays} onChange={(event) => { setMedicationDurationDays(event.target.value); setFactSaved(false); }} placeholder="Nieustalony" /></label>
            <label className="interview-fact-field"><span>Źródło informacji</span><select value={medicationEvidenceStatus} onChange={(event) => { setMedicationEvidenceStatus(event.target.value as typeof medicationEvidenceStatus); setFactSaved(false); }}><option value="patient_reported">Deklaracja pacjenta — do potwierdzenia</option><option value="documented">Zweryfikowano w dokumentacji</option></select></label>
            <small>Wybierz „zweryfikowano” wyłącznie po sprawdzeniu wiarygodnej dokumentacji. Wpis nie łączy się automatycznie z systemem P1.</small>
          </>}
          {factKind === "pregnancy" && <label className="interview-fact-field"><span>Tydzień ciąży</span><input type="number" min="1" max="42" value={pregnancyWeek} onChange={(event) => { setPregnancyWeek(event.target.value); setFactSaved(false); }} /></label>}
          {factKind === "illness" && <label className="interview-fact-field"><span>Co dolega pacjentowi?</span><input value={illnessDescription} onChange={(event) => { setIllnessDescription(event.target.value); setFactSaved(false); }} placeholder="Np. gorączka 38,5°C i dreszcze" /></label>}
          <button type="button" className="game-primary" onClick={onSave}>{editingFact ? "Zapisz zmiany" : "Zapisz w profilu pacjenta"}</button>{editingFact && <button type="button" className="algorithm-back" onClick={onCancelEdit}>Anuluj edycję</button>}
          {factSaved && <small role="status">Zapisano. Informacja została oznaczona jako deklaracja pacjenta i uwzględniona w ponownej ocenie dostępnych danych.</small>}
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

          <div className="interview-answer-prompt">Jak zapisujesz tę odpowiedź?</div>
          <div className="algorithm-answer-options contextual-answer-options" role="group" aria-label="Zapis informacji z rozmowy">
            <button type="button" onClick={() => onSaveInformation(patientResponse.answer)}>
              <strong>Zapisz odpowiedź pacjenta</strong>
              <small>Pacjent potwierdził informację. Dodaj ją do wywiadu.</small>
            </button>
            <button type="button" onClick={() => onSaveInformation("unknown")}>
              <strong>Nie mam tej informacji</strong>
              <small>Oznacz jako nieustaloną i wróć do niej później.</small>
            </button>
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
  answeredCount: number; requiredQuestions: AlgorithmQuestion[]; historyIds: string[];
  historyOpen: boolean; setHistoryOpen: (open: boolean) => void;
  visibleQuestions: AlgorithmQuestion[]; answers: Record<string, ScreeningAnswer>; patient: PatientCase;
  editInformation: (questionId: string) => void;
  allAnswered: boolean; isEditing: boolean; hasUnknown: boolean;
  evaluation: AlgorithmEvaluation; algorithm: QualificationAlgorithm; currentQuestion: AlgorithmQuestion | null;
  onContinue: () => void;
};
export function InterviewSummary(props: InterviewSummaryProps) {
  const { answeredCount, requiredQuestions, historyIds, historyOpen, setHistoryOpen, visibleQuestions, answers, patient, editInformation, allAnswered, isEditing, hasUnknown, evaluation, algorithm, currentQuestion, onContinue } = props;
  return (<>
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
  </>);
}
