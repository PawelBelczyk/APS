import type { PatientCase } from "../../data/cases/shared";
import type { QualificationAlgorithm } from "../../data/qualificationAlgorithms";

type FactKind = "condition" | "allergy" | "medication" | "pregnancy" | "illness" | "breastfeeding" | "family-immunodeficiency" | "blood-product" | "blood-product-history-status";

type Props = {
  patient: PatientCase;
  algorithm: QualificationAlgorithm;
  onEditFact: (kind: FactKind, index: number) => void;
  onRemoveFact: (kind: FactKind, index: number) => void;
};

export function PatientContextSummary({ patient }: Pick<Props, "patient">) {
  if (!patient.facts) return null;
  return (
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
    {(patient.facts.pregnancyWeek || patient.facts.currentIllness || patient.facts.breastfeeding?.value) && <div className="patient-context-alerts">
      {patient.facts.pregnancyWeek && <span>Ciąża: {patient.facts.pregnancyWeek.value}. tydzień</span>}
      {patient.facts.currentIllness && <span>Aktualne dolegliwości: {patient.facts.currentIllness.value}</span>}
      {patient.facts.breastfeeding?.value && <span>Karmienie piersią</span>}
    </div>}
    <small className="patient-context-footnote">Wpisy mogą pochodzić z dokumentacji lub deklaracji pacjenta. Puste pole nie oznacza wykluczenia danego czynnika.</small>
  </section>
  );
}

