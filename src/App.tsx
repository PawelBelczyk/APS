import { useState } from "react";
import { patients } from "./data/patients";
import QualificationInterview from "./components/QualificationInterview";
import { getInterviewResponseText } from "./components/interview/interviewHistory";
import TrainingHome from "./components/TrainingHome";
import { VisitDecisionStage, VisitOutcomeStage } from "./components/visit/VisitStages";
import { VisitConversationStage } from "./components/visit/VisitConversationStage";
import { ResourcePanel } from "./components/ResourcePanel";
import { createScenarioPatientFacts, type PatientFacts } from "./data/cases/patientFacts";
import { getKnownPatientAnswers } from "./data/cases/knownPatientAnswers";
import { addPatientReportedFact, addPatientReportedVaccination, removeSupersededInterviewAnswers } from "./features/patient-profile/patientProfileUpdates";
import { useVisit } from "./features/visit/useVisit";

export default function App() {
  const [selectedPatientId, setSelectedPatientId] = useState(patients[0].id);
  const [patientFactsOverrides, setPatientFactsOverrides] = useState<Record<string, PatientFacts>>({});
  const [resourcePanel, setResourcePanel] = useState<"knowledge" | "sources" | null>(null);
  const basePatient = patients.find((item) => item.id === selectedPatientId) ?? patients[0];
  const patient = { ...basePatient, facts: patientFactsOverrides[basePatient.id] ?? basePatient.facts };
  const visit = useVisit(patient, patientFactsOverrides, setPatientFactsOverrides);
  const {
    algorithmAnswers, setAlgorithmAnswers, activeAlgorithm,
    algorithmAllAnswered, algorithmEvaluation, phase, setPhase, asked, conversationIndex,
    choice, feedback, score, mistakes, ownVaccineEvent, progress, correctChoice, learningProgress,
    decide, reset,
    selectPatient, recordAnswer,
  } = visit;

  return <main className="game-shell">
    <header className="game-topbar">
      <a className="game-brand" href="#" onClick={(event) => event.preventDefault()}><span className="game-brand-mark">+</span><span><strong>Punkt szczepień</strong><small>SYMULATOR EDUKACYJNY</small></span></a>
      <div className="game-top-actions">
        <button className="resource-icon-button" type="button" aria-label="Otwórz bazę wiedzy" title="Baza wiedzy" onClick={() => setResourcePanel("knowledge")}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 5.5v16M8 7h8M8 11h8"/></svg></button>
        <button className="resource-icon-button" type="button" aria-label="Otwórz materiały źródłowe" title="Materiały źródłowe" onClick={() => setResourcePanel("sources")}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/></svg></button>
        <span className="game-score">★ {score} pkt</span><button className="game-reset" onClick={reset}>Nowa wizyta ↻</button></div>
    </header>
    {phase !== "welcome" && <div className="game-progress" role="progressbar" aria-label="Postęp wizyty" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}><div style={{ width: progress + "%" }} /></div>}
    {phase === "welcome" && <TrainingHome
      patients={patients}
      selectedPatientId={selectedPatientId}
      learningProgress={learningProgress}
      onSelectPatient={(patientId) => {
        const nextPatient = patients.find((item) => item.id === patientId) ?? patients[0];
        setSelectedPatientId(nextPatient.id);
        selectPatient(nextPatient);
      }}
      onStart={() => setPhase("conversation")}
    />}
    {phase !== "welcome" && <><section className="game-patient-strip">
      <div className="game-avatar">{patient.name.split(" ").map((part) => part[0]).join("")}</div>
      <div><strong>{patient.name}, {patient.age} lata</strong><span>{patient.requestedVaccine}</span></div>
      <span className="visit-live">WIZYTA W TOKU</span>
    </section>
    <section className="game-card">
      {phase === "conversation" && <>
        {ownVaccineEvent && <div className="own-vaccine-dialogue"><strong>Pacjent dodaje · kwestia organizacyjna, nie wynik kwalifikacji</strong><p>„Mam własną szczepionkę. Kupiłem/am ją wcześniej i przyniosłem/am ze sobą, ale nie wiem, czy podczas transportu była w odpowiedniej temperaturze”.</p></div>}
{activeAlgorithm ? <QualificationInterview
          key={`${activeAlgorithm.id}-${patient.id}`}
          algorithm={activeAlgorithm}
          patient={patient}
          onRecordVaccination={(record) => {
            const currentFacts = patientFactsOverrides[patient.id] ?? patient.facts ?? createScenarioPatientFacts({ age: patient.age });
            const updatedFacts = addPatientReportedVaccination(currentFacts, record);
            const updatedPatient = { ...patient, facts: updatedFacts };
            setPatientFactsOverrides((current) => ({
              ...current,
              [patient.id]: updatedFacts,
            }));
            // Zapis faktu od razu aktualizuje odpowiedzi silnika. Deklaracja pacjenta
            // uzupełnia znany produkt, ale nie potwierdza kompletności dokumentacji.
            setAlgorithmAnswers((current) => ({
              ...current,
              ...getKnownPatientAnswers(updatedPatient),
            }));
          }}
          onUpdatePatientFacts={(updatedFacts) => {
            const withoutStaleAnswers = { ...updatedFacts, interviewAnswers: [] };
            const mappedAnswers = getKnownPatientAnswers({ ...patient, facts: withoutStaleAnswers });
            const cleanedFacts = removeSupersededInterviewAnswers(updatedFacts, mappedAnswers);
            const updatedPatient = { ...patient, facts: cleanedFacts };
            setPatientFactsOverrides((current) => ({ ...current, [patient.id]: cleanedFacts }));
            setAlgorithmAnswers(getKnownPatientAnswers(updatedPatient));
          }}
          onRecordPatientFact={(fact) => {
            const currentFacts = patientFactsOverrides[patient.id] ?? patient.facts ?? createScenarioPatientFacts({ age: patient.age });
            const updatedFacts = addPatientReportedFact(currentFacts, fact);

            // Nowe fakty strukturalne zastępują starsze odpowiedzi z rozmowy
            // tylko dla pytań, które mapper potrafi na ich podstawie uzupełnić.
            const patientWithoutInterviewOverrides = { ...patient, facts: { ...updatedFacts, interviewAnswers: [] } };
            const mappedAnswers = getKnownPatientAnswers(patientWithoutInterviewOverrides);
            const cleanedFacts = removeSupersededInterviewAnswers(updatedFacts, mappedAnswers);
            const updatedPatient = { ...patient, facts: cleanedFacts };
            setPatientFactsOverrides((current) => ({ ...current, [patient.id]: cleanedFacts }));
            setAlgorithmAnswers(getKnownPatientAnswers(updatedPatient));
          }}
          answers={algorithmAnswers}
          onAnswer={(questionId, answer, clearIds) => {
            const currentFacts = patientFactsOverrides[patient.id] ?? patient.facts ?? createScenarioPatientFacts({ age: patient.age });
            const response = getInterviewResponseText(answer, patient.patientResponses?.[questionId]);
            const retainedInterviewAnswers = (currentFacts.interviewAnswers ?? [])
              .filter((fact) => fact.questionId !== questionId && !clearIds.includes(fact.questionId));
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
          }}
          evaluation={algorithmEvaluation!}
          allAnswered={algorithmAllAnswered}
          onContinue={() => setPhase("decision")}
        /> : <VisitConversationStage
          patient={patient}
          asked={asked}
          conversationIndex={conversationIndex}
          onGoBack={visit.goBackToPreviousQuestion}
          onContinue={visit.continueConversation}
          onFinish={visit.finishConversation}
          onTakeDecision={() => setPhase("decision")}
        />}
      </>}
      {phase === "decision" && <VisitDecisionStage
        patient={patient}
        algorithmEvaluation={algorithmEvaluation}
        activeAlgorithm={activeAlgorithm}
        algorithmAnswers={algorithmAnswers}
        ownVaccineEvent={ownVaccineEvent}
        onBackToInterview={() => setPhase("conversation")}
        onDecide={decide}
      />}
      {phase === "outcome" && <VisitOutcomeStage
        patient={patient}
        choice={choice}
        correctChoice={correctChoice}
        score={score}
        feedback={feedback}
        mistakes={mistakes}
        onReset={reset}
      />}
    </section></>}
    <ResourcePanel panel={resourcePanel} activeAlgorithm={activeAlgorithm} onClose={() => setResourcePanel(null)} />

    <footer className="game-disclaimer">Vaccination Quest to symulator edukacyjny, nie system kwalifikacji ani instrukcja kliniczna. Nie zastępuje aktualnej ChPL, szkolenia ani procedur placówki.</footer>
  </main>;
}