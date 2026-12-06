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
import { getVisibleAlgorithmQuestions, evaluateAlgorithm } from "../src/data/qualificationAlgorithms.ts";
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
  assert.equal(answers["transplant-pneumo"], "unknown");
  assert.equal(answers["high-risk-pneumo"], "unknown");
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
  assert.equal(answers["prior-pcv15"], undefined);
  assert.equal(answers["prior-ppsv23"], undefined);
  assert.equal(answers["prior-pcv20"], "unknown");
  assert.equal(answers["prior-pcv21"], undefined);
  assert.equal(answers["prior-pcv10-or-other"], undefined);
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
  assert.equal(answers["prior-pcv21"], undefined);
  assert.equal(answers["prior-ppsv23"], undefined);
  assert.equal(answers["prior-pcv10-or-other"], undefined);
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
  assert.equal(answers["prior-pcv13"], undefined);
  assert.equal(answers["prior-ppsv23"], undefined);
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
          value: { name: "Prednizon", activeIngredient: "prednizon" },
          status: "documented",
          source: { kind: "medical_record", description: "Lista leków." },
        },
        {
          value: { name: "Eliquis", activeIngredient: "apiksaban" },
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
        value: { name: "Metotreksat", activeIngredient: "metotreksat" },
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
  assert.equal(answers["risk-factor-pneumo"], "unknown");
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
  assert.equal(getKnownPatientAnswers(rsvPatient)["previous-dose"], "unknown");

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
  assert.equal(hpvAnswers["hpv-same-product"], "unknown");
});


test("niedobór odporności jest mapowany jednocześnie jako czynnik wskazania do pneumokoków i czynnik wysokiego ryzyka", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-050");
  assert.ok(patient?.facts);
  const atRisk = {
    ...patient,
    age: 35,
    qualificationAlgorithmId: "pneumococci-adults",
    facts: {
      ...patient.facts,
      age: { value: 35, status: "documented", source: { kind: "medical_record", description: "Wiek." } },
      conditions: [{
        value: "immunodeficiency",
        status: "documented",
        source: { kind: "medical_record", description: "Rozpoznanie niedoboru odporności." },
      }],
    },
  };
  const answers = getKnownPatientAnswers(atRisk);
  assert.equal(answers["risk-factor-pneumo"], "yes");
  assert.equal(answers["high-risk-pneumo"], "yes");
});

test("COVID automatycznie uwzględnia wiek powyżej 60 lat, ale nie wyklucza innych czynników u młodszych", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-050");
  assert.ok(patient?.facts);
  const older = {
    ...patient,
    age: 61,
    qualificationAlgorithmId: "covid19-adults",
    facts: { ...patient.facts, age: { value: 61, status: "documented", source: { kind: "medical_record", description: "Wiek." } } },
  };
  assert.equal(getKnownPatientAnswers(older)["covid-risk-group"], "yes");

  const younger = {
    ...older,
    age: 60,
    facts: { ...older.facts, age: { ...older.facts.age, value: 60 } },
  };
  assert.equal(getKnownPatientAnswers(younger)["covid-risk-group"], undefined);
});

test("mapper Shingrix uwzględnia choroby przewlekłe, autoimmunologiczne i depresję jako ryzyko", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-050");
  assert.ok(patient?.facts);
  for (const code of ["diabetes", "chronic_heart_disease", "autoimmune_disease", "depression", "hematologic_malignancy", "hiv_infection", "solid_organ_transplant"]) {
    const profile = {
      ...patient,
      age: 35,
      qualificationAlgorithmId: "shingrix",
      facts: {
        ...patient.facts,
        age: { value: 35, status: "documented", source: { kind: "medical_record", description: "Wiek." } },
        conditions: [{
          value: code,
          status: "documented",
          source: { kind: "medical_record", description: "Rozpoznanie." },
        }],
      },
    };
    assert.equal(getKnownPatientAnswers(profile)["increased-zoster-risk"], "yes", code);
  }
});

