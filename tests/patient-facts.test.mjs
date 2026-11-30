import test from "node:test";
import assert from "node:assert/strict";
import { pneumococciPatients } from "../src/data/cases/pneumococci.ts";

test("jawne wymaganie dokumentacji ma pierwszeństwo przed treścią pytania", () => {
  const algorithm = {
    id: "evidence-test",
    questions: [
      { id: "documented", text: "Czy pacjent zgłasza chorobę?", purpose: "Pytanie testowe.", evidenceRequirement: "documented" },
      { id: "reported", text: "Czy dokumentacja potwierdza chorobę?", purpose: "Pytanie testowe.", evidenceRequirement: "patient_reported_allowed" },
    ],
    rules: [],
  };
  assert.equal(requiresDocumentedEvidence(algorithm.questions[0]), true);
  assert.equal(requiresDocumentedEvidence(algorithm.questions[1]), false);
  assert.equal(getVisibleAlgorithmQuestions(algorithm, {}).length, 2);
});

test("ustrukturyzowane fakty zachowują źródło i poziom potwierdzenia", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-052");
  assert.ok(patient?.facts);
  assert.equal(patient.facts.age.value, 69);
  assert.equal(patient.facts.age.status, "documented");
  assert.equal(patient.facts.vaccinationHistory.records[0].productId, "pcv13");
  assert.equal(patient.facts.vaccinationHistory.records[0].date.precision, "approximate");
  assert.equal(patient.facts.vaccinationHistory.records[0].source.kind, "medical_record");
});

test("niekompletna historia szczepień nie jest utożsamiana z brakiem szczepień", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-055");
  assert.ok(patient?.facts);
  assert.equal(patient.facts.vaccinationHistory.completeness, "partial");
  assert.equal(patient.facts.vaccinationHistory.records.length, 0);
});

test("brak faktu nie oznacza ujemnej informacji o alergii lub chorobie", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-050");
  assert.ok(patient?.facts);
  assert.deepEqual(patient.facts.allergies, []);
  assert.deepEqual(patient.facts.conditions, []);
  assert.equal(patient.facts.vaccinationHistory.completeness, "complete");
});

import { getKnownPatientAnswers } from "../src/data/cases/knownPatientAnswers.ts";
import { getVisibleAlgorithmQuestions } from "../src/data/qualificationAlgorithms.ts";
import { requiresDocumentedEvidence } from "../src/data/qualification/types.ts";
import { qualificationAlgorithms } from "../src/data/qualificationAlgorithms.ts";

test("automatycznie pomija wyłącznie udokumentowane choroby i szczepienia", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-052");
  assert.ok(patient);
  const answers = getKnownPatientAnswers(patient);
  assert.equal(answers["prior-pcv13"], "yes");
  assert.equal(answers["any-pneumo-vaccine"], "yes");
});

test("deklaracja pacjenta nie jest automatycznie traktowana jako potwierdzony fakt", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-055");
  assert.ok(patient);
  const answers = getKnownPatientAnswers(patient);
  assert.equal(answers["transplant-pneumo"], undefined);
  assert.equal(answers["high-risk-pneumo"], undefined);
});

test("niekompletna lub mieszana historia nie generuje automatycznych odpowiedzi przeczących", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-055");
  assert.ok(patient);
  const answers = getKnownPatientAnswers(patient);
  assert.equal(answers["any-pneumo-vaccine"], undefined);
  assert.equal(answers["prior-pcv13"], undefined);
  assert.equal(answers["prior-ppsv23"], undefined);
});


test("częściowa historia z potwierdzoną dawką nie oznacza braku innych preparatów", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-052");
  assert.ok(patient?.facts);
  const partialPatient = {
    ...patient,
    facts: {
      ...patient.facts,
      vaccinationHistory: {
        completeness: "partial",
        records: [patient.facts.vaccinationHistory.records[0]],
      },
    },
  };

  const answers = getKnownPatientAnswers(partialPatient);
  assert.equal(answers["any-pneumo-vaccine"], "yes");
  assert.equal(answers["prior-pcv13"], "yes");
  assert.equal(answers["prior-pcv15"], "unknown");
  assert.equal(answers["prior-ppsv23"], "unknown");
  assert.equal(answers["prior-pcv20"], "unknown");
  assert.equal(answers["prior-pcv21"], "unknown");
  assert.equal(answers["prior-pcv10-or-other"], "unknown");
});

test("mieszane źródła historii nie pozwalają wywnioskować braku dawki", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-052");
  assert.ok(patient?.facts);
  const documentedDose = patient.facts.vaccinationHistory.records[0];
  const patientReportedDose = {
    ...documentedDose,
    productId: "pcv20",
    productName: "Prevenar 20",
    status: "patient_reported",
    source: {
      kind: "patient_statement",
      description: "Pacjent pamięta szczepienie, ale nie ma potwierdzenia w dokumentacji.",
    },
  };
  const mixedPatient = {
    ...patient,
    facts: {
      ...patient.facts,
      vaccinationHistory: {
        completeness: "complete",
        records: [documentedDose, patientReportedDose],
      },
    },
  };

  const answers = getKnownPatientAnswers(mixedPatient);
  assert.equal(answers["any-pneumo-vaccine"], "yes");
  assert.equal(answers["prior-pcv13"], "yes");
  assert.equal(answers["prior-pcv20"], "unknown");
  assert.equal(answers["prior-pcv21"], "unknown");
  assert.equal(answers["prior-ppsv23"], "unknown");
  assert.equal(answers["prior-pcv10-or-other"], "unknown");
});


test("deklaracja wcześniejszego PCV sygnalizuje historię, ale nie potwierdza konkretnego produktu", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-052");
  assert.ok(patient?.facts);
  const reportedDose = {
    ...patient.facts.vaccinationHistory.records[0],
    productId: "pcv20",
    productName: "Prevenar 20",
    status: "patient_reported",
    source: { kind: "patient_statement", description: "Pacjent podał nazwę preparatu." },
  };
  const updatedPatient = {
    ...patient,
    facts: {
      ...patient.facts,
      vaccinationHistory: {
        completeness: "partial",
        records: [reportedDose],
      },
    },
  };
  const answers = getKnownPatientAnswers(updatedPatient);
  assert.equal(answers["any-pneumo-vaccine"], "yes");
  assert.equal(answers["prior-pcv20"], "unknown");
  assert.equal(answers["prior-pcv21"], "unknown");
  assert.equal(answers["prior-pcv13"], "unknown");
  assert.equal(answers["prior-ppsv23"], "unknown");
  assert.equal(answers["pneumo-documentation"], undefined);
});

