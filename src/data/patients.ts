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
  questionnaireId: "influenza-rsv-covid" | "shingles" | "live-attenuated" | "general";
  questionnaireTitle: string;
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
    questionnaireId: "influenza-rsv-covid",
    questionnaireTitle: "Kwestionariusz wywiadu przesiewowego — grypa / RSV / COVID-19",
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
        id: "current-illness",
        question: "1. Czy obecnie czuje się Pani chora?",
        answer: "Nie, czuję się dobrze.",
        relevance: "Ustalamy aktualny stan zdrowia. Odpowiedź wymaga odniesienia do obrazu klinicznego i konkretnego preparatu.",
      },
      {
        id: "fever-14-days",
        question: "2. Czy w ciągu ostatnich 14 dni wystąpiła podwyższona temperatura ciała lub gorączka?",
        answer: "Nie. W ostatnich dwóch tygodniach nie miałam gorączki. Pomiar w punkcie: 36,6°C.",
        relevance: "Zanotuj wynik pomiaru temperatury. Sama odpowiedź nie zastępuje oceny aktualnego stanu pacjentki.",
      },
      {
        id: "fainting",
        question: "3. Czy kiedykolwiek wystąpiła utrata przytomności po szczepieniu lub innej procedurze medycznej?",
        answer: "Nie, nigdy nie straciłam przytomności po szczepieniu ani zabiegu.",
        relevance: "Warto ustalić okoliczności ewentualnego omdlenia i odróżnić je od reakcji anafilaktycznej.",
      },
      {
        id: "allergy-components",
        question: "4. Czy jest Pani uczulona na leki, pokarmy, szczepionki lub substancje mogące wchodzić w skład szczepionek?",
        answer: "Mam alergię na pyłki roślin. Nie znam alergii na leki ani składniki szczepionek.",
        relevance: "Dopytaj o konkretny alergen, rodzaj reakcji i skład konkretnego preparatu. Alergia na pyłki nie oznacza automatycznie uczulenia na składniki szczepionki.",
      },
      {
        id: "severe-allergy",
        question: "5. Czy wystąpiła ciężka, uogólniona reakcja alergiczna, np. anafilaksja, obrzęk twarzy lub krtani albo duszność?",
        answer: "Nie, nigdy nie miałam takiej reakcji.",
        relevance: "Jeśli odpowiedź brzmi TAK lub NIE WIEM, konieczne jest szczegółowe ustalenie czynnika, objawów, czasu wystąpienia i leczenia.",
      },
      {
        id: "previous-vaccine-reaction",
        question: "6. Czy wystąpiła kiedykolwiek niepożądana reakcja po szczepieniu?",
        answer: "Po poprzednim szczepieniu przeciw grypie bolało mnie ramię przez jeden dzień. Nie wystąpiły inne objawy.",
        relevance: "Zapisz rodzaj, nasilenie, czas trwania i związek czasowy reakcji. Nie każda reakcja poszczepienna jest przeciwwskazaniem.",
      },
      {
        id: "chronic-diseases",
        question: "7. Czy choruje Pani przewlekle, np. na chorobę serca, astmę, chorobę płuc lub nerek, cukrzycę albo niedokrwistość?",
        answer: "Nie, nie rozpoznano u mnie chorób przewlekłych.",
        relevance: "Doprecyzuj rozpoznania, leczenie i ich stabilność. Znaczenie zależy od szczepionki i aktualnych zaleceń.",
      },
      {
        id: "exacerbation",
        question: "8. Czy obecnie występuje zaostrzenie choroby przewlekłej?",
        answer: "Nie dotyczy — nie leczę się z powodu choroby przewlekłej.",
        relevance: "Jeśli pacjent choruje przewlekle, ustal czy stan jest stabilny i czy występuje zaostrzenie.",
      },
      {
        id: "neurological",
        question: "9. Czy występowały drgawki, zaburzenia ze strony mózgu lub inne objawy neurologiczne?",
        answer: "Nie, nie występowały u mnie drgawki, niedowład ani zaburzenia świadomości.",
        relevance: "Dopytaj o rodzaj, przyczynę, czas wystąpienia i aktualny stan, jeśli odpowiedź jest twierdząca.",
      },
      {
        id: "coagulation",
        question: "10. Czy choruje Pani na hemofilię lub inne poważne zaburzenia krzepnięcia albo przyjmuje leki przeciwkrzepliwe?",
        answer: "Nie, nie mam zaburzeń krzepnięcia i nie przyjmuję leków przeciwkrzepliwych.",
        relevance: "Ustal konkretną chorobę i leki. Sposób podania oraz środki ostrożności zależą od preparatu i sytuacji klinicznej.",
      },
      {
        id: "pregnancy",
        question: "11. Czy jest Pani w ciąży lub istnieje możliwość ciąży w najbliższym miesiącu?",
        answer: "Nie, nie jestem w ciąży i nie planuję ciąży w najbliższym miesiącu.",
        relevance: "Pytanie dotyczy pacjentek, u których może mieć zastosowanie. Znaczenie ciąży zależy od konkretnej szczepionki i aktualnych zaleceń.",
      },
      {
        id: "breastfeeding",
        question: "12. Czy karmi Pani dziecko piersią?",
        answer: "Nie, nie karmię piersią.",
        relevance: "Uwzględnij aktualne informacje o konkretnym preparacie i zalecenia dotyczące laktacji.",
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