test("odstęp 12 miesięcy jest liczony kalendarzowo, także dla daty przestępnej i końca miesiąca", async () => {
  const { hasElapsedCalendarMonths } = await import("../src/data/cases/knownPatientAnswers.ts");
  assert.equal(hasElapsedCalendarMonths("2024-02-29", 12, new Date(2025, 1, 27)), false);
  assert.equal(hasElapsedCalendarMonths("2024-02-29", 12, new Date(2025, 1, 28)), true);
  assert.equal(hasElapsedCalendarMonths("2025-01-31", 1, new Date(2025, 1, 27)), false);
  assert.equal(hasElapsedCalendarMonths("2025-01-31", 1, new Date(2025, 1, 28)), true);
});

test("Arexvy wymaga odrębnej oceny karmienia piersią bez oznaczania go jako przeciwwskazania", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "arexvy");
  assert.ok(algorithm);
  assert.ok(algorithm.questions.some((question) => question.id === "breastfeeding-arexvy"));
  const rule = algorithm.rules.find((item) => item.id === "arexvy-breastfeeding");
  assert.ok(rule);
  assert.equal(rule.outcome, "medical_review");
  assert.match(rule.source, /4\.6/);
});


test("COVID mapuje udokumentowaną otyłość olbrzymią i aktywny nowotwór jako czynniki ryzyka", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-050");
  assert.ok(patient?.facts);
  for (const code of ["obesity_class_iii", "active_malignancy"]) {
    const profile = {
      ...patient,
      age: 42,
      qualificationAlgorithmId: "covid19-adults",
      facts: {
        ...patient.facts,
        age: { value: 42, status: "documented", source: { kind: "medical_record", description: "Wiek." } },
        conditions: [{
          value: code,
          status: "documented",
          source: { kind: "medical_record", description: "Rozpoznanie." },
        }],
      },
    };
    assert.equal(getKnownPatientAnswers(profile)["covid-risk-group"], "yes", code);
  }
});

test("historia PCV20 i PCV21 pozostaje rozdzielona w mapperze", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-050");
  assert.ok(patient?.facts);
  for (const [productId, expectedQuestion] of [["pcv20", "prior-pcv20"], ["pcv21", "prior-pcv21"]]) {
    const profile = {
      ...patient,
      qualificationAlgorithmId: "pneumococci-adults",
      facts: {
        ...patient.facts,
        vaccinationHistory: {
          completeness: "partial",
          records: [{
            productId,
            productName: productId.toUpperCase(),
            vaccine: "pneumococci",
            date: { value: "2025-01-01", precision: "exact", description: "Dokumentacja." },
            status: "documented",
            source: { kind: "medical_record", description: "Historia szczepień." },
          }],
        },
      },
    };
    const answers = getKnownPatientAnswers(profile);
    assert.equal(answers[expectedQuestion], "yes");
    assert.equal(answers[expectedQuestion === "prior-pcv20" ? "prior-pcv21" : "prior-pcv20"], undefined);
  }
});


test("mapper pneumokoków obejmuje HIV, nowotwory układu krwiotwórczego i przeszczepienie narządu", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-050");
  assert.ok(patient?.facts);
  for (const code of ["hiv_infection", "hematologic_malignancy", "solid_organ_transplant"]) {
    const profile = {
      ...patient,
      age: 35,
      qualificationAlgorithmId: "pneumococci-adults",
      facts: {
        ...patient.facts,
        age: { value: 35, status: "documented", source: { kind: "medical_record", description: "Wiek." } },
        conditions: [{
          value: code,
          status: "documented",
          source: { kind: "medical_record", description: "Rozpoznanie potwierdzone w dokumentacji." },
        }],
      },
    };
    const answers = getKnownPatientAnswers(profile);
    assert.equal(answers["risk-factor-pneumo"], "yes", code);
  }
});

test("Shingrix nie mapuje palenia ani zaburzeń używania alkoholu jako samodzielnych grup ryzyka PSO 2027", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-050");
  assert.ok(patient?.facts);
  for (const code of ["smoking", "alcohol_use_disorder", "asplenia", "active_malignancy"]) {
    const profile = {
      ...patient,
      age: 35,
      qualificationAlgorithmId: "shingrix",
      facts: {
        ...patient.facts,
        age: { value: 35, status: "documented", source: { kind: "medical_record", description: "Wiek." } },
        conditions: [{
          value: code,
          status: "documented",
          source: { kind: "medical_record", description: "Rozpoznanie." },
        }],
      },
    };
    assert.equal(getKnownPatientAnswers(profile)["increased-zoster-risk"], undefined, code);
  }
});