test("wspólny mapper wykorzystuje udokumentowane czynniki ryzyka w innych algorytmach", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-051");
  assert.ok(patient?.facts);
  const documentedPatient = {
    ...patient,
    qualificationAlgorithmId: "influenza-adults",
    facts: {
      ...patient.facts,
      conditions: patient.facts.conditions.map((fact) => ({ ...fact, status: "documented" })),
    },
  };
  const answers = getKnownPatientAnswers(documentedPatient);
  assert.equal(answers["adult-18-plus-flu"], "yes");
  assert.equal(answers["age-60-plus-flu"], "no");
  assert.equal(answers["chronic-risk-flu"], "yes");
});

test("wspólny mapper nie uznaje braku danych o chorobach za odpowiedź przeczącą", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-050");
  assert.ok(patient);
  const otherAlgorithmPatient = { ...patient, qualificationAlgorithmId: "covid19-adults" };
  const answers = getKnownPatientAnswers(otherAlgorithmPatient);
  assert.equal(answers["covid-adult-18-plus"], "yes");
  assert.equal(answers["covid-risk-group"], undefined);
  assert.equal(answers["covid-severe-immunodeficiency"], undefined);
});


test("zapisane odpowiedzi z rozmowy wracają do silnika po ponownym otwarciu wizyty", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-050");
  assert.ok(patient?.facts);
  const updatedPatient = {
    ...patient,
    qualificationAlgorithmId: "covid19-adults",
    facts: {
      ...patient.facts,
      interviewAnswers: [
        {
          questionId: "covid-risk-group",
          answer: "yes",
          response: "Mam rozpoznaną chorobę przewlekłą.",
          status: "patient_reported",
          source: { kind: "patient_statement", description: "Odpowiedź zapisana w wywiadzie." },
        },
        {
          questionId: "covid-severe-immunodeficiency",
          answer: "unknown",
          response: "Nie wiem, czy występuje ciężki niedobór odporności.",
          status: "patient_reported",
          source: { kind: "patient_statement", description: "Odpowiedź zapisana w wywiadzie." },
        },
      ],
    },
  };
  const answers = getKnownPatientAnswers(updatedPatient);
  assert.equal(answers["covid-risk-group"], "yes");
  assert.equal(answers["covid-severe-immunodeficiency"], "unknown");
});


test("mapper wykorzystuje udokumentowane alergie tylko w pytaniach dotyczących danego alergenu", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-050");
  assert.ok(patient?.facts);
  const withEggAllergy = {
    ...patient,
    qualificationAlgorithmId: "influenza-adults",
    facts: {
      ...patient.facts,
      allergies: [{
        value: { allergen: "białko jaja kurzego", reaction: "pokrzywka" },
        status: "documented",
        source: { kind: "medical_record", description: "Alergia potwierdzona w dokumentacji." },
      }],
    },
  };
  const fluAnswers = getKnownPatientAnswers(withEggAllergy);
  assert.equal(fluAnswers["egg-allergy-flu"], "yes");

  const withPenicillinAllergy = {
    ...withEggAllergy,
    facts: {
      ...withEggAllergy.facts,
      allergies: [{
        value: { allergen: "penicylina", reaction: "wysypka" },
        status: "documented",
        source: { kind: "medical_record", description: "Alergia potwierdzona w dokumentacji." },
      }],
    },
  };
  assert.equal(getKnownPatientAnswers(withPenicillinAllergy)["egg-allergy-flu"], undefined);
});

test("mapper rozpoznaje udokumentowane leki immunosupresyjne i przeciwkrzepliwe bez wyciągania wniosków o ciężkim niedoborze odporności", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-050");
  assert.ok(patient?.facts);
  const medicatedPatient = {
    ...patient,
    qualificationAlgorithmId: "influenza-adults",
    facts: {
      ...patient.facts,
      medications: [
        {
          value: { name: "Prednizon", activeIngredient: "prednizon", treatmentStatus: "current", systemic: true, prednisoneEquivalentDailyMg: 20, durationDays: 14 },
          status: "documented",
          source: { kind: "medical_record", description: "Lista leków." },
        },
        {
          value: { name: "Eliquis", activeIngredient: "apiksaban", treatmentStatus: "current" },
          status: "documented",
          source: { kind: "medical_record", description: "Lista leków." },
        },
      ],
    },
  };
  const answers = getKnownPatientAnswers(medicatedPatient);
  assert.equal(answers["immunosuppression-flu"], "yes");
  assert.equal(answers["bleeding-risk"], "yes");
  assert.equal(answers["severe-immunodeficiency"], undefined);
});

test("zapisany tydzień ciąży uzupełnia pytanie o ciążę i właściwe okno tygodniowe", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-050");
  assert.ok(patient?.facts);
  const pregnantPatient = {
    ...patient,
    qualificationAlgorithmId: "abrysvo",
    facts: {
      ...patient.facts,
      pregnancyWeek: {
        value: 32,
        status: "patient_reported",
        source: { kind: "patient_statement", description: "Pacjentka podała tydzień ciąży." },
      },
    },
  };
  const answers = getKnownPatientAnswers(pregnantPatient);
  assert.equal(answers["pregnant"], "yes");
  assert.equal(answers["gestational-week"], undefined);
});

test("zapis aktualnej infekcji uzupełnia pytanie o ostrą chorobę, ale brak wpisu nie daje odpowiedzi przeczącej", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-050");
  assert.ok(patient?.facts);
  const illPatient = {
    ...patient,
    qualificationAlgorithmId: "tick-borne-encephalitis",
    facts: {
      ...patient.facts,
      currentIllness: {
        value: "Ostra infekcja z gorączką i dreszczami.",
        status: "patient_reported",
        source: { kind: "patient_statement", description: "Pacjent zgłosił objawy." },
      },
    },
  };
  assert.equal(getKnownPatientAnswers(illPatient)["tbe-acute-illness"], "yes");
  assert.equal(getKnownPatientAnswers(patient)["tbe-acute-illness"], undefined);
});

