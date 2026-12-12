import type { ScreeningAnswer } from "../qualification/types";
import type { PatientFacts } from "./patientFacts";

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
  /** Ustrukturyzowane informacje dostępne przed rozpoczęciem rozmowy. */
  facts?: PatientFacts;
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


/**
 * Konserwatywnie interpretuje krótką wypowiedź pacjenta.
 * Brak wiedzy lub dokumentacji nigdy nie jest zamieniany na odpowiedź „nie”.
 * Wypowiedzi niejednoznaczne pozostają „unknown”.
 */
export function classifyPatientStatement(value: string): ScreeningAnswer {
  const normalized = value.trim().toLocaleLowerCase("pl").replace(/[.!?]+$/g, "");
  if (!normalized) return "unknown";

  // Unicode-aware boundaries: JavaScript's \b does not treat Polish letters as word characters.
  const unknownPatterns = [
    /(?<![\p{L}])nie wiem(?![\p{L}])/u,
    /(?<![\p{L}])nie pamiętam(?![\p{L}])/u,
    /(?<![\p{L}])nie potrafię (?:sobie )?(?:powiedzieć|ustalić|potwierdzić|przypomnieć)/u,
    /(?<![\p{L}])nie jestem (?:pewien|pewna|pewny|pewności)/u,
    /(?<![\p{L}])nie mam (?:teraz )?(?:pewności|informacji|danych|dokumentacji)/u,
    /(?<![\p{L}])brak (?:danych|informacji|dokumentacji|pewności)/u,
    /(?<![\p{L}])trudno (?:powiedzieć|ustalić)/u,
    /(?<![\p{L}])nie znam (?:daty|nazwy|preparatu|szczegółów)/u,
    /(?<![\p{L}])nie znam (?:alergii|chorób|leków)/u,
    /(?<![\p{L}])nie przypominam sobie/u,
  ];
  if (unknownPatterns.some((pattern) => pattern.test(normalized))) return "unknown";

  const negativePatterns = [
    /(?<![\p{L}])nie (?:mam|występuje|wystąpił[ay]?|otrzymał[ae]?m?|przyjmuję|choruję|jestem|był[ae]m?|miał(?:em|am|a|o)?|dotyczy)/u,
    /(?<![\p{L}])nigdy(?![\p{L}])/u,
    /(?<![\p{L}])brak(?![\p{L}])/u,
    /(?<![\p{L}])żadn\p{L}*/u,
    /(?<![\p{L}])bez objawów/u,
    /(?<![\p{L}])czuję się dobrze/u,
  ];
  const positivePatterns = [
    /(?<![\p{L}])tak(?![\p{L}])/u,
    /(?<!nie )(?<![\p{L}])mam(?![\p{L}])/u,
    /(?<!nie )(?<![\p{L}])wystąpił[ay]?(?![\p{L}])/u,
    /(?<!nie )(?<![\p{L}])przyjmuję(?![\p{L}])/u,
    /(?<!nie )(?<![\p{L}])choruję(?![\p{L}])/u,
    /(?<!nie )(?<![\p{L}])otrzymał[ae]?m?(?![\p{L}])/u,
    /(?<!nie )(?<![\p{L}])jestem(?![\p{L}])/u,
  ];
  const hasNegative = negativePatterns.some((pattern) => pattern.test(normalized));
  const hasPositive = positivePatterns.some((pattern) => pattern.test(normalized));
  if (hasNegative && hasPositive) return "unknown";
  if (hasNegative) return "no";
  if (hasPositive) return "yes";
  return "unknown";
}

/** Tworzy deterministyczne odpowiedzi do dialogu na podstawie danych konkretnego przypadku.
 * Brak jednoznacznej informacji pozostaje "unknown" — nie zgadujemy odpowiedzi klinicznej.
 */
/**
 * Klasyfikuje konkretny obszar kliniczny, a nie całe zdanie jako jedną odpowiedź.
 * Dzięki temu informacja o chorobie przewlekłej nie jest mylona z immunosupresją.
 */