test("produktowa ścieżka PPSV23 mapuje liczbę dawek i odstęp 3-letni z kompletnej dokumentacji", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-050");
  assert.ok(patient?.facts);
  const template = patient.facts.vaccinationHistory.records[0];
  const ppsv23Patient = {
    ...patient,
    qualificationAlgorithmId: "pneumococci-pneumovax23-adults",
    facts: {
      ...patient.facts,
      vaccinationHistory: {
        completeness: "complete",
        records: [
          {
            ...template,
            productId: "ppsv23",
            productName: "Pneumovax 23",
            vaccine: "pneumococci",
            date: { value: "2019-01-15", precision: "exact", description: "Dokładna data z dokumentacji." },
            status: "documented",
          },
          {
            ...template,
            productId: "ppsv23",
            productName: "Pneumovax 23",
            vaccine: "pneumococci",
            date: { value: "2023-01-15", precision: "exact", description: "Dokładna data z dokumentacji." },
            status: "documented",
          },
        ],
      },
    },
  };
  const answers = getKnownPatientAnswers(ppsv23Patient);
  assert.equal(answers["prior-ppsv23"], "yes");
  assert.equal(answers["pneumo-interval-3y"], "yes");
});

test("deklaracja czynnika ryzyka wymagającego dokumentacji zostaje zachowana jako nieustalona", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-050");
  assert.ok(patient?.facts);
  const profile = {
    ...patient,
    qualificationAlgorithmId: "pneumococci-adults",
    facts: {
      ...patient.facts,
      conditions: [{
        value: "immunodeficiency",
        status: "patient_reported",
        source: { kind: "patient_statement", description: "Pacjent zgłasza niedobór odporności." },
      }],
    },
  };
  const answers = getKnownPatientAnswers(profile);
  assert.equal(answers["risk-factor-pneumo"], "unknown");
  assert.equal(answers["high-risk-pneumo"], "unknown");
});

test("fakt alergii oznaczony jako unknown nie znika z mapowania wywiadu", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-050");
  assert.ok(patient?.facts);
  const profile = {
    ...patient,
    qualificationAlgorithmId: "influenza-adults",
    facts: {
      ...patient.facts,
      allergies: [{
        value: { allergen: "białko jaja", reaction: "anafilaksja" },
        status: "unknown",
        source: { kind: "other", description: "Wpis bez potwierdzonego statusu." },
      }],
    },
  };
  assert.equal(getKnownPatientAnswers(profile)["egg-allergy-flu"], "unknown");
});

test("lek o niepewnym statusie nie jest pomijany ani uznawany za potwierdzone leczenie", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-050");
  assert.ok(patient?.facts);
  const profile = {
    ...patient,
    qualificationAlgorithmId: "influenza-adults",
    facts: {
      ...patient.facts,
      medications: [{
        value: { name: "Prednizon", activeIngredient: "prednizon" },
        status: "unknown",
        source: { kind: "other", description: "Wpis leku bez potwierdzonego statusu." },
      }],
    },
  };
  assert.equal(getKnownPatientAnswers(profile)["immunosuppression-flu"], "unknown");
});

test("udokumentowany czynnik ryzyka nadal wypełnia odpowiedź twierdzącą", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-050");
  assert.ok(patient?.facts);
  const profile = {
    ...patient,
    qualificationAlgorithmId: "covid19-adults",
    facts: {
      ...patient.facts,
      conditions: [{
        value: "diabetes",
        status: "documented",
        source: { kind: "medical_record", description: "Rozpoznanie w dokumentacji." },
      }],
    },
  };
  assert.equal(getKnownPatientAnswers(profile)["covid-risk-group"], "yes");
});

