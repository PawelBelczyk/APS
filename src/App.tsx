import { useMemo, useState } from "react";
import { patients } from "./data/patients";

type Step = "arrival" | "interview" | "decision" | "summary";
type Decision = "complete" | "consult" | "hold";

const steps: { id: Step; label: string }[] = [
  { id: "arrival", label: "Przyjęcie" },
  { id: "interview", label: "Wywiad" },
  { id: "decision", label: "Decyzja" },
  { id: "summary", label: "Podsumowanie" },
];

const arrivalChecks = [
  "Potwierdź tożsamość pacjentki i sprawdź, czy ma ukończone 18 lat.",
  "Ustal, o jakie szczepienie i jaki preparat chodzi.",
  "Poproś o wypełnienie aktualnego kwestionariusza przed szczepieniem.",
];

const resources = [
  ["Wytyczne GIS i GIF dla punktów szczepień", "Kontrola serii, łańcucha chłodniczego i przygotowania preparatu.", "https://www.gov.pl/web/gis/wytyczne-i-zalecenia-gis-i-gif-dla-punktow-szczepien"],
  ["GIS — szczepienia zalecane w aptekach", "Kto może kwalifikować i wykonywać szczepienia oraz podstawowy przebieg wizyty.", "https://www.gov.pl/web/gis/szczepienia-zalecane-w-aptekach-bezpieczna-i-wygodna-forma-profilaktyki"],
  ["Ministerstwo Zdrowia — apteki i POZ", "Zakres uprawnień i zasady realizacji świadczeń.", "https://www.gov.pl/web/zdrowie/realizacja-swiadczen-w-aptekach-i-poz"],
  ["NFZ — szczepienia w aptece 2026", "Katalog szczepień i zasady finansowania.", "https://www.nfz.gov.pl/aktualnosci/aktualnosci-centrali/szczepienia-w-aptece-2026-pelna-lista-szczepien-dla-doroslych-finansowanych-przez-nfz,8892.html"],
  ["Dziennik Ustaw — dokumentacja medyczna", "Podstawa formalna dokumentowania badania kwalifikacyjnego i szczepienia.", "https://dziennikustaw.gov.pl/D2026000139101.pdf"],
  ["Szczepienia.info — NIZP PZH", "Materiały edukacyjne dla personelu i pacjentów.", "https://szczepienia.pzh.gov.pl/"],
  ["Zaszczep się wiedzą", "Kampania edukacyjna: rozmowa z pacjentem, fakty i mity.", "https://zaszczepsiewiedza.pl/"],
];

const afterQualification = [
  "Przed rozpoczęciem pracy sprawdź komunikaty GIF dotyczące wstrzymania lub wycofania serii.",
  "Zweryfikuj udokumentowane warunki przechowywania i ewentualne odchylenia temperatury.",
  "Przed podaniem potwierdź pacjenta, nazwę i dawkę preparatu, serię, termin ważności, stan opakowania, wygląd, dawkę, drogę i miejsce podania.",
  "Przygotuj stanowisko, sprzęt i wyposażenie ratunkowe zgodnie z procedurą placówki.",
  "Przeprowadź higienę rąk, potwierdź zgodność preparatu z dokumentacją i uzyskaj zgodę pacjenta.",
  "Wykonaj szczepienie zgodnie z aktualną ChPL, przeszkoleniem i procedurą placówki.",
  "Zaleć pacjentowi pozostanie na obserwacji — standardowo około 15 minut; czas może być dłuższy zależnie od sytuacji i procedur.",
  "Uzupełnij wymaganą dokumentację, w tym e-Kartę Szczepień: badanie kwalifikacyjne, datę i godzinę, preparat, serię, dawkę, drogę i miejsce podania.",
];

