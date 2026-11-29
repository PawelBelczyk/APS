import { useMemo, useState } from "react";
import { patients } from "./data/patients";
import { learningSections, furtherMaterials } from "./data/learningMaterials";

type Phase = "welcome" | "conversation" | "decision" | "outcome";
type Choice = "hold" | "consult" | "proceed";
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
  const patient = patients.find((item) => item.id === selectedPatientId) ?? patients[0];
  const [phase, setPhase] = useState<Phase>("welcome");
  const [asked, setAsked] = useState<string[]>([]);
  const [activeQuestion, setActiveQuestion] = useState<string | null>(null);
  const [choice, setChoice] = useState<Choice | null>(null);
  const [feedback, setFeedback] = useState("");
  const [score, setScore] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [procedureStep, setProcedureStep] = useState(0);
  const [showProcedure, setShowProcedure] = useState(false);
  const [identityChecked, setIdentityChecked] = useState(false);
  const [privacyDelivered, setPrivacyDelivered] = useState(false);
  const [questionnaireIssued, setQuestionnaireIssued] = useState(false);

  const question = patient.interviewQuestions.find((item) => item.id === activeQuestion);
  const progress = useMemo(() => Math.round((asked.length / patient.interviewQuestions.length) * 55 + (phase === "decision" || phase === "outcome" ? 25 : 0) + (phase === "outcome" && showProcedure ? procedureStep / procedure.length * 20 : 0)), [asked.length, phase, showProcedure, procedureStep, patient.interviewQuestions.length]);

  function ask(id: string) {
    setActiveQuestion(id);
    setAsked((current) => current.includes(id) ? current : [...current, id]);
  }
  function decide(value: Choice) {
    setChoice(value);
    const correct = value === "hold";
    if (correct) {
      setScore((n) => n + 10);
      setFeedback("Dobra decyzja. Nie przechodzisz automatycznie do podania. Najpierw trzeba ustalić konkretny preparat, sprawdzić jego ChPL i uzupełnić brakujące informacje.");
    } else {
      setMistakes((n) => n + 1);
      setFeedback(value === "consult" ? "To ostrożne postępowanie, ale w tym scenariuszu najpierw można uzupełnić brakujące dane. Konsultacja będzie właściwa, jeśli po ich zebraniu pozostaną wątpliwości." : "Zatrzymaj się. Nie ma podstaw do przejścia do podania: nie ustalono konkretnego preparatu ani nie wyjaśniono w pełni historii szczepień.");
    }
    setPhase("outcome");
  }
  function reset() {
    setPhase("welcome"); setAsked([]); setActiveQuestion(null); setChoice(null);
    setFeedback(""); setScore(0); setMistakes(0); setProcedureStep(0); setShowProcedure(false);
    setIdentityChecked(false); setPrivacyDelivered(false); setQuestionnaireIssued(false);
  }

  return <main className="game-shell">
    <header className="game-topbar">
      <a className="game-brand" href="#" onClick={(event) => event.preventDefault()}><span className="game-brand-mark">+</span><span><strong>Punkt szczepień</strong><small>SYMULATOR EDUKACYJNY</small></span></a>
      <div className="game-top-actions"><span className="game-score">★ {score} pkt</span><button className="game-reset" onClick={reset}>Nowa wizyta ↻</button></div>
    </header>
    {phase !== "welcome" && <div className="game-progress"><div style={{ width: progress + "%" }} /></div>}
    {phase === "welcome" && <section className="game-card welcome-card">
      <span className="game-eyebrow">DYŻUR SZKOLENIOWY</span><h1>Pacjent czeka na Twoją pomoc.</h1>
      <p>Porozmawiaj, zbierz informacje i zdecyduj, co zrobić dalej. Twoim celem jest bezpieczeństwo pacjenta — nie każda wizyta musi zakończyć się szczepieniem.</p>
      <label className="scenario-picker"><span>WYBIERZ SCENARIUSZ PACJENTA</span><select value={selectedPatientId} onChange={(event) => setSelectedPatientId(event.target.value)}>{patients.map((item, index) => <option key={item.id} value={item.id}>{index + 1}. {item.name} · {item.age} lat · {item.requestedVaccine}</option>)}</select><small>{patients.length} dostępnych przypadków szkoleniowych</small></label>
      <div className="welcome-scene"><div className="scene-person"><span>🧑🏻</span><small>Pacjent</small></div><div className="scene-counter">PUNKT SZCZEPIEŃ</div><div className="scene-person pharmacist-person"><span>👩🏻‍⚕️</span><small>Farmaceuta</small></div></div>
      <div className="intake-panel">
        <div className="intake-heading"><span className="intake-icon">▤</span><div><strong>Rejestracja i dokumenty</strong><small>PRZED ROZPOCZĘCIEM WYWIADU</small></div></div>
        <div className="intake-grid">
          <label className={identityChecked ? "intake-check checked" : "intake-check"}><input type="checkbox" checked={identityChecked} onChange={(e) => setIdentityChecked(e.target.checked)}/><span className="intake-tick">{identityChecked ? "✓" : "1"}</span><span><strong>Tożsamość i wiek</strong><small>Potwierdzono dane pacjenta i pełnoletność.</small></span></label>
          <label className={questionnaireIssued ? "intake-check checked" : "intake-check"}><input type="checkbox" checked={questionnaireIssued} onChange={(e) => setQuestionnaireIssued(e.target.checked)}/><span className="intake-tick">{questionnaireIssued ? "✓" : "2"}</span><span><strong>Kwestionariusz</strong><small>Przekazano pacjentowi aktualny kwestionariusz wstępnego wywiadu.</small></span></label>
          <label className={privacyDelivered ? "intake-check checked" : "intake-check"}><input type="checkbox" checked={privacyDelivered} onChange={(e) => setPrivacyDelivered(e.target.checked)}/><span className="intake-tick">{privacyDelivered ? "✓" : "3"}</span><span><strong>Informacja o prywatności</strong><small>Pacjent otrzymał informację o administratorze, celu i zasadach przetwarzania danych.</small></span></label>
        </div>
        <div className="privacy-note"><strong>Informacja RODO, nie „zgoda RODO”</strong><p>To potwierdzenie przekazania informacji o przetwarzaniu danych. Podstawa przetwarzania danych związanych ze świadczeniem zdrowotnym wynika z właściwych przepisów i nie powinna być automatycznie zastępowana zgodą pacjenta.</p><a href="https://www.pacjent.gov.pl/artykul/ochrona-danych-pacjenta" target="_blank" rel="noreferrer">Ochrona danych pacjenta — pacjent.gov.pl ↗</a></div>
        <div className="consent-separation"><span>ⓘ</span><p><strong>Zgoda na szczepienie to osobny krok.</strong> Pacjent powinien otrzymać zrozumiałe informacje o świadczeniu i mieć możliwość wyrażenia zgody lub odmowy. W tym scenariuszu nie przechodzimy do podania bez zakończenia kwalifikacji.</p></div>
      </div>
      <button className="game-primary" disabled={!identityChecked || !questionnaireIssued || !privacyDelivered} onClick={() => setPhase("conversation")}>Przejdź do wywiadu <span>→</span></button>
    </section>}
    {phase !== "welcome" && <><section className="game-patient-strip">
      <div className="game-avatar">{patient.name.split(" ").map((part) => part[0]).join("")}</div>
      <div><strong>{patient.name}, {patient.age} lata</strong><span>{patient.requestedVaccine}</span></div>
      <span className="visit-live">WIZYTA W TOKU</span>
    </section>
    <section className="game-card">
      {phase === "conversation" && <>
        <div className="game-section-head"><span className="game-eyebrow">KWESTIONARIUSZ I WYWIAD</span><h2>Przeprowadź wywiad zdrowotny</h2><p>Przejdź przez wszystkie obszary. Odpowiedzi pacjenta odsłaniają informacje istotne dla dalszej oceny.</p><div className="questionnaire-banner"><span>FORMULARZ DLA TEGO SZCZEPIENIA</span><strong>{patient.questionnaireTitle}</strong><small>Wersja edukacyjna — odpowiedzi pacjenta są częścią symulowanego przypadku.</small></div></div>
        <div className="patient-dialogue"><span className="dialogue-avatar">🧑🏻</span><div><small>{patient.name} · PACJENT</small><p>„{patient.publicIntroduction}”</p></div></div><div className="questionnaire-progress"><span>POSTĘP KWESTIONARIUSZA</span><strong>{asked.length}/{patient.interviewQuestions.length}</strong><div><i style={{width: (asked.length / patient.interviewQuestions.length * 100) + "%"}}/></div></div>
        <div className="conversation-layout">
          <div className="question-choices">{patient.interviewQuestions.map((item, index) => <button key={item.id} className={activeQuestion === item.id ? "conversation-question active" : asked.includes(item.id) ? "conversation-question answered" : "conversation-question"} onClick={() => ask(item.id)}><span>{asked.includes(item.id) ? "✓" : index + 1}</span>{item.question}<b>{activeQuestion === item.id ? "⌄" : "›"}</b></button>)}</div>
          <div className="patient-answer" aria-live="polite"><span className="answer-label">{question ? "ODPOWIEDŹ PACJENTA" : "TWOJA ROZMOWA"}</span><p>{question ? question.answer : "Wybierz pytanie po lewej stronie, aby rozpocząć wywiad."}</p>{question && <div className="answer-relevance"><strong>Dlaczego to ważne?</strong>{question.relevance}</div>}</div>
        </div>
        <div className="game-card-footer"><span>{asked.length} z {patient.interviewQuestions.length} zebranych informacji</span><button className="game-primary" disabled={asked.length !== patient.interviewQuestions.length} onClick={() => setPhase("decision")}>Podejmij decyzję →</button></div>
      </>}
      {phase === "decision" && <>
        <div className="game-section-head"><span className="game-eyebrow">TWOJA DECYZJA</span><h2>Jaki będzie następny krok?</h2><p>Masz już odpowiedzi pacjenta. Wybierz postępowanie i zobacz konsekwencje.</p></div>
        <div className="decision-context"><strong>Co wiemy?</strong><p>{patient.explanation}</p></div>
        <div className="game-decision-list">
          <button onClick={() => decide("hold")}><span className="decision-icon">Ⅱ</span><span><strong>Wstrzymuję dalsze czynności</strong><small>Uzupełniam informacje i sprawdzam konkretny preparat.</small></span><b>→</b></button>
          <button onClick={() => decide("consult")}><span className="decision-icon">＋</span><span><strong>Kieruję na dodatkową konsultację</strong><small>Gdy po zebraniu danych pozostają wątpliwości.</small></span><b>→</b></button>
          <button className="risky-choice" onClick={() => decide("proceed")}><span className="decision-icon">!</span><span><strong>Przechodzę do podania</strong><small>Decyduję, że zebrane informacje wystarczają.</small></span><b>→</b></button>
        </div>
      </>}
      {phase === "outcome" && <>
        <div className="game-section-head"><span className="game-eyebrow">INFORMACJA ZWROTNA</span><h2>{choice === "hold" ? "Dobra decyzja — bezpieczeństwo przede wszystkim" : choice === "consult" ? "Ostrożne postępowanie" : "Zatrzymaj się — brakuje podstaw"}</h2></div>
        <div className={choice === "hold" ? "decision-feedback success" : "decision-feedback caution"}><strong>{choice === "hold" ? "✓ Prawidłowy wybór w tym scenariuszu" : "Warto przeanalizować ten wybór"}</strong><p>{feedback}</p></div>
        <div className="learning-box"><strong>Wnioski z przypadku</strong>{patient.learningPoints.map((point) => <p key={point}>• {point}</p>)}</div>
        <div className="game-section-head procedure-heading"><span className="game-eyebrow">CO DALEJ?</span><h2>Przebieg po pozytywnej kwalifikacji</h2><p>Ta lista jest dostępna jako ćwiczenie proceduralne. W tym przypadku nie oznacza zgody na podanie szczepionki.</p></div>
        <button className="procedure-toggle" onClick={() => setShowProcedure((value) => !value)}>{showProcedure ? "Zwiń procedurę" : "Przećwicz kolejne czynności"} <span>{showProcedure ? "−" : "+"}</span></button>
        {showProcedure && <div className="procedure-game">
          <div className="procedure-count">KROK {Math.min(procedureStep + 1, procedure.length)} / {procedure.length}</div>
          {procedureStep < procedure.length ? <><h3>{procedure[procedureStep][0]}</h3><p>{procedure[procedureStep][1]}</p><button className="game-primary" onClick={() => setProcedureStep((n) => Math.min(n + 1, procedure.length))}>Rozumiem, następny krok →</button></> : <div className="procedure-complete">✓ Zapoznałeś się z pełną listą czynności.</div>}
        </div>}
        <div className="game-card-footer"><span>Wynik: {score} pkt · Błędne decyzje: {mistakes}</span><button className="game-primary" onClick={reset}>Rozpocznij ponownie ↻</button></div>
      </>}
    </section></>}
    <details className="game-sources"><summary>Materiały edukacyjne i źródła</summary><p>W projekcie wykorzystujemy odrębne wzory kwestionariuszy zależnie od rodzaju szczepienia. Materiały mgr.farm obejmują m.in. formularz ogólny, grypa/RSV/COVID-19, półpasiec, szczepionki atenuowane, zgodę na szczepienie oraz klauzulę informacyjną.</p><a href="https://mgr.farm/zaszczep-swiadomosc/do-pobrania/" target="_blank" rel="noreferrer">mgr.farm — formularze i materiały do pobrania ↗</a><p>Zakres czynności zależy od aktualnych przepisów, ChPL, kompetencji i procedur placówki.</p><a href="https://www.gov.pl/web/gis/wytyczne-i-zalecenia-gis-i-gif-dla-punktow-szczepien" target="_blank" rel="noreferrer">GIS/GIF — wytyczne dla punktów szczepień</a><a href="https://www.gov.pl/web/gis/szczepienia-zalecane-w-aptekach-bezpieczna-i-wygodna-forma-profilaktyki" target="_blank" rel="noreferrer">GIS — szczepienia zalecane w aptekach</a><a href="https://www.gov.pl/web/zdrowie/realizacja-swiadczen-w-aptekach-i-poz" target="_blank" rel="noreferrer">Ministerstwo Zdrowia — świadczenia w aptekach</a></details>
    <section className="learning-library">
      <div className="learning-library-heading"><span className="game-eyebrow">BAZA WIEDZY</span><h2>Procedury i sytuacje w punkcie szczepień</h2><p>Materiały szkoleniowe opracowane na podstawie publicznie dostępnych dokumentów mgr.farm. Otwórz wybrany moduł, aby przejrzeć najważniejsze zagadnienia.</p></div>
      <div className="learning-library-list">
        {learningSections.map((section) => <details className="learning-module" key={section.id}>
          <summary><span>{section.title}</span><b>＋</b></summary>
          <div className="learning-module-body"><p>{section.intro}</p><ul>{section.points.map((point) => <li key={point}>{point}</li>)}</ul><a href={section.sourceUrl} target="_blank" rel="noreferrer">{section.sourceLabel} ↗</a></div>
        </details>)}
      </div>
      <div className="learning-further"><strong>Materiały źródłowe</strong>{furtherMaterials.map((material) => <a key={material.title} href={material.url} target="_blank" rel="noreferrer">{material.title} ↗</a>)}</div>
    </section>
    <footer className="game-disclaimer">Vaccination Quest to symulator edukacyjny, nie system kwalifikacji ani instrukcja kliniczna. Nie zastępuje aktualnej ChPL, szkolenia ani procedur placówki.</footer>
  </main>;
}