function classifyPatientConcept(
  value: string,
  patterns: RegExp[],
  broadNegativePatterns: RegExp[] = [],
): ScreeningAnswer {
  const normalized = value.trim().toLocaleLowerCase("pl");
  if (!normalized) return "unknown";
  if (/nie wiem|nie pamiętam|nie potrafię|nie jestem pewien|brak danych|nie mam dokumentacji|nie znam szczegółów/u.test(normalized)) {
    return "unknown";
  }

  let found = false;
  for (const pattern of patterns) {
    for (const match of normalized.matchAll(new RegExp(pattern.source, "gu"))) {
      found = true;
      const prefix = normalized.slice(Math.max(0, (match.index ?? 0) - 70), match.index ?? 0);
      const currentClause = prefix.split(/[,;]|\bale\b|\blecz\b|\bnatomiast\b/u).at(-1) ?? "";
      const negated = /(?<![\p{L}])nie\s+(?:mam|choruję|rozpoznano|zdiagnozowano|przyjmuję|stosuję|biorę|jestem|występuje|zgłaszam|leczę\s+się)(?![\p{L}])[^.!?]{0,38}$/u.test(currentClause)
        || /(?<![\p{L}])(?:bez|brak)\s+(?:rozpoznanych?\s+)?[^.!?]{0,30}$/u.test(currentClause);
      if (!negated) return "yes";
    }
  }

  if (found) return "no";
  if (broadNegativePatterns.some((pattern) => pattern.test(normalized))) return "no";
  return "unknown";
}

const chronicRiskPatterns = [
  /cukrzyc\w*/u,
  /astm\w*/u,
  /pochp/u,
  /przewlekł\w*\s+(?:chorob\w*\s+)?(?:płuc\w*|serc\w*|nerek|wątroby|układ\w*\s+oddech\w*)/u,
  /niewydolnoś\w*\s+(?:serc\w*|nerek|wątroby)/u,
  /nadciśnien\w*/u,
  /nowotwor\w*/u,
  /chorob\w*\s+(?:układ\w*\s+krążen\w*|serc\w*|nerek|wątroby)/u,
  /niedokrwistoś\w*/u,
  /otyłoś\w*/u,
];

const immunosuppressionPatterns = [
  /immunosupres\w*/u,
  /niedob\w*\s+odpornoś\w*/u,
  /obniżon\w*\s+odpornoś\w*/u,
  /po\s+przeszczep\w*/u,
  /po\s+transplantac\w*/u,
];

const severeImmunodeficiencyPatterns = [
  /ciężk\w*\s+niedob\w*\s+odpornoś\w*/u,
  /intensywn\w*\s+leczeni\w*\s+immunosupres\w*/u,
  /siln\w*\s+leczeni\w*\s+immunosupres\w*/u,
];

const chronicNegativePatterns = [
  /nie\s+(?:choruję|mam|rozpoznano\s+u\s+mnie|zgłaszam)\s+(?:żadnych?\s+)?chor[oó]b\s+przewlekł\w*/u,
  /nie\s+choruję\s+przewlekle/u,
  /nie\s+leczę\s+się\s+przewlekle/u,
  /bez\s+chor[oó]b\s+przewlekł\w*/u,
];

const immunosuppressionNegativePatterns = [
  /nie\s+(?:przyjmuję|stosuję|biorę)\s+(?:żadnych?\s+)?lek[oó]w\s+immunosupres\w*/u,
  /nie\s+(?:mam|stwierdzono\s+u\s+mnie)\s+(?:ciężk\w*\s+)?niedob\w*\s+odpornoś\w*/u,
  /nie\s+jestem\s+po\s+(?:przeszczep\w*|transplantac\w*)/u,
  /nie\s+mam\s+immunosupres\w*/u,
];

export function classifyChronicRiskStatement(value: string): ScreeningAnswer {
  return classifyPatientConcept(value, chronicRiskPatterns, chronicNegativePatterns);
}

export function classifyImmunosuppressionStatement(value: string): ScreeningAnswer {
  return classifyPatientConcept(value, immunosuppressionPatterns, immunosuppressionNegativePatterns);
}

/** Ogólna immunosupresja nie dowodzi ciężkiego niedoboru ani intensywnego leczenia. */
export function classifySevereImmunodeficiencyStatement(value: string): ScreeningAnswer {
  return classifyPatientConcept(value, severeImmunodeficiencyPatterns);
}

