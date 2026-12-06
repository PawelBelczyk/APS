import test from "node:test";
import assert from "node:assert/strict";
import { patients } from "../src/data/patients.ts";
import {
  createScenarioFact,
  createScenarioPatientFacts,
  createPatientReportedFact,
} from "../src/data/cases/patientFacts.ts";
import { getKnownPatientAnswers } from "../src/data/cases/knownPatientAnswers.ts";

const basePatient = patients[0];
const today = new Date("2026-12-06T12:00:00Z");
const bloodRecord = (kind, date, status = "documented") => ({
  kind,
  productName: kind.replaceAll("_", " "),
  date: {
    value: date,
    precision: "exact",
    description: `Data: ${date}`,
  },
  status,
  source: {
    kind: status === "documented" ? "medical_record" : "patient_statement",
    description: status === "documented" ? "Dokumentacja medyczna." : "Deklaracja pacjenta.",
  },
});
const answersFor = (algorithmId, facts) => getKnownPatientAnswers({
  ...basePatient,
  qualificationAlgorithmId: algorithmId,
  facts,
}, today);

test("karmienie piersią uzupełnia pytanie dopuszczające deklarację pacjentki", () => {
  const facts = createScenarioPatientFacts({
    age: 30,
    breastfeeding: createPatientReportedFact(true, "Pacjentka potwierdziła karmienie piersią."),
  });
  assert.equal(answersFor("varicella-varivax-adults", facts)["varivax-breastfeeding"], "yes");
});

test("deklaracja karmienia piersią nie zastępuje dokumentacji w pytaniu Priorix wymagającym potwierdzenia", () => {
  const facts = createScenarioPatientFacts({
    age: 30,
    breastfeeding: createPatientReportedFact(true, "Pacjentka potwierdziła karmienie piersią."),
  });
  assert.equal(answersFor("priorix-mmr", facts)["priorix-breastfeeding-risk"], "unknown");
});

test("wywiad rodzinny niedoboru odporności wymaga potwierdzenia prawidłowej czynności odporności", () => {
  const reported = createScenarioPatientFacts({
    age: 30,
    familyImmunodeficiencyHistory: createPatientReportedFact({
      reported: true,
      patientImmuneFunctionConfirmed: false,
    }, "Pacjent zgłasza rodzinny wywiad niedoboru odporności."),
  });
  const documentedRisk = createScenarioPatientFacts({
    age: 30,
    familyImmunodeficiencyHistory: createScenarioFact({
      reported: true,
      patientImmuneFunctionConfirmed: false,
    }, "Dane potwierdzone w dokumentacji."),
  });
  const documentedClear = createScenarioPatientFacts({
    age: 30,
    familyImmunodeficiencyHistory: createScenarioFact({
      reported: true,
      patientImmuneFunctionConfirmed: true,
    }, "Prawidłowa czynność układu odpornościowego potwierdzona."),
  });

  assert.equal(answersFor("varicella-varivax-adults", reported)["varivax-family-immunodeficiency"], "unknown");
  assert.equal(answersFor("varicella-varivax-adults", documentedRisk)["varivax-family-immunodeficiency"], "yes");
  assert.equal(answersFor("varicella-varivax-adults", documentedClear)["varivax-family-immunodeficiency"], "no");
});

test("udokumentowany produkt krwiopochodny w oknie 5 miesięcy jest sygnałem dla Varivax", () => {
  const facts = createScenarioPatientFacts({
    age: 35,
    bloodProducts: [bloodRecord("immunoglobulin", "2026-10-01")],
    bloodProductHistoryCompleteness: "complete",
  });
  const answers = answersFor("varicella-varivax-adults", facts);
  assert.equal(answers["varivax-blood-products"], "yes");
});

test("produkt krwiopochodny zgłoszony przez pacjenta nie jest traktowany jak dokumentacja", () => {
  const facts = createScenarioPatientFacts({
    age: 35,
    bloodProducts: [bloodRecord("immunoglobulin", "2026-10-01", "patient_reported")],
    bloodProductHistoryCompleteness: "partial",
  });
  const answers = answersFor("varicella-varivax-adults", facts);
  assert.equal(answers["varivax-blood-products"], "unknown");
});

test("poza oknem 5 miesięcy Varivax nie odracza, jeśli historia jest kompletna i udokumentowana", () => {
  const facts = createScenarioPatientFacts({
    age: 35,
    bloodProducts: [bloodRecord("whole_blood", "2026-01-01")],
    bloodProductHistoryCompleteness: "complete",
  });
  assert.equal(answersFor("varicella-varivax-adults", facts)["varivax-blood-products"], "no");
});

