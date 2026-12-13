import type { QualificationAlgorithm, ScreeningAnswer, AlgorithmOutcome } from "./qualification/types";
import { shinglesAlgorithms } from "./qualification/algorithms/shingles";
import { mmrVaxproAlgorithm } from "./qualification/algorithms/mmr-vaxpro";
import { avaxim160Algorithm } from "./qualification/algorithms/avaxim";
import { fendrixAlgorithm } from "./qualification/algorithms/fendrix";
import { varicellaVaccineAlgorithms } from "./qualification/algorithms/varicella";
import { varivaxVaccineAlgorithms } from "./qualification/algorithms/varivax";
import { tetanusDiphtheriaVaccineAlgorithms } from "./qualification/algorithms/td";
import { tetanaAlgorithm } from "./qualification/algorithms/tetana";
import { yellowFeverVaccineAlgorithms } from "./qualification/algorithms/yellow-fever";
import { polioVaccineAlgorithms } from "./qualification/algorithms/polio";
import { tdapIpvVaccineAlgorithms } from "./qualification/algorithms/tdap-ipv";
import { meningococcalBVaccineAlgorithms, meningococcalCVaccineAlgorithms, meningococcalACWYVaccineAlgorithms } from "./qualification/algorithms/meningococcal";
import { liveVaccinesAlgorithms } from "./qualification/algorithms/live-vaccines";
import { hpvAlgorithms } from "./qualification/algorithms/hpv";
import { rsvAlgorithms } from "./qualification/algorithms/rsv";
import { pneumococciAlgorithms } from "./qualification/algorithms/pneumococci";
import { kzmAlgorithms } from "./qualification/algorithms/kzm";
import { influenzaAlgorithms } from "./qualification/algorithms/influenza";
import { covid19Algorithms } from "./qualification/algorithms/covid19";
import { pertussisAlgorithms } from "./qualification/algorithms/pertussis";
import { tetanusPostExposureAlgorithms } from "./qualification/algorithms/tetanus-post-exposure";
import { hepatitisAVaccineAlgorithms, hepatitisBVaccineAlgorithms, typhoidVaccineAlgorithms, vivotifTyphoidAlgorithm, twinrixAdultAlgorithm } from "./qualification/algorithms/additional-vaccines";
import { hepatitisBVariantAlgorithms } from "./qualification/algorithms/hepatitis-b-variants";
import { engerixB20RenalAlgorithm } from "./qualification/algorithms/engerix-renal";
import { typhoidWholeCellAlgorithms } from "./qualification/algorithms/typhoid-whole-cell";

export * from "./qualification/types";
export const routineQualificationAlgorithms: QualificationAlgorithm[] = [shinglesAlgorithms, mmrVaxproAlgorithm, liveVaccinesAlgorithms, hpvAlgorithms, rsvAlgorithms, pneumococciAlgorithms, kzmAlgorithms, influenzaAlgorithms, covid19Algorithms, pertussisAlgorithms, hepatitisAVaccineAlgorithms, hepatitisBVaccineAlgorithms, engerixB20RenalAlgorithm, hepatitisBVariantAlgorithms, avaxim160Algorithm, fendrixAlgorithm, twinrixAdultAlgorithm, typhoidWholeCellAlgorithms, varicellaVaccineAlgorithms, varivaxVaccineAlgorithms, tetanusDiphtheriaVaccineAlgorithms, tetanaAlgorithm, typhoidVaccineAlgorithms, vivotifTyphoidAlgorithm, yellowFeverVaccineAlgorithms, polioVaccineAlgorithms, meningococcalBVaccineAlgorithms, meningococcalCVaccineAlgorithms, meningococcalACWYVaccineAlgorithms, tdapIpvVaccineAlgorithms].flat();

// Profilaktyka poekspozycyjna ma osobny przebieg; moduły dodajemy po opracowaniu i weryfikacji protokołu.
export const postExposureQualificationAlgorithms: QualificationAlgorithm[] = [tetanusPostExposureAlgorithms].flat();

export const qualificationAlgorithms: QualificationAlgorithm[] = [
  ...routineQualificationAlgorithms,
  ...postExposureQualificationAlgorithms,
];

export type AlgorithmEvaluation = {
  outcome: AlgorithmOutcome;
  explanation: string;
  matchedRuleIds: string[];
  unansweredRequiredQuestions: string[];
};

/**
 * Zwraca pytania widoczne w aktualnej ścieżce wywiadu.
 * Widoczność jest liczona rekurencyjnie, więc ukryte pytanie nadrzędne
 * nie może ujawnić kolejnego pytania na podstawie starej odpowiedzi.
 */
export function getVisibleAlgorithmQuestions(
  algorithm: QualificationAlgorithm,
  answers: Record<string, ScreeningAnswer>,
): QualificationAlgorithm["questions"] {
  const questionsById = new Map(algorithm.questions.map((question) => [question.id, question]));
  const visibility = new Map<string, boolean>();

  function isVisible(questionId: string, visiting = new Set<string>()): boolean {
    const cached = visibility.get(questionId);
    if (cached !== undefined) return cached;
    if (visiting.has(questionId)) return false;

    const question = questionsById.get(questionId);
    if (!question) return false;
    if (!question.showWhen) {
      visibility.set(questionId, true);
      return true;
    }

    const nextVisiting = new Set(visiting);
    nextVisiting.add(questionId);
    const parentId = question.showWhen.questionId;
    const visible = isVisible(parentId, nextVisiting)
      && answers[parentId] === question.showWhen.answer;
    visibility.set(questionId, visible);
    return visible;
  }

  return algorithm.questions.filter((question) => isVisible(question.id));
}