export function classifyCovidRiskGroupStatement(value: string): ScreeningAnswer {
  const chronic = classifyChronicRiskStatement(value);
  const immune = classifyImmunosuppressionStatement(value);
  if (chronic === "yes" || immune === "yes") return "yes";
  if (chronic === "no" && immune === "no") return "no";
  return "unknown";
}

export function buildAlgorithmPatientResponses(patient: PatientCase): Record<string, PatientInterviewResponse> {
  const entries = patient.interviewQuestions;
  const find = (...ids: string[]) => entries.find((item) => ids.includes(item.id));
  const from = (entry: InterviewQuestion | undefined): PatientInterviewResponse => {
    if (!entry) return { answer: "unknown", response: "Nie mam teraz pewności. Proszę sprawdzić to w mojej dokumentacji." };
    const value = entry.answer.trim();
    const answer = classifyPatientStatement(value);
    return { answer, response: value };
  };
  const responses: Record<string, PatientInterviewResponse> = {};
  const add = (id: string, entry?: InterviewQuestion) => { responses[id] = from(entry); };
  const isCovid = patient.qualificationAlgorithmId === "covid19-adults";
  const isFlu = patient.qualificationAlgorithmId === "influenza-adults";
  const ageQuestion = isCovid ? "covid-adult-18-plus" : "adult-18-plus-flu";
  add(ageQuestion, undefined);
  responses[ageQuestion] = {
    answer: patient.age >= 18 ? "yes" : "no",
    response: patient.age >= 18 ? `Mam ${patient.age} lat, jestem osobą pełnoletnią.` : `Mam ${patient.age} lat, nie jestem osobą pełnoletnią.`,
  };
  const severeReactionEntry = find("severe-allergy", "previous-vaccine-reaction");
  const severeReactionText = severeReactionEntry?.answer.trim() ?? "";
  const allergyContextText = find("allergy", "allergy-components")?.answer.trim() ?? "";
  const previousVaccineText = find("previous-vaccine", "previous-vaccine-reaction")?.answer.trim() ?? "";
  const reportsSevereReaction = /anafilaks|duszno|obrz[eę]k.{0,30}(twarz|gard|język)|pomoc ratunkow|adrenalin/i.test(severeReactionText);
  const reactionCauseUnresolved = /nie wiem|nieustalon|nie mam dokumentacji|nie potrafię|nie pamiętam/i.test(
    `${severeReactionText} ${allergyContextText} ${previousVaccineText}`,
  );
  const unresolvedSevereVaccineReaction = reportsSevereReaction && reactionCauseUnresolved;
  const common = {
    "acute-severe-illness": find("current-health", "fever", "current-illness", "current-health"),
    "severe-allergy-to-product": severeReactionEntry,
    "uncertain-allergy-history": find("severe-allergy"),
    "bleeding-risk": find("coagulation", "bleeding-risk"),
  };
  Object.entries(common).forEach(([id, entry]) => add(id, entry));
  if (unresolvedSevereVaccineReaction) {
    // Objawy alarmowe po poprzednim szczepieniu bez ustalonego preparatu/składnika
    // nie dowodzą przeciwwskazania do konkretnego produktu. Wymagają konsultacji.
    responses["severe-allergy-to-product"] = {
      answer: "unknown",
      response: severeReactionText,
    };
    responses["uncertain-allergy-history"] = {
      answer: "yes",
      response: `${severeReactionText} ${allergyContextText} ${previousVaccineText}`.trim(),
    };
  }
  if (isFlu) {
    add("flu-current-season-dose", find("previous-vaccine", "previous-vaccine-reaction"));
    responses["age-60-plus-flu"] = { answer: patient.age >= 60 ? "yes" : "no", response: patient.age >= 60 ? `Mam ${patient.age} lat.` : `Mam ${patient.age} lat, czyli mniej niż 60.` };
    add("pregnancy-flu", find("pregnancy"));
    const postpartumText = find("special-context", "special")?.answer.trim() ?? "";
    const postpartumLower = postpartumText.toLocaleLowerCase("pl");
    responses["postpartum-flu"] = {
      answer: /połogu|po porodzie|urodziłam|urodziłem/.test(postpartumLower)
        ? "yes"
        : /nie jestem w połogu|nie dotyczy połogu|nie rodziłam|nie rodziłem/.test(postpartumLower)
          ? "no"
          : "unknown",
      response: postpartumText || "Nie przekazałam informacji o okresie połogu.",
    };
    add("egg-allergy-flu", find("allergy", "allergy-components"));
    add("gbs-after-flu-vaccine", find("neurological"));
    const chronicEntry = find("chronic-diseases", "chronic-immune");
    const chronicText = chronicEntry?.answer ?? "";
    responses["immunosuppression-flu"] = { answer: classifyImmunosuppressionStatement(chronicText), response: chronicText || "Nie mam teraz tej informacji. Proszę sprawdzić dokumentację." };
    responses["chronic-risk-flu"] = { answer: classifyChronicRiskStatement(chronicText), response: chronicText || "Nie mam teraz tej informacji. Proszę sprawdzić dokumentację." };
    add("recent-other-vaccine-flu", find("recent-vaccine", "recent-other-vaccine"));
    add("flu-recent-infection", find("special-context", "special"));
    add("flu-product-confirmed", undefined);
  }
  if (isCovid) {
    add("covid-current-season-dose", find("previous-vaccine", "previous-vaccine-reaction"));
    const chronicEntry = find("chronic-immune", "chronic-diseases");
    const chronicText = chronicEntry?.answer ?? "";
    responses["covid-severe-immunodeficiency"] = { answer: classifySevereImmunodeficiencyStatement(chronicText), response: chronicText || "Nie mam teraz tej informacji. Proszę sprawdzić dokumentację." };
    responses["covid-risk-group"] = { answer: classifyCovidRiskGroupStatement(chronicText), response: chronicText || "Nie mam teraz tej informacji. Proszę sprawdzić dokumentację." };
    add("covid-pregnancy", find("pregnancy"));
    add("covid-healthcare-worker", find("special-context", "special"));
    add("covid-long-term-care", find("special-context", "special"));
    add("covid-myocarditis-history", find("previous-vaccine-reaction", "special-context", "special"));
    add("covid-recent-infection", find("special-context", "special", "current-health"));
    add("covid-product-confirmed", undefined);
  }
  return responses;
}


