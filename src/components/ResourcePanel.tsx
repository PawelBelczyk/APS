import { learningSections, furtherMaterials } from "../data/learningMaterials";
import type { QualificationAlgorithm } from "../data/qualification/types";
import { AlgorithmEvidenceList } from "./visit/AlgorithmEvidenceList";
import { VaccineLibrary } from "./VaccineLibrary";

type Props = {
  panel: "knowledge" | "sources" | null;
  activeAlgorithm: QualificationAlgorithm | null;
  onClose: () => void;
};

export function ResourcePanel({ panel, activeAlgorithm, onClose }: Props) {
  if (!panel) return null;

  return (
    <div
      className="resource-overlay"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="resource-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="resource-dialog-title"
      >
        <header className="resource-dialog-header">
          <div>
            <span className="game-eyebrow">
              {panel === "knowledge"
                ? "MATERIAŁY EDUKACYJNE"
                : "DOKUMENTACJA I ODNIESIENIA"}
            </span>
            <h2 id="resource-dialog-title">
              {panel === "knowledge" ? "Baza wiedzy" : "Materiały źródłowe"}
            </h2>
          </div>
          <button
            className="resource-close"
            type="button"
            aria-label="Zamknij panel"
            onClick={onClose}
          >
            ×
          </button>
        </header>

        {panel === "knowledge" ? (
          <>
            <div className="learning-library-heading">
              <h3>Procedury i sytuacje w punkcie szczepień</h3>
              <p>
                Materiały szkoleniowe opracowane na podstawie publicznie dostępnych
                dokumentów. Wybierz moduł, aby przejrzeć najważniejsze zagadnienia.
              </p>
            </div>
            <div className="learning-library-list">
              {learningSections.map((section) => (
                <details className="learning-module" key={section.id}>
                  <summary>
                    <span>{section.title}</span>
                    <b>＋</b>
                  </summary>
                  <div className="learning-module-body">
                    <p>{section.intro}</p>
                    <ul>
                      {section.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                    <a href={section.sourceUrl} target="_blank" rel="noreferrer">
                      {section.sourceLabel} ↗
                    </a>
                  </div>
                </details>
              ))}
            </div>
            <VaccineLibrary />
          </>
        ) : (
          <>
            <p className="resource-intro">
              Źródła i dokumenty pomocnicze wykorzystywane przy opracowaniu materiałów
              oraz organizacji szczepień. Aktualność wymaga każdorazowej weryfikacji.
            </p>
            {activeAlgorithm && (
              <AlgorithmEvidenceList algorithmId={activeAlgorithm.id} />
            )}
            <div className="resource-link-list">
              <a
                href="https://mgr.farm/zaszczep-swiadomosc/do-pobrania/"
                target="_blank"
                rel="noreferrer"
              >
                <strong>mgr.farm — formularze i materiały do pobrania</strong>
                <span>Kwestionariusze, zgody i materiały edukacyjne</span>
              </a>
              <a
                href="https://www.gov.pl/web/gis/wytyczne-i-zalecenia-gis-i-gif-dla-punktow-szczepien"
                target="_blank"
                rel="noreferrer"
              >
                <strong>GIS/GIF — wytyczne dla punktów szczepień</strong>
              </a>
              <a
                href="https://www.gov.pl/web/gis/szczepienia-zalecane-w-aptekach-bezpieczna-i-wygodna-forma-profilaktyki"
                target="_blank"
                rel="noreferrer"
              >
                <strong>GIS — szczepienia zalecane w aptekach</strong>
              </a>
              <a
                href="https://www.gov.pl/web/zdrowie/realizacja-swiadczen-w-aptekach-i-poz"
                target="_blank"
                rel="noreferrer"
              >
                <strong>Ministerstwo Zdrowia — świadczenia w aptekach</strong>
              </a>
              <a
                href="https://www.nfz.gov.pl/aktualnosci/aktualnosci-centrali/szczepienia-w-aptece-2026-pelna-lista-szczepien-dla-doroslych-finansowanych-przez-nfz,8892.html"
                target="_blank"
                rel="noreferrer"
              >
                <strong>NFZ — wykaz szczepień w aptekach (2026)</strong>
              </a>
              {furtherMaterials.map((material) => (
                <a
                  key={material.title}
                  href={material.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  <strong>{material.title}</strong>
                </a>
              ))}
            </div>
            <p className="resource-disclaimer">
              Zakres czynności zależy od aktualnych przepisów, Charakterystyki
              Produktu Leczniczego (ChPL), kompetencji zawodowych i procedur placówki.
              Materiały APS mają charakter edukacyjny.
            </p>
          </>
        )}
      </section>
    </div>
  );
}
