import test from "node:test";
import assert from "node:assert/strict";
import { pneumococciPatients } from "../src/data/cases/pneumococci.ts";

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
  assert.equal(answers["prior-pcv15"], undefined);
  assert.equal(answers["prior-ppsv23"], undefined);
  assert.equal(answers["prior-pcv20-21"], undefined);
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
  assert.equal(answers["prior-pcv20-21"], "yes");
  assert.equal(answers["prior-ppsv23"], undefined);
  assert.equal(answers["prior-pcv10-or-other"], undefined);
});


test("deklaracja wcześniejszego PCV natychmiast uzupełnia znany produkt, ale nie potwierdza dokumentacji", () => {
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
  assert.equal(answers["prior-pcv20-21"], "yes");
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
  assert.equal(answers["gestational-week"], "yes");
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