test("historia szczepień Tdap mapuje numer dawki do właściwego algorytmu produktu", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-050");
  assert.ok(patient?.facts);
  const tdapPatient = {
    ...patient,
    qualificationAlgorithmId: "tdap-boostrix-adults",
    facts: {
      ...patient.facts,
      vaccinationHistory: {
        completeness: "complete",
        records: [{
          productId: "boostrix",
          productName: "Boostrix",
          vaccine: "pertussis",
          date: { value: "2020-01-15", precision: "exact", description: "Data z dokumentacji." },
          doseNumber: 3,
          status: "documented",
          source: { kind: "medical_record", description: "Historia szczepień." },
        }],
      },
    },
  };
  assert.equal(getKnownPatientAnswers(tdapPatient)["primary-series-complete-pertussis"], "yes");
});

test("mapper nie przenosi odpowiedzi z innego algorytmu do aktywnej ścieżki", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-050");
  assert.ok(patient?.facts);
  const withOldAnswer = {
    ...patient,
    qualificationAlgorithmId: "influenza-adults",
    facts: {
      ...patient.facts,
      interviewAnswers: [{
        questionId: "covid-risk-group",
        answer: "yes",
        response: "Mam chorobę przewlekłą.",
        status: "patient_reported",
        source: { kind: "patient_statement", description: "Poprzednia rozmowa." },
      }],
    },
  };
  assert.equal(getKnownPatientAnswers(withOldAnswer)["covid-risk-group"], undefined);
});


test("dokładna data pneumokokowej dawki wylicza wymagany odstęp tylko przy kompletnej dokumentacji", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-052");
  assert.ok(patient?.facts);
  const date = new Date(Date.now() - 70 * 86_400_000).toISOString().slice(0, 10);
  const withExactDate = {
    ...patient,
    facts: {
      ...patient.facts,
      vaccinationHistory: {
        completeness: "complete",
        records: [{
          ...patient.facts.vaccinationHistory.records[0],
          date: { value: date, precision: "exact", description: "Dokładna data z dokumentacji." },
          status: "documented",
        }],
      },
    },
  };
  const answers = getKnownPatientAnswers(withExactDate);
  assert.equal(answers["interval-12m-pneumo"], "no");
  assert.equal(answers["interval-8w-pneumo"], "yes");
});

test("niedawne szczepienie Tdap jest widoczne w ścieżce Abrysvo nawet bez wcześniejszej dawki RSV", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-050");
  assert.ok(patient?.facts);
  const tdapPatient = {
    ...patient,
    qualificationAlgorithmId: "abrysvo",
    facts: {
      ...patient.facts,
      vaccinationHistory: {
        completeness: "partial",
        records: [{
          productId: "boostrix",
          productName: "Boostrix",
          vaccine: "pertussis",
          date: { value: new Date().toISOString().slice(0, 10), precision: "exact", description: "Data z dokumentacji." },
          status: "documented",
          source: { kind: "medical_record", description: "Historia szczepień." },
        }],
      },
    },
  };
  assert.equal(getKnownPatientAnswers(tdapPatient)["tdap-recent-or-planned"], "yes");
});

test("ciężka alergia na białko jaja jest odróżniana od łagodnej reakcji w algorytmie KZM", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-050");
  assert.ok(patient?.facts);
  const allergyPatient = {
    ...patient,
    qualificationAlgorithmId: "tick-borne-encephalitis",
    facts: {
      ...patient.facts,
      allergies: [{
        value: { allergen: "białko jaja kurzego", reaction: "anafilaksja po spożyciu" },
        status: "documented",
        source: { kind: "medical_record", description: "Alergia potwierdzona." },
      }],
    },
  };
  const answers = getKnownPatientAnswers(allergyPatient);
  assert.equal(answers["tbe-encepur-egg-allergy"], "yes");
  assert.equal(answers["tbe-fsme-egg-allergy"], "yes");
  assert.equal(answers["tbe-severe-egg-allergy"], "yes");
});

test("dwie udokumentowane dawki MMR w kompletnej historii uzupełniają pytanie o serię", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-050");
  assert.ok(patient?.facts);
  const mmrPatient = {
    ...patient,
    qualificationAlgorithmId: "priorix-mmr",
    facts: {
      ...patient.facts,
      vaccinationHistory: {
        completeness: "complete",
        records: [1, 2].map((doseNumber) => ({
          productId: "priorix",
          productName: "Priorix",
          vaccine: "mmr",
          date: { value: `2010-0${doseNumber}-15`, precision: "exact", description: "Data z dokumentacji." },
          doseNumber,
          status: "documented",
          source: { kind: "medical_record", description: "Historia szczepień." },
        })),
      },
    },
  };
  assert.equal(getKnownPatientAnswers(mmrPatient)["mmr-complete-series"], "yes");
});


test("szczegółowe rozpoznania trafiają do pytań właściwego algorytmu, a nie do podobnych pytań ogólnych", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-050");
  assert.ok(patient?.facts);
  const withSpecificDiagnosis = {
    ...patient,
    qualificationAlgorithmId: "covid19-adults",
    facts: {
      ...patient.facts,
      conditions: [{
        value: "severe_immunodeficiency",
        status: "documented",
        source: { kind: "medical_record", description: "Rozpoznanie specjalistyczne." },
      }],
    },
  };
  assert.equal(getKnownPatientAnswers(withSpecificDiagnosis)["covid-severe-immunodeficiency"], "yes");

  const genericDiagnosis = {
    ...withSpecificDiagnosis,
    facts: {
      ...withSpecificDiagnosis.facts,
      conditions: [{
        value: "immunodeficiency",
        status: "documented",
        source: { kind: "medical_record", description: "Niedobór odporności bez określenia ciężkości." },
      }],
    },
  };
  assert.equal(getKnownPatientAnswers(genericDiagnosis)["covid-severe-immunodeficiency"], undefined);
});

test("rozpoznane HPV i przebyte choroby trafiają do odpowiednich pytań", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-050");
  assert.ok(patient?.facts);
  const hpvPatient = {
    ...patient,
    qualificationAlgorithmId: "gardasil-9",
    facts: {
      ...patient.facts,
      conditions: [{
        value: "hpv_infection",
        status: "documented",
        source: { kind: "medical_record", description: "Rozpoznanie w dokumentacji." },
      }],
    },
  };
  assert.equal(getKnownPatientAnswers(hpvPatient)["hpv-existing-infection"], "yes");

  const zosterPatient = {
    ...patient,
    qualificationAlgorithmId: "shingrix",
    facts: {
      ...patient.facts,
      conditions: [{
        value: "history_herpes_zoster",
        status: "documented",
        source: { kind: "medical_record", description: "Przebyte zachorowanie." },
      }],
    },
  };
  assert.equal(getKnownPatientAnswers(zosterPatient)["past-zoster"], "yes");
});