export function PatientRecordPanel({ patient, algorithm, onEditFact, onRemoveFact }: Props) {
  if (!patient.facts) return null;
  return (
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
          <div className="patient-fact-actions"><button type="button" onClick={() => onEditFact("condition", index)}>Edytuj</button><button type="button" onClick={() => onRemoveFact("condition", index)}>Usuń</button></div>
        </article>
      ))}
      {patient.facts.allergies.map((fact, index) => (
        <article className="pneumo-history-item" key={"allergy-" + index}>
          <span>Alergia: {fact.value.allergen}</span>
          {fact.value.reaction && <p>Reakcja: {fact.value.reaction}</p>}
          <small>{fact.status === "documented" ? "Dane udokumentowane" : fact.status === "patient_reported" ? "Podane przez pacjenta — do potwierdzenia" : "Niepotwierdzone"}</small>
          <div className="patient-fact-actions"><button type="button" onClick={() => onEditFact("allergy", index)}>Edytuj</button><button type="button" onClick={() => onRemoveFact("allergy", index)}>Usuń</button></div>
        </article>
      ))}
      {patient.facts.medications.map((fact, index) => (
        <article className="pneumo-history-item" key={"medication-" + index}>
          <span>Lek: {fact.value.name}</span>
          {fact.value.purpose && <p>Cel stosowania: {fact.value.purpose}</p>}
          <small>{fact.status === "documented" ? "Dane udokumentowane" : fact.status === "patient_reported" ? "Podane przez pacjenta — do potwierdzenia" : "Niepotwierdzone"}</small>
          <div className="patient-fact-actions"><button type="button" onClick={() => onEditFact("medication", index)}>Edytuj</button><button type="button" onClick={() => onRemoveFact("medication", index)}>Usuń</button></div>
        </article>
      ))}
      {patient.facts.pregnancyWeek && (
        <article className="pneumo-history-item">
          <span>Ciąża: {patient.facts.pregnancyWeek.value}. tydzień</span>
          <small>{patient.facts.pregnancyWeek.status === "documented" ? "Dane udokumentowane" : "Podane przez pacjentkę — do potwierdzenia"}</small><div className="patient-fact-actions"><button type="button" onClick={() => onEditFact("pregnancy", 0)}>Edytuj</button><button type="button" onClick={() => onRemoveFact("pregnancy", 0)}>Usuń</button></div>
        </article>
      )}
      {patient.facts.breastfeeding && (
        <article className="pneumo-history-item">
          <span>Karmienie piersią: {patient.facts.breastfeeding.value ? "tak" : "nie"}</span>
          <small>{patient.facts.breastfeeding.status === "documented" ? "Dane udokumentowane" : patient.facts.breastfeeding.status === "patient_reported" ? "Deklaracja pacjentki — do potwierdzenia" : "Niepotwierdzone"}</small>
          {patient.facts.breastfeeding.value && <p>Stan odporności karmionego dziecka: {patient.facts.breastfedChildImmunodeficiency ? patient.facts.breastfedChildImmunodeficiency.value ? "niedobór zgłoszony / potwierdzony" : "niedobór niezgłoszony" : "nieustalony"}{patient.facts.breastfedChildImmunodeficiency ? ` (${patient.facts.breastfedChildImmunodeficiency.status === "documented" ? "dokumentacja" : "deklaracja pacjentki"})` : ""}</p>}
          <div className="patient-fact-actions"><button type="button" onClick={() => onEditFact("breastfeeding", 0)}>Edytuj</button><button type="button" onClick={() => onRemoveFact("breastfeeding", 0)}>Usuń</button></div>
        </article>
      )}
      {patient.facts.familyImmunodeficiencyHistory && (
        <article className="pneumo-history-item">
          <span>Rodzinny wywiad niedoboru odporności: {patient.facts.familyImmunodeficiencyHistory.value.reported ? "tak" : "nie"}</span>
          <p>Prawidłowa czynność odporności pacjenta: {patient.facts.familyImmunodeficiencyHistory.value.patientImmuneFunctionConfirmed ? "potwierdzona" : "niepotwierdzona"}</p>
          <small>{patient.facts.familyImmunodeficiencyHistory.status === "documented" ? "Dane udokumentowane" : "Deklaracja pacjenta — wymaga potwierdzenia"}</small>
          <div className="patient-fact-actions"><button type="button" onClick={() => onEditFact("family-immunodeficiency", 0)}>Edytuj</button><button type="button" onClick={() => onRemoveFact("family-immunodeficiency", 0)}>Usuń</button></div>
        </article>
      )}
      {patient.facts.bloodProductHistory && (
        <>
          <strong>Produkty krwiopochodne</strong>
          {patient.facts.bloodProductHistory.records.map((record, index) => (
            <article className="pneumo-history-item" key={"blood-product-" + index}>
              <span>{record.productName || record.kind.replaceAll("_", " ")}</span>
              <p>{record.date.description}{record.date.value ? ` (${record.date.value})` : ""}</p>
              {(record.dose || record.route) && <p>{record.dose ? `Dawka / objętość: ${record.dose}. ` : ""}Droga: {record.route === "intravenous" ? "dożylna" : record.route === "intramuscular" ? "domięśniowa" : record.route === "subcutaneous" ? "podskórna" : record.route === "other" ? "inna / nieustalona" : "nieustalona"}.</p>}
              <small>{record.status === "documented" ? "Wpis udokumentowany" : record.status === "patient_reported" ? "Deklaracja pacjenta — do potwierdzenia" : "Status nieznany"}</small>
              <div className="patient-fact-actions"><button type="button" onClick={() => onEditFact("blood-product", index)}>Edytuj</button><button type="button" onClick={() => onRemoveFact("blood-product", index)}>Usuń</button></div>
            </article>
          ))}
          <small>Kompletność historii produktów krwiopochodnych: {patient.facts.bloodProductHistory.completeness === "complete" ? "sprawdzona" : patient.facts.bloodProductHistory.completeness === "partial" ? "częściowa" : "nieustalona"}.</small>
          <div className="patient-fact-actions"><button type="button" onClick={() => onEditFact("blood-product-history-status", 0)}>Zmień kompletność historii</button></div>
        </>
      )}
      {patient.facts.currentIllness && (
        <article className="pneumo-history-item">
          <span>Aktualny stan zdrowia: {patient.facts.currentIllness.value}</span>
          <small>{patient.facts.currentIllness.status === "documented" ? "Dane udokumentowane" : "Podane przez pacjenta — do potwierdzenia"}</small><div className="patient-fact-actions"><button type="button" onClick={() => onEditFact("illness", 0)}>Edytuj</button><button type="button" onClick={() => onRemoveFact("illness", 0)}>Usuń</button></div>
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
  );
}