test("nieznana data produktu krwiopochodnego nigdy nie daje odpowiedzi przeczącej", () => {
  const facts = createScenarioPatientFacts({
    age: 35,
    bloodProducts: [{
      ...bloodRecord("plasma", null),
      date: { value: null, precision: "unknown", description: "Data nieustalona." },
    }],
    bloodProductHistoryCompleteness: "complete",
  });
  assert.equal(answersFor("varicella-varivax-adults", facts)["varivax-blood-products"], "unknown");
});

test("odpowiedź o immunoglobulinie w okresie 3–11 miesięcy jest mapowana oddzielnie dla Priorix", () => {
  const facts = createScenarioPatientFacts({
    age: 35,
    bloodProducts: [bloodRecord("immunoglobulin", "2026-05-01")],
    bloodProductHistoryCompleteness: "complete",
  });
  const answers = answersFor("priorix-mmr", facts);
  assert.equal(answers["priorix-blood-products-under-3m"], "no");
  assert.equal(answers["priorix-human-immunoglobulin-3to11m"], "yes");
});

test("kompletna sprawdzona historia bez produktów krwiopochodnych pozwala ustalić odpowiedź nie", () => {
  const facts = createScenarioPatientFacts({
    age: 35,
    bloodProducts: [],
    bloodProductHistoryCompleteness: "complete",
  });
  assert.equal(answersFor("varicella-varivax-adults", facts)["varivax-blood-products"], "no");
});

test("nieustalony rodzaj produktu nie jest automatycznie uznawany za brak ekspozycji", () => {
  const facts = createScenarioPatientFacts({
    age: 35,
    bloodProducts: [bloodRecord("other", "2026-10-01")],
    bloodProductHistoryCompleteness: "complete",
  });
  assert.equal(answersFor("varicella-varivax-adults", facts)["varivax-blood-products"], "unknown");
});

test("przybliżona data produktu w pobliżu granicy odstępu pozostaje nieustalona", () => {
  const facts = createScenarioPatientFacts({
    age: 35,
    bloodProducts: [{
      ...bloodRecord("immunoglobulin", "2026-10-01"),
      date: { value: "2026-10-01", precision: "approximate", description: "Przybliżona data." },
    }],
    bloodProductHistoryCompleteness: "complete",
  });
  assert.equal(answersFor("varicella-varivax-adults", facts)["varivax-blood-products"], "unknown");
});

test("karmienie piersią jest mapowane we wszystkich algorytmach, które pytają o laktację", () => {
  const facts = createScenarioPatientFacts({
    age: 30,
    breastfeeding: createPatientReportedFact(true, "Pacjentka potwierdziła karmienie piersią."),
  });
  assert.equal(answersFor("varicella-adults", facts)["varilrix-breastfeeding"], "yes");
  assert.equal(answersFor("mmr-m-m-rvaxpro-adults", facts)["mmrvaxpro-breastfeeding"], "yes");
  assert.equal(answersFor("arexvy", facts)["breastfeeding-arexvy"], "yes");
});

test("M-M-RVAXPRO nie uznaje deklaracji rodzinnego niedoboru odporności za potwierdzenie dokumentacji", () => {
  const facts = createScenarioPatientFacts({
    age: 30,
    familyImmunodeficiencyHistory: createPatientReportedFact({
      reported: true,
      patientImmuneFunctionConfirmed: false,
    }, "Pacjent zgłasza rodzinny wywiad niedoboru odporności."),
  });
  assert.equal(answersFor("mmr-m-m-rvaxpro-adults", facts)["mmrvaxpro-family-immunodeficiency"], "unknown");
});

test("M-M-RVAXPRO i Varilrix uwzględniają udokumentowane produkty krwiopochodne w swoich oknach", () => {
  const facts = createScenarioPatientFacts({
    age: 35,
    bloodProducts: [bloodRecord("plasma", "2026-10-01")],
    bloodProductHistoryCompleteness: "complete",
  });
  assert.equal(answersFor("mmr-m-m-rvaxpro-adults", facts)["mmrvaxpro-blood-products"], "yes");
  assert.equal(answersFor("varicella-adults", facts)["varilrix-blood-products-detail"], "yes");
});