export default function App() {
  const patient = patients[0];
  const [step, setStep] = useState<Step>("arrival");
  const [arrivalDone, setArrivalDone] = useState<string[]>([]);
  const [revealed, setRevealed] = useState<string[]>([]);
  const [activeQuestion, setActiveQuestion] = useState<string | null>(null);
  const [decision, setDecision] = useState<Decision | null>(null);
  const [showProcedure, setShowProcedure] = useState(false);

  const stepIndex = steps.findIndex((item) => item.id === step);
  const activeQuestionData = patient.interviewQuestions.find((item) => item.id === activeQuestion);
  const allArrivalDone = arrivalDone.length === arrivalChecks.length;
  const allInterviewDone = revealed.length === patient.interviewQuestions.length;
  const progress = useMemo(() => {
    const total = arrivalChecks.length + patient.interviewQuestions.length + 1;
    const done = arrivalDone.length + revealed.length + (decision ? 1 : 0);
    return Math.round((done / total) * 100);
  }, [arrivalDone.length, revealed.length, decision, patient.interviewQuestions.length]);

  function openQuestion(id: string) {
    setActiveQuestion(id);
    setRevealed((current) => current.includes(id) ? current : [...current, id]);
  }

  function reset() {
    setStep("arrival");
    setArrivalDone([]);
    setRevealed([]);
    setActiveQuestion(null);
    setDecision(null);
    setShowProcedure(false);
  }

  const decisionMessage = decision === "complete"
    ? "Nie przechodź dalej. W tym scenariuszu nie wskazano konkretnego preparatu, a wcześniejsze szczepienie i reakcje wymagają doprecyzowania. Sam brak zgłoszonej ciężkiej reakcji nie wystarcza do automatycznej kwalifikacji."
    : decision === "consult"
      ? "To właściwy wybór, jeśli po uzupełnieniu wywiadu pozostają wątpliwości wymagające konsultacji lub dodatkowej oceny."
      : decision === "hold"
        ? "Prawidłowo. Wstrzymujesz przejście do podania. Najpierw ustal konkretny preparat, zweryfikuj jego ChPL i uzupełnij brakujące informacje."
        : "";

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="Punkt szczepień — początek">
          <span className="brand-icon">+</span><span><strong>Punkt szczepień</strong><small>SYMULATOR EDUKACYJNY</small></span>
        </a>
        <button className="reset-button" onClick={reset}>Nowa wizyta ↻</button>
      </header>

      <section className="intro">
        <div><span className="eyebrow">WIZYTA SZKOLENIOWA · PRZYPADEK 01</span><h1>Obsługa pacjentki</h1></div>
        <div className="progress-summary"><strong>{progress}%</strong><span>postępu</span></div>
      </section>

      <nav className="stepper" aria-label="Etapy wizyty">
        {steps.map((item, index) => <button key={item.id} className={`step-tab ${step === item.id ? "current" : ""} ${index < stepIndex ? "done" : ""}`} disabled={index > stepIndex} onClick={() => setStep(item.id)}>
          <span>{index < stepIndex ? "✓" : index + 1}</span>{item.label}
        </button>)}
      </nav>

      <section className="patient-card">
        <div className="patient-avatar">{patient.name.split(" ").map((part) => part[0]).join("")}</div>
        <div className="patient-details"><strong>{patient.name}, {patient.age} lata</strong><span>{patient.requestedVaccine}</span></div>
        <span className="patient-status">WIZYTA W TOKU</span>
      </section>

      <section className="main-card">
        {step === "arrival" && <>
          <div className="card-heading"><span className="eyebrow">KROK 1 Z 4</span><h2>Przyjęcie pacjentki</h2><p>Rozpocznij od formalności. Zaznacz czynność po jej wykonaniu.</p></div>
          <div className="patient-speech">„{patient.publicIntroduction}”</div>
          <div className="action-list">
            {arrivalChecks.map((item, index) => <label className={`action-row ${arrivalDone.includes(item) ? "selected" : ""}`} key={item}>
              <input type="checkbox" checked={arrivalDone.includes(item)} onChange={() => setArrivalDone((current) => current.includes(item) ? current.filter((x) => x !== item) : [...current, item])}/>
              <span className="checkmark">{arrivalDone.includes(item) ? "✓" : index + 1}</span><span>{item}</span>
            </label>)}
          </div>
          <div className="card-footer"><span>{arrivalDone.length}/{arrivalChecks.length} wykonanych czynności</span><button className="primary-button" disabled={!allArrivalDone} onClick={() => setStep("interview")}>Rozpocznij wywiad →</button></div>
        </>}

        {step === "interview" && <>
          <div className="card-heading"><span className="eyebrow">KROK 2 Z 4</span><h2>Wywiad i kwestionariusz</h2><p>Zbieraj informacje. Odpowiedź pacjentki pojawi się po wybraniu pytania.</p></div>
          <div className="question-list">
            {patient.interviewQuestions.map((question, index) => <button key={question.id} className={`question-button ${activeQuestion === question.id ? "active" : ""} ${revealed.includes(question.id) ? "answered" : ""}`} onClick={() => openQuestion(question.id)}>
              <span className="question-index">{revealed.includes(question.id) ? "✓" : index + 1}</span><span>{question.question}</span><span className="question-arrow">{activeQuestion === question.id ? "⌄" : "›"}</span>
            </button>)}
          </div>
          <div className="answer-panel">
            <strong>{activeQuestionData ? "Odpowiedź pacjentki" : "Rozpocznij rozmowę"}</strong>
            <p>{activeQuestionData ? activeQuestionData.answer : "Zadawaj pytania po kolei. Możesz wrócić do każdej odpowiedzi."}</p>
            {activeQuestionData && <small>{activeQuestionData.relevance}</small>}
          </div>
          <div className="card-footer"><span>{revealed.length}/{patient.interviewQuestions.length} zebranych odpowiedzi</span><button className="primary-button" disabled={!allInterviewDone} onClick={() => setStep("decision")}>Przejdź do decyzji →</button></div>
        </>}

        {step === "decision" && <>
          <div className="card-heading"><span className="eyebrow">KROK 3 Z 4</span><h2>Co robisz po wywiadzie?</h2><p>Nie podejmuj decyzji na podstawie samego ogólnego wrażenia.</p></div>
          <div className="case-facts">
            <strong>Informacje wymagające doprecyzowania</strong>
            <ul><li>Nie ustalono nazwy konkretnej szczepionki.</li><li>Pacjentka nie pamięta dat i nazw wcześniejszych preparatów.</li><li>Nie ma jeszcze podstaw do odniesienia wywiadu do ChPL konkretnego produktu.</li></ul>
          </div>
          <div className="decision-options">
            <button className={decision === "hold" ? "decision-option chosen" : "decision-option"} onClick={() => setDecision("hold")}><strong>Wstrzymuję dalsze czynności</strong><span>Uzupełniam dane i sprawdzam konkretny preparat przed kwalifikacją.</span></button>
            <button className={decision === "consult" ? "decision-option chosen" : "decision-option"} onClick={() => setDecision("consult")}><strong>Kieruję do dodatkowej konsultacji</strong><span>Gdy pojawiają się wątpliwości, których nie można wyjaśnić w ramach moich kompetencji.</span></button>
            <button className={decision === "complete" ? "decision-option chosen" : "decision-option"} onClick={() => setDecision("complete")}><strong>Przechodzę do podania szczepionki</strong><span>Wybór sprawdzający — czy dostępne dane rzeczywiście na to pozwalają?</span></button>
          </div>
          {decision && <div className={`feedback ${decision === "hold" || decision === "consult" ? "good" : "warning"}`}><strong>{decision === "hold" ? "Prawidłowa decyzja" : decision === "consult" ? "Ostrożne postępowanie" : "Zatrzymaj się — brakuje podstaw"}</strong><p>{decisionMessage}</p></div>}
          <div className="card-footer"><span>Wybierz postępowanie zgodne z zebranymi danymi.</span><button className="primary-button" disabled={!decision} onClick={() => setStep("summary")}>Zobacz podsumowanie →</button></div>
        </>}

        {step === "summary" && <>
          <div className="card-heading"><span className="eyebrow">KROK 4 Z 4</span><h2>Wizyta zatrzymana przed podaniem</h2><p>To realistyczny wynik tego przypadku — nie każda wizyta kończy się szczepieniem.</p></div>
          <div className="outcome-banner"><strong>Nie podawaj jeszcze szczepionki.</strong><p>Najpierw ustal preparat, sprawdź jego aktualną ChPL i uzupełnij dane niezbędne do badania kwalifikacyjnego.</p></div>
          <h3>Co należy zrobić dalej?</h3>
          <ol className="next-steps"><li>Ustalić nazwę preparatu, wskazanie i schemat dawkowania.</li><li>Zweryfikować przeciwwskazania i środki ostrożności według aktualnej ChPL.</li><li>Wyjaśnić niepewne informacje o wcześniejszych szczepieniach i reakcjach.</li><li>Przeprowadzić i udokumentować badanie kwalifikacyjne przez osobę uprawnioną.</li><li>Dopiero po pozytywnej kwalifikacji przejść do kontroli preparatu i wykonania świadczenia.</li></ol>
          <button className="disclosure-button" onClick={() => setShowProcedure((value) => !value)}>{showProcedure ? "Ukryj" : "Pokaż"} pełny przebieg po pozytywnej kwalifikacji <span>{showProcedure ? "−" : "+"}</span></button>
          {showProcedure && <div className="procedure-reference"><p>Lista kontrolna do nauki. Rzeczywiste czynności wykonuje się według aktualnych przepisów, ChPL, zakresu uprawnień i procedury placówki.</p><ol>{afterQualification.map((item) => <li key={item}>{item}</li>)}</ol></div>}
          <div className="learning-points"><strong>Najważniejsza lekcja</strong><p>{patient.explanation}</p>{patient.learningPoints.map((point) => <p key={point}>• {point}</p>)}</div>
          <div className="card-footer"><span>Przypadek szkoleniowy zakończony.</span><button className="primary-button" onClick={reset}>Rozpocznij ponownie ↻</button></div>
        </>}
      </section>

      <details className="resources">
        <summary>Źródła i materiały referencyjne</summary>
        <p>Dokumenty instytucji publicznych są punktem odniesienia. Materiały kampanii służą edukacji pacjenta. W razie rozbieżności pierwszeństwo mają przepisy, aktualna ChPL i procedury placówki.</p>
        {resources.map(([title, description, url]) => <a href={url} target="_blank" rel="noreferrer" key={title}><strong>{title}</strong><span>{description}</span></a>)}
      </details>

      <footer className="disclaimer">Vaccination Quest to symulator edukacyjny, nie system kwalifikacji ani instrukcja kliniczna. Nie zastępuje przepisów, aktualnej ChPL, szkolenia ani procedur placówki.</footer>
    </main>
  );
}