test("niepotwierdzona deklaracja przeszczepienia HSCT kieruje do konsultacji, a nie do rutynowej ścieżki", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-055");
  assert.ok(patient);
  const algorithm = qualificationAlgorithms.find((item) => item.id === patient.qualificationAlgorithmId);
  assert.ok(algorithm);
  const answers = getKnownPatientAnswers(patient);
  assert.equal(answers["transplant-pneumo"], "unknown");
  assert.equal(evaluateAlgorithm(algorithm, answers).outcome, "medical_review");
});

test("leki immunosupresyjne z profilu uzupełniają czynniki ryzyka COVID-19 i RSV", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-050");
  assert.ok(patient?.facts);
  const medications = [{
    value: { name: "Prednizon", activeIngredient: "prednizon" },
    status: "patient_reported",
    source: { kind: "patient_statement", description: "Pacjent zgłasza przewlekłe leczenie." },
  }];
  const covid = { ...patient, qualificationAlgorithmId: "covid19-adults", facts: { ...patient.facts, medications } };
  const abrysvo = { ...patient, qualificationAlgorithmId: "abrysvo", facts: { ...patient.facts, medications } };
  const arexvy = { ...patient, qualificationAlgorithmId: "arexvy", facts: { ...patient.facts, medications } };
  assert.equal(getKnownPatientAnswers(covid)["covid-risk-group"], "yes");
  assert.equal(getKnownPatientAnswers(abrysvo)["abrysvo-increased-risk"], "yes");
  assert.equal(getKnownPatientAnswers(arexvy)["increased-risk"], "yes");
});

test("Varivax wykrywa lek immunosupresyjny, ale wymaga dokumentacji przed oznaczeniem odpowiedzi twierdzącej", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-050");
  assert.ok(patient?.facts);
  const medication = {
    value: { name: "Prednizon", activeIngredient: "prednizon" },
    status: "patient_reported",
    source: { kind: "patient_statement", description: "Pacjent zgłasza stosowanie prednizonu." },
  };
  const reported = { ...patient, qualificationAlgorithmId: "varicella-varivax-adults", facts: { ...patient.facts, medications: [medication] } };
  const documented = { ...reported, facts: { ...reported.facts, medications: [{ ...medication, status: "documented", source: { kind: "medical_record", description: "Lista leków." } }] } };
  assert.equal(getKnownPatientAnswers(reported)["varivax-immunosuppression-detail"], "unknown");
  assert.equal(getKnownPatientAnswers(documented)["varivax-immunosuppression-detail"], "yes");
});

test("Varivax mapuje czynną gruźlicę i salicylany z zachowaniem wymaganego poziomu dowodów", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-050");
  assert.ok(patient?.facts);
  const activeTb = { ...patient, qualificationAlgorithmId: "varicella-varivax-adults", facts: { ...patient.facts, conditions: [{ value: "active_tuberculosis", status: "documented", source: { kind: "medical_record", description: "Dokumentacja pulmonologiczna." } }] } };
  const aspirinReported = { ...patient, qualificationAlgorithmId: "varicella-varivax-adults", facts: { ...patient.facts, medications: [{ value: { name: "Aspiryna", activeIngredient: "kwas acetylosalicylowy" }, status: "patient_reported", source: { kind: "patient_statement", description: "Pacjent zgłasza stosowanie aspiryny." } }] } };
  const aspirinDocumented = { ...aspirinReported, facts: { ...aspirinReported.facts, medications: [{ ...aspirinReported.facts.medications[0], status: "documented", source: { kind: "medical_record", description: "Lista leków." } }] } };
  assert.equal(getKnownPatientAnswers(activeTb)["varivax-active-tb"], "yes");
  assert.equal(getKnownPatientAnswers(aspirinReported)["varivax-salicylates"], "yes");
  assert.equal(getKnownPatientAnswers(aspirinDocumented)["varivax-salicylates"], "yes");
});

