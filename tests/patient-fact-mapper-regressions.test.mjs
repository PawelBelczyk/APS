import test from "node:test";
import assert from "node:assert/strict";
import { pneumococciPatients } from "../src/data/cases/pneumococci.ts";
import { getKnownPatientAnswers } from "../src/data/cases/knownPatientAnswers.ts";

const basePatient = pneumococciPatients[0];

function withFacts(algorithmId, overrides) {
  return {
    ...basePatient,
    qualificationAlgorithmId: algorithmId,
    facts: {
      ...basePatient.facts,
      interviewAnswers: [],
      ...overrides,
    },
  };
}

function fact(value, status = "documented") {
  return {
    value,
    status,
    source: {
      kind: status === "documented" ? "medical_record" : "patient_statement",
      description: "Dane testowe mappera.",
    },
  };
}

test("mapper nie interpretuje zerowego tygodnia ciąży jako potwierdzonej ciąży", () => {
  const patient = withFacts("tdap-adacel-adults", {
    pregnancyWeek: fact(0),
  });

  const answers = getKnownPatientAnswers(patient);

  assert.equal(answers["pregnancy-pertussis"], undefined);
  assert.equal(answers["pregnancy-week-27-36-pertussis"], undefined);
});

test("mapper mapuje prawidłowy tydzień ciąży do właściwego przedziału", () => {
  const patient = withFacts("tdap-adacel-adults", {
    pregnancyWeek: fact(30),
  });

  const answers = getKnownPatientAnswers(patient);

  assert.equal(answers["pregnancy-pertussis"], "yes");
  assert.equal(answers["pregnancy-week-27-36-pertussis"], "yes");
});

test("zanegowana gorączka i dreszcze nie są mapowane jako ostra choroba", () => {
  const patient = withFacts("tick-borne-encephalitis", {
    currentIllness: fact("Nie mam gorączki ani dreszczy."),
  });

  const answers = getKnownPatientAnswers(patient);

  assert.equal(answers["tbe-acute-illness"], undefined);
});

test("mapper zachowuje dodatni objaw po negacji innego objawu", () => {
  const patient = withFacts("tick-borne-encephalitis", {
    currentIllness: fact("Nie mam gorączki, ale mam dreszcze."),
  });

  const answers = getKnownPatientAnswers(patient);

  assert.equal(answers["tbe-acute-illness"], "yes");
});

test("sam łagodny katar nie jest automatycznie mapowany jako ostra choroba", () => {
  const patient = withFacts("tick-borne-encephalitis", {
    currentIllness: fact("Mam lekki katar, bez gorączki."),
  });

  const answers = getKnownPatientAnswers(patient);

  assert.equal(answers["tbe-acute-illness"], undefined);
});