/** Jawne mapowanie odpowiedzi HPV. Nie wyciągamy wniosków o alergii poszczepiennej z samej alergii pokarmowej. */
export function buildHpvPatientResponses(patient: PatientCase): Record<string, PatientInterviewResponse> {
  const entries = patient.interviewQuestions;
  const get = (...ids: string[]) => entries.find((entry) => ids.includes(entry.id));
  const text = (entry: InterviewQuestion | undefined) => entry?.answer.trim() ?? "";
  const classify = classifyPatientStatement;
  const make = (value: string): PatientInterviewResponse => ({
    answer: value ? classify(value) : "unknown",
    response: value || "Nie mam pewności. Proszę sprawdzić to w mojej dokumentacji.",
  });
  const age = patient.age;
  const previous = text(get("previous-vaccine"));
  const special = text(get("special-context"));
  const chronic = text(get("chronic-immune"));
  const severe = text(get("severe-allergy"));
  const acuteText = text(get("current-health")) + " " + text(get("fever"));
  const hasPrevious = /nie otrzyma|nie przyjmowałam|nie przyjmowałem|nie byłam|nie byłem|nigdy/i.test(previous) ? "no"
    : /otrzyma|dawka|Gardasil|Cervarix/i.test(previous) ? "yes" : "unknown";
  const product = patient.qualificationAlgorithmId === "gardasil-9" ? "Gardasil 9" : "Cervarix";
  const recordConfirmed = hasPrevious === "yes" && new RegExp(product, "i").test(previous);
  const severeAnswer = classify(severe);
  const pregnancyAnswer: ScreeningAnswer = /jestem w ciąży|jestem ciężarna|podejrzewam ciążę|drugim trymestrze ciąży/i.test(special) ? "yes"
    : /nie dotyczy mnie ciąża|nie jestem w ciąży|nie jest w ciąży|nie jestem ciężarna/i.test(special) ? "no" : "unknown";
  const infectionAnswer: ScreeningAnswer = /dodatni wynik HPV|zakażenie HPV|rozpoznane zakażenie HPV|dysplazj|kłykcin/i.test(special) ? "yes"
    : /nie mam rozpoznanego zakażenia HPV|nie ma rozpoznanego zakażenia HPV|nie mam zakażenia HPV|nie ma zakażenia HPV/i.test(special) ? "no" : "unknown";
  const syncopeAnswer: ScreeningAnswer = /omdlen|omdleń/i.test(special)
    ? (/nie wystąpiło omdlenie|nie było omdlenia|nie mdlałam|nie mdlałem|ani omdleń/i.test(special) ? "no" : "yes")
    : "unknown";
  const fundingAnswer: ScreeningAnswer = /program|finansowan|refund|bezpłatn/i.test(special) ? "yes" : "unknown";
  return {
    "acute-severe-illness": make(acuteText),
    "severe-allergy-to-product": { answer: severeAnswer, response: severe || "Nie przypominam sobie ciężkiej reakcji po szczepieniu." },
    "uncertain-allergy-history": {
      answer: /nie wiem|nie pamiętam|nie potrafię|wymaga doprecyzowania/i.test(severe) ? "unknown" : severeAnswer === "yes" ? "unknown" : "no",
      response: severe || "Nie mam informacji o ciężkiej reakcji poszczepiennej.",
    },
    "bleeding-risk": make(text(get("coagulation"))),
    "previous-dose": { answer: hasPrevious, response: previous || "Nie pamiętam wcześniejszych dawek." },
    "hpv-adult-18-plus": { answer: age >= 18 ? "yes" : "no", response: `Mam ${age} lat.` },
    "hpv-age-eligible": { answer: age >= 9 ? "yes" : "no", response: `Mam ${age} lat.` },
    "hpv-adult-over26": { answer: age >= 27 ? "yes" : "no", response: `Mam ${age} lat.` },
    "hpv-first-dose-age-under15": { answer: age < 15 ? "yes" : "no", response: age < 15 ? "Pierwszą dawkę rozpoczęłam/rozpocząłem przed 15. urodzinami." : `Mam ${age} lat; cykl rozpoczynam po 15. urodzinach.` },
    "hpv-previous-doses": { answer: hasPrevious, response: previous || "Nie pamiętam, czy otrzymałam/otrzymałem wcześniejsze dawki." },
    "hpv-dose-records": { answer: recordConfirmed ? "yes" : hasPrevious === "no" ? "no" : "unknown", response: recordConfirmed ? previous : hasPrevious === "no" ? "Nie otrzymywałam/otrzymywałem wcześniej dawek HPV." : "Nie mam przy sobie dokumentacji wcześniejszych dawek." },
    "hpv-same-product": { answer: hasPrevious === "no" ? "no" : recordConfirmed ? "yes" : "unknown", response: hasPrevious === "no" ? "To moje pierwsze szczepienie przeciw HPV." : recordConfirmed ? `Wcześniejsza dawka była preparatem ${product}.` : "Nie potrafię potwierdzić nazwy wcześniejszego preparatu." },
    "hpv-immunosuppression": { answer: classifyImmunosuppressionStatement(chronic), response: chronic || "Nie mam teraz tej informacji. Proszę sprawdzić dokumentację." },
    "hpv-pregnancy": { answer: pregnancyAnswer, response: special || "Nie przekazałam/przekazałem informacji o ciąży." },
    "hpv-existing-infection": { answer: infectionAnswer, response: special || "Nie mam teraz tej informacji." },
    "hpv-funding": { answer: fundingAnswer, response: special || "Proszę sprawdzić aktualne możliwości finansowania." },
    "hpv-syncope": { answer: syncopeAnswer, response: special || "Nie pamiętam, czy wystąpiło omdlenie podczas iniekcji." },
  };
}

export type TrainingScenario = PatientCase & {
  scenario: {
    schemaVersion: 1;
    kind: "educational_case";
    category: PatientCase["questionnaireId"];
    learningObjectives: string[];
    tags: string[];
  };
};

/** Adds explicit training metadata without changing the clinical case facts. */
export function toTrainingScenario(patient: PatientCase): TrainingScenario {
  return {
    ...patient,
    scenario: {
      schemaVersion: 1,
      kind: "educational_case",
      category: patient.questionnaireId,
      learningObjectives: [...patient.learningPoints],
      tags: [
        patient.requestedVaccine,
        patient.qualificationAlgorithmId ?? patient.questionnaireId,
      ],
    },
  };
}