test("czynniki społeczne i neurologiczne są mapowane tylko do pytań, które rzeczywiście je dotyczą", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-050");
  assert.ok(patient?.facts);
  const healthcareWorker = {
    ...patient,
    qualificationAlgorithmId: "tdap-boostrix-adults",
    facts: {
      ...patient.facts,
      conditions: [{
        value: "healthcare_worker",
        status: "documented",
        source: { kind: "medical_record", description: "Dane zawodowe." },
      }],
    },
  };
  assert.equal(getKnownPatientAnswers(healthcareWorker)["healthcare-worker-pertussis"], "yes");

  const neurologicalPatient = {
    ...patient,
    qualificationAlgorithmId: "tdap-boostrix-adults",
    facts: {
      ...patient.facts,
      conditions: [{
        value: "progressive_neurological_disease",
        status: "documented",
        source: { kind: "medical_record", description: "Rozpoznanie neurologiczne." },
      }],
    },
  };
  assert.equal(getKnownPatientAnswers(neurologicalPatient)["progressive-neuro-disease-pertussis"], "yes");
});

test("brak reakcji alergicznej daje nierozstrzygniętą informację tylko dla alergii związanej ze szczepionką", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-050");
  assert.ok(patient?.facts);
  const relevantUnknownAllergy = {
    ...patient,
    qualificationAlgorithmId: "priorix-mmr",
    facts: {
      ...patient.facts,
      allergies: [{
        value: { allergen: "Priorix", reaction: "" },
        status: "unknown",
        source: { kind: "other", description: "Nieustalona historia reakcji." },
      }],
    },
  };
  assert.equal(getKnownPatientAnswers(relevantUnknownAllergy)["uncertain-allergy-history"], "unknown");

  const unrelatedAllergy = {
    ...relevantUnknownAllergy,
    facts: {
      ...relevantUnknownAllergy.facts,
      allergies: [{
        value: { allergen: "penicylina", reaction: "" },
        status: "unknown",
        source: { kind: "other", description: "Nieustalona historia reakcji." },
      }],
    },
  };
  assert.equal(getKnownPatientAnswers(unrelatedAllergy)["uncertain-allergy-history"], undefined);
});


test("fabryka profilu pozwala inicjalizować wszystkie kategorie faktów pacjenta", async () => {
  const { createScenarioPatientFacts, createScenarioFact } = await import("../src/data/cases/patientFacts.ts");
  const facts = createScenarioPatientFacts({
    age: 34,
    allergies: [createScenarioFact({ allergen: "neomycyna", reaction: "anafilaksja" }, "Dokumentacja alergologiczna.")],
    medications: [createScenarioFact({ name: "metotreksat", activeIngredient: "metotreksat" }, "Lista leków.")],
    pregnancyWeek: createScenarioFact(28, "Dokumentacja prowadzącego ciążę."),
    currentIllness: createScenarioFact("Ostra infekcja z gorączką.", "Wywiad i dokumentacja."),
    vaccinationHistoryCompleteness: "complete",
  });
  assert.equal(facts.allergies[0].value.allergen, "neomycyna");
  assert.equal(facts.medications[0].value.activeIngredient, "metotreksat");
  assert.equal(facts.pregnancyWeek.value, 28);
  assert.match(facts.currentIllness.value, /gorączką/);
});


test("deklaracja pacjenta może uzupełnić pytanie o chorobę lub lek, jeśli algorytm nie wymaga dokumentacji", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-050");
  assert.ok(patient?.facts);
  const reportedFactsPatient = {
    ...patient,
    qualificationAlgorithmId: "influenza-adults",
    facts: {
      ...patient.facts,
      conditions: [{
        value: "diabetes",
        status: "patient_reported",
        source: { kind: "patient_statement", description: "Pacjent zgłosił cukrzycę." },
      }],
      medications: [{
        value: { name: "Metotreksat", activeIngredient: "metotreksat", treatmentStatus: "current", immunosuppressiveEffect: "yes" },
        status: "patient_reported",
        source: { kind: "patient_statement", description: "Pacjent podał przyjmowany lek." },
      }],
    },
  };
  const answers = getKnownPatientAnswers(reportedFactsPatient);
  assert.equal(answers["chronic-risk-flu"], "yes");
  assert.equal(answers["immunosuppression-flu"], "yes");
});

test("deklaracja pacjenta nie zastępuje dokumentacji, gdy cel pytania wyraźnie jej wymaga", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-051");
  assert.ok(patient?.facts);
  const reportedRisk = {
    ...patient,
    facts: {
      ...patient.facts,
      conditions: patient.facts.conditions.map((fact) => ({ ...fact, status: "patient_reported" })),
    },
  };
  const answers = getKnownPatientAnswers(reportedRisk);
  const pneumococci = qualificationAlgorithms.find((algorithm) => algorithm.id === "pneumococci-adults");
  assert.ok(pneumococci);
  assert.equal(requiresDocumentedEvidence(pneumococci.questions.find((question) => question.id === "risk-factor-pneumo")), true);
  assert.equal(answers["risk-factor-pneumo"], undefined);
  assert.equal(answers["high-risk-pneumo"], undefined);
});

test("deklarowana alergia na jajo jest wykorzystywana, ale brak opisu reakcji nie rozstrzyga pytania o ciężką alergię", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-050");
  assert.ok(patient?.facts);
  const reportedAllergy = {
    ...patient,
    qualificationAlgorithmId: "tick-borne-encephalitis",
    facts: {
      ...patient.facts,
      allergies: [{
        value: { allergen: "białko jaja", reaction: "" },
        status: "patient_reported",
        source: { kind: "patient_statement", description: "Pacjent zgłosił alergię." },
      }],
    },
  };
  const answers = getKnownPatientAnswers(reportedAllergy);
  assert.equal(answers["tbe-encepur-egg-allergy"], "yes");
  assert.equal(answers["tbe-fsme-egg-allergy"], "yes");
  assert.equal(answers["tbe-severe-egg-allergy"], "unknown");
});