test("alergia na neomycynę jest mapowana do pytania Varivax z zachowaniem wymogu dokumentacji", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-050");
  assert.ok(patient?.facts);
  const allergy = { value: { allergen: "neomycyna", reaction: "anafilaksja" }, status: "patient_reported", source: { kind: "patient_statement", description: "Pacjent zgłasza anafilaksję po neomycynie." } };
  const reported = { ...patient, qualificationAlgorithmId: "varicella-varivax-adults", facts: { ...patient.facts, allergies: [allergy] } };
  const documented = { ...reported, facts: { ...reported.facts, allergies: [{ ...allergy, status: "documented", source: { kind: "medical_record", description: "Dokumentacja alergologiczna." } }] } };
  assert.equal(getKnownPatientAnswers(reported)["varivax-neomycin-allergy"], "unknown");
  assert.equal(getKnownPatientAnswers(documented)["varivax-neomycin-allergy"], "yes");
});

test("Stamaril rozróżnia potwierdzoną alergię na jajo od deklaracji oraz uwzględnia lateks", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-050");
  assert.ok(patient?.facts);
  const egg = { value: { allergen: "białko jaja", reaction: "anafilaksja" }, status: "patient_reported", source: { kind: "patient_statement", description: "Pacjent zgłasza anafilaksję po jaju." } };
  const latex = { value: { allergen: "lateks", reaction: "pokrzywka" }, status: "patient_reported", source: { kind: "patient_statement", description: "Pacjent zgłasza reakcję na lateks." } };
  const reported = { ...patient, qualificationAlgorithmId: "yellow-fever-adults", facts: { ...patient.facts, allergies: [egg, latex] } };
  const documented = { ...reported, facts: { ...reported.facts, allergies: [{ ...egg, status: "documented", source: { kind: "medical_record", description: "Dokumentacja alergologiczna." } }, latex] } };
  assert.equal(getKnownPatientAnswers(reported)["stamaril-egg-allergy"], "unknown");
  assert.equal(getKnownPatientAnswers(reported)["stamaril-latex-allergy"], "yes");
  assert.equal(getKnownPatientAnswers(documented)["stamaril-egg-allergy"], "yes");
});

test("Avaxim mapuje neomycynę, ale deklaracja pacjenta nie zastępuje wymaganego potwierdzenia", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-050");
  assert.ok(patient?.facts);
  const allergy = { value: { allergen: "neomycyna", reaction: "anafilaksja" }, status: "patient_reported", source: { kind: "patient_statement", description: "Pacjent zgłasza reakcję na neomycynę." } };
  const reported = { ...patient, qualificationAlgorithmId: "hepatitis-a-avaxim-160-adults", facts: { ...patient.facts, allergies: [allergy] } };
  const documented = { ...reported, facts: { ...reported.facts, allergies: [{ ...allergy, status: "documented", source: { kind: "medical_record", description: "Dokumentacja alergologiczna." } }] } };
  assert.equal(getKnownPatientAnswers(reported)["avaxim-neomycin-allergy"], "unknown");
  assert.equal(getKnownPatientAnswers(documented)["avaxim-neomycin-allergy"], "yes");
});

test("historia dawek Varivax wymaga dokumentacji i nie jest mylona z innymi szczepionkami przeciw ospie", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-050");
  assert.ok(patient?.facts);
  const record = { productId: "varivax", productName: "Varivax", vaccine: "varicella", date: { value: "2025-01-15", precision: "exact", description: "15.01.2025" }, status: "patient_reported", source: { kind: "patient_statement", description: "Pacjent pamięta dawkę Varivax." } };
  const reported = { ...patient, qualificationAlgorithmId: "varicella-varivax-adults", facts: { ...patient.facts, vaccinationHistory: { completeness: "partial", records: [record] } } };
  const documented = { ...reported, facts: { ...reported.facts, vaccinationHistory: { completeness: "partial", records: [{ ...record, status: "documented", source: { kind: "medical_record", description: "Karta szczepień." } }] } } };
  const completeNoDose = { ...patient, qualificationAlgorithmId: "varicella-varivax-adults", facts: { ...patient.facts, vaccinationHistory: { completeness: "complete", records: [] } } };
  assert.equal(getKnownPatientAnswers(reported)["varivax-prior-doses"], "unknown");
  assert.equal(getKnownPatientAnswers(documented)["varivax-prior-doses"], "yes");
  assert.equal(getKnownPatientAnswers(completeNoDose)["varivax-prior-doses"], "no");
});

