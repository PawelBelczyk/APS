import type { QualificationAlgorithm, ScreeningAnswer } from "./types";

export type AlgorithmValidationIssue = {
  code: string;
  path: string;
  message: string;
};

const validAnswers = new Set<ScreeningAnswer>(["yes", "no", "unknown"]);
const validPathways = new Set(["routine", "post_exposure"]);
const validVaccineTypes = new Set(["inactivated", "mrna", "live_attenuated", "recombinant", "conjugate", "polysaccharide", "mixed"]);
const validStatuses = new Set(["draft_requires_pharmacist_review"]);
const validEvidenceRequirements = new Set(["patient_reported_allowed", "documented"]);
const validOutcomes = new Set([
  "do_not_vaccinate",
  "defer_and_reassess",
  "medical_review",
  "verify_eligibility",
  "proceed_to_full_assessment",
]);

function isNonEmpty(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

/**
 * Static structural checks for a qualification algorithm.
 * This does not validate clinical correctness or replace pharmacist review.
 */
export function validateQualificationAlgorithm(
  algorithm: QualificationAlgorithm,
): AlgorithmValidationIssue[] {
  const issues: AlgorithmValidationIssue[] = [];

  if (!isNonEmpty(algorithm.id)) {
    issues.push({ code: "missing-algorithm-id", path: "id", message: "Algorytm musi mieć identyfikator." });
  }
  if (!isNonEmpty(algorithm.version)) {
    issues.push({ code: "missing-algorithm-version", path: "version", message: "Algorytm musi mieć wersję." });
  }
  if (!validPathways.has(algorithm.pathway)) {
    issues.push({ code: "invalid-algorithm-pathway", path: "pathway", message: "Algorytm musi wskazywać obsługiwaną ścieżkę." });
  }
  if (!validVaccineTypes.has(algorithm.vaccineType)) {
    issues.push({ code: "invalid-vaccine-type", path: "vaccineType", message: "Algorytm musi wskazywać obsługiwany typ szczepionki." });
  }
  if (!validStatuses.has(algorithm.status)) {
    issues.push({ code: "invalid-algorithm-status", path: "status", message: "Algorytm nie może otrzymać statusu bez niezależnej walidacji." });
  }
  if (!isNonEmpty(algorithm.indicationSummary)) {
    issues.push({ code: "missing-indication-summary", path: "indicationSummary", message: "Algorytm musi opisywać zakres wskazania." });
  }

  if (!isNonEmpty(algorithm.productId)) {
    issues.push({ code: "missing-product-id", path: "productId", message: "Algorytm musi wskazywać konkretny identyfikator produktu." });
  } else if (/(placeholder|to-be-confirmed|unknown-product)/i.test(algorithm.productId)) {
    issues.push({ code: "placeholder-product-id", path: "productId", message: "Identyfikator produktu jest znacznikiem zastępczym, a nie konkretnym produktem." });
  }
  if (!isNonEmpty(algorithm.product)) {
    issues.push({ code: "missing-product-name", path: "product", message: "Algorytm musi wskazywać nazwę konkretnego produktu." });
  }
  const questionIds = new Set<string>();
  const ruleIds = new Set<string>();
  const questions = new Map<string, QualificationAlgorithm["questions"][number]>();

  algorithm.questions.forEach((question, index) => {
    const path = `questions[${index}]`;
    if (questionIds.has(question.id)) {
      issues.push({ code: "duplicate-question-id", path: `${path}.id`, message: `Powtórzony identyfikator pytania: ${question.id}.` });
    }
    if (!isNonEmpty(question.id)) {
      issues.push({ code: "empty-question-id", path: `${path}.id`, message: "Pytanie musi mieć identyfikator." });
    }
    questionIds.add(question.id);
    questions.set(question.id, question);

    if (!validEvidenceRequirements.has(question.evidenceRequirement)) {
      issues.push({ code: "invalid-evidence-requirement", path: "questions[" + index + "].evidenceRequirement", message: "Pytanie musi jawnie określać wymagany poziom potwierdzenia informacji." });
    }
    if (!isNonEmpty(question.text)) {
      issues.push({ code: "empty-question-text", path: `${path}.text`, message: "Pytanie musi mieć treść." });
    }
    if (!isNonEmpty(question.purpose)) {
      issues.push({ code: "empty-question-purpose", path: `${path}.purpose`, message: "Pytanie musi wyjaśniać cel." });
    }
  });

  algorithm.questions.forEach((question, index) => {
    if (question.showWhen && !questions.has(question.showWhen.questionId)) {
      issues.push({
        code: "missing-parent-question",
        path: `questions[${index}].showWhen.questionId`,
        message: `Nie istnieje pytanie nadrzędne: ${question.showWhen.questionId}.`,
      });
    }
    if (question.showWhen && !validAnswers.has(question.showWhen.answer)) {
      issues.push({ code: "invalid-visibility-answer", path: `questions[${index}].showWhen.answer`, message: "Nieprawidłowa odpowiedź warunkująca widoczność." });
    }
  });

  const visitState = new Map<string, "visiting" | "visited">();
  const reportedCycles = new Set<string>();
  function visit(questionId: string, stack: string[]) {
    const state = visitState.get(questionId);
    if (state === "visited") return;
    if (state === "visiting") {
      const cycleStart = stack.indexOf(questionId);
      const cycle = [...stack.slice(cycleStart), questionId].join(" -> ");
      if (!reportedCycles.has(cycle)) {
        reportedCycles.add(cycle);
        issues.push({ code: "cyclic-question-dependency", path: "questions.showWhen", message: `Wykryto cykl zależności: ${cycle}.` });
      }
      return;
    }
    visitState.set(questionId, "visiting");
    const parentId = questions.get(questionId)?.showWhen?.questionId;
    if (parentId && questions.has(parentId)) visit(parentId, [...stack, questionId]);
    visitState.set(questionId, "visited");
  }
  for (const questionId of questions.keys()) visit(questionId, []);

  algorithm.rules.forEach((rule, index) => {
    const path = `rules[${index}]`;
    const conditionsByQuestion = new Map(rule.when.map((condition) => [condition.questionId, condition.answer]));
    const seenConditions = new Map<string, ScreeningAnswer>();
    rule.when.forEach((condition, conditionIndex) => {
      const previous = seenConditions.get(condition.questionId);
      if (previous && previous !== condition.answer) {
        issues.push({
          code: "contradictory-rule-conditions",
          path: `${path}.when[${conditionIndex}]`,
          message: `Reguła wymaga sprzecznych odpowiedzi dla pytania ${condition.questionId}.`,
        });
      }
      seenConditions.set(condition.questionId, condition.answer);

      let current = questions.get(condition.questionId);
      const dependencyPath = new Set<string>();
      while (current?.showWhen && !dependencyPath.has(current.id)) {
        dependencyPath.add(current.id);
        const parentId = current.showWhen.questionId;
        const guardedAnswer = conditionsByQuestion.get(parentId);
        if (guardedAnswer !== undefined && guardedAnswer !== current.showWhen.answer) {
          issues.push({
            code: "rule-condition-conflicts-with-visibility",
            path: `${path}.when[${conditionIndex}]`,
            message: `Warunek reguły jest sprzeczny z widocznością pytania ${condition.questionId}: ${parentId} musi mieć odpowiedź ${current.showWhen.answer}.`,
          });
          break;
        }
        current = questions.get(parentId);
      }
    });
    if (ruleIds.has(rule.id)) {
      issues.push({ code: "duplicate-rule-id", path: `${path}.id`, message: `Powtórzony identyfikator reguły: ${rule.id}.` });
    }
    if (!isNonEmpty(rule.id)) {
      issues.push({ code: "empty-rule-id", path: `${path}.id`, message: "Reguła musi mieć identyfikator." });
    }
    ruleIds.add(rule.id);

    if (!Array.isArray(rule.when) || rule.when.length === 0) {
      issues.push({ code: "empty-rule-conditions", path: `${path}.when`, message: "Reguła musi mieć co najmniej jeden warunek." });
    }
    rule.when.forEach((condition, conditionIndex) => {
      if (!questions.has(condition.questionId)) {
        issues.push({
          code: "unknown-rule-question",
          path: `${path}.when[${conditionIndex}].questionId`,
          message: `Reguła odwołuje się do nieistniejącego pytania: ${condition.questionId}.`,
        });
      }
      if (!validAnswers.has(condition.answer)) {
        issues.push({ code: "invalid-rule-answer", path: `${path}.when[${conditionIndex}].answer`, message: "Reguła zawiera nieprawidłową wartość odpowiedzi." });
      }
    });

    if (!validOutcomes.has(rule.outcome)) {
      issues.push({ code: "invalid-rule-outcome", path: `${path}.outcome`, message: "Reguła ma nieobsługiwany wynik." });
    }
    if (!isNonEmpty(rule.explanation)) {
      issues.push({ code: "empty-rule-explanation", path: `${path}.explanation`, message: "Reguła musi zawierać uzasadnienie." });
    }
    if (!isNonEmpty(rule.source)) {
      issues.push({ code: "empty-rule-source", path: `${path}.source`, message: "Reguła musi wskazywać źródło." });
    }
  });

  if (!/^\d{4}-\d{2}-\d{2}$/.test(algorithm.checkedAt)
    || Number.isNaN(Date.parse(algorithm.checkedAt))
    || new Date(algorithm.checkedAt).toISOString().slice(0, 10) !== algorithm.checkedAt) {
    issues.push({ code: "invalid-review-date", path: "checkedAt", message: "Data weryfikacji musi mieć poprawny format YYYY-MM-DD." });
  }
  if (!Array.isArray(algorithm.alwaysVerify) || algorithm.alwaysVerify.length === 0
    || algorithm.alwaysVerify.some((item) => !isNonEmpty(item))) {
    issues.push({ code: "missing-verification-checklist", path: "alwaysVerify", message: "Algorytm musi zawierać listę kontroli przed decyzją." });
  }
  if (!Array.isArray(algorithm.sources) || algorithm.sources.length === 0
    || algorithm.sources.some((source) => !isNonEmpty(source.label) || !isNonEmpty(source.url) || !Array.isArray(source.sections) || source.sections.length === 0 || source.sections.some((section) => !isNonEmpty(section)))) {
    issues.push({ code: "missing-source-metadata", path: "sources", message: "Algorytm musi wskazywać źródła i zakresy weryfikacji." });
  }
  algorithm.sources?.forEach((source, index) => {
    if (!isNonEmpty(source.url)) return;
    try {
      const parsed = new URL(source.url);
      if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
        issues.push({ code: "invalid-source-url", path: `sources[${index}].url`, message: "Źródło musi wskazywać adres HTTP lub HTTPS." });
      }
    } catch {
      issues.push({ code: "invalid-source-url", path: `sources[${index}].url`, message: "Adres źródła ma nieprawidłowy format." });
    }
  });

  return issues;
}


/**
 * Registry-level checks that cannot be performed while validating one algorithm.
 * This is a structural safeguard, not a clinical validation.
 */
export function validateQualificationAlgorithmRegistry(
  algorithms: readonly QualificationAlgorithm[],
): AlgorithmValidationIssue[] {
  const issues: AlgorithmValidationIssue[] = [];
  if (!Array.isArray(algorithms) || algorithms.length === 0) {
    return [{ code: "empty-algorithm-registry", path: "algorithms", message: "Rejestr algorytmów nie może być pusty." }];
  }

  const seenIds = new Set<string>();
  algorithms.forEach((algorithm, index) => {
    if (!isNonEmpty(algorithm.id)) return;
    if (seenIds.has(algorithm.id)) {
      issues.push({
        code: "duplicate-algorithm-id",
        path: `algorithms[${index}].id`,
        message: `Powtórzony identyfikator algorytmu: ${algorithm.id}.`,
      });
    }
    seenIds.add(algorithm.id);
  });

  return issues;
}
