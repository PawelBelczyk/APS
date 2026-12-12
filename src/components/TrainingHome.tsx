import type { PatientCase } from "../data/cases/shared";
import type { LearningProgress } from "../features/progress/learningProgress";
import { getScenariosForReview, summarizeLearningProgress } from "../features/progress/learningProgress";
import { learningTracks } from "../data/learningCurriculum";

type Props = {
  patients: PatientCase[];
  selectedPatientId: string;
  learningProgress: LearningProgress;
  onSelectPatient: (patientId: string) => void;
  onStart: (patientId?: string) => void;
};

export default function TrainingHome({ patients, selectedPatientId, learningProgress, onSelectPatient, onStart }: Props) {
  const patient = patients.find((item) => item.id === selectedPatientId) ?? patients[0];
  const progressSummary = summarizeLearningProgress(learningProgress);
  const selectedProgress = learningProgress.scenarios[patient.id];
  const reviewScenarioIds = getScenariosForReview(learningProgress, patients.map((item) => item.id));
  const reviewPatients = patients.filter((item) => reviewScenarioIds.includes(item.id));

  return (
    <section className="training-home">
      <div className="training-home-heading">
        <div>
          <span className="game-eyebrow">PRAKTYCZNA EDUKACJA FARMACEUTY</span>
          <h1>Przećwicz wizytę. Zrozum decyzję. Zapamiętaj najważniejsze.</h1>
          <p>Realistyczne przypadki z aptecznego punktu szczepień. Bez rozbudowanych formularzy i zbędnych ekranów — skup się na rozmowie z pacjentem i uzasadnieniu postępowania.</p>
        </div>
        <div className="training-time">
          <strong>10–15</strong>
          <span>min treningu</span>
        </div>
      </div>

      <div className="training-case-picker">
        <div className="training-case-picker-heading">
          <div>
            <span className="training-kicker">WYBIERZ PRZYPADEK</span>
            <h2>Od którego pacjenta zaczynamy?</h2>
          </div>
          <span className="training-case-count">{patients.length} przypadków</span>
        </div>
        <label className="training-select-label" htmlFor="training-patient">
          Przypadek szkoleniowy
          <select id="training-patient" value={selectedPatientId} onChange={(event) => onSelectPatient(event.target.value)}>
            {patients.map((item, index) => (
              <option key={item.id} value={item.id}>{index + 1}. {item.requestedVaccine} · {item.age} lat · {item.name}</option>
            ))}
          </select>
        </label>

        <article className="training-patient-preview">
          <div className="training-patient-avatar" aria-hidden="true">{patient.name.split(" ").map((part) => part[0]).join("").slice(0, 2)}</div>
          <div className="training-patient-copy">
            <span className="training-kicker">PACJENT</span>
            <h3>{patient.name}, {patient.age} lat</h3>
            <p className="training-vaccine-label">{patient.requestedVaccine}</p>
            <p className="training-patient-intro">„{patient.publicIntroduction}”</p>
            {selectedProgress && <p className="training-patient-progress">Twoje próby: {selectedProgress.attempts} · poprawne decyzje: {selectedProgress.correctDecisions} · najlepszy wynik: {selectedProgress.bestScore} pkt</p>}
          </div>
        </article>

        <button className="game-primary training-start-button" type="button" onClick={() => onStart()}>
          Rozpocznij trening <span>→</span>
        </button>
      </div>

      {reviewPatients.length > 0 && (
        <section className="training-review-card" aria-labelledby="training-review-title">
          <div>
            <span className="training-kicker">WARTO WRÓCIĆ</span>
            <h2 id="training-review-title">Przypadki do powtórki</h2>
            <p>W tych scenariuszach skuteczność wyboru kolejnego kroku jest niższa niż 80%. Powtórz je, aby utrwalić rozumowanie.</p>
          </div>
          <ul>
            {reviewPatients.map((item) => {
              const stats = learningProgress.scenarios[item.id];
              const accuracy = Math.round((stats.correctDecisions / stats.attempts) * 100);
              return (
                <li key={item.id}>
                  <span><strong>{item.requestedVaccine}</strong><small>{item.name} · {stats.attempts} prób</small></span>
                  <span className="training-review-accuracy">{accuracy}%</span>
                  <button type="button" onClick={() => onStart(item.id)}>Powtórz →</button>
                </li>
              );
            })}
          </ul>
          <small>Wskaźnik dotyczy wyłącznie końcowego wyboru w scenariuszu — nie ocenia całej kompetencji klinicznej.</small>
        </section>
      )}

      {progressSummary.totalAttempts > 0 && <section className="training-progress-card" aria-label="Zapisany postęp nauki">
        <div><span className="training-kicker">TWÓJ POSTĘP</span><strong>{progressSummary.attemptedScenarios} / {patients.length} przypadków przećwiczonych</strong></div>
        <div className="training-progress-stats">
          <span><b>{progressSummary.totalAttempts}</b> ukończonych prób</span>
          <span><b>{progressSummary.correctDecisions}</b> poprawnych decyzji</span>
          <span><b>{progressSummary.totalScore}</b> zdobytych punktów</span>
        </div>
        <small>Dane są zapisywane lokalnie w tej przeglądarce. Nie są wysyłane na serwer.</small>
      </section>}

      <section className="training-curriculum" aria-labelledby="training-curriculum-title">
        <div className="training-method-heading">
          <span className="training-kicker">PROGRAM EDUKACYJNY</span>
          <h2 id="training-curriculum-title">Kompetencje, które rozwijasz</h2>
          <p>Każdy moduł określa, czego masz się nauczyć i na co zwracać uwagę podczas ćwiczeń.</p>
        </div>
        <div className="training-curriculum-grid">
          {learningTracks.map((track, index) => (
            <article className="training-curriculum-item" key={track.id}>
              <span className="training-curriculum-number">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h3>{track.title}</h3>
                <p>{track.purpose}</p>
                <details>
                  <summary>Cele nauczania</summary>
                  <ul>{track.objectives.map((objective) => <li key={objective}>{objective}</li>)}</ul>
                  <p><strong>Ćwiczenie:</strong> {track.practice}</p>
                  <p className="training-curriculum-boundary"><strong>Granica:</strong> {track.evidenceBoundary}</p>
                </details>
              </div>
            </article>
          ))}
        </div>
      </section>

      <div className="training-method">
        <div className="training-method-heading">
          <span className="training-kicker">JAK WYGLĄDA TRENING</span>
          <h2>Jedna wizyta, cztery praktyczne kroki</h2>
        </div>
        <ol className="training-steps">
          <li><span>01</span><div><strong>Rozmowa</strong><small>Poznaj pacjenta i ustal tylko informacje istotne dla przypadku.</small></div></li>
          <li><span>02</span><div><strong>Ocena</strong><small>Sprawdź dane, niepewności i reguły właściwe dla szczepionki.</small></div></li>
          <li><span>03</span><div><strong>Decyzja</strong><small>Wybierz bezpieczny kolejny krok i poznaj jego uzasadnienie.</small></div></li>
          <li><span>04</span><div><strong>Wnioski</strong><small>Zapamiętaj praktyczne wskazówki i przejdź do kolejnego przypadku.</small></div></li>
        </ol>
      </div>

      <p className="training-home-note">To ćwiczenie edukacyjne. Czas treningu nie jest limitem kwalifikacji ani wykonania świadczenia. W praktyce niezbędne czynności, obserwacja i dokumentacja muszą zmieścić się w organizacji pracy punktu, bez pomijania wymagań bezpieczeństwa.</p>
    </section>
  );
}
