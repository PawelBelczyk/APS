import { useState } from "react";
import { patients } from "./data/patients";
import QualificationInterview from "./components/QualificationInterview";
import TrainingHome from "./components/TrainingHome";
import { VisitDecisionStage, VisitOutcomeStage } from "./components/visit/VisitStages";
import { VisitConversationStage } from "./components/visit/VisitConversationStage";
import { ResourcePanel } from "./components/ResourcePanel";
import type { PatientFacts } from "./data/cases/patientFacts";
import { usePatientProfileActions } from "./features/patient-profile/usePatientProfileActions";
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
    algorithmAllAnswered, algorithmEvaluation, phase, setPhase, conversationIndex,
    choice, feedback, score, mistakes, ownVaccineEvent, progress, correctChoice, learningProgress,
    decide, reset,
    selectPatient, recordAnswer,
  } = visit;
  const profileActions = usePatientProfileActions({
    patient,
    patientFactsOverrides,
    setPatientFactsOverrides,
    setAlgorithmAnswers,
    recordAnswer,
  });

  return <main id="main-content" className="game-shell">
    <a className="skip-to-content" href="#main-content">Przejdź do głównej treści</a>
    <header className="game-topbar" aria-label="Nagłówek Akademii APS">
      <a className="game-brand" href="#" onClick={(event) => event.preventDefault()}><span className="game-brand-mark">+</span><span><strong>Akademia APS</strong><small>EDUKACJA I SYMULACJE SZCZEPIEŃ</small></span></a>
      <div className="game-top-actions">
        <button className="resource-icon-button" type="button" aria-label="Otwórz bazę wiedzy" title="Baza wiedzy" onClick={() => setResourcePanel("knowledge")}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 5.5v16M8 7h8M8 11h8"/></svg></button>
        <button className="resource-icon-button" type="button" aria-label="Otwórz materiały źródłowe" title="Materiały źródłowe" onClick={() => setResourcePanel("sources")}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/></svg></button>
        <button className="game-reset" onClick={reset}>Zakończ trening</button></div>
    </header>
    <aside className="training-safety-notice" role="note" aria-label="Ważna informacja o bezpieczeństwie">
      <strong>Wyłącznie trening na fikcyjnych przypadkach.</strong> Nie wpisuj danych rzeczywistych pacjentów. Wyniki i algorytmy mają charakter edukacyjny — nie służą do kwalifikacji ani podejmowania decyzji klinicznych.
    </aside>
    {phase !== "welcome" && <nav className="visit-stage-nav" aria-label="Etapy symulacji">
      {(["conversation", "decision", "outcome"] as const).map((stage, index) => {
        const labels = ["Wywiad", "Decyzja", "Omówienie"];
        const currentIndex = phase === "conversation" ? 0 : phase === "decision" ? 1 : 2;
        const status = index < currentIndex ? "done" : index === currentIndex ? "current" : "upcoming";
        return <div className={`visit-stage visit-stage-${status}`} key={stage} aria-current={status === "current" ? "step" : undefined}>
          <span>{index < currentIndex ? "✓" : index + 1}</span>
          <strong>{labels[index]}</strong>
        </div>;
      })}
    </nav>}
    {phase === "welcome" && <TrainingHome
      patients={patients}
      selectedPatientId={selectedPatientId}
      learningProgress={learningProgress}
      onSelectPatient={(patientId) => {
        const nextPatient = patients.find((item) => item.id === patientId) ?? patients[0];
        setSelectedPatientId(nextPatient.id);
        selectPatient(nextPatient);
      }}
      onStart={(patientId) => {
        if (patientId) {
          const nextPatient = patients.find((item) => item.id === patientId) ?? patients[0];
          setSelectedPatientId(nextPatient.id);
          selectPatient(nextPatient);
        }
        setPhase("conversation");
      }}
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
          {...profileActions}
          answers={algorithmAnswers}
          evaluation={algorithmEvaluation!}
          allAnswered={algorithmAllAnswered}
          onContinue={() => setPhase("decision")}
        /> : <VisitConversationStage
          patient={patient}
          conversationIndex={conversationIndex}
          onGoBack={visit.goBackToPreviousQuestion}
          onContinue={visit.continueConversation}
          onFinish={visit.finishConversation}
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
        algorithmEvaluation={algorithmEvaluation}
        activeAlgorithm={activeAlgorithm}
        onReset={reset}
      />}
    </section></>}
    <ResourcePanel panel={resourcePanel} activeAlgorithm={activeAlgorithm} onClose={() => setResourcePanel(null)} />

    <footer className="game-disclaimer" aria-label="Informacja o przeznaczeniu aplikacji">Vaccination Quest to symulator edukacyjny, nie system kwalifikacji ani instrukcja kliniczna. Nie zastępuje aktualnej ChPL, szkolenia ani procedur placówki. <a href="/privacy.html">Prywatność i dane</a>.</footer>
  </main>;
}