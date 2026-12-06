import test from "node:test";
import assert from "node:assert/strict";
import { createScenarioPatientFacts } from "../src/data/cases/patientFacts.ts";
import {
  addPatientReportedFact,
  addPatientReportedVaccination,
  removeSupersededInterviewAnswers,
} from "../src/features/patient-profile/patientProfileUpdates.ts";

test("dodanie choroby zapisuje deklarację pacjenta i zastępuje duplikat", () => {
  const initial = createScenarioPatientFacts({ age: 45 });
  const first = addPatientReportedFact(initial, {
    kind: "condition", code: "diabetes", label: "Cukrzyca",
  });
  const second = addPatientReportedFact(first, {
    kind: "condition", code: "diabetes", label: "Cukrzyca",
  });

  assert.equal(second.conditions.length, 1);
  assert.equal(second.conditions[0].value, "diabetes");
  assert.equal(second.conditions[0].status, "patient_reported");
  assert.equal(second.conditions[0].source.kind, "patient_statement");
});

test("alergie i leki są aktualizowane bez duplikatów niezależnie od wielkości liter", () => {
  const initial = createScenarioPatientFacts({ age: 45 });
  const withAllergy = addPatientReportedFact(initial, {
    kind: "allergy", allergen: "Jajo", reaction: "Pokrzywka",
  });
  const updatedAllergy = addPatientReportedFact(withAllergy, {
    kind: "allergy", allergen: "jajo", reaction: "Anafilaksja",
  });
  const withMedication = addPatientReportedFact(updatedAllergy, {
    kind: "medication", name: "Metotreksat", activeIngredient: "metotreksat", purpose: "leczenie",
  });

  assert.equal(withMedication.allergies.length, 1);
  assert.equal(withMedication.allergies[0].value.reaction, "Anafilaksja");
  assert.equal(withMedication.medications.length, 1);
  assert.equal(withMedication.medications[0].value.name, "Metotreksat");
});

test("ciąża i aktualna choroba aktualizują odpowiednie pola profilu", () => {
  const initial = createScenarioPatientFacts({ age: 30 });
  const pregnant = addPatientReportedFact(initial, { kind: "pregnancy", week: 28 });
  const ill = addPatientReportedFact(pregnant, { kind: "illness", description: "Gorączka" });

  assert.equal(ill.pregnancyWeek?.value, 28);
  assert.equal(ill.pregnancyWeek?.status, "patient_reported");
  assert.equal(ill.currentIllness?.value, "Gorączka");
});

test("dodanie szczepienia deklarowanego nie oznacza kompletnej historii", () => {
  const initial = createScenarioPatientFacts({ age: 60 });
  const updated = addPatientReportedVaccination(initial, {
    productId: "pcv20", productName: "Prevenar 20", date: "", precision: "approximate",
  });

  assert.equal(updated.vaccinationHistory.completeness, "partial");
  assert.equal(updated.vaccinationHistory.records.length, 1);
  assert.equal(updated.vaccinationHistory.records[0].status, "patient_reported");
  assert.equal(updated.vaccinationHistory.records[0].date.precision, "unknown");
  assert.equal(updated.vaccinationHistory.records[0].date.value, null);
});

test("aktualizacja faktu usuwa tylko zastąpione odpowiedzi rozmowy", () => {
  const initial = createScenarioPatientFacts({
    age: 45,
    interviewAnswers: [
      {
        questionId: "allergy-question",
        answer: "yes",
        response: "Mam alergię.",
        status: "patient_reported",
        source: { kind: "patient_statement", description: "Rozmowa" },
      },
      {
        questionId: "fever-question",
        answer: "no",
        response: "Nie mam gorączki.",
        status: "patient_reported",
        source: { kind: "patient_statement", description: "Rozmowa" },
      },
    ],
  });
  const updated = removeSupersededInterviewAnswers(initial, {
    "allergy-question": "yes",
  });

  assert.deepEqual(updated.interviewAnswers?.map((item) => item.questionId), ["fever-question"]);
});