test("Priorix odróżnia karmienie piersią od niedoboru odporności u karmionego dziecka", () => {
  const breastfeeding = createScenarioFact(true, "Laktacja potwierdzona w dokumentacji.");
  const noChildRisk = createScenarioFact(false, "Dokumentacja dziecka nie wykazuje niedoboru odporności.");
  const childRisk = createScenarioFact(true, "Dokumentacja dziecka potwierdza niedobór odporności.");
  const reportedChildRisk = createPatientReportedFact(true, "Pacjentka zgłasza podejrzenie niedoboru odporności u dziecka.");

  const withoutChildData = createScenarioPatientFacts({ age: 30, breastfeeding });
  const documentedNoRisk = createScenarioPatientFacts({ age: 30, breastfeeding, breastfedChildImmunodeficiency: noChildRisk });
  const documentedRisk = createScenarioPatientFacts({ age: 30, breastfeeding, breastfedChildImmunodeficiency: childRisk });
  const patientReportedRisk = createScenarioPatientFacts({ age: 30, breastfeeding, breastfedChildImmunodeficiency: reportedChildRisk });

  assert.equal(answersFor("priorix-mmr", withoutChildData)["priorix-breastfeeding-risk"], "unknown");
  assert.equal(answersFor("priorix-mmr", documentedNoRisk)["priorix-breastfeeding-risk"], "no");
  assert.equal(answersFor("priorix-mmr", documentedRisk)["priorix-breastfeeding-risk"], "yes");
  assert.equal(answersFor("priorix-mmr", patientReportedRisk)["priorix-breastfeeding-risk"], "unknown");
});

test("laktacja z profilu uzupełnia także algorytmy Havrix, Twinrix i Vivotif", () => {
  const facts = createScenarioPatientFacts({
    age: 30,
    breastfeeding: createScenarioFact(true, "Laktacja potwierdzona w scenariuszu."),
  });
  assert.equal(answersFor("hepatitis-a-adults", facts)["havrix-breastfeeding"], "yes");
  assert.equal(answersFor("twinrix-adult", facts)["twinrix-breastfeeding"], "yes");
  assert.equal(answersFor("typhoid-vivotif-adults", facts)["vivotif-breastfeeding"], "yes");
});


test("laktacja jest mapowana także w Stamaril i pytaniach łączących ciążę z laktacją", () => {
  const breastfeeding = createPatientReportedFact(true, "Pacjentka potwierdziła karmienie piersią.");
  const noBreastfeeding = createPatientReportedFact(false, "Pacjentka nie karmi piersią.");
  const pregnancy = createPatientReportedFact(20, "Pacjentka podała 20. tydzień ciąży.");

  assert.equal(answersFor("yellow-fever-adults", createScenarioPatientFacts({ age: 30, breastfeeding }))["stamaril-breastfeeding"], "yes");
  assert.equal(answersFor("hepatitis-a-avaxim-160-adults", createScenarioPatientFacts({ age: 30, breastfeeding }))["avaxim-breastfeeding"], "yes");
  assert.equal(answersFor("tetanus-tetana-adults", createScenarioPatientFacts({ age: 30, breastfeeding }))["tetana-breastfeeding"], "yes");
  assert.equal(answersFor("hepatitis-b-fendrix-renal-adults", createScenarioPatientFacts({ age: 30, breastfeeding }))["fendrix-pregnancy"], "yes");
  assert.equal(answersFor("typhoid-ty-whole-cell-adults", createScenarioPatientFacts({ age: 30, breastfeeding }))["typhoid-ty-whole-cell-adults-pregnancy-lactation"], "yes");
  assert.equal(answersFor("tick-borne-encephalitis", createScenarioPatientFacts({ age: 30, breastfeeding }))["tbe-pregnancy"], "yes");
  assert.equal(answersFor("meningococcal-b-bexsero-adults", createScenarioPatientFacts({ age: 30, breastfeeding }))["meningococcal-b-bexsero-adults-pregnancy"], "yes");
  assert.equal(answersFor("meningococcal-b-bexsero-adults", createScenarioPatientFacts({ age: 30, pregnancyWeek: pregnancy }))["meningococcal-b-bexsero-adults-pregnancy"], "yes");
  assert.equal(answersFor("tick-borne-encephalitis", createScenarioPatientFacts({ age: 30, pregnancyWeek: pregnancy, breastfeeding: noBreastfeeding }))["tbe-pregnancy"], "yes");
  assert.equal(answersFor("tick-borne-encephalitis", createScenarioPatientFacts({ age: 30, breastfeeding: noBreastfeeding }))["tbe-pregnancy"], "unknown");
});
