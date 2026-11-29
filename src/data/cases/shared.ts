import type { ScreeningAnswer } from "../qualification/types";

export type PatientInterviewResponse = {
  answer: ScreeningAnswer;
  response: string;
};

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
  qualificationAlgorithmId?: string;
  questionnaireId: "influenza-rsv-covid" | "shingles" | "live-attenuated" | "pertussis" | "tetanus-post-exposure" | "general";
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
  /** Przygotowane odpowiedzi pacjenta używane w interaktywnym wywiadzie algorytmicznym. */
  patientResponses?: Record<string, PatientInterviewResponse>;
  expectedOutcome: QualificationOutcome;
  explanation: string;
  learningPoints: string[];
};


export function makeQuestions(answers: Record<string, string>): InterviewQuestion[] {
  const definitions = [
    ["current-health", "Czy obecnie czuje się Pani/Pan chora/chory?", "Ustal aktualne objawy, ich początek, nasilenie i wpływ na stan ogólny."],
    ["fever", "Czy w ostatnich dniach wystąpiła gorączka lub podwyższona temperatura?", "Zanotuj wynik pomiaru i oceń go razem z objawami oraz stanem pacjenta."],
    ["allergy", "Czy występują alergie na leki, pokarmy, szczepionki lub ich składniki?", "Ustal konkretny alergen, rodzaj reakcji, czas wystąpienia i leczenie."],
    ["severe-allergy", "Czy kiedykolwiek wystąpiła ciężka reakcja alergiczna, np. anafilaksja?", "Objawy oddechowe, obrzęk twarzy lub gardła i zaburzenia krążenia wymagają szczegółowego wyjaśnienia."],
    ["chronic-immune", "Czy choruje Pani/Pan przewlekle lub przyjmuje leki wpływające na odporność?", "Choroba przewlekła nie jest automatycznie przeciwwskazaniem; znaczenie zależy od stabilności i rodzaju szczepionki."],
    ["coagulation", "Czy występują zaburzenia krzepnięcia lub leczenie przeciwkrzepliwe?", "Ustal rozpoznanie i leki; środki ostrożności zależą m.in. od drogi podania."],
    ["previous-vaccine", "Jakie szczepienia były wcześniej wykonywane i czy wystąpiły reakcje?", "Rozróżnij typowe odczyny od ciężkich reakcji i ustal nazwę preparatu."],
    ["recent-vaccine", "Czy w ostatnim czasie otrzymała/otrzymał Pani/Pan inne szczepienia?", "Sprawdź daty, preparaty i aktualne zalecenia dotyczące odstępów lub koadministracji."],
    ["special-context", "Czy jest jeszcze coś w historii zdrowia, co może mieć znaczenie dla tego szczepienia?", "Uzupełnij wywiad o informacje specyficzne dla pacjenta, preparatu i wskazania."]
  ];
  const keys = ["health","fever","allergy","severe","chronic","bleeding","previous","recent","special"];
  return definitions.map(([id, question, relevance], index) => ({
    id, question, answer: answers[keys[index]] ?? "Informacja nie została jeszcze ustalona — dopytaj pacjenta.", relevance
  }));
}

type ExpandedCaseInput = {
  id: string; name: string; age: number; vaccine: string;
  qualificationAlgorithmId?: string;
  expectedOutcome?: QualificationOutcome;
  questionnaireId: PatientCase["questionnaireId"]; questionnaireTitle: string;
  intro: string; health: string; fever: string; allergy: string; severe: string;
  chronic: string; bleeding: string; previous: string; recent: string; special: string;
  diseases?: string[]; medications?: string[]; allergies?: string[];
  previousReactions?: string[]; currentSymptoms?: string[];
  learningPoints: string[];
};

export function makeExpandedCase(input: ExpandedCaseInput): PatientCase {
  return {
    id: input.id,
    name: input.name,
    age: input.age,
    requestedVaccine: input.vaccine,
    qualificationAlgorithmId: input.qualificationAlgorithmId,
    expectedOutcome: input.expectedOutcome ?? "need_more_information",
    questionnaireId: input.questionnaireId,
    questionnaireTitle: input.questionnaireTitle,
    publicIntroduction: input.intro,
    medicalHistory: {
      diseases: input.diseases ?? [],
      medications: input.medications ?? [],
      allergies: input.allergies ?? [],
      previousReactions: input.previousReactions ?? [],
      currentSymptoms: input.currentSymptoms ?? [],
    },
    interviewQuestions: makeQuestions({
      health: input.health, fever: input.fever, allergy: input.allergy,
      severe: input.severe, chronic: input.chronic, bleeding: input.bleeding,
      previous: input.previous, recent: input.recent, special: input.special,
    }),
    explanation: "Nie podejmuj decyzji wyłącznie na podstawie krótkiego wywiadu. Ustal wskazanie, historię szczepień i odporności, konkretny preparat, schemat, przeciwwskazania oraz aktualne uprawnienia i zasady finansowania. Sprawdź aktualną ChPL.",
    learningPoints: input.learningPoints,
  };
}
