import type { PatientFacts } from "./patientFacts";
import type { ScreeningAnswer } from "../qualification/types";
import { normalized, setAnswer } from "./patientAnswerMapperShared";
export function mapVaccinationAnswers(
  facts: PatientFacts,
  algorithmId: string,
): Record<string, ScreeningAnswer> {
  const records = facts.vaccinationHistory.records;
  const answers: Record<string, ScreeningAnswer> = {};
  const vaccineAliases: Record<string, string[]> = {
    "pneumococci-adults": ["pneumococci", "pneumococcus", "pneumokoki"],
    "influenza-adults": ["influenza", "flu", "grypa"],
    "covid19-adults": ["covid19", "covid-19", "covid"],
    "gardasil-9": ["hpv", "gardasil-9", "gardasil 9"],
    "cervarix": ["hpv", "cervarix"],
    "shingrix": ["shingles", "herpes-zoster", "półpasiec", "polpasiec"],
    "abrysvo": ["rsv", "abrysvo"],
    "arexvy": ["rsv", "arexvy"],
    "tick-borne-encephalitis": ["kzm", "tbe", "tick-borne-encephalitis"],
    "priorix-mmr": ["mmr", "priorix"],
    "tdap-adacel-adults": ["pertussis", "tdap", "krztusiec", "adacel"],
    "tdap-boostrix-adults": ["pertussis", "tdap", "krztusiec", "boostrix"],
    "tetanus-post-exposure-adults": ["tetanus", "td", "tdap", "tężec", "tezec"],
  };
  const aliases = vaccineAliases[algorithmId] ?? [algorithmId];
  const relevant = records.filter((record) =>
    aliases.some((alias) => normalized(record.vaccine).includes(normalized(alias))
      || normalized(record.productId).includes(normalized(alias))),
  );
  const documented = relevant.filter((record) => record.status === "documented");
  const reported = relevant.filter((record) => record.status === "patient_reported");
  const hasAnyKnownDose = documented.length > 0 || reported.length > 0;
  const completeDocumentedHistory = facts.vaccinationHistory.completeness === "complete"
    && records.every((record) => record.status === "documented");

  if (relevant.length === 0) {
    if (algorithmId === "pneumococci-adults" && completeDocumentedHistory) {
      setAnswer(answers, algorithmId, "any-pneumo-vaccine", "no");
      for (const id of ["prior-pcv13", "prior-pcv15", "prior-ppsv23", "prior-pcv20", "prior-pcv21", "prior-pcv10-or-other"]) {
        setAnswer(answers, algorithmId, id, "no");
      }
    }
    if (completeDocumentedHistory) setAnswer(answers, algorithmId, "previous-dose", "no");
    if (algorithmId === "gardasil-9" || algorithmId === "cervarix") {
      if (completeDocumentedHistory) setAnswer(answers, algorithmId, "hpv-previous-doses", "no");
    }
    if (algorithmId === "shingrix") {
      if (completeDocumentedHistory) setAnswer(answers, algorithmId, "shingrix-dose-history", "no");
    }
    if (algorithmId === "tick-borne-encephalitis") {
      if (completeDocumentedHistory) setAnswer(answers, algorithmId, "tbe-dose-history", "no");
    }
    if (algorithmId === "priorix-mmr" && completeDocumentedHistory) {
      setAnswer(answers, algorithmId, "mmr-complete-series", "no");
    }
    if ((algorithmId === "tdap-adacel-adults" || algorithmId === "tdap-boostrix-adults") && completeDocumentedHistory) {
      setAnswer(answers, algorithmId, "primary-series-complete-pertussis", "no");
    }
    if (algorithmId === "tetanus-post-exposure-adults" && completeDocumentedHistory) {
      setAnswer(answers, algorithmId, "primary-series-complete", "no");
    }
    if (algorithmId === "abrysvo") {
      const recentTdap = records.some((record) =>
        ["tdap", "adacel", "boostrix"].some((term) =>
          normalized(record.vaccine + " " + record.productId).includes(term),
        )
        && record.status === "documented"
        && record.date.precision === "exact"
        && !!record.date.value
        && (Date.now() - new Date(`${record.date.value}T00:00:00Z`).getTime()) >= 0
        && (Date.now() - new Date(`${record.date.value}T00:00:00Z`).getTime()) <= 14 * 86_400_000,
      );
      if (recentTdap) setAnswer(answers, algorithmId, "tdap-recent-or-planned", "yes");
    }
    if (algorithmId === "influenza-adults") {
      const recentOtherVaccine = records.some((record) =>
        record.status === "documented"
        && record.date.precision === "exact"
        && !!record.date.value
        && (Date.now() - new Date(`${record.date.value}T00:00:00Z`).getTime()) >= 0
        && (Date.now() - new Date(`${record.date.value}T00:00:00Z`).getTime()) <= 14 * 86_400_000,
      );
      if (recentOtherVaccine) setAnswer(answers, algorithmId, "recent-other-vaccine-flu", "yes");
    }
    return answers;
  }
  if (hasAnyKnownDose) {
    // Ogólne pytanie o wcześniejszą dawkę może być wypełnione wyłącznie
    // źródłem dopuszczonym przez metadane tego konkretnego pytania.
    if (documented.length > 0) {
      setAnswer(answers, algorithmId, "previous-dose", "yes");
    }
    // Pytania o konkretny sezon wymagają osobnej oceny daty i nie są
    // rozstrzygane na podstawie samego faktu wcześniejszego szczepienia.
  } else if (completeDocumentedHistory) {
    setAnswer(answers, algorithmId, "previous-dose", "no");
  }

  if (algorithmId === "pneumococci-adults") {
    const products: Record<string, string[]> = {
      "prior-pcv13": ["pcv13"],
      "prior-pcv15": ["pcv15"],
      "prior-ppsv23": ["ppsv23"],
      "prior-pcv20": ["pcv20"],
      "prior-pcv21": ["pcv21"],
      "prior-pcv10-or-other": ["pcv10", "pcv7", "other"],
    };
    setAnswer(answers, algorithmId, "any-pneumo-vaccine", hasAnyKnownDose ? "yes" : completeDocumentedHistory ? "no" : "unknown");
    for (const [questionId, productsForQuestion] of Object.entries(products)) {
      const match = relevant.some((record) =>
        record.status === "documented" && productsForQuestion.includes(record.productId),
      );
      if (match) setAnswer(answers, algorithmId, questionId, "yes");
      else if (hasAnyKnownDose && !completeDocumentedHistory) setAnswer(answers, algorithmId, questionId, "unknown");
      else if (completeDocumentedHistory) setAnswer(answers, algorithmId, questionId, "no");
    }
    const exactPneumoDates = documented
      .filter((record) => record.date.precision === "exact" && record.date.value)
      .map((record) => record.date.value as string)
      .sort();
    const latestPneumoDate = exactPneumoDates.at(-1);
    if (completeDocumentedHistory && latestPneumoDate) {
      const elapsedDays = Math.floor((Date.now() - new Date(`${latestPneumoDate}T00:00:00Z`).getTime()) / 86_400_000);
      if (elapsedDays >= 0) {
        setAnswer(answers, algorithmId, "interval-12m-pneumo", elapsedDays >= 365 ? "yes" : "no");
        if (elapsedDays < 365) setAnswer(answers, algorithmId, "interval-8w-pneumo", elapsedDays >= 56 ? "yes" : "no");
      } else {
        setAnswer(answers, algorithmId, "interval-12m-pneumo", "unknown");
      }
    } else if (hasAnyKnownDose) {
      // Bez kompletnej, udokumentowanej historii nie wolno wyliczać odstępu
      // ani zachowywać wcześniejszej odpowiedzi przeczącej.
      setAnswer(answers, algorithmId, "interval-12m-pneumo", "unknown");
    }
    return answers;
  }

  if (algorithmId === "gardasil-9" || algorithmId === "cervarix") {
    if (hasAnyKnownDose) setAnswer(answers, algorithmId, "hpv-previous-doses", "yes");
    else if (completeDocumentedHistory) setAnswer(answers, algorithmId, "hpv-previous-doses", "no");
    if (completeDocumentedHistory) setAnswer(answers, algorithmId, "hpv-dose-records", "yes");
    const expectedProduct = algorithmId === "gardasil-9" ? "gardasil-9" : "cervarix";
    const documentedRelevant = relevant.filter((record) => record.status === "documented");
    const knownProductIds = new Set(["gardasil-9", "cervarix"]);
    const documentedProductIds = documentedRelevant.map((record) => normalized(record.productId));
    const hasKnownDifferentProduct = documentedProductIds.some(
      (productId) => knownProductIds.has(productId) && productId !== expectedProduct,
    );
    const allDocumentedProductsMatch = documentedRelevant.length > 0
      && documentedProductIds.every((productId) => productId === expectedProduct);
    const hasUnidentifiedProduct = documentedProductIds.some((productId) => !knownProductIds.has(productId));

    // Sam zapis „szczepienie HPV” nie identyfikuje preparatu.
    // Odpowiedź „nie” wymaga udokumentowania innego znanego produktu;
    // odpowiedź „tak” wymaga, by wszystkie udokumentowane dawki miały ten sam produkt.
    if (hasKnownDifferentProduct) {
      setAnswer(answers, algorithmId, "hpv-same-product", "no");
    } else if (allDocumentedProductsMatch && !hasUnidentifiedProduct) {
      setAnswer(answers, algorithmId, "hpv-same-product", "yes");
    } else if (documentedRelevant.length > 0) {
      setAnswer(answers, algorithmId, "hpv-same-product", "unknown");
    }
  }

  if (algorithmId === "shingrix") {
    if (hasAnyKnownDose) setAnswer(answers, algorithmId, "shingrix-dose-history", "yes");
    else if (completeDocumentedHistory) setAnswer(answers, algorithmId, "shingrix-dose-history", "no");
  }
  if ((algorithmId === "abrysvo" || algorithmId === "arexvy") && documented.length > 0) setAnswer(answers, algorithmId, "previous-dose", "yes");

  if (algorithmId === "abrysvo") {
    const recentTdap = records.some((record) =>
      ["tdap", "adacel", "boostrix"].some((term) =>
        normalized(record.vaccine + " " + record.productId).includes(term),
      )
      && record.status === "documented"
      && record.date.precision === "exact"
      && !!record.date.value
      && (Date.now() - new Date(`${record.date.value}T00:00:00Z`).getTime()) >= 0
      && (Date.now() - new Date(`${record.date.value}T00:00:00Z`).getTime()) <= 14 * 86_400_000,
    );
    if (recentTdap) setAnswer(answers, algorithmId, "tdap-recent-or-planned", "yes");
  }

  if (algorithmId === "influenza-adults") {
    const recentOtherVaccine = records.some((record) =>
      !aliases.some((alias) => normalized(record.vaccine).includes(normalized(alias))
        || normalized(record.productId).includes(normalized(alias)))
      && record.status === "documented"
      && record.date.precision === "exact"
      && !!record.date.value
      && (Date.now() - new Date(`${record.date.value}T00:00:00Z`).getTime()) >= 0
      && (Date.now() - new Date(`${record.date.value}T00:00:00Z`).getTime()) <= 14 * 86_400_000,
    );
    if (recentOtherVaccine) setAnswer(answers, algorithmId, "recent-other-vaccine-flu", "yes");
  }

  if (algorithmId === "tick-borne-encephalitis") {
    if (hasAnyKnownDose) setAnswer(answers, algorithmId, "tbe-dose-history", "yes");
    if (completeDocumentedHistory) setAnswer(answers, algorithmId, "tbe-dose-records", "yes");
    const knownProduct = relevant.some((record) => ["fsme-immun", "encepur"].includes(record.productId));
    if (knownProduct) setAnswer(answers, algorithmId, "tbe-product", "yes");
    if (relevant.some((record) => record.productId === "fsme-immun")) setAnswer(answers, algorithmId, "tbe-fsme-product", "yes");
    else if (relevant.some((record) => record.productId === "encepur")) setAnswer(answers, algorithmId, "tbe-fsme-product", "no");
  }

  const exactDocumentedDates = documented
    .filter((record) => record.date.precision === "exact" && record.date.value)
    .map((record) => record.date.value as string)
    .sort();
  const latestExactDate = exactDocumentedDates.at(-1);
  const elapsedYears = latestExactDate ? (() => {
    const doseDate = new Date(`${latestExactDate}T00:00:00Z`);
    const now = new Date();
    let years = now.getUTCFullYear() - doseDate.getUTCFullYear();
    if (now.getUTCMonth() < doseDate.getUTCMonth()
      || now.getUTCMonth() === doseDate.getUTCMonth() && now.getUTCDate() < doseDate.getUTCDate()) years -= 1;
    return years;
  })() : null;
  if (algorithmId === "tdap-adacel-adults" || algorithmId === "tdap-boostrix-adults") {
    if (completeDocumentedHistory && elapsedYears !== null) {
      setAnswer(answers, algorithmId, "last-dose-over-10y-pertussis", elapsedYears >= 10 ? "yes" : "no");
    }
    const highestRecordedDose = documented.reduce((highest, record) => Math.max(highest, record.doseNumber ?? 0), 0);
    if (completeDocumentedHistory && (highestRecordedDose >= 3 || documented.length >= 3)) {
      setAnswer(answers, algorithmId, "primary-series-complete-pertussis", "yes");
    } else if (completeDocumentedHistory) {
      setAnswer(answers, algorithmId, "primary-series-complete-pertussis", "no");
    }
  }
  if (algorithmId === "priorix-mmr") {
    const highestRecordedDose = documented.reduce((highest, record) => Math.max(highest, record.doseNumber ?? 0), 0);
    if (completeDocumentedHistory && (highestRecordedDose >= 2 || documented.length >= 2)) {
      setAnswer(answers, algorithmId, "mmr-complete-series", "yes");
    } else if (completeDocumentedHistory) {
      setAnswer(answers, algorithmId, "mmr-complete-series", "no");
    }
  }
  if (algorithmId === "tetanus-post-exposure-adults") {
    if (completeDocumentedHistory && elapsedYears !== null) {
      setAnswer(answers, algorithmId, "last-dose-over-10y", elapsedYears > 10 ? "yes" : "no");
      setAnswer(answers, algorithmId, "last-dose-5-10y", elapsedYears >= 5 && elapsedYears <= 10 ? "yes" : "no");
      setAnswer(answers, algorithmId, "last-dose-under-5y", elapsedYears < 5 ? "yes" : "no");
    }
    const highestRecordedDose = documented.reduce((highest, record) => Math.max(highest, record.doseNumber ?? 0), 0);
    if (completeDocumentedHistory && (highestRecordedDose >= 3 || documented.length >= 3)) {
      setAnswer(answers, algorithmId, "primary-series-complete", "yes");
    } else if (completeDocumentedHistory) {
      setAnswer(answers, algorithmId, "primary-series-complete", "no");
    }
  }
  return answers;
}

/**
 * Mapuje fakty profilu na pytania konkretnego algorytmu.
 * Uzupełnia tylko jawnie powiązane pytania; nie wyprowadza odpowiedzi przeczących
 * z braku danych, nie utożsamia deklaracji z dokumentacją i ignoruje pytania
 * spoza aktywnego algorytmu.
 */
