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