test("wspólny mapper obsługuje wszystkie zarejestrowane algorytmy i nie zwraca obcych identyfikatorów pytań", async () => {
  const { qualificationAlgorithms } = await import("../src/data/qualificationAlgorithms.ts");
  const patient = pneumococciPatients.find((item) => item.id === "patient-050");
  assert.ok(patient?.facts);
  for (const algorithm of qualificationAlgorithms) {
    const profile = {
      ...patient,
      qualificationAlgorithmId: algorithm.id,
      facts: {
        ...patient.facts,
        conditions: [
          { value: "diabetes", status: "documented", source: { kind: "medical_record", description: "Test." } },
          { value: "severe_immunodeficiency", status: "documented", source: { kind: "medical_record", description: "Test." } },
          { value: "healthcare_worker", status: "documented", source: { kind: "medical_record", description: "Test." } },
          { value: "active_herpes_zoster", status: "documented", source: { kind: "medical_record", description: "Test." } },
        ],
        allergies: [{
          value: { allergen: "białko jaja", reaction: "anafilaksja" },
          status: "documented",
          source: { kind: "medical_record", description: "Test." },
        }],
        medications: [{
          value: { name: "prednizon", activeIngredient: "prednizon" },
          status: "documented",
          source: { kind: "medical_record", description: "Test." },
        }],
        pregnancyWeek: {
          value: 30,
          status: "documented",
          source: { kind: "medical_record", description: "Test." },
        },
        currentIllness: {
          value: "Ostra infekcja z gorączką.",
          status: "patient_reported",
          source: { kind: "patient_statement", description: "Test." },
        },
      },
    };
    const answers = getKnownPatientAnswers(profile);
    const validIds = new Set(algorithm.questions.map((question) => question.id));
    for (const questionId of Object.keys(answers)) {
      assert.ok(validIds.has(questionId), `Obcy identyfikator ${questionId} w algorytmie ${algorithm.id}`);
    }
  }
});


test("samo zgłoszenie łagodnej dolegliwości nie oznacza umiarkowanej lub ostrej choroby w ścieżce KZM", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-050");
  assert.ok(patient?.facts);
  const mildIllness = {
    ...patient,
    qualificationAlgorithmId: "tick-borne-encephalitis",
    facts: {
      ...patient.facts,
      currentIllness: {
        value: "Lekki katar bez gorączki.",
        status: "patient_reported",
        source: { kind: "patient_statement", description: "Wywiad." },
      },
    },
  };
  assert.equal(getKnownPatientAnswers(mildIllness)["tbe-acute-illness"], undefined);

  const acuteIllness = {
    ...mildIllness,
    facts: {
      ...mildIllness.facts,
      currentIllness: {
        value: "Ostra infekcja z gorączką 39°C i dreszczami.",
        status: "patient_reported",
        source: { kind: "patient_statement", description: "Wywiad." },
      },
    },
  };
  assert.equal(getKnownPatientAnswers(acuteIllness)["tbe-acute-illness"], "yes");
});


test("każde pytanie zarejestrowanych algorytmów deklaruje jawny poziom wymaganych dowodów", () => {
  const missing = qualificationAlgorithms.flatMap((algorithm) =>
    algorithm.questions
      .filter((question) => !question.evidenceRequirement)
      .map((question) => `${algorithm.id}:${question.id}`),
  );
  assert.deepEqual(missing, []);
});


test("deklaracja ciężkiej reakcji na konkretny preparat nie staje się automatycznie potwierdzonym przeciwwskazaniem", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-050");
  assert.ok(patient?.facts);
  const reportedAllergyPatient = {
    ...patient,
    qualificationAlgorithmId: "covid19-adults",
    facts: {
      ...patient.facts,
      allergies: [{
        value: { allergen: "Spikevax XFG 50 µg/0,5 ml — sezon 2026/2027", reaction: "anafilaksja" },
        status: "patient_reported",
        source: { kind: "patient_statement", description: "Pacjent zgłasza ciężką reakcję po preparacie." },
      }],
    },
  };
  const answers = getKnownPatientAnswers(reportedAllergyPatient);
  assert.notEqual(answers["severe-allergy-to-product"], "yes");
});

test("deklarowany tydzień ciąży nie wypełnia pytania wymagającego potwierdzenia dokumentacją", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-050");
  assert.ok(patient?.facts);
  const pregnantPatient = {
    ...patient,
    qualificationAlgorithmId: "abrysvo",
    facts: {
      ...patient.facts,
      pregnancyWeek: {
        value: 32,
        status: "patient_reported",
        source: { kind: "patient_statement", description: "Pacjentka podała tydzień ciąży." },
      },
    },
  };
  const answers = getKnownPatientAnswers(pregnantPatient);
  assert.equal(answers["pregnant"], "yes");
  assert.equal(answers["gestational-week"], undefined);
});


test("deklaracja dawki nie wypełnia pytania wymagającego udokumentowanej historii", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-055");
  assert.ok(patient?.facts);
  const reportedDose = {
    vaccine: "RSV",
    productId: "abrysvo",
    productName: "Abrysvo",
    date: { value: "2026-01-01", precision: "exact" },
    status: "patient_reported",
    source: { kind: "patient_statement", description: "Pacjent pamięta wcześniejszą dawkę." },
  };
  const rsvPatient = {
    ...patient,
    qualificationAlgorithmId: "abrysvo",
    facts: {
      ...patient.facts,
      vaccinationHistory: { completeness: "partial", records: [reportedDose] },
    },
  };
  assert.equal(getKnownPatientAnswers(rsvPatient)["previous-dose"], undefined);

  const hpvPatient = {
    ...patient,
    qualificationAlgorithmId: "gardasil-9",
    facts: {
      ...patient.facts,
      vaccinationHistory: { completeness: "partial", records: [{
        ...reportedDose,
        vaccine: "HPV",
        productId: "gardasil-9",
        productName: "Gardasil 9",
      }] },
    },
  };
  const hpvAnswers = getKnownPatientAnswers(hpvPatient);
  assert.equal(hpvAnswers["hpv-previous-doses"], "yes");
  assert.equal(hpvAnswers["hpv-same-product"], undefined);
});

test("deklarowana dawka pneumokokowa nie potwierdza produktu ani odstępu wymagającego dokumentacji", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-055");
  assert.ok(patient?.facts);
  const reportedDosePatient = {
    ...patient,
    qualificationAlgorithmId: "pneumococci-adults",
    facts: {
      ...patient.facts,
      vaccinationHistory: {
        completeness: "partial",
        records: [{
          productId: "pcv20",
          productName: "Prevenar 20",
          vaccine: "pneumococci",
          date: { value: "2025-03-01", precision: "exact", description: "Data podana przez pacjenta." },
          status: "patient_reported",
          source: { kind: "patient_statement", description: "Pacjent pamięta szczepienie." },
        }],
      },
    },
  };
  const answers = getKnownPatientAnswers(reportedDosePatient);
  assert.equal(answers["any-pneumo-vaccine"], "yes");
  assert.equal(answers["prior-pcv20"], "unknown");
  assert.equal(answers["prior-pcv21"], "unknown");
  assert.equal(answers["interval-12m-pneumo"], "unknown");
});

