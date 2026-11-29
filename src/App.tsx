import { useState } from "react";
import { patients } from "./data/patients";

type Stage = "interview" | "assessment" | "preparation" | "vaccination" | "observation";
type Decision = "more-info" | "consult" | "defer";

const stages: { id: Stage; label: string; caption: string }[] = [
  { id: "interview", label: "Wywiad", caption: "Poznaj pacjentkę" },
  { id: "assessment", label: "Ocena", caption: "Wybierz dalszy krok" },
  { id: "preparation", label: "Przygotowanie", caption: "Sprawdź stanowisko" },
  { id: "vaccination", label: "Procedura", caption: "Przejdź przez etapy" },
  { id: "observation", label: "Zakończenie", caption: "Utrwal wiedzę" },
];

const learningResources = [
  { title: "Wytyczne GIS i GIF dla punktów szczepień", description: "Organizacja punktu, przechowywanie, transport i łańcuch chłodniczy.", category: "OFICJALNE WYTYCZNE", url: "https://www.gov.pl/web/gis/wytyczne-i-zalecenia-gis-i-gif-dla-punktow-szczepien" },
  { title: "Szczepienia zalecane w aptekach", description: "Rola farmaceuty, przebieg wizyty i wymagane kwalifikacje.", category: "GIS · GIF", url: "https://www.gov.pl/web/gis/szczepienia-zalecane-w-aptekach-bezpieczna-i-wygodna-forma-profilaktyki" },
  { title: "Co zrobić, żeby się zaszczepić?", description: "Informacje dla pacjenta i opis ścieżki szczepienia.", category: "GIS", url: "https://www.gov.pl/web/gis/co-zrobic-zeby-sie-zaszczepic" },
  { title: "Zaszczep się w aptece", description: "Aktualizowana lista aptek realizujących szczepienia i informacje dla pacjentów.", category: "PACJENT.GOV.PL · NFZ", url: "https://pacjent.gov.pl/aktualnosc/zaszczep-sie-w-aptece" },
  { title: "Szczepienia w aptece 2026", description: "Informacje NFZ o katalogu szczepień, finansowaniu i zasadach realizacji.", category: "NARODOWY FUNDUSZ ZDROWIA", url: "https://www.nfz.gov.pl/aktualnosci/aktualnosci-centrali/szczepienia-w-aptece-2026-pelna-lista-szczepien-dla-doroslych-finansowanych-przez-nfz,8892.html" },
  { title: "Szczepienia obowiązkowe i zalecane", description: "Program Szczepień Ochronnych i kalendarze szczepień.", category: "GIS", url: "https://www.gov.pl/web/gis/szczepienia-obowiazkowe-i-zalecane-dla-dzieci-i-doroslych" },
  { title: "Szczepienia.info", description: "Materiały NIZP PZH dla pacjentów i pracowników medycznych.", category: "NIZP PZH · PIB", url: "https://szczepienia.pzh.gov.pl/" },
  { title: "Zaszczep się wiedzą", description: "Edukacja pacjentów, szczepienia dorosłych, fakty i mity. Kampania społeczna wspierana przez INFARMĘ.", category: "KAMPANIA EDUKACYJNA", url: "https://zaszczepsiewiedza.pl/" },
  { title: "Zaszczep w sobie zdrowie", description: "Materiały o szczepieniach dorosłych i seniorów.", category: "NIZP PZH", url: "https://szczepienia.pzh.gov.pl/kampania-szczepienia/" },
];

const prepTasks = [
  "Potwierdź tożsamość pacjentki i zgodność dokumentacji",
  "Zweryfikuj konkretny preparat oraz aktualną ChPL",
  "Sprawdź serię, termin ważności i warunki przechowywania",
  "Przygotuj stanowisko i niezbędne wyposażenie",
  "Upewnij się, że dostępny jest zestaw przeciwwstrząsowy",
];

