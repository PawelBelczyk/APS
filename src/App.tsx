import { useMemo, useState } from "react";
import { patients } from "./data/patients";
import { getAlgorithmDecisionChoice, getCaseDecisionChoice } from "./data/caseDecision";
import { learningSections, furtherMaterials } from "./data/learningMaterials";
import { evaluateAlgorithm, getVisibleAlgorithmQuestions, qualificationAlgorithms, type ScreeningAnswer } from "./data/qualificationAlgorithms";
import QualificationInterview from "./components/QualificationInterview";
import { getKnownPatientAnswers } from "./data/cases/knownPatientAnswers";
import { createPatientReportedFact, createScenarioPatientFacts, type PatientConditionCode, type PatientFacts, type PatientVaccinationRecord, type VaccinationDate } from "./data/cases/patientFacts";

type Phase = "welcome" | "conversation" | "decision" | "outcome";
type Choice = "hold" | "consult" | "proceed" | "redirect";
const pharmacyVaccineCatalog = [
  "COVID-19", "Grypa", "Kleszczowe zapalenie mózgu (KZM)",
  "Błonica i tężec (szczepionka monowalentna lub dwuskładnikowa)",
  "Błonica, tężec i krztusiec (szczepionka skojarzona)", "HPV",
  "Pneumokoki", "Półpasiec", "Odra, świnka i różyczka (MMR)",
  "Poliomyelitis (polio)", "WZW A i/lub WZW B",
  "RSV", "Ospa wietrzna", "Dur brzuszny",
  "Błonica, tężec, krztusiec i polio (szczepionka skojarzona)",
  "Meningokoki typu B", "Meningokoki typu ACWY", "Żółta gorączka (żółta febra)"
];

const procedure = [
  ["Sprawdź komunikaty GIF i serię preparatu", "Upewnij się, że seria nie została wstrzymana ani wycofana."],
  ["Zweryfikuj łańcuch chłodniczy", "Sprawdź udokumentowane warunki przechowywania i ewentualne odchylenia."],
  ["Sprawdź preparat", "Potwierdź nazwę, dawkę, serię, termin ważności, opakowanie, wygląd i drogę podania."],
  ["Przygotuj stanowisko i wyposażenie ratunkowe", "Postępuj zgodnie z procedurą placówki."],
  ["Przeprowadź higienę rąk i przygotuj sprzęt", "Rękawiczki nie zastępują higieny rąk."],
  ["Potwierdź zgodę i wykonaj świadczenie", "Wyłącznie po pozytywnej kwalifikacji, zgodnie z ChPL i zakresem uprawnień."],
  ["Zapewnij obserwację", "Standardowo około 15 minut; czas zależy od preparatu, sytuacji i procedur."],
  ["Uzupełnij dokumentację", "W tym e-Kartę Szczepień zgodnie z aktualnymi wymaganiami."],
];