test("nowy deklarowany wpis usuwa starszą odpowiedź, która przestała być wiarygodna", async () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-055");
  assert.ok(patient?.facts);
  const updatedFacts = {
    ...patient.facts,
    vaccinationHistory: {
      completeness: "partial",
      records: [{
        productId: "pcv20",
        productName: "Prevenar 20",
        vaccine: "pneumococci",
        date: { value: null, precision: "unknown", description: "Data nieustalona." },
        status: "patient_reported",
        source: { kind: "patient_statement", description: "Pacjent pamięta szczepienie." },
      }],
    },
    interviewAnswers: [{
      questionId: "prior-pcv13",
      answer: "no",
      response: "Wcześniejsza odpowiedź z rozmowy.",
      status: "patient_reported",
      source: { kind: "patient_statement", description: "Poprzednia rozmowa." },
    }],
  };
  const withoutInterviewOverrides = {
    ...patient,
    qualificationAlgorithmId: "pneumococci-adults",
    facts: { ...updatedFacts, interviewAnswers: [] },
  };
  const mappedAnswers = getKnownPatientAnswers(withoutInterviewOverrides);
  assert.equal(mappedAnswers["prior-pcv13"], "unknown");
  const { removeSupersededInterviewAnswers } = await import("../src/features/patient-profile/patientProfileUpdates.ts");
  const cleanedFacts = removeSupersededInterviewAnswers(updatedFacts, mappedAnswers);
  const finalAnswers = getKnownPatientAnswers({ ...patient, qualificationAlgorithmId: "pneumococci-adults", facts: cleanedFacts });
  assert.equal(cleanedFacts.interviewAnswers.length, 0);
  assert.equal(finalAnswers["prior-pcv13"], "unknown");
});

test("negacja gorączki w opisie pacjenta nie jest błędnie mapowana jako ostra choroba", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-050");
  assert.ok(patient?.facts);
  const noFever = {
    ...patient,
    qualificationAlgorithmId: "tick-borne-encephalitis",
    facts: {
      ...patient.facts,
      currentIllness: {
        value: "Nie mam gorączki, tylko lekki katar.",
        status: "patient_reported",
        source: { kind: "patient_statement", description: "Wywiad." },
      },
    },
  };
  const answers = getKnownPatientAnswers(noFever);
  assert.equal(answers["acute-severe-illness"], undefined);
  assert.equal(answers["tbe-acute-illness"], undefined);
});


test("niepotwierdzony wpis alergii nie znika z mapowania pytań o składniki szczepionki", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-050");
  assert.ok(patient?.facts);
  const unknownEgg = {
    ...patient,
    qualificationAlgorithmId: "influenza-adults",
    facts: {
      ...patient.facts,
      allergies: [{
        value: { allergen: "białko jaja", reaction: "" },
        status: "unknown",
        source: { kind: "other", description: "Wpis niepotwierdzony." },
      }],
    },
  };
  assert.equal(getKnownPatientAnswers(unknownEgg)["egg-allergy-flu"], "unknown");

  const unknownNeomycin = {
    ...unknownEgg,
    qualificationAlgorithmId: "priorix-mmr",
    facts: {
      ...unknownEgg.facts,
      allergies: [{
        value: { allergen: "neomycyna", reaction: "" },
        status: "unknown",
        source: { kind: "other", description: "Wpis niepotwierdzony." },
      }],
    },
  };
  assert.equal(getKnownPatientAnswers(unknownNeomycin)["neomycin"], "unknown");
});


test("opis reakcji alergicznej nie może sam tworzyć dopasowania alergenu", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-050");
  assert.ok(patient?.facts);
  const unrelatedAllergen = {
    ...patient,
    qualificationAlgorithmId: "influenza-adults",
    facts: {
      ...patient.facts,
      allergies: [{
        value: { allergen: "penicylina", reaction: "Po kontakcie z jajem wystąpiła wysypka." },
        status: "documented",
        source: { kind: "medical_record", description: "Dokumentacja alergologiczna." },
      }],
    },
  };
  assert.equal(getKnownPatientAnswers(unrelatedAllergen)["egg-allergy-flu"], undefined);
});

test("szczepienie przeciw japońskiemu zapaleniu mózgu nie jest historią szczepienia przeciw KZM", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-055");
  assert.ok(patient?.facts);
  const japaneseEncephalitis = {
    ...patient,
    qualificationAlgorithmId: "tick-borne-encephalitis",
    facts: {
      ...patient.facts,
      vaccinationHistory: {
        completeness: "complete",
        records: [{
          vaccine: "Japanese encephalitis",
          productId: "ixiaro",
          productName: "Ixiaro",
          date: { value: "2024-06-01", precision: "exact", description: "Data z dokumentacji." },
          status: "documented",
          source: { kind: "medical_record", description: "Historia szczepień." },
        }],
      },
    },
  };
  const answers = getKnownPatientAnswers(japaneseEncephalitis);
  assert.equal(answers["tbe-dose-history"], "no");
  assert.equal(answers["tbe-product"], undefined);
});

test("prednizon bez dawki, drogi i czasu leczenia nie jest automatycznie uznawany za immunosupresję", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-050");
  assert.ok(patient?.facts);
  const makePatient = (value) => ({
    ...patient,
    qualificationAlgorithmId: "influenza-adults",
    facts: {
      ...patient.facts,
      medications: [{
        value: { name: "Prednizon", activeIngredient: "prednizon", treatmentStatus: "current", ...value },
        status: "documented",
        source: { kind: "medical_record", description: "Lista leków." },
      }],
    },
  });
  assert.equal(getKnownPatientAnswers(makePatient({}))[ "immunosuppression-flu" ], undefined);
  assert.equal(getKnownPatientAnswers(makePatient({ systemic: true, prednisoneEquivalentDailyMg: 5, durationDays: 30 }))[ "immunosuppression-flu" ], undefined);
  assert.equal(getKnownPatientAnswers(makePatient({ systemic: true, prednisoneEquivalentDailyMg: 20, durationDays: 7 }))[ "immunosuppression-flu" ], undefined);
  assert.equal(getKnownPatientAnswers(makePatient({ systemic: true, prednisoneEquivalentDailyMg: 20, durationDays: 14 }))[ "immunosuppression-flu" ], "yes");
});