test("profil zapisuje karmienie piersią i rodzinny wywiad z pochodzeniem deklaracji", () => {
  const initial = createScenarioPatientFacts({ age: 30 });
  const lactation = addPatientReportedFact(initial, { kind: "breastfeeding", value: true });
  const family = addPatientReportedFact(lactation, {
    kind: "family-immunodeficiency",
    reported: true,
    patientImmuneFunctionConfirmed: false,
    evidenceStatus: "patient_reported",
  });

  assert.equal(family.breastfeeding?.value, true);
  assert.equal(family.breastfeeding?.status, "patient_reported");
  assert.deepEqual(family.familyImmunodeficiencyHistory?.value, {
    reported: true,
    patientImmuneFunctionConfirmed: false,
  });
  assert.equal(family.familyImmunodeficiencyHistory?.status, "patient_reported");
});

test("profil zapisuje wiele produktów krwiopochodnych z datą i niepełną historią", () => {
  const initial = createScenarioPatientFacts({ age: 50 });
  const first = addPatientReportedFact(initial, {
    kind: "blood-product",
    productKind: "immunoglobulin",
    evidenceStatus: "patient_reported",
    productName: "Privigen",
    dose: "400 mg/kg",
    route: "intravenous",
    date: "2026-10-01",
    precision: "exact",
  });
  const second = addPatientReportedFact(first, {
    kind: "blood-product",
    productKind: "plasma",
    evidenceStatus: "patient_reported",
    productName: "Osocze",
    dose: "250 ml",
    route: "intravenous",
    date: "",
    precision: "approximate",
  });

  assert.equal(second.bloodProductHistory?.records.length, 2);
  assert.equal(second.bloodProductHistory?.completeness, "partial");
  assert.equal(second.bloodProductHistory?.records[0].date.value, "2026-10-01");
  assert.equal(second.bloodProductHistory?.records[1].date.precision, "unknown");
  assert.equal(second.bloodProductHistory?.records[0].status, "patient_reported");
  assert.equal(second.bloodProductHistory?.records[0].dose, "400 mg/kg");
  assert.equal(second.bloodProductHistory?.records[0].route, "intravenous");
});

test("profil może oznaczyć produkt krwiopochodny i wywiad rodzinny jako potwierdzone dokumentacją", () => {
  const initial = createScenarioPatientFacts({ age: 50 });
  const withFamily = addPatientReportedFact(initial, {
    kind: "family-immunodeficiency",
    reported: true,
    patientImmuneFunctionConfirmed: false,
    evidenceStatus: "documented",
  });
  const withProduct = addPatientReportedFact(withFamily, {
    kind: "blood-product",
    productKind: "immunoglobulin",
    productName: "Privigen",
    dose: "400 mg/kg",
    route: "intravenous",
    date: "2026-10-01",
    precision: "exact",
    evidenceStatus: "documented",
  });

  assert.equal(withProduct.familyImmunodeficiencyHistory?.status, "documented");
  assert.equal(withProduct.bloodProductHistory?.records[0].status, "documented");
  assert.equal(withProduct.bloodProductHistory?.records[0].source.kind, "medical_record");
});

test("kompletność historii produktów krwiopochodnych można zmienić bez usuwania rekordów", () => {
  const initial = createScenarioPatientFacts({ age: 50 });
  const withProduct = addPatientReportedFact(initial, {
    kind: "blood-product",
    productKind: "plasma",
    productName: "Osocze",
    date: "2026-01-01",
    precision: "exact",
    evidenceStatus: "documented",
  });
  const complete = addPatientReportedFact(withProduct, {
    kind: "blood-product-history-status",
    completeness: "complete",
  });

  assert.equal(complete.bloodProductHistory?.completeness, "complete");
  assert.equal(complete.bloodProductHistory?.records.length, 1);
});


test("profil zapisuje odrębny status odporności karmionego dziecka wraz ze źródłem", () => {
  const initial = createScenarioPatientFacts({ age: 30 });
  const reported = addPatientReportedFact(initial, {
    kind: "breastfeeding",
    value: true,
    childImmunodeficiency: true,
    childEvidenceStatus: "patient_reported",
  });
  const documented = addPatientReportedFact(initial, {
    kind: "breastfeeding",
    value: true,
    childImmunodeficiency: false,
    childEvidenceStatus: "documented",
  });

  assert.equal(reported.breastfeeding?.value, true);
  assert.equal(reported.breastfedChildImmunodeficiency?.value, true);
  assert.equal(reported.breastfedChildImmunodeficiency?.status, "patient_reported");
  assert.equal(documented.breastfedChildImmunodeficiency?.value, false);
  assert.equal(documented.breastfedChildImmunodeficiency?.status, "documented");
});
