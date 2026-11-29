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
  assert.equal(answers["prior-pcv20-21"], undefined);
  assert.equal(answers["prior-ppsv23"], undefined);
  assert.equal(answers["prior-pcv10-or-other"], undefined);
});
