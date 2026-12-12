import { getEvidenceForAlgorithm } from "../../data/evidenceRegistry";

type Props = {
  algorithmId: string;
};

export function AlgorithmEvidenceList({ algorithmId }: Props) {
  const entries = getEvidenceForAlgorithm(algorithmId);

  if (entries.length === 0) return null;

  return (
    <section className="algorithm-evidence-registry">
      <h3>Źródła algorytmu</h3>
      <p>
        Data oznacza deklarowaną datę przeglądu algorytmu, a nie niezależne potwierdzenie
        aktualności dokumentu.
      </p>
      <ul>
        {entries.map((entry) => (
          <li key={entry.id}>
            {entry.url ? (
              <a href={entry.url} target="_blank" rel="noreferrer">
                {entry.label}
              </a>
            ) : (
              <strong>{entry.label}</strong>
            )}
            {entry.sections.length > 0 && <small>{entry.sections.join(" · ")}</small>}
            <small>Przegląd algorytmu: {entry.declaredReviewDates.join(", ")}</small>
            {entry.ruleReferences.length > 0 && (
              <small>Reguły: {entry.ruleReferences.map((item) => item.ruleId).join(", ")}</small>
            )}
          </li>
        ))}
      </ul>
      <small>Status: odwołania wymagają niezależnej weryfikacji merytorycznej.</small>
    </section>
  );
}