const procedureSteps = [
  ["Potwierdź tożsamość i dokumentację", "Zweryfikuj dane pacjentki, wskazanie i aktualność wymaganych dokumentów."],
  ["Omów korzyści, ryzyko i możliwe NOP", "Przekaż zrozumiałe informacje i odpowiedz na pytania pacjentki."],
  ["Uzyskaj świadomą zgodę", "Upewnij się, że pacjentka rozumie przekazane informacje."],
  ["Zweryfikuj preparat", "Sprawdź nazwę, dawkę, serię, termin, drogę podania i warunki przechowywania zgodnie z ChPL."],
  ["Zadbaj o higienę i bezpieczeństwo", "Higiena rąk jest niezbędna; rękawiczki jej nie zastępują. Stosuj obowiązujące procedury."],
  ["Zapewnij obserwację i dokumentację", "Przekaż zalecenia po szczepieniu i uzupełnij wymaganą dokumentację."],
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
  const [checkedProcedure, setCheckedProcedure] = useState<number[]>([]);
  const [note, setNote] = useState("");
  const [finished, setFinished] = useState(false);

  const activeIndex = stages.findIndex((item) => item.id === stage);
  const selected = patient.interviewQuestions.find((item) => item.id === selectedQuestion);
  const interviewComplete = revealed.length === patient.interviewQuestions.length;
  const prepComplete = checkedTasks.length === prepTasks.length;
  const procedureComplete = checkedProcedure.length === procedureSteps.length;
  const completedActions = revealed.length + (decision ? 1 : 0) + checkedTasks.length + checkedProcedure.length + (finished ? 1 : 0);
  const totalActions = patient.interviewQuestions.length + 1 + prepTasks.length + procedureSteps.length + 1;
  const progress = Math.round((completedActions / totalActions) * 100);

  function reveal(id: string) {
    setSelectedQuestion(id);
    setRevealed((items) => items.includes(id) ? items : [...items, id]);
  }

  function goTo(next: Stage) {
    const index = stages.findIndex((item) => item.id === next);
    if (index > 0 && !interviewComplete) return;
    if (index > 1 && !decision) return;
    if (index > 2 && !prepComplete) return;
    if (index > 3 && !procedureComplete) return;
    setStage(next);
  }

  function reset() {
    setStage("interview");
    setRevealed([]);
    setSelectedQuestion(null);
    setDecision(null);
    setCheckedTasks([]);
    setCheckedProcedure([]);
    setNote("");
    setFinished(false);
  }

  const decisionFeedback = decision === "more-info"
    ? "To najlepszy kolejny krok w tym przypadku. Wywiad wstępny nie wystarcza do automatycznego rozstrzygnięcia — trzeba doprecyzować informacje i sprawdzić konkretny preparat oraz jego ChPL."
    : decision === "consult"
      ? "Ostrożne postępowanie jest uzasadnione, gdy wątpliwości mają znaczenie kliniczne lub nie można ich wyjaśnić na podstawie dostępnych danych."
      : decision === "defer"
        ? "Nie przechodź do wykonania szczepienia, dopóki istotne informacje nie zostaną wyjaśnione. W razie potrzeby zaplanuj dalszą ocenę."
        : "";

  return (
    <div className="app-shell">
      <header className="app-header">
        <a className="brand" href="#" aria-label="Vaccination Quest — strona główna">
          <span className="brand-mark">+</span>
          <span><strong>Punkt szczepień</strong><small>SYMULATOR EDUKACYJNY</small></span>
        </a>
        <div className="header-meta"><span className="demo-dot" /> TRYB SZKOLENIOWY <span className="header-divider" /> <span>Przypadek 01</span></div>
      </header>

      <main className="workspace">
        <section className="welcome-row">
          <div>
            <div className="eyebrow">VACCINATION QUEST <span>/</span> WIZYTA SZKOLENIOWA</div>
            <h1>Obsługa pacjentki</h1>
            <p>Przejdź przez wizytę krok po kroku. Każda decyzja ma swoje uzasadnienie.</p>
          </div>
          <button className="quiet-button" onClick={reset}><Icon>↻</Icon> Zacznij od nowa</button>
        </section>

        <section className="journey panel" aria-label="Postęp wizyty">
          <div className="journey-heading">
            <div><span className="section-label">POSTĘP WIZYTY</span><strong>{stages[activeIndex].caption}</strong></div>
            <strong className="progress-value">{progress}<small>%</small></strong>
          </div>
          <div className="progress-track"><div className="progress-fill" style={{ width: progress + "%" }} /></div>
          <div className="stage-list">
            {stages.map((item, index) => {
              const locked = index > 0 && !interviewComplete || index > 1 && !decision || index > 2 && !prepComplete || index > 3 && !procedureComplete;
              return <button key={item.id} className={`stage-item ${stage === item.id ? "active" : ""} ${index < activeIndex ? "complete" : ""}`} onClick={() => goTo(item.id)} disabled={locked}>
                <span className="stage-marker">{index < activeIndex ? "✓" : `0${index + 1}`}</span><span>{item.label}</span>
              </button>;
            })}
          </div>
        </section>

        <section className="patient-strip panel">
          <div className="patient-avatar">AN</div>
          <div className="patient-main"><span className="section-label">PACJENTKA</span><strong>{patient.name}</strong><small>{patient.age} lata <i>·</i> {patient.requestedVaccine}</small></div>
          <div className="patient-purpose"><span className="section-label">CEL WIZYTY</span><strong>Szczepienie na prośbę pacjentki</strong></div>
          <div className="visit-status"><i /> W TRAKCIE</div>
        </section>

        <section className="work-area">
          <div className="work-main panel">
            {stage === "interview" && <>
              <div className="step-heading"><div><span className="section-label">ETAP 01 · ROZMOWA</span><h2>Wywiad z pacjentką</h2><p>Wybierz pytanie, aby poznać odpowiedź. Możesz wracać do zebranych informacji.</p></div><span className="step-count">{revealed.length}/{patient.interviewQuestions.length} pytań</span></div>
              <div className="question-list">
                {patient.interviewQuestions.map((question, index) => <button key={question.id} className={`question-card ${selectedQuestion === question.id ? "selected" : ""} ${revealed.includes(question.id) ? "answered" : ""}`} onClick={() => reveal(question.id)}>
                  <span className="question-number">{revealed.includes(question.id) ? "✓" : `0${index + 1}`}</span>
                  <span className="question-text"><strong>{question.question}</strong><small>{revealed.includes(question.id) ? "Odpowiedź zebrana" : "Kliknij, aby zadać pytanie"}</small></span>
                  <span className="question-chevron">{selectedQuestion === question.id ? "⌄" : "›"}</span>
                </button>)}
              </div>
              <div className="answer-card">
                <div className="answer-top"><span className="answer-symbol">“</span><div><strong>{selected ? "Odpowiedź pacjentki" : "Rozpocznij rozmowę"}</strong><small>{selected ? "Informacja z wywiadu" : "Wybierz jedno z pytań powyżej"}</small></div></div>
                <p>{selected ? selected.answer : patient.publicIntroduction}</p>
                {selected && <div className="why-note"><strong>Dlaczego to ważne?</strong><p>{selected.relevance}</p></div>}
              </div>
              <div className="work-footer"><span className="helper-text"><Icon>ⓘ</Icon> {interviewComplete ? "Wywiad zebrany. Możesz przejść do oceny." : "Wybierz pytania w dowolnej kolejności. Odpowiedzi pozostaną dostępne."}</span><button className="primary-button" disabled={!interviewComplete} onClick={() => setStage("assessment")}>Przejdź do oceny <span>→</span></button></div>
            </>}

            {stage === "assessment" && <>
              <div className="step-heading"><div><span className="section-label">ETAP 02 · ANALIZA</span><h2>Co robisz dalej?</h2><p>Na podstawie wywiadu wybierz najbezpieczniejszy kolejny krok.</p></div><span className="step-count">ETAP 2 Z 5</span></div>
              <div className="context-callout"><span>!</span><div><strong>Nie wszystkie informacje są jeszcze kompletne</strong><p>Pacjentka nie pamięta nazw ani dat wcześniejszych preparatów. Nie ustalono też konkretnej szczepionki.</p></div></div>
              <div className="decision-list">
                <button className={decision === "more-info" ? "decision-card chosen" : "decision-card"} onClick={() => setDecision("more-info")}><span className="decision-radio" /><span><strong>Uzupełniam informacje i weryfikuję preparat</strong><small>Dopytuję o szczegóły, sprawdzam dokumentację oraz ChPL konkretnej szczepionki.</small></span><b>→</b></button>
                <button className={decision === "consult" ? "decision-card chosen" : "decision-card"} onClick={() => setDecision("consult")}><span className="decision-radio" /><span><strong>Konsultuję wątpliwości</strong><small>Proszę o dodatkową ocenę, jeśli nie mogę samodzielnie wyjaśnić istotnych kwestii.</small></span><b>→</b></button>
                <button className={decision === "defer" ? "decision-card chosen" : "decision-card"} onClick={() => setDecision("defer")}><span className="decision-radio" /><span><strong>Wstrzymuję dalsze czynności</strong><small>Nie przechodzę do wykonania szczepienia, dopóki brakujące informacje nie zostaną wyjaśnione.</small></span><b>→</b></button>
              </div>
              {decision && <div className={`feedback-card ${decision === "more-info" ? "positive" : ""}`}><strong>{decision === "more-info" ? "Dobry kierunek rozumowania" : "Bezpieczeństwo przede wszystkim"}</strong><p>{decisionFeedback}</p></div>}
              <div className="work-footer"><span className="helper-text"><Icon>ⓘ</Icon> To scenariusz edukacyjny, nie rzeczywista kwalifikacja.</span><button className="primary-button" disabled={!decision} onClick={() => setStage("preparation")}>Dalej <span>→</span></button></div>
            </>}

            {stage === "preparation" && <>
              <div className="step-heading"><div><span className="section-label">ETAP 03 · STANOWISKO</span><h2>Przygotowanie do szczepienia</h2><p>Przećwicz kontrolę przygotowania stanowiska. Zaznaczaj pozycje po ich sprawdzeniu.</p></div><span className="step-count">{checkedTasks.length}/{prepTasks.length}</span></div>
              <div className="context-callout neutral"><span>i</span><div><strong>Etap edukacyjny — nie potwierdza kwalifikacji</strong><p>Przejście checklisty nie oznacza, że pacjentka została zakwalifikowana do szczepienia.</p></div></div>
              <div className="checklist">{prepTasks.map((task) => <label key={task} className={`check-row ${checkedTasks.includes(task) ? "checked" : ""}`}><input type="checkbox" checked={checkedTasks.includes(task)} onChange={() => setCheckedTasks((items) => items.includes(task) ? items.filter((x) => x !== task) : [...items, task])}/><span className="custom-check">{checkedTasks.includes(task) ? "✓" : ""}</span><span>{task}</span></label>)}</div>
              <div className="work-footer"><span className="helper-text"><Icon>ⓘ</Icon> Zaznacz pozycję dopiero po jej sprawdzeniu.</span><button className="primary-button" disabled={!prepComplete} onClick={() => setStage("vaccination")}>Dalej <span>→</span></button></div>
            </>}

            {stage === "vaccination" && <>
              <div className="step-heading"><div><span className="section-label">ETAP 04 · PROCEDURA</span><h2>Przebieg procedury</h2><p>Zapoznaj się z kolejnymi elementami bez wykonywania rzeczywistej procedury medycznej.</p></div><span className="step-count">{checkedProcedure.length}/{procedureSteps.length}</span></div>
              <div className="context-callout"><span>!</span><div><strong>Symulacja nie potwierdza kwalifikacji</strong><p>W tym przypadku nadal wymagane jest wyjaśnienie brakujących informacji. Poniższa lista ma charakter wyłącznie edukacyjny.</p></div></div>
              <div className="checklist procedure-checklist">{procedureSteps.map(([title, detail], index) => <label key={title} className={`procedure-row ${checkedProcedure.includes(index) ? "checked" : ""}`}><input type="checkbox" checked={checkedProcedure.includes(index)} onChange={() => setCheckedProcedure((items) => items.includes(index) ? items.filter((x) => x !== index) : [...items, index])}/><span className="custom-check">{checkedProcedure.includes(index) ? "✓" : `0${index + 1}`}</span><span><strong>{title}</strong><small>{detail}</small></span></label>)}</div>
              <div className="work-footer"><span className="helper-text"><Icon>ⓘ</Icon> Materiał poglądowy — nie instrukcja kliniczna.</span><button className="primary-button" disabled={!procedureComplete} onClick={() => setStage("observation")}>Przejdź do zakończenia <span>→</span></button></div>
            </>}

            {stage === "observation" && <>
              <div className="step-heading"><div><span className="section-label">ETAP 05 · ZAKOŃCZENIE</span><h2>Podsumowanie przypadku</h2><p>Utrwal najważniejsze wnioski i zakończ wizytę szkoleniową.</p></div><span className="step-count">GOTOWE DO PODSUMOWANIA</span></div>
              <div className="context-callout neutral"><span>✓</span><div><strong>Wniosek edukacyjny</strong><p>{patient.explanation}</p></div></div>
              <div className="learning-card"><strong>Co warto zapamiętać?</strong>{patient.learningPoints.map((point) => <p key={point}><span>✓</span>{point}</p>)}</div>
              <label className="note-label" htmlFor="training-note">Twoja notatka</label>
              <textarea id="training-note" value={note} onChange={(event) => { setNote(event.target.value); setFinished(false); }} placeholder="Co było najważniejsze w tym przypadku? Czego nauczyła Cię ta wizyta?" rows={4}/>
              {finished && <div className="finish-message"><strong>✓ Wizyta szkoleniowa zakończona</strong><span>Notatka pozostaje w tej sesji demonstracyjnej.</span></div>}
              <div className="work-footer"><span className="helper-text"><Icon>ⓘ</Icon> Dane nie są wysyłane ani przechowywane na serwerze.</span><button className="primary-button" onClick={() => setFinished(true)}>Zakończ wizytę <span>✓</span></button></div>
            </>}
          </div>

          <aside className="side-column">
            <div className="side-panel panel">
              <div className="side-title"><span className="section-label">KARTA PACJENTKI</span><strong>W skrócie</strong></div>
              <div className="side-fact"><span>Choroby przewlekłe</span><strong>{patient.medicalHistory.diseases.length ? patient.medicalHistory.diseases.join(", ") : "Nie zgłoszono"}</strong></div>
              <div className="side-fact"><span>Objawy obecne</span><strong>{patient.medicalHistory.currentSymptoms.length ? patient.medicalHistory.currentSymptoms.join(", ") : "Nie zgłoszono"}</strong></div>
              <div className="side-fact"><span>Alergie</span><strong>{patient.medicalHistory.allergies.length ? patient.medicalHistory.allergies.join(", ") : "Nie zgłoszono"}</strong></div>
              <div className="side-fact"><span>Leki</span><strong>{patient.medicalHistory.medications.length ? patient.medicalHistory.medications.join(", ") : "Nie zgłoszono"}</strong></div>
              <div className="side-fact"><span>Wywiad</span><strong>{revealed.length} z {patient.interviewQuestions.length} odpowiedzi</strong></div>
              <div className="side-tip"><span>✦</span><p>Nie zakładaj, że brak informacji oznacza brak przeciwwskazań. Dopytaj, jeśli odpowiedź jest niejasna.</p></div>
            </div>
            <div className="side-panel panel">
              <div className="side-title"><span className="section-label">TWOJE ZADANIE</span><strong>{stages[activeIndex].label}</strong></div>
              <p className="task-copy">{stages[activeIndex].caption}. Skup się na jednym kroku i przejdź dalej dopiero wtedy, gdy masz wystarczające informacje.</p>
              <div className="task-progress"><div style={{ width: progress + "%" }}/></div><small>{progress}% ukończonych działań</small>
            </div>
            <div className="side-panel panel resources-panel">
              <div className="side-title"><span className="section-label">BAZA WIEDZY</span><strong>Sprawdzone materiały</strong></div>
              <p className="resources-intro">Otwórz źródło, gdy chcesz pogłębić temat. Przepisy i ChPL konkretnego preparatu mają pierwszeństwo przed materiałami edukacyjnymi.</p>
              <div className="resource-list">
                {learningResources.map((resource) => <a className="resource-link" href={resource.url} target="_blank" rel="noreferrer" key={resource.title}>
                  <span className="resource-category">{resource.category}</span><strong>{resource.title}</strong><small>{resource.description}</small><span className="resource-arrow">Otwórz źródło ↗</span>
                </a>)}
              </div>
            </div>
          </aside>
        </section>

        <footer className="disclaimer"><Icon>ⓘ</Icon><span>Vaccination Quest jest projektem edukacyjnym. Nie zastępuje aktualnych przepisów, ChPL, procedur placówki ani profesjonalnej oceny pacjenta.</span></footer>
      </main>
    </div>
  );
}
