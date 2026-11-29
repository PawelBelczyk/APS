export type QualificationOutcome =
  | "proceed"
  | "defer"
  | "consult"
  | "out_of_scope"
  | "need_more_information";

export type InterviewQuestion = {
  id: string;
  question: string;
  answer: string;
  relevance: string;
};

export type PatientCase = {
  id: string;
  name: string;
  age: number;
  requestedVaccine: string;
  publicIntroduction: string;
  medicalHistory: {
    diseases: string[];
    medications: string[];
    allergies: string[];
    previousReactions: string[];
    currentSymptoms: string[];
  };
  interviewQuestions: InterviewQuestion[];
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
    publicIntroduction:
      "Dzień dobry. Chciałabym zaszczepić się przeciw grypie. Czy może mi Pan pomóc?",
    medicalHistory: {
      diseases: [],
      medications: ["Cetyryzyna stosowana doraźnie"],
      allergies: ["Pyłki roślin"],
      previousReactions: [],
      currentSymptoms: [],
    },
    interviewQuestions: [
      {
        id: "symptoms",
        question: "Czy obecnie coś Pani dolega?",
        answer:
          "Nie. Czuję się dobrze, nie mam gorączki ani objawów infekcji.",
        relevance:
          "Aktualny stan pacjentki i ostre dolegliwości trzeba ocenić przed dalszymi etapami kwalifikacji.",
      },
      {
        id: "allergies",
        question: "Czy ma Pani alergie?",
        answer:
          "Mam katar sienny w sezonie pylenia. Nie przypominam sobie reakcji alergicznej po szczepieniu.",
        relevance:
          "Trzeba ustalić, czego dotyczy alergia i odróżnić ją od reakcji na składniki konkretnego preparatu.",
      },
      {
        id: "conditions",
        question: "Czy choruje Pani przewlekle lub przyjmuje leki?",
        answer:
          "Nie leczę się przewlekle. W sezonie alergicznym przyjmuję czasami cetyryzynę.",
        relevance:
          "Choroby i leki mogą mieć znaczenie dla oceny pacjentki; sama nazwa leku nie zastępuje pełnego wywiadu.",
      },
      {
        id: "vaccination-history",
        question: "Czy wcześniej była Pani szczepiona i jak Pani to zniosła?",
        answer:
          "Byłam szczepiona w poprzednich latach, ale nie pamiętam dokładnych dat ani nazw preparatów. Nie kojarzę ciężkiej reakcji.",
        relevance:
          "Należy doprecyzować wcześniejsze reakcje, a w razie potrzeby zweryfikować dokumentację szczepień.",
      },
    ],
    expectedOutcome: "need_more_information",
    explanation:
      "Wywiad wstępny nie wystarcza do automatycznego rozstrzygnięcia kwalifikacji. Trzeba ustalić konkretny preparat, sprawdzić jego aktualną ChPL i zebrać wymagane informacje zgodnie z procedurą.",
    learningPoints: [
      "Pytania powinny być zadawane przed podjęciem decyzji, a nie odhaczane automatycznie.",
      "Alergia na pyłki nie jest równoznaczna z alergią na składniki każdej szczepionki.",
      "Nie należy wyciągać wniosków bez znajomości konkretnego preparatu i jego ChPL.",
      "Niepewne informacje z wywiadu mogą wymagać doprecyzowania lub weryfikacji dokumentacji.",
    ],
  },
];
