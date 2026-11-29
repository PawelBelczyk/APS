import { useMemo, useState } from "react";
import { patients } from "./data/patients";

type Stage = "interview" | "assessment" | "preparation" | "vaccination" | "observation";
type Decision = "more-info" | "consult" | "defer";

const stages: { id: Stage; label: string; short: string; number: string }[] = [
  { id: "interview", label: "Wywiad", short: "Wywiad", number: "01" },
  { id: "assessment", label: "Ocena informacji", short: "Ocena", number: "02" },
  { id: "preparation", label: "Przygotowanie", short: "Przygotowanie", number: "03" },
  { id: "vaccination", label: "Szczepienie", short: "Szczepienie", number: "04" },
  { id: "observation", label: "Obserwacja i dokumentacja", short: "Obserwacja", number: "05" },
];

const prepTasks = [
  "Potwierdź tożsamość pacjentki i zgodność dokumentacji",
  "Zweryfikuj konkretny preparat oraz aktualną ChPL",
  "Sprawdź serię, termin ważności i warunki przechowywania",
  "Przygotuj stanowisko i niezbędne wyposażenie",
  "Upewnij się, że dostępny jest zestaw przeciwwstrząsowy",
];

function Icon({ children }: { children: string }) {
  return <span className="icon" aria-hidden="true">{children}</span>;
}

