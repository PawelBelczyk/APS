import { useMemo, useState } from "react";
import { qualificationAlgorithms } from "../data/qualificationAlgorithms";
import type {
  QualificationAlgorithm,
  QualificationPathway,
} from "../data/qualification/types";

type PathwayFilter = "all" | QualificationPathway;

function searchableText(algorithm: QualificationAlgorithm): string {
  return [
    algorithm.vaccine,
    algorithm.product,
    algorithm.productId,
    algorithm.indicationSummary,
    ...(algorithm.learningPoints ?? []),
    ...algorithm.sources.flatMap((source) => [source.label, ...source.sections]),
  ]
    .join(" ")
    .toLocaleLowerCase("pl");
}

/**
 * Educational index of draft algorithm material.
 * It deliberately exposes review status and never describes an algorithm as validated.
 */
export function VaccineLibrary() {
  const [query, setQuery] = useState("");
  const [pathway, setPathway] = useState<PathwayFilter>("all");

  const algorithms = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase("pl");
    return qualificationAlgorithms
      .filter((algorithm) => pathway === "all" || algorithm.pathway === pathway)
      .filter(
        (algorithm) =>
          !normalizedQuery || searchableText(algorithm).includes(normalizedQuery),
      )
      .sort(
        (a, b) =>
          a.vaccine.localeCompare(b.vaccine, "pl") ||
          a.product.localeCompare(b.product, "pl"),
      );
  }, [pathway, query]);

  return (
    <section className="vaccine-library" aria-labelledby="vaccine-library-title">
      <div className="vaccine-library-heading">
        <div>
          <span className="training-kicker">KATALOG MATERIAŁÓW ROBOCZYCH</span>
          <h3 id="vaccine-library-title">Biblioteka szczepień</h3>
          <p>
            Przegląd zagadnień, pytań szkoleniowych i źródeł przypisanych do
            opracowywanych algorytmów.
          </p>
        </div>
        <span className="vaccine-library-count" aria-live="polite">
          {algorithms.length} / {qualificationAlgorithms.length}
        </span>
      </div>

      <div className="vaccine-library-controls">
        <label>
          <span>Wyszukaj szczepionkę, preparat lub temat</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Np. grypa, Shingrix, ciąża…"
          />
        </label>
        <label>
          <span>Rodzaj materiału</span>
          <select
            value={pathway}
            onChange={(event) => setPathway(event.target.value as PathwayFilter)}
          >
            <option value="all">Wszystkie ścieżki</option>
            <option value="routine">Szczepienia planowe</option>
            <option value="post_exposure">Postępowanie poekspozycyjne</option>
          </select>
        </label>
      </div>

      <div className="vaccine-library-warning" role="note">
        <strong>
          Ważne: materiały nie są zwalidowanymi protokołami klinicznymi.
        </strong>
        <span>
          Każdy algorytm ma status roboczy i wymaga niezależnego przeglądu
          farmaceuty oraz sprawdzenia aktualnej ChPL i właściwych zaleceń. Katalog
          służy nauce krytycznej analizy, a nie podejmowaniu decyzji o podaniu
          szczepionki.
        </span>
      </div>

      {algorithms.length === 0 ? (
        <p className="vaccine-library-empty">
          Nie znaleziono materiałów pasujących do wyszukiwania.
        </p>
      ) : (
        <div className="vaccine-library-list">
          {algorithms.map((algorithm) => (
            <article className="vaccine-library-item" key={algorithm.id}>
              <details>
                <summary>
                  <span>
                    <strong>{algorithm.vaccine}</strong>
                    <small>
                      {algorithm.product} ·{" "}
                      {algorithm.pathway === "routine"
                        ? "szczepienie planowe"
                        : "postępowanie poekspozycyjne"}
                    </small>
                  </span>
                  <span className="vaccine-library-status">Wersja robocza</span>
                </summary>
                <div className="vaccine-library-detail">
                  <p>{algorithm.indicationSummary}</p>
                  <dl>
                    <div>
                      <dt>Wersja</dt>
                      <dd>{algorithm.version}</dd>
                    </div>
                    <div>
                      <dt>Data zadeklarowana w algorytmie</dt>
                      <dd>{algorithm.checkedAt}</dd>
                    </div>
                    <div>
                      <dt>Typ szczepionki</dt>
                      <dd>{algorithm.vaccineType.replaceAll("_", " ")}</dd>
                    </div>
                    <div>
                      <dt>Pytania / reguły</dt>
                      <dd>
                        {algorithm.questions.length} / {algorithm.rules.length}
                      </dd>
                    </div>
                  </dl>
                  {algorithm.learningPoints &&
                    algorithm.learningPoints.length > 0 && (
                      <div>
                        <h4>Do przećwiczenia</h4>
                        <ul>
                          {algorithm.learningPoints.map((point) => (
                            <li key={point}>{point}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  <div>
                    <h4>Źródła przypisane do materiału</h4>
                    {algorithm.sources.length > 0 ? (
                      <ul className="vaccine-library-sources">
                        {algorithm.sources.map((source, index) => (
                          <li key={source.url || source.label + index}>
                            {source.url ? (
                              <a
                                href={source.url}
                                target="_blank"
                                rel="noreferrer"
                              >
                                {source.label}
                              </a>
                            ) : (
                              <strong>{source.label}</strong>
                            )}
                            {source.sections.length > 0 && (
                              <small>{source.sections.join(" · ")}</small>
                            )}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p>Nie przypisano źródeł — materiał wymaga uzupełnienia.</p>
                    )}
                  </div>
                  <p className="vaccine-library-review">
                    Status przeglądu: oczekuje na niezależną weryfikację. Data
                    powyżej jest deklaracją zapisaną w materiale, a nie
                    potwierdzeniem aktualności źródeł.
                  </p>
                </div>
              </details>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