export default function App() {
  const [selectedPatientId, setSelectedPatientId] = useState(patients[0].id);
  const [patientFactsOverrides, setPatientFactsOverrides] = useState<Record<string, PatientFacts>>({});
  const basePatient = patients.find((item) => item.id === selectedPatientId) ?? patients[0];
  const patient = { ...basePatient, facts: patientFactsOverrides[basePatient.id] ?? basePatient.facts };
  const [algorithmAnswers, setAlgorithmAnswers] = useState<Record<string, ScreeningAnswer>>(() => getKnownPatientAnswers(patients[0]));
  const activeAlgorithm = patient.qualificationAlgorithmId
    ? qualificationAlgorithms.find((item) => item.id === patient.qualificationAlgorithmId) ?? null
    : null;
  const algorithmVisibleQuestions = activeAlgorithm
    ? getVisibleAlgorithmQuestions(activeAlgorithm, algorithmAnswers)
    : [];
  const algorithmAllAnswered = algorithmVisibleQuestions.length > 0
    && algorithmVisibleQuestions.every((item) => item.required === false || algorithmAnswers[item.id] !== undefined);
  const algorithmEvaluation = activeAlgorithm ? evaluateAlgorithm(activeAlgorithm, algorithmAnswers) : null;
  const [phase, setPhase] = useState<Phase>("welcome");
  const [resourcePanel, setResourcePanel] = useState<"knowledge" | "sources" | null>(null);
  const [asked, setAsked] = useState<string[]>([]);
  const [conversationIndex, setConversationIndex] = useState(0);
  const [choice, setChoice] = useState<Choice | null>(null);
  const [feedback, setFeedback] = useState("");
  const [score, setScore] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [decisionPointAwarded, setDecisionPointAwarded] = useState(false);
  const [decisionMistakeRecorded, setDecisionMistakeRecorded] = useState(false);
  const [ownVaccineEvent, setOwnVaccineEvent] = useState(() => Math.random() < 0.3);

  const correctChoice: Choice = algorithmEvaluation
    ? getAlgorithmDecisionChoice(algorithmEvaluation.outcome)
    : getCaseDecisionChoice(patient.expectedOutcome);
  const conversationProgress = activeAlgorithm ? algorithmVisibleQuestions.filter((item) => algorithmAnswers[item.id] !== undefined).length / Math.max(algorithmVisibleQuestions.length, 1) : asked.length / patient.interviewQuestions.length;
  const progress = useMemo(() => Math.round(conversationProgress * 75 + (phase === "decision" || phase === "outcome" ? 25 : 0)), [conversationProgress, phase]);

  function ask(id: string) {
    setAsked((current) => current.includes(id) ? current : [...current, id]);
  }

  function continueConversation() {
    const currentQuestion = patient.interviewQuestions[conversationIndex];
    if (!currentQuestion) return;
    ask(currentQuestion.id);
    setConversationIndex((index) => Math.min(index + 1, patient.interviewQuestions.length - 1));
  }

  function goBackToPreviousQuestion() {
    setConversationIndex((index) => Math.max(index - 1, 0));
  }

  function finishConversation() {
    const currentQuestion = patient.interviewQuestions[conversationIndex];
    if (currentQuestion) ask(currentQuestion.id);
    setPhase("decision");
  }
  function decide(value: Choice) {
    setChoice(value);
    const correct = value === correctChoice;
    if (correct) {
      if (!decisionPointAwarded) { setScore((n) => n + 10); setDecisionPointAwarded(true); }
      setFeedback(
        value === "consult"
          ? "Prawidłowo. W tym przypadku potrzebna jest indywidualna konsultacja i weryfikacja dokumentacji przed podjęciem decyzji."
          : value === "redirect"
            ? "Prawidłowo. Najpierw trzeba potwierdzić właściwy zakres świadczenia i skierować pacjenta do odpowiedniego miejsca."
            : value === "proceed"
              ? "Prawidłowo — scenariusz pozwala kontynuować pełną kwalifikację, ale nie oznacza automatycznej zgody na podanie. Sprawdź preparat, ChPL i uprawnienia."
              : algorithmEvaluation?.outcome === "defer_and_reassess"
                ? "Prawidłowo. Odrocz dalsze postępowanie i ponownie oceń pacjenta po ustąpieniu przyczyny lub upływie wymaganego odstępu."
                : "Prawidłowo. Wstrzymaj dalsze czynności do czasu uzupełnienia danych i weryfikacji wskazania, historii szczepień oraz dokumentacji."
      );
      if (ownVaccineEvent) {
        setFeedback((current) => current + " Dodatkowo: nie używaj automatycznie preparatu przyniesionego przez pacjenta. Niezależnie od decyzji klinicznej oceń procedurę apteki i możliwość wiarygodnego potwierdzenia warunków transportu/przechowywania zgodnie z ChPL; w razie wątpliwości nie używaj tego preparatu.");
      }
    } else {
      if (!decisionMistakeRecorded) { setMistakes((n) => n + 1); setDecisionMistakeRecorded(true); }
      setFeedback(
        value === "proceed"
          ? "Nie przechodź do podania. W tym przypadku istnieje nierozstrzygnięty problem kliniczny lub formalny."
          : "To ostrożna decyzja, ale nie jest najlepiej dopasowana do tego przypadku. Przeanalizuj wskazówki i uzasadnienie."
      );
    }
    setPhase("outcome");
  }

  function reset() {
    setPhase("welcome"); setAsked([]); setConversationIndex(0); setChoice(null);
    setFeedback(""); setScore(0); setMistakes(0); setDecisionPointAwarded(false); setDecisionMistakeRecorded(false);
    setOwnVaccineEvent(Math.random() < 0.3);
    setAlgorithmAnswers(getKnownPatientAnswers(patient));
  }

  return <main className="game-shell">
    <header className="game-topbar">
      <a className="game-brand" href="#" onClick={(event) => event.preventDefault()}><span className="game-brand-mark">+</span><span><strong>Punkt szczepień</strong><small>SYMULATOR EDUKACYJNY</small></span></a>
      <div className="game-top-actions">
        <button className="resource-icon-button" type="button" aria-label="Otwórz bazę wiedzy" title="Baza wiedzy" onClick={() => setResourcePanel("knowledge")}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 5.5v16M8 7h8M8 11h8"/></svg></button>
        <button className="resource-icon-button" type="button" aria-label="Otwórz materiały źródłowe" title="Materiały źródłowe" onClick={() => setResourcePanel("sources")}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/></svg></button>
        <span className="game-score">★ {score} pkt</span><button className="game-reset" onClick={reset}>Nowa wizyta ↻</button></div>
    </header>
    {phase !== "welcome" && <div className="game-progress"><div style={{ width: progress + "%" }} /></div>}
    {phase === "welcome" && <section className="game-card welcome-card">
      <div className="welcome-hero-copy"><span className="game-eyebrow">SYMULACJA PRACY W PUNKCIE SZCZEPIEŃ</span><h1>Bezpieczna decyzja zaczyna się od dobrej rozmowy.</h1>
      <p>Przećwicz wywiad z pacjentem, oceń dostępne informacje i wybierz właściwy kolejny krok. Nie każda wizyta musi zakończyć się szczepieniem.</p></div>
      <div className="scenario-select-card"><label className="scenario-picker"><span>WYBIERZ PACJENTA DO SYMULACJI</span><select value={selectedPatientId} onChange={(event) => { const nextPatient = patients.find((item) => item.id === event.target.value) ?? patients[0]; setSelectedPatientId(nextPatient.id); setAlgorithmAnswers(getKnownPatientAnswers({ ...nextPatient, facts: patientFactsOverrides[nextPatient.id] ?? nextPatient.facts })); }}>{patients.map((item, index) => <option key={item.id} value={item.id}>{index + 1}. {item.name} · {item.age} lat · {item.requestedVaccine}</option>)}</select><small>{patients.length} przypadków szkoleniowych · wybierz dowolny, aby rozpocząć</small></label><div className="scenario-meta"><span>01 <b>Rozmowa</b></span><span>02 <b>Ocena</b></span><span>03 <b>Decyzja</b></span></div></div>
      <details className="vaccine-catalog">
        <summary>Zakres szczepień w aptece — {pharmacyVaccineCatalog.length} kategorii</summary>
        <p>Wykaz kategorii szczepień ochronnych wykonywanych w aptekach i mogących być finansowanych ze środków publicznych u osób pełnoletnich. Konkretna dostępność, finansowanie, wskazania i schemat zależą od aktualnych przepisów, preparatu oraz sytuacji pacjenta.</p>
        <ol>{pharmacyVaccineCatalog.map((vaccine) => <li key={vaccine}>{vaccine}</li>)}</ol>
        <a href="https://pacjent.gov.pl/aktualnosc/zaszczep-sie-w-aptece" target="_blank" rel="noreferrer">Pacjent.gov.pl — aktualny wykaz szczepień w aptekach ↗</a>
      </details>
      <div className="welcome-scene"><div className="scene-person"><span>🧑🏻</span><small>Pacjent</small></div><div className="scene-counter">PUNKT SZCZEPIEŃ</div><div className="scene-person pharmacist-person"><span>👩🏻‍⚕️</span><small>Farmaceuta</small></div></div>
      <details className="pre-visit-note"><summary>O czym pamiętać przed rozpoczęciem?</summary><p>Potwierdź tożsamość i wiek pacjenta, przekaż właściwy kwestionariusz oraz informację o przetwarzaniu danych. Zgodę na samo szczepienie uzyskuje się osobno — po ocenie wskazań i przeciwwskazań.</p><a href="https://www.pacjent.gov.pl/artykul/ochrona-danych-pacjenta" target="_blank" rel="noreferrer">Informacje o ochronie danych pacjenta ↗</a></details>
      {ownVaccineEvent && <div className="own-vaccine-event"><strong>Dodatkowa sytuacja — niezależna od kwalifikacji klinicznej:</strong> Pacjent mówi: „Mam już kupioną szczepionkę. Przyniosłem ją ze sobą — czy mogą mnie Państwo nią zaszczepić?”</div>}
      <button className="game-primary" onClick={() => setPhase("conversation")}>Rozpocznij wizytę <span>→</span></button>
    </section>}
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
            const date: VaccinationDate = {
              value: record.date || null,
              precision: record.date ? record.precision : "unknown",
              description: record.date
                ? record.precision === "exact" ? "Data podana podczas rozmowy." : "Przybliżona data podana podczas rozmowy."
                : "Pacjent nie pamięta daty podania.",
            };
            const vaccination: PatientVaccinationRecord = {
              productId: record.productId,
              productName: record.productName,
              vaccine: "pneumococci",
              date,
              status: "patient_reported",
              source: { kind: "patient_statement", description: "Informacja przekazana przez pacjenta podczas symulowanej rozmowy." },
            };
            const updatedFacts: PatientFacts = {
              ...currentFacts,
              vaccinationHistory: {
                completeness: currentFacts.vaccinationHistory.completeness === "unknown"
                  ? "partial" : currentFacts.vaccinationHistory.completeness,
                records: [...currentFacts.vaccinationHistory.records, vaccination],
              },
            };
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
            const cleanedFacts = {
              ...updatedFacts,
              interviewAnswers: (updatedFacts.interviewAnswers ?? []).filter((item) => !(item.questionId in mappedAnswers)),
            };
            const updatedPatient = { ...patient, facts: cleanedFacts };
            setPatientFactsOverrides((current) => ({ ...current, [patient.id]: cleanedFacts }));
            setAlgorithmAnswers(getKnownPatientAnswers(updatedPatient));
          }}
          onRecordPatientFact={(fact) => {
            const currentFacts = patientFactsOverrides[patient.id] ?? patient.facts ?? createScenarioPatientFacts({ age: patient.age });
            let updatedFacts: PatientFacts = currentFacts;
            const sourceDescription = "Informacja przekazana przez pacjenta podczas rozmowy w symulacji.";
            if (fact.kind === "condition") {
              updatedFacts = {
                ...currentFacts,
                conditions: [
                  ...currentFacts.conditions.filter((item) => item.value !== fact.code),
                  createPatientReportedFact(fact.code as PatientConditionCode, sourceDescription),
                ],
              };
            } else if (fact.kind === "allergy") {
              updatedFacts = {
                ...currentFacts,
                allergies: [
                  ...currentFacts.allergies.filter((item) => item.value.allergen.toLowerCase() !== fact.allergen.toLowerCase()),
                  createPatientReportedFact({ allergen: fact.allergen, reaction: fact.reaction || undefined }, sourceDescription),
                ],
              };
            } else if (fact.kind === "medication") {
              updatedFacts = {
                ...currentFacts,
                medications: [
                  ...currentFacts.medications.filter((item) => item.value.name.toLowerCase() !== fact.name.toLowerCase()),
                  createPatientReportedFact({
                    name: fact.name,
                    activeIngredient: fact.activeIngredient || undefined,
                    purpose: fact.purpose || undefined,
                  }, sourceDescription),
                ],
              };
            } else if (fact.kind === "pregnancy") {
              updatedFacts = {
                ...currentFacts,
                pregnancyWeek: createPatientReportedFact(fact.week, sourceDescription),
              };
            } else if (fact.kind === "illness") {
              updatedFacts = {
                ...currentFacts,
                currentIllness: createPatientReportedFact(fact.description, sourceDescription),
              };
            }

            // Nowe fakty strukturalne zastępują starsze odpowiedzi z rozmowy
            // tylko dla pytań, które mapper potrafi na ich podstawie uzupełnić.
            const patientWithoutInterviewOverrides = { ...patient, facts: { ...updatedFacts, interviewAnswers: [] } };
            const mappedAnswers = getKnownPatientAnswers(patientWithoutInterviewOverrides);
            updatedFacts = {
              ...updatedFacts,
              interviewAnswers: (updatedFacts.interviewAnswers ?? []).filter((item) => !(item.questionId in mappedAnswers)),
            };
            const updatedPatient = { ...patient, facts: updatedFacts };
            setPatientFactsOverrides((current) => ({ ...current, [patient.id]: updatedFacts }));
            setAlgorithmAnswers(getKnownPatientAnswers(updatedPatient));
          }}
          answers={algorithmAnswers}
          onAnswer={(questionId, answer, clearIds) => {
            const currentFacts = patientFactsOverrides[patient.id] ?? patient.facts ?? createScenarioPatientFacts({ age: patient.age });
            const response = patient.patientResponses?.[questionId]?.response
              ?? "Informacja została zapisana podczas rozmowy; szczegóły wymagają doprecyzowania.";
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
            setPatientFactsOverrides((current) => ({
              ...current,
              [patient.id]: updatedFacts,
            }));
            setAlgorithmAnswers((current) => {
              const next = { ...current };
              clearIds.forEach((id) => delete next[id]);
              next[questionId] = answer;
              return next;
            });
          }}
          evaluation={algorithmEvaluation!}
          allAnswered={algorithmAllAnswered}
          onContinue={() => setPhase("decision")}
        /> : <>
        <div className="game-section-head"><span className="game-eyebrow">KWESTIONARIUSZ I WYWIAD</span><h2>Przeprowadź wywiad zdrowotny</h2><p>Przejdź przez wszystkie obszary. Odpowiedzi pacjenta odsłaniają informacje istotne dla dalszej oceny.</p><div className="questionnaire-banner"><span>FORMULARZ DLA TEGO SZCZEPIENIA</span><strong>{patient.questionnaireTitle}</strong><small>Wersja edukacyjna — odpowiedzi pacjenta są częścią symulowanego przypadku.</small></div></div>
        <div className="patient-dialogue"><span className="dialogue-avatar">🧑🏻</span><div><small>{patient.name} · PACJENT</small><p>„{patient.publicIntroduction}”</p></div></div>
        <div className="questionnaire-progress"><span>POSTĘP KWESTIONARIUSZA</span><strong>{asked.length}/{patient.interviewQuestions.length}</strong><div><i style={{width: (asked.length / patient.interviewQuestions.length * 100) + "%"}}/></div></div>
        <div className="pharmacy-conversation" aria-live="polite">
          <div className="conversation-counter"><span>ROZMOWA Z PACJENTEM</span><strong>{Math.min(conversationIndex + 1, patient.interviewQuestions.length)} / {patient.interviewQuestions.length}</strong></div>
          <div className="conversation-track"><i style={{width: ((asked.length / patient.interviewQuestions.length) * 100) + "%"}} /></div>
          <div className="pharmacist-prompt"><span>FARMACEUTA</span><p>{patient.interviewQuestions[conversationIndex]?.question ?? "Czy mogę zadać jeszcze kilka pytań dotyczących Pani/Pana zdrowia?"}</p></div>
          <div className="patient-dialogue patient-reply"><span className="dialogue-avatar">🧑🏻</span><div><small>{patient.name} · PACJENT</small><p>„{patient.interviewQuestions[conversationIndex]?.answer ?? patient.publicIntroduction}”</p></div></div>
          {patient.interviewQuestions[conversationIndex] && <div className="answer-relevance"><strong>Notatka dla farmaceuty</strong>{patient.interviewQuestions[conversationIndex].relevance}</div>}
          <div className="conversation-controls">
            <button className="algorithm-back" disabled={conversationIndex === 0} onClick={goBackToPreviousQuestion}>← Wróć</button>
            {conversationIndex < patient.interviewQuestions.length - 1
              ? <button className="game-primary" onClick={continueConversation}>Zadaj kolejne pytanie →</button>
              : <button className="game-primary" onClick={finishConversation}>Zakończ wywiad →</button>}
          </div>
          <p className="conversation-hint">Nie wypełniasz formularza — prowadzisz rozmowę. Zadawaj pytania, słuchaj odpowiedzi i dopytuj, gdy coś jest niejasne.</p>
        </div>
        <div className="game-card-footer"><span>{asked.length} z {patient.interviewQuestions.length} informacji zebranych</span><button className="game-primary" disabled={asked.length !== patient.interviewQuestions.length} onClick={() => setPhase("decision")}>Podejmij decyzję →</button></div>

        </>}
      </>}
      {phase === "decision" && <>
        <div className="game-section-head"><span className="game-eyebrow">TWOJA DECYZJA</span><h2>Jaki będzie następny krok?</h2><p>Masz już odpowiedzi pacjenta. Wybierz postępowanie i zobacz konsekwencje.</p></div>
        <div className="decision-context decision-overview"><div className="decision-overview-heading"><span className="summary-icon">i</span><div><strong>Podsumowanie przed decyzją</strong><small>{patient.name} · {patient.requestedVaccine}</small></div></div><p>{patient.explanation}</p>{algorithmEvaluation && activeAlgorithm && <div className="algorithm-decision-summary"><span className="summary-kicker">WSTĘPNA OCENA ALGORYTMU</span><strong>{algorithmEvaluation.outcome === "proceed_to_full_assessment" ? "Można przejść do pełnej oceny" : algorithmEvaluation.outcome === "defer_and_reassess" ? "Odroczyć i ponownie ocenić" : algorithmEvaluation.outcome === "medical_review" ? "Wymagana konsultacja medyczna" : algorithmEvaluation.outcome === "do_not_vaccinate" ? "Nie podawać — wyjaśnić przeciwwskazanie" : "Wymagana dodatkowa weryfikacja"}</strong><p>{algorithmEvaluation.explanation}</p><details><summary>Co jeszcze trzeba zweryfikować?</summary><ul>{activeAlgorithm.alwaysVerify.map((item) => <li key={item}>{item}</li>)}</ul></details></div>}{ownVaccineEvent && <p><strong>Osobna kwestia organizacyjna — własna szczepionka:</strong> ta sytuacja nie zmienia oceny klinicznej pacjenta. Nie używaj preparatu bez sprawdzenia procedury apteki i wiarygodnej oceny warunków transportu oraz przechowywania zgodnie z ChPL. Jeśli nie można ich potwierdzić, nie używaj przyniesionego preparatu; kliniczna kwalifikacja pacjenta pozostaje odrębną decyzją.</p>}</div>
        <button type="button" className="algorithm-back" onClick={() => setPhase("conversation")}>← Wróć do wywiadu i popraw odpowiedzi</button>
        <div className="game-decision-list">
          <button onClick={() => decide("hold")}><span className="decision-icon">Ⅱ</span><span><strong>Wstrzymuję dalsze czynności</strong><small>Odraczam szczepienie lub uzupełniam brakujące informacje.</small></span><b>→</b></button>
          <button onClick={() => decide("consult")}><span className="decision-icon">＋</span><span><strong>Kieruję na konsultację</strong><small>Gdy wymaga tego ryzyko kliniczne lub niejasna dokumentacja.</small></span><b>→</b></button>
          <button onClick={() => decide("redirect")}><span className="decision-icon">↗</span><span><strong>Kieruję do właściwego punktu</strong><small>Gdy świadczenie wykracza poza zakres tego punktu.</small></span><b>→</b></button>
          <button className="risky-choice" onClick={() => decide("proceed")}><span className="decision-icon">!</span><span><strong>Kontynuuję kwalifikację do szczepienia</strong><small>Nie oznacza automatycznej zgody na podanie.</small></span><b>→</b></button>
        </div>
      </>}
      {phase === "outcome" && <>
        <div className="game-section-head outcome-heading"><span className="game-eyebrow">PODSUMOWANIE WIZYTY</span><h2>{choice === correctChoice ? "Dobrze poprowadzona decyzja." : "Przyjrzyjmy się tej decyzji."}</h2><p>{patient.name} · {patient.requestedVaccine}</p></div>
        <div className="visit-summary-strip"><div><small>SCENARIUSZ</small><strong>{patient.name}</strong></div><div><small>WYNIK ĆWICZENIA</small><strong>{choice === correctChoice ? "Prawidłowy" : "Do przeanalizowania"}</strong></div><div><small>PUNKTY</small><strong>{score}</strong></div></div>
        <div className={choice === correctChoice ? "decision-feedback success" : "decision-feedback caution"}><strong>{choice === correctChoice ? "✓ Prawidłowy wybór w tym scenariuszu" : "Warto przeanalizować ten wybór"}</strong><p>{feedback}</p></div>
        <div className="learning-box"><strong>Najważniejsze wnioski</strong><p className="learning-intro">Co warto zapamiętać z tej sytuacji:</p>{patient.learningPoints.map((point, index) => <div className="learning-takeaway" key={point}><span>{String(index+1).padStart(2,"0")}</span><p>{point}</p></div>)}</div>
        <details className="procedure-summary">
          <summary>Lista kontrolna po pozytywnej kwalifikacji</summary>
          <ol>{procedure.map(([title, description]) => <li key={title}><strong>{title}</strong><span>{description}</span></li>)}</ol>
          <p>To przypomnienie edukacyjne — stosuj aktualną ChPL i procedurę placówki.</p>
        </details>
        <div className="game-card-footer"><span>Wynik: {score} pkt · Błędne decyzje: {mistakes}</span><button className="game-primary" onClick={reset}>Rozpocznij ponownie ↻</button></div>
      </>}
    </section></>}
    {resourcePanel && <div className="resource-overlay" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setResourcePanel(null); }}>
      <section className="resource-dialog" role="dialog" aria-modal="true" aria-labelledby="resource-dialog-title">
        <header className="resource-dialog-header">
          <div><span className="game-eyebrow">{resourcePanel === "knowledge" ? "MATERIAŁY EDUKACYJNE" : "DOKUMENTACJA I ODNIESIENIA"}</span><h2 id="resource-dialog-title">{resourcePanel === "knowledge" ? "Baza wiedzy" : "Materiały źródłowe"}</h2></div>
          <button className="resource-close" type="button" aria-label="Zamknij panel" onClick={() => setResourcePanel(null)}>×</button>
        </header>
        {resourcePanel === "knowledge" ? <>
          <div className="learning-library-heading"><h3>Procedury i sytuacje w punkcie szczepień</h3><p>Materiały szkoleniowe opracowane na podstawie publicznie dostępnych dokumentów. Wybierz moduł, aby przejrzeć najważniejsze zagadnienia.</p></div>
          <div className="learning-library-list">
            {learningSections.map((section) => <details className="learning-module" key={section.id}>
              <summary><span>{section.title}</span><b>＋</b></summary>
              <div className="learning-module-body"><p>{section.intro}</p><ul>{section.points.map((point) => <li key={point}>{point}</li>)}</ul><a href={section.sourceUrl} target="_blank" rel="noreferrer">{section.sourceLabel} ↗</a></div>
            </details>)}
          </div>
        </> : <>
          <p className="resource-intro">Źródła i dokumenty pomocnicze wykorzystywane przy opracowaniu materiałów oraz organizacji szczepień. Aktualność wymaga każdorazowej weryfikacji.</p>
          <div className="resource-link-list">
            <a href="https://mgr.farm/zaszczep-swiadomosc/do-pobrania/" target="_blank" rel="noreferrer"><strong>mgr.farm — formularze i materiały do pobrania</strong><span>Kwestionariusze, zgody i materiały edukacyjne</span></a>
            <a href="https://www.gov.pl/web/gis/wytyczne-i-zalecenia-gis-i-gif-dla-punktow-szczepien" target="_blank" rel="noreferrer"><strong>GIS/GIF — wytyczne dla punktów szczepień</strong></a>
            <a href="https://www.gov.pl/web/gis/szczepienia-zalecane-w-aptekach-bezpieczna-i-wygodna-forma-profilaktyki" target="_blank" rel="noreferrer"><strong>GIS — szczepienia zalecane w aptekach</strong></a>
            <a href="https://www.gov.pl/web/zdrowie/realizacja-swiadczen-w-aptekach-i-poz" target="_blank" rel="noreferrer"><strong>Ministerstwo Zdrowia — świadczenia w aptekach</strong></a>
            <a href="https://www.nfz.gov.pl/aktualnosci/aktualnosci-centrali/szczepienia-w-aptece-2026-pelna-lista-szczepien-dla-doroslych-finansowanych-przez-nfz,8892.html" target="_blank" rel="noreferrer"><strong>NFZ — wykaz szczepień w aptekach (2026)</strong></a>
            {furtherMaterials.map((material) => <a key={material.title} href={material.url} target="_blank" rel="noreferrer"><strong>{material.title}</strong></a>)}
          </div>
          <p className="resource-disclaimer">Zakres czynności zależy od aktualnych przepisów, Charakterystyki Produktu Leczniczego (ChPL), kompetencji zawodowych i procedur placówki. Materiały APS mają charakter edukacyjny.</p>
        </>}
      </section>
    </div>}
    <style>{`
.pharmacy-conversation{display:grid;gap:14px}
.conversation-counter{display:flex;justify-content:space-between;align-items:center;color:#9a8b7b;font-size:9px;font-weight:800;letter-spacing:.9px}
.conversation-counter strong{color:#c85c0c;font:800 12px Manrope}
.conversation-track{height:5px;border-radius:8px;background:#f1e9e0;overflow:hidden}
.conversation-track i{display:block;height:100%;border-radius:8px;background:#e8751a;transition:width .2s}
.pharmacist-prompt{margin-left:34px;padding:14px 16px;border:1px solid #dfe8e2;border-radius:13px 13px 13px 4px;background:#f5f8f6}
.pharmacist-prompt>span{font-size:8px;letter-spacing:1px;font-weight:800;color:#55715e}
.pharmacist-prompt p{margin:6px 0 0;font-size:13px;line-height:1.6;color:#35443a;font-weight:650}
.patient-reply{margin:0;background:#fff8f1;border-radius:13px 13px 4px 13px}
.patient-reply p{font-size:13px}
.conversation-controls{display:flex;justify-content:space-between;align-items:center;gap:12px;padding-top:4px}
.conversation-hint{margin:0;color:#9a9187;font-size:10px;line-height:1.5}
@media(max-width:600px){.pharmacist-prompt{margin-left:12px}.conversation-controls{align-items:stretch}.conversation-controls button{flex:1}}
    `}</style>
    <footer className="game-disclaimer">Vaccination Quest to symulator edukacyjny, nie system kwalifikacji ani instrukcja kliniczna. Nie zastępuje aktualnej ChPL, szkolenia ani procedur placówki.</footer>
  </main>;
}