export default function App() {
  const patient = patients[0];
  const [stage, setStage] = useState<Stage>("interview");
  const [revealed, setRevealed] = useState<string[]>([]);
  const [selectedQuestion, setSelectedQuestion] = useState<string | null>(null);
  const [decision, setDecision] = useState<Decision | null>(null);
  const [checkedTasks, setCheckedTasks] = useState<string[]>([]);
  const [note, setNote] = useState("");
  const [saved, setSaved] = useState(false);

  const activeStageIndex = stages.findIndex((item) => item.id === stage);
  const selected = patient.interviewQuestions.find((item) => item.id === selectedQuestion);
  const interviewComplete = revealed.length === patient.interviewQuestions.length;
  const prepComplete = checkedTasks.length === prepTasks.length;
  const completion = useMemo(
    () => Math.round(((activeStageIndex + (stage === "interview" ? revealed.length / patient.interviewQuestions.length : stage === "preparation" ? checkedTasks.length / prepTasks.length : 0)) / stages.length) * 100),
    [activeStageIndex, stage, revealed.length, checkedTasks.length, patient.interviewQuestions.length],
  );

  function reveal(id: string) {
    setSelectedQuestion(id);
    setRevealed((current) => current.includes(id) ? current : [...current, id]);
  }

  function goToStage(next: Stage) {
    const nextIndex = stages.findIndex((item) => item.id === next);
    if (nextIndex > 0 && !interviewComplete) return;
    if (nextIndex > 1 && !decision) return;
    if (nextIndex > 2 && !prepComplete) return;
    if (nextIndex > 3 && stage !== "vaccination" && stage !== "observation") return;
    setStage(next);
  }

  function toggleTask(task: string) {
    setCheckedTasks((current) => current.includes(task) ? current.filter((item) => item !== task) : [...current, task]);
  }

  function resetCase() {
    setStage("interview");
    setRevealed([]);
    setSelectedQuestion(null);
    setDecision(null);
    setCheckedTasks([]);
    setNote("");
    setSaved(false);
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">+</div>
          <div><strong>DOZ <span>edu</span></strong><small>VACCINATION QUEST</small></div>
        </div>
        <div className="workspace-label">ŚRODOWISKO SZKOLENIOWE</div>
        <nav className="side-nav" aria-label="Nawigacja główna">
          <button className="nav-item active"><Icon>▦</Icon> Punkt szczepień</button>
          <button className="nav-item" onClick={resetCase}><Icon>♙</Icon> Baza pacjentów <span className="nav-count">1</span></button>
          <button className="nav-item" onClick={() => goToStage("observation")}><Icon>▤</Icon> Dokumentacja</button>
        </nav>
        <div className="sidebar-bottom">
          <div className="training-card">
            <div className="training-icon">✳</div>
            <strong>Tryb edukacyjny</strong>
            <p>Ćwicz rozmowę, analizę informacji i przebieg wizyty.</p>
            <span className="training-status"><i /> Dane demonstracyjne</span>
          </div>
          <div className="profile">
            <div className="avatar pharmacist">MF</div>
            <div><strong>Farmaceuta</strong><small>Panel szkoleniowy</small></div>
            <span className="profile-dots">•••</span>
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="breadcrumbs">Szkolenie <span>/</span> Punkt szczepień <span>/</span> <b>Wizyta #001</b></div>
          <div className="topbar-right"><span className="live-dot" /> TRYB DEMO <span className="top-divider" /> <span className="date-label">29 listopada 2026</span></div>
        </header>

        <div className="page-content">
          <section className="page-heading">
            <div>
              <div className="eyebrow">PUNKT SZCZEPIEŃ · STANOWISKO 01</div>
              <h1>Obsługa pacjenta</h1>
              <p>Przeprowadź wizytę krok po kroku i podejmuj decyzje na podstawie zebranych informacji.</p>
            </div>
            <button className="outline-button" onClick={resetCase}><Icon>↻</Icon> Nowa próba</button>
          </section>

          <section className="journey-card">
            <div className="journey-top">
              <div><span className="section-kicker">PRZEBIEG WIZYTY</span><strong>Postęp szkolenia</strong></div>
              <div className="progress-number">{completion}% <small>ukończono</small></div>
            </div>
            <div className="progress-track"><div className="progress-fill" style={{ width: `${completion}%` }} /></div>
            <div className="stage-list">
              {stages.map((item, index) => {
                const done = index < activeStageIndex;
                const current = item.id === stage;
                const locked = index > 0 && !interviewComplete || index > 1 && !decision || index > 2 && !prepComplete;
                return <button key={item.id} className={`stage-item ${current ? "current" : ""} ${done ? "done" : ""} ${locked ? "locked" : ""}`} onClick={() => goToStage(item.id)} disabled={locked}>
                  <span className="stage-number">{done ? "✓" : item.number}</span>
                  <span className="stage-label">{item.label}</span>
                </button>;
              })}
            </div>
          </section>

          <div className="content-grid">
            <section className="patient-column">
              <div className="panel patient-card">
                <div className="panel-heading"><div><span className="section-kicker">KARTA PACJENTA</span><h2>Dane wizyty</h2></div><span className="status-pill"><i /> W TRAKCIE</span></div>
                <div className="patient-identity">
                  <div className="avatar patient-avatar">AN</div>
                  <div><h3>{patient.name}</h3><p>{patient.age} lata <span>·</span> Pacjentka</p></div>
                </div>
                <div className="info-list">
                  <div><span>Cel wizyty</span><strong>{patient.requestedVaccine}</strong></div>
                  <div><span>Numer wizyty</span><strong>VQ-2026-001</strong></div>
                  <div><span>Data</span><strong>29.11.2026</strong></div>
                  <div><span>Osoba prowadząca</span><strong>Farmaceuta</strong></div>
                </div>
                <div className="patient-quote"><span>„</span><p>{patient.publicIntroduction}</p></div>
              </div>

              <div className="panel collected-card">
                <div className="panel-heading"><div><span className="section-kicker">ZEBRANE INFORMACJE</span><h2>Podsumowanie wywiadu</h2></div><span className="counter">{revealed.length}/{patient.interviewQuestions.length}</span></div>
                <div className="summary-list">
                  {patient.interviewQuestions.map((question) => <div className={`summary-row ${revealed.includes(question.id) ? "answered" : ""}`} key={question.id}>
                    <span className="summary-check">{revealed.includes(question.id) ? "✓" : "·"}</span><span>{question.question}</span>
                  </div>)}
                </div>
                <div className="mini-progress"><div style={{ width: `${revealed.length / patient.interviewQuestions.length * 100}%` }} /></div>
                <p className="muted-note">{interviewComplete ? "Wywiad wstępny zebrany. Przejdź do oceny informacji." : "Zadawaj pytania, aby uzupełnić kartę pacjentki."}</p>
              </div>
            </section>

            <section className="work-column">
              {stage === "interview" && <div className="panel work-panel">
                <div className="panel-heading"><div><span className="section-kicker">ETAP 01 · ROZMOWA</span><h2>Wywiad z pacjentką</h2><p className="panel-subtitle">Wybierz pytanie. Odpowiedź pojawi się w panelu poniżej.</p></div><span className="step-badge">01 / 05</span></div>
                <div className="question-list">
                  {patient.interviewQuestions.map((question, index) => <button key={question.id} className={`question-button ${selectedQuestion === question.id ? "selected" : ""} ${revealed.includes(question.id) ? "answered" : ""}`} onClick={() => reveal(question.id)}>
                    <span className="question-index">{revealed.includes(question.id) ? "✓" : `0${index + 1}`}</span><span className="question-copy"><strong>{question.question}</strong><small>{revealed.includes(question.id) ? "Odpowiedź zebrana" : "Kliknij, aby zadać pytanie"}</small></span><span className="question-arrow">{selectedQuestion === question.id ? "⌄" : "›"}</span>
                  </button>)}
                </div>
                <div className="answer-box">
                  <div className="answer-heading"><span className="answer-icon">“</span><div><strong>{selected ? "Odpowiedź pacjentki" : "Rozpocznij rozmowę"}</strong><small>{selected ? "Informacja z wywiadu" : "Wybierz jedno z pytań powyżej"}</small></div></div>
                  <p>{selected ? selected.answer : "Odpowiedzi pacjentki są ujawniane stopniowo. Zbierz wszystkie informacje, zanim przejdziesz do kolejnego etapu."}</p>
                  {selected && <div className="relevance-note"><strong>Dlaczego o to pytamy?</strong><p>{selected.relevance}</p></div>}
                </div>
                <div className="panel-footer"><span className="footer-hint"><Icon>ⓘ</Icon> Nie pomijaj pytań — kompletność wywiadu ma znaczenie.</span><button className="primary-button" disabled={!interviewComplete} onClick={() => setStage("assessment")}>Przejdź do oceny <span>→</span></button></div>
              </div>}

              {stage === "assessment" && <div className="panel work-panel">
                <div className="panel-heading"><div><span className="section-kicker">ETAP 02 · ANALIZA</span><h2>Ocena zebranych informacji</h2><p className="panel-subtitle">Wybierz najlepszy kolejny krok w tym scenariuszu.</p></div><span className="step-badge">02 / 05</span></div>
                <div className="notice-box"><span className="notice-icon">!</span><div><strong>Niepełne dane do rozstrzygnięcia</strong><p>Pacjentka nie pamięta nazw ani dat wcześniejszych preparatów. Nie ustalono też konkretnej szczepionki, której dotyczy wizyta.</p></div></div>
                <div className="decision-list">
                  <button className={`decision-option ${decision === "more-info" ? "chosen" : ""}`} onClick={() => setDecision("more-info")}><span className="decision-radio" /><span><strong>Uzupełnić informacje i zweryfikować preparat</strong><small>Dopytać o szczegóły, sprawdzić dokumentację oraz ChPL konkretnej szczepionki.</small></span><b>→</b></button>
                  <button className={`decision-option ${decision === "consult" ? "chosen" : ""}`} onClick={() => setDecision("consult")}><span className="decision-radio" /><span><strong>Skonsultować wątpliwości</strong><small>Uzyskać dodatkową ocenę, jeśli nie można samodzielnie wyjaśnić istotnych kwestii.</small></span><b>→</b></button>
                  <button className={`decision-option ${decision === "defer" ? "chosen" : ""}`} onClick={() => setDecision("defer")}><span className="decision-radio" /><span><strong>Wstrzymać dalsze czynności</strong><small>Nie przechodzić do wykonania szczepienia, dopóki brakujące informacje nie zostaną wyjaśnione.</small></span><b>→</b></button>
                </div>
                {decision && <div className={`feedback-box ${decision === "more-info" ? "positive" : ""}`}><strong>{decision === "more-info" ? "Dobry kierunek rozumowania" : "Bezpieczeństwo przede wszystkim"}</strong><p>{decision === "more-info" ? "W tym przypadku należy uzupełnić wywiad i zweryfikować konkretny produkt. Sam wywiad wstępny nie wystarcza do automatycznego rozstrzygnięcia." : "To ostrożna decyzja. Nie należy przechodzić do szczepienia bez wyjaśnienia wątpliwości i spełnienia wymagań dla konkretnego preparatu."}</p></div>}
                <div className="panel-footer"><span className="footer-hint"><Icon>ⓘ</Icon> To scenariusz edukacyjny, nie rzeczywista kwalifikacja.</span><button className="primary-button" disabled={!decision} onClick={() => setStage("preparation")}>Dalej <span>→</span></button></div>
              </div>}

              {stage === "preparation" && <div className="panel work-panel">
                <div className="panel-heading"><div><span className="section-kicker">ETAP 03 · STANOWISKO</span><h2>Przygotowanie do szczepienia</h2><p className="panel-subtitle">Przećwicz kontrolę przygotowania stanowiska. Ten etap jest symulacją procedury.</p></div><span className="step-badge">03 / 05</span></div>
                <div className="notice-box neutral"><span className="notice-icon">i</span><div><strong>Uwaga: etap warunkowy</strong><p>Przejście checklisty nie oznacza, że pacjentka została zakwalifikowana. W realnej pracy stosuj aktualne przepisy, procedury i ChPL.</p></div></div>
                <div className="checklist-head"><strong>Lista kontrolna</strong><span>{checkedTasks.length} z {prepTasks.length} wykonano</span></div>
                <div className="checklist">{prepTasks.map((task) => <label key={task} className={`check-row ${checkedTasks.includes(task) ? "checked" : ""}`}><input type="checkbox" checked={checkedTasks.includes(task)} onChange={() => toggleTask(task)} /><span className="custom-check">{checkedTasks.includes(task) ? "✓" : ""}</span><span>{task}</span></label>)}</div>
                <div className="panel-footer"><span className="footer-hint"><Icon>ⓘ</Icon> Zaznacz pozycję dopiero po jej sprawdzeniu.</span><button className="primary-button" disabled={!prepComplete} onClick={() => setStage("vaccination")}>Dalej <span>→</span></button></div>
              </div>}

              {stage === "vaccination" && <div className="panel work-panel">
                <div className="panel-heading"><div><span className="section-kicker">ETAP 04 · PROCEDURA</span><h2>Symulacja szczepienia</h2><p className="panel-subtitle">Przejrzyj elementy procedury i zapoznaj się z kolejnością działań.</p></div><span className="step-badge">04 / 05</span></div>
                <div className="notice-box"><span className="notice-icon">!</span><div><strong>Scenariusz nie potwierdza kwalifikacji</strong><p>W tej symulacji nie wykonujemy rzeczywistego szczepienia. Wcześniejszy etap wymagał uzupełnienia informacji o pacjentce.</p></div></div>
                <div className="procedure-list"><div><span>01</span><p><strong>Potwierdzenie decyzji i tożsamości</strong><small>Sprawdź kompletność dokumentacji i warunki wykonania procedury.</small></p></div><div><span>02</span><p><strong>Przygotowanie preparatu</strong><small>Zweryfikuj nazwę, dawkę, serię, termin, drogę podania i wygląd preparatu zgodnie z ChPL.</small></p></div><div><span>03</span><p><strong>Wykonanie procedury</strong><small>Przestrzegaj zasad aseptyki i właściwej techniki podania.</small></p></div><div><span>04</span><p><strong>Informacja dla pacjenta</strong><small>Przekaż zalecenia dotyczące obserwacji i postępowania po szczepieniu.</small></p></div></div>
                <div className="panel-footer"><span className="footer-hint"><Icon>ⓘ</Icon> Materiał poglądowy — nie instrukcja kliniczna.</span><button className="primary-button" onClick={() => setStage("observation")}>Przejdź dalej <span>→</span></button></div>
              </div>}

              {stage === "observation" && <div className="panel work-panel">
                <div className="panel-heading"><div><span className="section-kicker">ETAP 05 · ZAKOŃCZENIE</span><h2>Obserwacja i dokumentacja</h2><p className="panel-subtitle">Zapisz wnioski z symulacji i zakończ wizytę szkoleniową.</p></div><span className="step-badge">05 / 05</span></div>
                <div className="notice-box neutral"><span className="notice-icon">i</span><div><strong>Wniosek z przypadku</strong><p>{patient.explanation}</p></div></div>
                <label className="note-label" htmlFor="visit-note">Notatka szkoleniowa</label>
                <textarea id="visit-note" value={note} onChange={(event) => { setNote(event.target.value); setSaved(false); }} placeholder="Zapisz, czego nauczył Cię ten przypadek..." rows={5} />
                <div className="learning-points"><strong>Najważniejsze punkty do zapamiętania</strong>{patient.learningPoints.map((point) => <p key={point}><span>✓</span>{point}</p>)}</div>
                {saved && <div className="saved-message">✓ Notatka została zapisana w tej sesji demonstracyjnej.</div>}
                <div className="panel-footer"><span className="footer-hint"><Icon>ⓘ</Icon> Dane nie są wysyłane ani przechowywane na serwerze.</span><button className="primary-button" onClick={() => setSaved(true)}>Zakończ wizytę <span>✓</span></button></div>
              </div>}
              <div className="disclaimer"><Icon>ⓘ</Icon><span>Vaccination Quest to projekt edukacyjny. Nie zastępuje aktualnych przepisów, ChPL, procedur placówki ani profesjonalnej oceny pacjenta.</span></div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