test("lek historyczny lub o nieznanym statusie stosowania nie tworzy aktywnego ryzyka", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-050");
  assert.ok(patient?.facts);
  for (const treatmentStatus of ["past", "unknown", undefined]) {
    const profile = {
      ...patient,
      qualificationAlgorithmId: "influenza-adults",
      facts: {
        ...patient.facts,
        medications: [{
          value: { name: "Prednizon", activeIngredient: "prednizon", treatmentStatus, immunosuppressiveEffect: "yes" },
          status: "documented",
          source: { kind: "medical_record", description: "Lista leków." },
        }],
      },
    };
    assert.equal(getKnownPatientAnswers(profile)["immunosuppression-flu"], undefined);
  }
});

test("wszystkie jawnie wymienione czynniki ryzyka pneumokoków trafiają do pytania o ryzyko", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-050");
  assert.ok(patient?.facts);
  const riskConditions = [
    "diabetes", "asthma", "copd", "chronic_lung_disease", "chronic_heart_disease",
    "chronic_kidney_disease", "chronic_liver_disease", "asplenia", "smoking",
    "alcohol_use_disorder", "immunodeficiency", "severe_immunodeficiency",
    "immunosuppressive_treatment", "hematopoietic_transplant", "solid_organ_transplant",
    "cochlear_implant", "csf_leak",
  ];
  for (const value of riskConditions) {
    const profile = {
      ...patient,
      qualificationAlgorithmId: "pneumococci-adults",
      facts: {
        ...patient.facts,
        conditions: [{
          value,
          status: "documented",
          source: { kind: "medical_record", description: "Rozpoznanie potwierdzone w dokumentacji." },
        }],
      },
    };
    assert.equal(
      getKnownPatientAnswers(profile)["risk-factor-pneumo"],
      "yes",
      `Czynnik ${value} nie został przypisany do pytania risk-factor-pneumo`,
    );
  }
});

test("ciężki niedobór odporności jest również rozpoznawany w pytaniach o immunosupresję", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-050");
  assert.ok(patient?.facts);
  const profile = {
    ...patient,
    qualificationAlgorithmId: "influenza-adults",
    facts: {
      ...patient.facts,
      conditions: [{
        value: "severe_immunodeficiency",
        status: "documented",
        source: { kind: "medical_record", description: "Rozpoznanie specjalistyczne." },
      }],
    },
  };
  assert.equal(getKnownPatientAnswers(profile)["immunosuppression-flu"], "yes");
});


test("formularz leku zachowuje status stosowania, ocenę immunosupresji, dawkę i źródło", async () => {
  const { addPatientReportedFact } = await import("../src/features/patient-profile/patientProfileUpdates.ts");
  const patient = pneumococciPatients.find((item) => item.id === "patient-050");
  assert.ok(patient?.facts);
  const updated = addPatientReportedFact(patient.facts, {
    kind: "medication",
    name: "Prednizon",
    activeIngredient: "prednizon",
    purpose: "Leczenie choroby zapalnej",
    treatmentStatus: "current",
    immunosuppressiveEffect: "unknown",
    systemic: "yes",
    prednisoneEquivalentDailyMg: "20",
    durationDays: "14",
    evidenceStatus: "patient_reported",
  });
  const fact = updated.medications.at(-1);
  assert.equal(fact.value.treatmentStatus, "current");
  assert.equal(fact.value.immunosuppressiveEffect, "unknown");
  assert.equal(fact.value.systemic, true);
  assert.equal(fact.value.prednisoneEquivalentDailyMg, 20);
  assert.equal(fact.value.durationDays, 14);
  assert.equal(fact.status, "patient_reported");
  assert.equal(fact.source.kind, "patient_statement");
});

test("jawna ocena braku działania immunosupresyjnego ma pierwszeństwo przed samą nazwą i dawką GKS", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-050");
  assert.ok(patient?.facts);
  const profile = {
    ...patient,
    qualificationAlgorithmId: "influenza-adults",
    facts: {
      ...patient.facts,
      medications: [{
        value: { name: "Prednizon", activeIngredient: "prednizon", treatmentStatus: "current", immunosuppressiveEffect: "no", systemic: true, prednisoneEquivalentDailyMg: 40, durationDays: 30 },
        status: "documented",
        source: { kind: "medical_record", description: "Ocena schematu leczenia." },
      }],
    },
  };
  assert.equal(getKnownPatientAnswers(profile)["immunosuppression-flu"], undefined);
});


test("mapper odrzuca nieprawidłowy tydzień ciąży i zachowuje poprawny zakres", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-050");
  assert.ok(patient?.facts);
  const makeProfile = (week) => ({
    ...patient,
    qualificationAlgorithmId: "tdap-adacel-adults",
    facts: {
      ...patient.facts,
      pregnancyWeek: {
        value: week,
        status: "documented",
        source: { kind: "medical_record", description: "Dane testowe." },
      },
      interviewAnswers: [],
    },
  });

  const invalid = getKnownPatientAnswers(makeProfile(0));
  assert.equal(invalid["pregnancy-pertussis"], undefined);
  assert.equal(invalid["pregnancy-week-27-36-pertussis"], undefined);

  const valid = getKnownPatientAnswers(makeProfile(30));
  assert.equal(valid["pregnancy-pertussis"], "yes");
  assert.equal(valid["pregnancy-week-27-36-pertussis"], "yes");
});

test("negacja kilku objawów nie tworzy fałszywego wskazania do odroczenia w KZM", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-050");
  assert.ok(patient?.facts);
  const profile = (description) => ({
    ...patient,
    qualificationAlgorithmId: "tick-borne-encephalitis",
    facts: {
      ...patient.facts,
      currentIllness: {
        value: description,
        status: "patient_reported",
        source: { kind: "patient_statement", description: "Wywiad testowy." },
      },
      interviewAnswers: [],
    },
  });

  assert.equal(getKnownPatientAnswers(profile("Nie mam gorączki ani dreszczy."))["tbe-acute-illness"], undefined);
  assert.equal(getKnownPatientAnswers(profile("Bez gorączki, brak dreszczy."))["tbe-acute-illness"], undefined);
});

test("mapper zachowuje dodatni objaw po negacji innego objawu", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-050");
  assert.ok(patient?.facts);
  const profile = {
    ...patient,
    qualificationAlgorithmId: "tick-borne-encephalitis",
    facts: {
      ...patient.facts,
      currentIllness: {
        value: "Nie mam gorączki, ale mam dreszcze.",
        status: "patient_reported",
        source: { kind: "patient_statement", description: "Wywiad testowy." },
      },
      interviewAnswers: [],
    },
  };

  assert.equal(getKnownPatientAnswers(profile)["tbe-acute-illness"], "yes");
});


