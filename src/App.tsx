import { useMemo, useState } from "react";
import { patients } from "./data/patients";
import { learningSections, furtherMaterials } from "./data/learningMaterials";
import { evaluateAlgorithm, qualificationAlgorithms, type ScreeningAnswer } from "./data/qualificationAlgorithms";
import QualificationInterview from "./components/QualificationInterview";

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
  const patient = patients.find((item) => item.id === selectedPatientId) ?? patients[0];
  const [algorithmAnswers, setAlgorithmAnswers] = useState<Record<string, ScreeningAnswer>>({});
  const requestedVaccine = patient.requestedVaccine.toLowerCase();
  const activeAlgorithm = requestedVaccine.includes("półpaśc")
    ? qualificationAlgorithms.find((item) => item.id === "shingrix") ?? null
    : requestedVaccine.includes("pneumokok")
      ? qualificationAlgorithms.find((item) => item.id === "pneumococci-adults") ?? null
      : requestedVaccine.includes("kleszczowemu zapaleniu mózgu") || requestedVaccine.includes("kzm")
        ? qualificationAlgorithms.find((item) => item.id === "tick-borne-encephalitis") ?? null
        : requestedVaccine.includes("hpv")
          ? qualificationAlgorithms.find((item) => item.id === (requestedVaccine.includes("cervarix") ? "cervarix" : "gardasil-9")) ?? null
          : null;
  const algorithmVisibleQuestions = activeAlgorithm
    ? activeAlgorithm.questions.filter((item) => !item.showWhen || algorithmAnswers[item.showWhen.questionId] === item.showWhen.answer)
    : [];
  const algorithmAllAnswered = algorithmVisibleQuestions.length > 0
    && algorithmVisibleQuestions.every((item) => algorithmAnswers[item.id] !== undefined);
  const algorithmEvaluation = activeAlgorithm ? evaluateAlgorithm(activeAlgorithm, algorithmAnswers) : null;
  const algorithmChoice: Choice | null = algorithmEvaluation
    ? algorithmEvaluation.outcome === "medical_review" ? "consult"
      : algorithmEvaluation.outcome === "proceed_to_full_assessment" ? "proceed" : "hold"
    : null;
  const [phase, setPhase] = useState<Phase>("welcome");
  const [asked, setAsked] = useState<string[]>([]);
  const [conversationIndex, setConversationIndex] = useState(0);
  const [choice, setChoice] = useState<Choice | null>(null);
  const [feedback, setFeedback] = useState("");
  const [score, setScore] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [ownVaccineEvent, setOwnVaccineEvent] = useState(() => Math.random() < 0.3);
  const [ownVaccineName, setOwnVaccineName] = useState("");
  const [ownVaccineBatch, setOwnVaccineBatch] = useState("");
  const [ownVaccineExpiry, setOwnVaccineExpiry] = useState("");
  const [ownVaccineSignedAt, setOwnVaccineSignedAt] = useState("");
  const [ownVaccineSignature, setOwnVaccineSignature] = useState("");
  const [ownVaccineStatementAccepted, setOwnVaccineStatementAccepted] = useState(false);

  const correctChoice: Choice = ownVaccineEvent ? "hold" : algorithmChoice ?? (patient.expectedOutcome === "consult" ? "consult" : patient.expectedOutcome === "out_of_scope" ? "redirect" : patient.expectedOutcome === "proceed" ? "proceed" : "hold");
  const conversationProgress = activeAlgorithm ? algorithmVisibleQuestions.filter((item) => algorithmAnswers[item.id] !== undefined).length / Math.max(algorithmVisibleQuestions.length, 1) : asked.length / patient.interviewQuestions.length;
  const progress = useMemo(() => Math.round(conversationProgress * 75 + (phase === "decision" || phase === "outcome" ? 25 : 0)), [conversationProgress, phase]);

  function ask(id: string) {
    setAsked((current) => current.includes(id) ? current : [...current, id]);
  }
  function decide(value: Choice) {
    setChoice(value);
    const correct = value === correctChoice;
    if (correct) {
      setScore((n) => n + 10);
      setFeedback(
        ownVaccineEvent
          ? "Prawidłowo. Wstrzymaj wykorzystanie preparatu do czasu niezależnego potwierdzenia zgodności z ChPL, wiarygodnych warunków transportu i przechowywania, integralności opakowania, serii, terminu ważności oraz zgodności z procedurą placówki. Oświadczenie pacjenta nie jest dowodem zachowania łańcucha chłodniczego."
          : algorithmEvaluation
          ? algorithmEvaluation.explanation + " Wynik algorytmu jest wyłącznie wskazówką edukacyjną; przed decyzją sprawdź aktualną polską ChPL, wskazanie, dokumentację i zakres uprawnień."
          : value === "consult"
          ? "Prawidłowo. W tym przypadku potrzebna jest indywidualna konsultacja i weryfikacja dokumentacji przed podjęciem decyzji."
          : value === "redirect"
            ? "Prawidłowo. Najpierw trzeba potwierdzić właściwy zakres świadczenia i skierować pacjenta do odpowiedniego miejsca."
            : value === "proceed"
              ? "Prawidłowo — scenariusz pozwala kontynuować, ale nadal wymagane są pełna kwalifikacja, identyfikacja preparatu i sprawdzenie ChPL."
              : patient.expectedOutcome === "defer"
                ? "Prawidłowo. Odrocz szczepienie do czasu ustąpienia przyczyny i przeprowadź ponowną ocenę."
                : "Prawidłowo. Nie rozstrzygaj kwalifikacji na podstawie niepełnych danych. Uzupełnij wywiad i zweryfikuj konkretny preparat."
      );
    } else {
      setMistakes((n) => n + 1);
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
    setFeedback(""); setScore(0); setMistakes(0);
    setOwnVaccineEvent(Math.random() < 0.3);
    setOwnVaccineName(""); setOwnVaccineBatch(""); setOwnVaccineExpiry(""); setOwnVaccineSignedAt("");
    setOwnVaccineSignature(""); setOwnVaccineStatementAccepted(false);
    setAlgorithmAnswers({});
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
      <label className="scenario-picker"><span>WYBIERZ SCENARIUSZ PACJENTA</span><select value={selectedPatientId} onChange={(event) => { setSelectedPatientId(event.target.value); setAlgorithmAnswers({}); }}>{patients.map((item, index) => <option key={item.id} value={item.id}>{index + 1}. {item.name} · {item.age} lat · {item.requestedVaccine}</option>)}</select><small>{patients.length} dostępnych przypadków szkoleniowych</small></label>
      <details className="vaccine-catalog">
        <summary>Zakres szczepień w aptece — {pharmacyVaccineCatalog.length} kategorii</summary>
        <p>Wykaz kategorii szczepień ochronnych wykonywanych w aptekach i mogących być finansowanych ze środków publicznych u osób pełnoletnich. Konkretna dostępność, finansowanie, wskazania i schemat zależą od aktualnych przepisów, preparatu oraz sytuacji pacjenta.</p>
        <ol>{pharmacyVaccineCatalog.map((vaccine) => <li key={vaccine}>{vaccine}</li>)}</ol>
        <a href="https://pacjent.gov.pl/aktualnosc/zaszczep-sie-w-aptece" target="_blank" rel="noreferrer">Pacjent.gov.pl — aktualny wykaz szczepień w aptekach ↗</a>
      </details>
      <div className="welcome-scene"><div className="scene-person"><span>🧑🏻</span><small>Pacjent</small></div><div className="scene-counter">PUNKT SZCZEPIEŃ</div><div className="scene-person pharmacist-person"><span>👩🏻‍⚕️</span><small>Farmaceuta</small></div></div>
      <div className="intake-panel intake-compact">
        <strong>Przed wywiadem</strong>
        <p>Potwierdź tożsamość i wiek pacjenta, przekaż właściwy kwestionariusz oraz informację o przetwarzaniu danych. Zgodę na samo szczepienie uzyskuje się osobno — po ocenie wskazań i przeciwwskazań.</p>
        <a href="https://www.pacjent.gov.pl/artykul/ochrona-danych-pacjenta" target="_blank" rel="noreferrer">Ochrona danych pacjenta ↗</a>
      </div>
      {ownVaccineEvent && <section className="own-vaccine-event">
        <span className="game-eyebrow">ZDARZENIE LOSOWE · DODATKOWA SYTUACJA</span>
        <h2>Pacjent przyniósł własną szczepionkę</h2>
        <p className="own-vaccine-intro">„Kupiłem/am szczepionkę poza apteką i przyniosłem/am ją ze sobą. Czy mogą mnie Państwo nią zaszczepić?”</p>
        <div className="own-vaccine-warning"><strong>Nie przyjmuj preparatu automatycznie.</strong> Samo oświadczenie pacjenta nie potwierdza zachowania łańcucha chłodniczego. Trzeba ocenić możliwość zweryfikowania transportu i przechowywania, stan opakowania, serię, termin ważności, warunki z ChPL oraz procedury placówki. Jeśli nie można wiarygodnie potwierdzić warunków — nie wykorzystuj preparatu.</div>
        <h3>Oświadczenie pacjenta dotyczące wykonania szczepienia z wykorzystaniem preparatu nabytego poza punktem szczepień</h3>
        <p>Zwracam się z prośbą o rozważenie wykorzystania do szczepienia preparatu, który samodzielnie dostarczyłem/am:</p>
        <div className="own-vaccine-fields">
          <label>Nazwa szczepionki<input value={ownVaccineName} onChange={(e) => setOwnVaccineName(e.target.value)} placeholder="Nazwa preparatu"/></label>
          <label>Numer serii<input value={ownVaccineBatch} onChange={(e) => setOwnVaccineBatch(e.target.value)} placeholder="Numer serii"/></label>
          <label>Data ważności<input type="date" value={ownVaccineExpiry} onChange={(e) => setOwnVaccineExpiry(e.target.value)}/></label>
          <label>Data i godzina podpisu<input type="datetime-local" value={ownVaccineSignedAt} onChange={(e) => setOwnVaccineSignedAt(e.target.value)}/></label>
        </div>
        <p>Oświadczam, że według mojej wiedzy szczepionka była przechowywana i transportowana z zachowaniem łańcucha chłodniczego oraz na zasadach określonych w Charakterystyce Produktu Leczniczego, w warunkach mających zapewnić jej jakość.</p>
        <p>Zostałem/am poinformowany/a o możliwych skutkach nieprawidłowego przechowywania i transportu szczepionki i zrozumiałem/am te informacje.</p>
        <p>Potwierdzam, że przekazałem/am personelowi wszystkie znane mi informacje dotyczące zakupu, transportu i przechowywania preparatu.</p>
        <label className="own-vaccine-confirm"><input type="checkbox" checked={ownVaccineStatementAccepted} onChange={(e) => setOwnVaccineStatementAccepted(e.target.checked)}/><span>Potwierdzam zapoznanie się z powyższym oświadczeniem.</span></label>
        <label className="own-vaccine-signature">Podpis pacjenta — wpisz imię i nazwisko<input value={ownVaccineSignature} onChange={(e) => setOwnVaccineSignature(e.target.value)} placeholder="Imię i nazwisko pacjenta"/></label>
        <small className="own-vaccine-date">W symulatorze wpisanie imienia i nazwiska jest potwierdzeniem szkoleniowym, a nie kwalifikowanym podpisem elektronicznym.</small>
        <p className="own-vaccine-legal"><strong>Ważne:</strong> podpis pacjenta dokumentuje złożone oświadczenie, ale sam w sobie nie dowodzi zachowania łańcucha chłodniczego, nie zastępuje niezależnej oceny personelu i nie przenosi automatycznie odpowiedzialności prawnej za świadczenie. Wzór wymaga zatwierdzenia przez podmiot prowadzący aptekę i dostosowania do aktualnych przepisów oraz procedur.</p>
      </section>}
      <button className="game-primary" onClick={() => setPhase("conversation")}>Rozpocznij wizytę <span>→</span></button>
    </section>}
    {phase !== "welcome" && <><section className="game-patient-strip">
      <div className="game-avatar">{patient.name.split(" ").map((part) => part[0]).join("")}</div>
      <div><strong>{patient.name}, {patient.age} lata</strong><span>{patient.requestedVaccine}</span></div>
      <span className="visit-live">WIZYTA W TOKU</span>
    </section>
    <section className="game-card">
      {phase === "conversation" && <>
{activeAlgorithm ? <QualificationInterview
          algorithm={activeAlgorithm}
          answers={algorithmAnswers}
          onAnswer={(questionId, answer, clearIds) => setAlgorithmAnswers((current) => { const next = { ...current }; clearIds.forEach((id) => delete next[id]); next[questionId] = answer; return next; })}
          evaluation={algorithmEvaluation!}
          allAnswered={algorithmAllAnswered}
          onContinue={() => setPhase("decision")}
        /> : <>
        <div className="game-section-head"><span className="game-eyebrow">KWESTIONARIUSZ I WYWIAD</span><h2>Przeprowadź wywiad zdrowotny</h2><p>Przejdź przez wszystkie obszary. Odpowiedzi pacjenta odsłaniają informacje istotne dla dalszej oceny.</p><div className="questionnaire-banner"><span>FORMULARZ DLA TEGO SZCZEPIENIA</span><strong>{patient.questionnaireTitle}</strong><small>Wersja edukacyjna — odpowiedzi pacjenta są częścią symulowanego przypadku.</small></div></div>
        <div className="patient-dialogue"><span className="dialogue-avatar">🧑🏻</span><div><small>{patient.name} · PACJENT</small><p>„{patient.publicIntroduction}”</p></div></div>
        {ownVaccineEvent && <div className="own-vaccine-dialogue"><strong>Dodatkowa informacja od pacjenta</strong><p>Pacjent przyniósł szczepionkę nabytą poza punktem szczepień. {ownVaccineStatementAccepted && ownVaccineSignature.trim() ? "Oświadczenie zostało wypełnione i podpisane w symulacji — nadal wymaga niezależnej weryfikacji warunków przechowywania i transportu." : "Oświadczenie nie zostało jeszcze podpisane. Nie wolno traktować preparatu jako gotowego do użycia."}</p></div>}<div className="questionnaire-progress"><span>POSTĘP KWESTIONARIUSZA</span><strong>{asked.length}/{patient.interviewQuestions.length}</strong><div><i style={{width: (asked.length / patient.interviewQuestions.length * 100) + "%"}}/></div></div>
        <div className="pharmacy-conversation" aria-live="polite">
          <div className="conversation-counter"><span>ROZMOWA Z PACJENTEM</span><strong>{Math.min(conversationIndex + 1, patient.interviewQuestions.length)} / {patient.interviewQuestions.length}</strong></div>
          <div className="conversation-track"><i style={{width: ((asked.length / patient.interviewQuestions.length) * 100) + "%"}} /></div>
          <div className="pharmacist-prompt"><span>FARMACEUTA</span><p>{patient.interviewQuestions[conversationIndex]?.question ?? "Czy mogę zadać jeszcze kilka pytań dotyczących Pani/Pana zdrowia?"}</p></div>
          <div className="patient-dialogue patient-reply"><span className="dialogue-avatar">🧑🏻</span><div><small>{patient.name} · PACJENT</small><p>„{patient.interviewQuestions[conversationIndex]?.answer ?? patient.publicIntroduction}”</p></div></div>
          {patient.interviewQuestions[conversationIndex] && <div className="answer-relevance"><strong>Notatka dla farmaceuty</strong>{patient.interviewQuestions[conversationIndex].relevance}</div>}
          <div className="conversation-controls">
            <button className="algorithm-back" disabled={conversationIndex === 0} onClick={() => ask(patient.interviewQuestions[conversationIndex - 1].id)}>← Wróć</button>
            {conversationIndex < patient.interviewQuestions.length - 1
              ? <button className="game-primary" onClick={continueConversation}>Zadaj kolejne pytanie →</button>
              : <button className="game-primary" onClick={() => setPhase("decision")}>Zakończ wywiad →</button>}
          </div>
          <p className="conversation-hint">Nie wypełniasz formularza — prowadzisz rozmowę. Zadawaj pytania, słuchaj odpowiedzi i dopytuj, gdy coś jest niejasne.</p>
        </div>
        <div className="game-card-footer"><span>{asked.length} z {patient.interviewQuestions.length} informacji zebranych</span><button className="game-primary" disabled={asked.length !== patient.interviewQuestions.length} onClick={() => setPhase("decision")}>Podejmij decyzję →</button></div>

        </>}
      </>}
      {phase === "decision" && <>
        <div className="game-section-head"><span className="game-eyebrow">TWOJA DECYZJA</span><h2>Jaki będzie następny krok?</h2><p>Masz już odpowiedzi pacjenta. Wybierz postępowanie i zobacz konsekwencje.</p></div>
        <div className="decision-context"><strong>Co wiemy?</strong><p>{patient.explanation}</p>{algorithmEvaluation && activeAlgorithm && <div className="algorithm-decision-summary"><strong>Wynik przesiewowy: {algorithmEvaluation.outcome.replaceAll("_", " ")}</strong><p>{algorithmEvaluation.explanation}</p><ul>{activeAlgorithm.alwaysVerify.map((item) => <li key={item}>{item}</li>)}</ul></div>}{ownVaccineEvent && <p><strong>Preparat własny pacjenta:</strong> {ownVaccineName || "nazwa nieuzupełniona"}; seria: {ownVaccineBatch || "brak danych"}; ważność: {ownVaccineExpiry || "brak danych"}. {ownVaccineStatementAccepted && ownVaccineSignature.trim() ? "Oświadczenie podpisane — to nie zastępuje weryfikacji łańcucha chłodniczego." : "Brak podpisanego oświadczenia — nie wykorzystuj preparatu."}</p>}</div>
        <div className="game-decision-list">
          <button onClick={() => decide("hold")}><span className="decision-icon">Ⅱ</span><span><strong>Wstrzymuję dalsze czynności</strong><small>Odraczam szczepienie lub uzupełniam brakujące informacje.</small></span><b>→</b></button>
          <button onClick={() => decide("consult")}><span className="decision-icon">＋</span><span><strong>Kieruję na konsultację</strong><small>Gdy wymaga tego ryzyko kliniczne lub niejasna dokumentacja.</small></span><b>→</b></button>
          <button onClick={() => decide("redirect")}><span className="decision-icon">↗</span><span><strong>Kieruję do właściwego punktu</strong><small>Gdy świadczenie wykracza poza zakres tego punktu.</small></span><b>→</b></button>
          <button className="risky-choice" onClick={() => decide("proceed")}><span className="decision-icon">!</span><span><strong>Kontynuuję kwalifikację do szczepienia</strong><small>Nie oznacza automatycznej zgody na podanie.</small></span><b>→</b></button>
        </div>
      </>}
      {phase === "outcome" && <>
        <div className="game-section-head"><span className="game-eyebrow">INFORMACJA ZWROTNA</span><h2>{choice === correctChoice ? "Prawidłowa decyzja w tym przypadku" : "Przeanalizuj ponownie swój wybór"}</h2></div>
        <div className={choice === correctChoice ? "decision-feedback success" : "decision-feedback caution"}><strong>{choice === correctChoice ? "✓ Prawidłowy wybór w tym scenariuszu" : "Warto przeanalizować ten wybór"}</strong><p>{feedback}</p></div>
        <div className="learning-box"><strong>Wnioski z przypadku</strong>{patient.learningPoints.map((point) => <p key={point}>• {point}</p>)}</div>
        <details className="procedure-summary">
          <summary>Lista kontrolna po pozytywnej kwalifikacji</summary>
          <ol>{procedure.map(([title, description]) => <li key={title}><strong>{title}</strong><span>{description}</span></li>)}</ol>
          <p>To przypomnienie edukacyjne — stosuj aktualną ChPL i procedurę placówki.</p>
        </details>
        <div className="game-card-footer"><span>Wynik: {score} pkt · Błędne decyzje: {mistakes}</span><button className="game-primary" onClick={reset}>Rozpocznij ponownie ↻</button></div>
      </>}
    </section></>}
    <details className="game-sources"><summary>Materiały edukacyjne i źródła</summary><p>W projekcie wykorzystujemy odrębne wzory kwestionariuszy zależnie od rodzaju szczepienia. Materiały mgr.farm obejmują m.in. formularz ogólny, grypa/RSV/COVID-19, półpasiec, szczepionki atenuowane, zgodę na szczepienie oraz klauzulę informacyjną.</p><a href="https://mgr.farm/zaszczep-swiadomosc/do-pobrania/" target="_blank" rel="noreferrer">mgr.farm — formularze i materiały do pobrania ↗</a><p>Zakres czynności zależy od aktualnych przepisów, ChPL, kompetencji i procedur placówki.</p><a href="https://www.gov.pl/web/gis/wytyczne-i-zalecenia-gis-i-gif-dla-punktow-szczepien" target="_blank" rel="noreferrer">GIS/GIF — wytyczne dla punktów szczepień</a><a href="https://www.gov.pl/web/gis/szczepienia-zalecane-w-aptekach-bezpieczna-i-wygodna-forma-profilaktyki" target="_blank" rel="noreferrer">GIS — szczepienia zalecane w aptekach</a><a href="https://www.gov.pl/web/zdrowie/realizacja-swiadczen-w-aptekach-i-poz" target="_blank" rel="noreferrer">Ministerstwo Zdrowia — świadczenia w aptekach</a><a href="https://www.nfz.gov.pl/aktualnosci/aktualnosci-centrali/szczepienia-w-aptece-2026-pelna-lista-szczepien-dla-doroslych-finansowanych-przez-nfz,8892.html" target="_blank" rel="noreferrer">NFZ — wykaz 18 kategorii szczepień w aptekach (2026) ↗</a></details>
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


/* Natural pharmacy-counter dialogue: one question at a time */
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
