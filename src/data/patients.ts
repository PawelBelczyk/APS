export type QualificationOutcome =
  | "proceed"
  | "defer"
  | "consult"
  | "out_of_scope"
  | "need_more_information";

export type PatientCase = {
  id: string;
  name: string;
  age: number;
  requestedVaccine: string;

  medicalHistory: {
    diseases: string[];
    medications: string[];
    allergies: string[];
    previousReactions: string[];
    currentSymptoms: string[];
  };

  expectedOutcome: QualificationOutcome;
  explanation: string;
  learningPoints: string[];
};

export const patients: PatientCase[] = [
  {
    id: "patient-001",
    name: "Anna Nowak",
    age: 34,
    requestedVaccine: "Szczepienie przeciw grypie",

    medicalHistory: {
      diseases: [],
      medications: [],
      allergies: [],
      previousReactions: [],
      currentSymptoms: [],
    },

    expectedOutcome: "need_more_information",

    explanation:
      "Przed podjęciem decyzji farmaceuta musi zebrać informacje dotyczące stanu zdrowia, alergii, wcześniejszych reakcji i aktualnych przeciwwskazań.",

    learningPoints: [
      "Przeprowadzenie wywiadu przed szczepieniem.",
      "Ocena przeciwwskazań i środków ostrożności.",
      "Podejmowanie decyzji na podstawie zebranych informacji.",
    ],
  },
];