/**
 * Deterministyczny evaluator szkoleniowy.
 * Priorytet: przeciwwskazanie > konsultacja > odroczenie > weryfikacja > kompletność.
 * Nigdy nie wydaje automatycznej decyzji o podaniu szczepionki.
 */
export function evaluateAlgorithm(
  algorithm: QualificationAlgorithm,
  answers: Record<string, ScreeningAnswer>,
): AlgorithmEvaluation {
  const visibleQuestions = getVisibleAlgorithmQuestions(algorithm, answers);
  const visibleQuestionIds = new Set(visibleQuestions.map((question) => question.id));

  const unansweredRequiredQuestions = visibleQuestions
    .filter((question) => {
      const answer = answers[question.id];
      const isValidAnswer = answer === "yes" || answer === "no" || answer === "unknown";
      const requiredAnswerMissing = question.required !== false && answer !== "yes" && answer !== "no";
      // Runtime guard: persisted or imported data can bypass TypeScript's static union.
      // An invalid value must never count as a completed safety-screening answer.
      return requiredAnswerMissing || (answer !== undefined && !isValidAnswer);
    })
    .map((question) => question.id);

  const matchedRules = algorithm.rules.filter((rule) =>
    rule.when.length > 0 && rule.when.every((condition) =>
      visibleQuestionIds.has(condition.questionId)
      && answers[condition.questionId] === condition.answer,
    ),
  );

  const priority: AlgorithmOutcome[] = [
    "do_not_vaccinate",
    "medical_review",
    "defer_and_reassess",
    "verify_eligibility",
  ];

  for (const outcome of priority) {
    const primaryMatches = matchedRules.filter((rule) => rule.outcome === outcome);
    if (primaryMatches.length > 0) {
      const additionalMatches = matchedRules.filter((rule) => rule.outcome !== outcome);
      const primaryExplanation = primaryMatches.map((rule) => rule.explanation).join(" ");
      const additionalExplanation = additionalMatches.length > 0
        ? " Dodatkowe ustalenia wymagające uwzględnienia: " + additionalMatches.map((rule) => rule.explanation).join(" ")
        : "";
      return {
        outcome,
        explanation: primaryExplanation + additionalExplanation,
        // Wynik główny respektuje priorytet, ale nie ukrywamy innych równocześnie
        // spełnionych reguł — mogą zawierać niezależne ostrzeżenia kliniczne.
        matchedRuleIds: matchedRules.map((rule) => rule.id),
        unansweredRequiredQuestions,
      };
    }
  }

  if (unansweredRequiredQuestions.length > 0) {
    const matchedFindings = matchedRules.length > 0
      ? " Wstępne ustalenia, które już wynikają z odpowiedzi: " + matchedRules.map((rule) => rule.explanation).join(" ")
      : "";
    return {
      outcome: "verify_eligibility",
      explanation: "Nie wszystkie wymagane informacje zostały zebrane. Uzupełnij wywiad; odpowiedź NIE WIEM nie jest równoznaczna z odpowiedzią NIE." + matchedFindings,
      // Nie pozwalamy, by wstępna reguła „przejdź do pełnej oceny” ominęła
      // brakujące pytania, ale zachowujemy wszystkie ustalenia już rozpoznane.
      matchedRuleIds: matchedRules.map((rule) => rule.id),
      unansweredRequiredQuestions,
    };
  }

  const proceedMatches = matchedRules.filter((rule) => rule.outcome === "proceed_to_full_assessment");
  if (proceedMatches.length > 0) {
    return {
      outcome: "proceed_to_full_assessment",
      explanation: proceedMatches.map((rule) => rule.explanation).join(" ") + " To nadal nie jest ostateczna kwalifikacja ani zgoda na podanie — wykonaj pełną ocenę, sprawdź aktualną ChPL i uprawnienia.",
      matchedRuleIds: proceedMatches.map((rule) => rule.id),
      unansweredRequiredQuestions: [],
    };
  }

  return {
    outcome: "verify_eligibility",
    explanation: "Nie dopasowano żadnej jawnej reguły decyzyjnej. Brak wykrytego przeciwwskazania nie potwierdza jeszcze wskazania, właściwego schematu ani możliwości kontynuowania. Zweryfikuj dane pacjenta, historię szczepień i aktualne zalecenia przed przejściem do pełnej oceny.",
    matchedRuleIds: [],
    unansweredRequiredQuestions: [],
  };
}


/** Zwraca wszystkie potomne pytania, których odpowiedzi zależą od wskazanego pytania. */
export function getDependentQuestionIds(
  algorithm: QualificationAlgorithm,
  parentQuestionId: string,
): string[] {
  const dependent = new Set<string>();
  let changed = true;
  while (changed) {
    changed = false;
    for (const question of algorithm.questions) {
      if (
        question.showWhen
        && (question.showWhen.questionId === parentQuestionId || dependent.has(question.showWhen.questionId))
        && !dependent.has(question.id)
      ) {
        dependent.add(question.id);
        changed = true;
      }
    }
  }
  return [...dependent];
}