test("historia szczepień uzupełnia produktowe pytania o dawki w pozostałych algorytmach", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-050");
  assert.ok(patient?.facts);
  const cases = [
    ["hepatitis-a-adults", "havrix-prior-doses", "havrix", "hepatitis-a"],
    ["hepatitis-a-avaxim-160-adults", "avaxim-prior-doses", "avaxim", "hepatitis-a"],
    ["hepatitis-b-adults", "engerix-dose-history", "engerix-b", "hepatitis-b"],
    ["hepatitis-b-fendrix-renal-adults", "fendrix-prior-doses", "fendrix", "hepatitis-b"],
    ["twinrix-adult", "twinrix-prior-vaccine", "twinrix", "hepatitis-a-hepatitis-b"],
    ["typhoid-adults", "typhim-prior-dose", "typhim-vi", "typhoid"],
    ["typhoid-vivotif-adults", "vivotif-prior-dose", "vivotif", "typhoid"],
    ["polio-dultavax-adults", "dultavax-dose-history", "dultavax", "polio"],
    ["polio-ipv-adults", "imovax-dose-history", "imovax-polio", "polio"],
    ["td-adult-booster", "clodivac-dose-history", "clodivac", "diphtheria-tetanus"],
    ["yellow-fever-adults", "stamaril-prior-dose", "stamaril", "yellow-fever"],
  ];
  for (const [algorithmId, questionId, productId, vaccine] of cases) {
    const profile = { ...patient, qualificationAlgorithmId: algorithmId, facts: { ...patient.facts, vaccinationHistory: { completeness: "partial", records: [{ productId, productName: productId, vaccine, date: { value: null, precision: "unknown", description: "Data nieustalona" }, status: "patient_reported", source: { kind: "patient_statement", description: "Pacjent zgłasza wcześniejsze szczepienie." } }] } } };
    assert.equal(getKnownPatientAnswers(profile)[questionId], "unknown", `${algorithmId} / ${questionId}`);
    const completeHistory = { ...patient, qualificationAlgorithmId: algorithmId, facts: { ...patient.facts, vaccinationHistory: { completeness: "complete", records: [] } } };
    assert.equal(getKnownPatientAnswers(completeHistory)[questionId], "no", `${algorithmId} / ${questionId} complete history`);
  }
});

test("niepotwierdzona historia pneumokokowa, HPV i KZM nie jest pomijana ani uznawana za udokumentowaną", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-050");
  assert.ok(patient?.facts);
  const record = (productId, vaccine) => ({ productId, productName: productId, vaccine, date: { value: null, precision: "unknown", description: "Data nieustalona" }, status: "patient_reported", source: { kind: "patient_statement", description: "Deklaracja pacjenta." } });
  const pneumo = { ...patient, qualificationAlgorithmId: "pneumococci-adults", facts: { ...patient.facts, vaccinationHistory: { completeness: "partial", records: [record("pcv20", "pneumococci")] } } };
  const hpv = { ...patient, qualificationAlgorithmId: "gardasil-9", facts: { ...patient.facts, vaccinationHistory: { completeness: "partial", records: [record("gardasil-9", "hpv")] } } };
  const tbe = { ...patient, qualificationAlgorithmId: "tick-borne-encephalitis", facts: { ...patient.facts, vaccinationHistory: { completeness: "partial", records: [record("fsme-immun", "tick-borne-encephalitis")] } } };
  assert.equal(getKnownPatientAnswers(pneumo)["prior-pcv20"], "unknown");
  assert.equal(getKnownPatientAnswers(hpv)["hpv-previous-doses"], "yes");
  assert.equal(getKnownPatientAnswers(hpv)["hpv-dose-records"], "unknown");
  assert.equal(getKnownPatientAnswers(hpv)["hpv-same-product"], "unknown");
  assert.equal(getKnownPatientAnswers(tbe)["tbe-dose-history"], "yes");
  assert.equal(getKnownPatientAnswers(tbe)["tbe-dose-records"], "unknown");
  assert.equal(getKnownPatientAnswers(tbe)["tbe-product"], "yes");
  assert.equal(getKnownPatientAnswers(tbe)["tbe-fsme-product"], "yes");
});
