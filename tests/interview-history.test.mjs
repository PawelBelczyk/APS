import test from "node:test";
import assert from "node:assert/strict";
import { getInterviewHistoryEntries } from "../src/components/interview/interviewHistory.ts";
import { getPatientFactEvidence } from "../src/data/cases/patientFactEvidence.ts";
import { pneumococciPatients } from "../src/data/cases/pneumococci.ts";

test("historia rozróżnia rozmowę od danych wstępnie uzupełnionych z profilu", () => {
  const questions = [{ id: "age" }, { id: "allergy" }, { id: "vaccination-history" }];
  const answers = { age: "yes", allergy: "unknown", "vaccination-history": "no" };
  const facts = [{ questionId: "allergy", answer: "unknown", response: "Nie pamiętam.", source: { description: "Deklaracja pacjenta." } }];
  assert.deepEqual(getInterviewHistoryEntries(questions, answers, facts), [
    { id: "age", answer: "yes", source: "profile" },
    { id: "allergy", answer: "unknown", source: "conversation", response: "Nie pamiętam.", sourceDescription: "Deklaracja pacjenta." },
    { id: "vaccination-history", answer: "no", source: "profile" },
  ]);
});

test("historia pomija brak odpowiedzi i ukryte pytania", () => {
  const visible = [{ id: "parent" }, { id: "independent" }];
  assert.deepEqual(getInterviewHistoryEntries(visible, { parent: "no", hiddenChild: "yes", independent: undefined }), [{ id: "parent", answer: "no", source: "profile" }]);
});

test("nieznana odpowiedź pozostaje jawnie nieustalona", () => {
  const entries = getInterviewHistoryEntries([{ id: "allergy" }], { allergy: "unknown" });
  assert.equal(entries[0].answer, "unknown");
});

test("wywiad pokazuje źródła odpowiednich faktów pacjenta także poza algorytmem pneumokokowym", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-050");
  assert.ok(patient?.facts);
  const profile = {
    ...patient,
    facts: {
      ...patient.facts,
      allergies: [{ value: { allergen: "białko jaja", reaction: "pokrzywka" }, status: "patient_reported", source: { kind: "patient_statement", description: "Wywiad alergologiczny." } }],
      medications: [{ value: { name: "Prednizon", activeIngredient: "prednizon" }, status: "documented", source: { kind: "medical_record", description: "Lista leków." } }],
      pregnancyWeek: { value: 28, status: "patient_reported", source: { kind: "patient_statement", description: "Deklaracja pacjentki." } },
      currentIllness: { value: "Gorączka od wczoraj", status: "patient_reported", source: { kind: "patient_statement", description: "Wywiad bieżący." } },
      conditions: [{ value: "diabetes", status: "documented", source: { kind: "medical_record", description: "Historia chorób." } }],
    },
  };
  assert.equal(getPatientFactEvidence("egg-allergy-flu", profile)[0].source, "Wywiad alergologiczny.");
  assert.equal(getPatientFactEvidence("immunosuppression-flu", profile)[0].source, "Lista leków.");
  assert.equal(getPatientFactEvidence("pregnancy-flu", profile)[0].status, "patient_reported");
  assert.equal(getPatientFactEvidence("acute-severe-illness", profile)[0].label, "Aktualny stan: Gorączka od wczoraj");
  assert.ok(getPatientFactEvidence("covid-risk-group", profile).some((item) => item.source === "Historia chorób."));
  assert.ok(getPatientFactEvidence("covid-risk-group", profile).some((item) => item.source === "Lista leków."));
});

test("puste fakty nie tworzą ujemnych odpowiedzi, a historia szczepień zachowuje poziom potwierdzenia", () => {
  const patient = pneumococciPatients.find((item) => item.id === "patient-050");
  assert.ok(patient?.facts);
  const profile = { ...patient, facts: { ...patient.facts, vaccinationHistory: { completeness: "partial", records: [{ productId: "pcv20", productName: "Prevenar 20", vaccine: "pneumococci", date: { value: null, precision: "unknown", description: "Data nieustalona" }, status: "patient_reported", source: { kind: "patient_statement", description: "Pacjent pamięta szczepienie." } }] } } };
  const evidence = getPatientFactEvidence("previous-dose", profile);
  assert.equal(getPatientFactEvidence("hpv-same-product", profile)[0].source, "Pacjent pamięta szczepienie.");
  assert.equal(evidence.length, 1);
  assert.equal(evidence[0].status, "patient_reported");
  assert.equal(evidence[0].source, "Pacjent pamięta szczepienie.");
  assert.equal(getPatientFactEvidence("egg-allergy-flu", { ...patient, facts: { ...patient.facts, allergies: [] } }).length, 0);
});

test("historia nie przypisuje cytatu pacjenta do odpowiedzi innej niż scenariuszowa", async () => {
  const { getInterviewResponseText } = await import("../src/components/interview/interviewHistory.ts");
  const scripted = { answer: "yes", response: "Tak, choruję na cukrzycę." };
  assert.equal(getInterviewResponseText("yes", scripted), "Tak, choruję na cukrzycę.");
  assert.match(getInterviewResponseText("no", scripted), /odpowiedź: Nie/);
  assert.match(getInterviewResponseText("unknown", scripted), /odpowiedź: Nieustalone/);
});
