import type { PatientCase } from "../data/cases/shared";

type Props = {
  patients: PatientCase[];
  selectedPatientId: string;
  onSelectPatient: (patientId: string) => void;
  onStart: () => void;
};

export default function TrainingHome({ patients, selectedPatientId, onSelectPatient, onStart }: Props) {
  const patient = patients.find((item) => item.id === selectedPatientId) ?? patients[0];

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
          </div>
        </article>

        <button className="game-primary training-start-button" type="button" onClick={onStart}>
          Rozpocznij trening <span>→</span>
        </button>
      </div>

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