test("mapper HPV nie zgaduje preparatu na podstawie ogólnej informacji o szczepieniu", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-050");
  assert.ok(patient?.facts);
  const makeHpvPatient = (algorithmId, records) => ({
    ...patient,
    qualificationAlgorithmId: algorithmId,
    facts: {
      ...patient.facts,
      vaccinationHistory: {
        completeness: "complete",
        records,
      },
    },
  });
  const genericHpvDose = {
    productId: "",
    productName: "Szczepionka przeciw HPV",
    vaccine: "hpv",
    date: { value: "2022-01-15", precision: "exact", description: "Dokumentacja." },
    doseNumber: 1,
    status: "documented",
    source: { kind: "medical_record", description: "Dokumentacja szczepienia." },
  };
  const genericAnswers = getKnownPatientAnswers(makeHpvPatient("gardasil-9", [genericHpvDose]));
  assert.equal(genericAnswers["hpv-previous-doses"], "yes");
  assert.equal(genericAnswers["hpv-same-product"], "unknown");

  const cervarixDose = {
    ...genericHpvDose,
    productId: "cervarix",
    productName: "Cervarix",
  };
  const gardasilAnswers = getKnownPatientAnswers(makeHpvPatient("gardasil-9", [cervarixDose]));
  assert.equal(gardasilAnswers["hpv-same-product"], "no");

  const gardasilDose = {
    ...genericHpvDose,
    productId: "gardasil-9",
    productName: "Gardasil 9",
  };
  const sameProductAnswers = getKnownPatientAnswers(makeHpvPatient("gardasil-9", [gardasilDose]));
  assert.equal(sameProductAnswers["hpv-same-product"], "yes");
});

test("mieszana historia Gardasil 9 i Cervarix nie jest uznawana za kontynuację tego samego produktu", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-050");
  assert.ok(patient?.facts);
  const baseDose = {
    vaccine: "hpv",
    date: { value: "2022-01-15", precision: "exact", description: "Dokumentacja." },
    status: "documented",
    source: { kind: "medical_record", description: "Dokumentacja szczepienia." },
  };
  const mixedPatient = {
    ...patient,
    qualificationAlgorithmId: "gardasil-9",
    facts: {
      ...patient.facts,
      vaccinationHistory: {
        completeness: "complete",
        records: [
          { ...baseDose, productId: "gardasil-9", productName: "Gardasil 9", doseNumber: 1 },
          { ...baseDose, productId: "cervarix", productName: "Cervarix", doseNumber: 2 },
        ],
      },
    },
  };
  assert.equal(getKnownPatientAnswers(mixedPatient)["hpv-same-product"], "no");
});


test("mapper leków pomija leczenie przeszłe i niekompletny schemat glikokortykosteroidu", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-050");
  assert.ok(patient?.facts);
  const makePatient = (medications) => ({
    ...patient,
    qualificationAlgorithmId: "influenza-adults",
    facts: { ...patient.facts, medications },
  });
  const med = (value, status = "documented") => ({
    value,
    status,
    source: { kind: status === "documented" ? "medical_record" : "patient_statement", description: "Dane testowe." },
  });

  const pastSteroid = med({
    name: "Prednizon",
    activeIngredient: "prednizon",
    treatmentStatus: "past",
    systemic: true,
    prednisoneEquivalentDailyMg: 40,
    durationDays: 30,
  });
  assert.equal(getKnownPatientAnswers(makePatient([pastSteroid]))["immunosuppression-flu"], undefined);

  const shortCourse = med({
    name: "Prednizon",
    activeIngredient: "prednizon",
    treatmentStatus: "current",
    systemic: true,
    prednisoneEquivalentDailyMg: 20,
    durationDays: 13,
  });
  assert.equal(getKnownPatientAnswers(makePatient([shortCourse]))["immunosuppression-flu"], undefined);

  const lowDose = med({
    name: "Prednizon",
    activeIngredient: "prednizon",
    treatmentStatus: "current",
    systemic: true,
    prednisoneEquivalentDailyMg: 19,
    durationDays: 30,
  });
  assert.equal(getKnownPatientAnswers(makePatient([lowDose]))["immunosuppression-flu"], undefined);

  const unknownRoute = med({
    name: "Prednizon",
    activeIngredient: "prednizon",
    treatmentStatus: "current",
    prednisoneEquivalentDailyMg: 40,
    durationDays: 30,
  });
  assert.equal(getKnownPatientAnswers(makePatient([unknownRoute]))["immunosuppression-flu"], undefined);
});


test("nieprawidłowy tydzień ciąży nie uruchamia wyjątku dla ryzyka porodu przedwczesnego", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-050");
  assert.ok(patient?.facts);
  const makePatient = (week) => ({
    ...patient,
    qualificationAlgorithmId: "tdap-adacel-adults",
    facts: {
      ...patient.facts,
      pregnancyWeek: {
        value: week,
        status: "documented",
        source: { kind: "medical_record", description: "Dane testowe." },
      },
      conditions: [{
        value: "pregnancy_at_risk_of_preterm_birth",
        status: "documented",
        source: { kind: "medical_record", description: "Dane testowe." },
      }],
    },
  });
  assert.equal(getKnownPatientAnswers(makePatient(43))["pregnancy-preterm-exception-pertussis"], undefined);
  assert.equal(getKnownPatientAnswers(makePatient(20))["pregnancy-preterm-exception-pertussis"], "yes");
});


test("mapper wieku nie wykorzystuje nieznanego ani nieprawidłowego wieku pacjenta", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-050");
  assert.ok(patient?.facts);
  const makePatient = (value, status = "documented") => ({
    ...patient,
    qualificationAlgorithmId: "influenza-adults",
    facts: {
      ...patient.facts,
      age: {
        value,
        status,
        source: { kind: status === "documented" ? "medical_record" : "patient_statement", description: "Dane testowe." },
      },
    },
  });
  assert.equal(getKnownPatientAnswers(makePatient(150))["adult-18-plus-flu"], undefined);
  assert.equal(getKnownPatientAnswers(makePatient(65, "unknown"))["adult-18-plus-flu"], undefined);
  assert.equal(getKnownPatientAnswers(makePatient(-1))["adult-18-plus-flu"], undefined);
});
