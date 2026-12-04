import type { ScreeningAnswer } from "../qualification/types";
import type { PatientCase, PatientInterviewResponse, QualificationOutcome } from "./shared";
import { createPatientReportedFact, createScenarioPatientFacts, type PatientConditionCode, type PatientVaccinationRecord } from "./patientFacts";

type DialogueEntries = Record<string, [ScreeningAnswer, string]>;

function dialogue(entries: DialogueEntries): Record<string, PatientInterviewResponse> {
  return Object.fromEntries(
    Object.entries(entries).map(([id, [answer, response]]) => [id, { answer, response }]),
  );
}

type PneumoCaseInput = {
  id: string;
  name: string;
  age: number;
  introduction: string;
  qualificationAlgorithmId?: string;
  requestedVaccine?: string;
  questionnaireTitle?: string;
  diseases?: string[];
  medications?: string[];
  expectedOutcome: QualificationOutcome;
  explanation: string;
  learningPoints: string[];
  responses: DialogueEntries;
  conditions?: PatientConditionCode[];
  vaccinationHistoryCompleteness?: "complete" | "partial" | "unknown";
  vaccinations?: PatientVaccinationRecord[];
};

function makePneumoCase(input: PneumoCaseInput): PatientCase {
  return {
    id: input.id,
    name: input.name,
    age: input.age,
    facts: createScenarioPatientFacts({
      age: input.age,
      conditions: (input.conditions ?? []).map((code) => createPatientReportedFact(code, "Rozpoznanie lub czynnik ryzyka podany w opisie scenariusza; wymaga potwierdzenia w dokumentacji.")),
      vaccinationHistoryCompleteness: input.vaccinationHistoryCompleteness,
      vaccinations: input.vaccinations,
    }),
    requestedVaccine: input.requestedVaccine ?? "Szczepienie przeciw pneumokokom",
    qualificationAlgorithmId: input.qualificationAlgorithmId ?? "pneumococci-adults",
    questionnaireId: "general",
    questionnaireTitle: input.questionnaireTitle ?? "Wywiad ukierunkowany — pneumokoki u dorosłych",
    publicIntroduction: input.introduction,
    medicalHistory: {
      diseases: input.diseases ?? [],
      medications: input.medications ?? [],
      allergies: [],
      previousReactions: [],
      currentSymptoms: [],
    },
    interviewQuestions: [],
    patientResponses: dialogue(input.responses),
    expectedOutcome: input.expectedOutcome,
    explanation: input.explanation,
    learningPoints: input.learningPoints,
  };
}

const commonClear = {
  "acute-severe-illness": ["no", "Nie. Czuję się normalnie, nie mam gorączki ani infekcji."] as [ScreeningAnswer, string],
  "severe-allergy-to-product": ["no", "Nie. Nie miałem/am ciężkiej reakcji po szczepionce przeciw pneumokokom."] as [ScreeningAnswer, string],
  "uncertain-allergy-history": ["no", "Nie przypominam sobie niejasnej ani ciężkiej reakcji alergicznej."] as [ScreeningAnswer, string],
  "bleeding-risk": ["no", "Nie mam zaburzeń krzepnięcia i nie przyjmuję leków przeciwkrzepliwych."] as [ScreeningAnswer, string],
  "adult-19-plus": ["yes", "Tak, mam ukończone 19 lat."] as [ScreeningAnswer, string],
  "high-risk-pneumo": ["no", "Nie. Nie mam rozpoznanego niedoboru odporności, implantu ślimakowego ani wycieku płynu mózgowo-rdzeniowego."] as [ScreeningAnswer, string],
  "transplant-pneumo": ["no", "Nie przechodziłem/am przeszczepienia komórek krwiotwórczych."] as [ScreeningAnswer, string],
};

const noPriorVaccine = {
  "any-pneumo-vaccine": ["no", "Nie, nigdy nie szczepiłem/am się przeciw pneumokokom. Sprawdziłem/am historię szczepień i nie ma w niej takiej dawki."] as [ScreeningAnswer, string],
  "pneumo-documentation": ["yes", "Tak. Mam dostęp do dokumentacji i można potwierdzić dotychczasową historię szczepień oraz rozpoznania."] as [ScreeningAnswer, string],
};

const learning = [
  "Nie utożsamiaj wieku, choroby przewlekłej i wskazania do szczepienia — ustal konkretne kryteria.",
  "PCV13, PCV15, PCV20, PCV21 i PPSV23 nie są automatycznie zamienne.",
  "Przed ustaleniem schematu potwierdź nazwę preparatu, datę każdej dawki i dokumentację.",
  "Wynik algorytmu jest etapem edukacyjnym, a nie ostateczną kwalifikacją ani zgodą na podanie.",
];

export const pneumococciPatients: PatientCase[] = [
  makePneumoCase({
    id: "patient-010",
    name: "Krystyna Duda",
    age: 48,
    introduction: "Mam 48 lat. Znajoma powiedziała mi, że warto zaszczepić się przeciw pneumokokom. Nie choruję przewlekle i chciałabym sprawdzić, czy w moim wieku mam takie wskazanie.",
    expectedOutcome: "need_more_information",
    explanation: "U osoby w wieku 19–49 lat nie potwierdzono czynnika ryzyka wymaganego przez zalecenia dla dorosłych. Zweryfikuj wskazanie i aktualne krajowe kryteria przed wyborem preparatu.",
    learningPoints: [...learning, "Wiek poniżej 50 lat bez dodatkowych czynników ryzyka nie jest samodzielnym wskazaniem w tym algorytmie."],
    responses: {
      ...commonClear,
      "age-50-plus-pneumo": ["no", "Nie, mam 48 lat."],
      "risk-factor-pneumo": ["no", "Nie mam rozpoznanych chorób przewlekłych, nie palę i nie mam innych znanych czynników ryzyka."],
      ...noPriorVaccine,
    },
  }),
  makePneumoCase({
    id: "patient-032",
    name: "Janina Kowalska",
    age: 68,
    introduction: "Mam 68 lat, cukrzycę i przewlekłą chorobę płuc. Chciałabym się zaszczepić, ale nie wiem, którą szczepionkę wybrać. Nie pamiętam też wszystkich szczepień.",
    diseases: ["Cukrzyca typu 2", "Przewlekła choroba płuc — stabilna"],
    medications: ["Metformina", "Leki wziewne"],
    expectedOutcome: "need_more_information",
    explanation: "Wiek i choroby przewlekłe przemawiają za oceną wskazań, ale niepewna historia szczepień i brak potwierdzenia dokumentacji nie pozwalają jeszcze ustalić preparatu ani schematu.",
    learningPoints: [...learning, "Choroba przewlekła nie jest automatycznie przeciwwskazaniem.", "Nie wybieraj preparatu wyłącznie na podstawie wieku."],
    responses: {
      ...commonClear,
      "age-50-plus-pneumo": ["yes", "Tak, mam 68 lat."],
      "any-pneumo-vaccine": ["unknown", "Nie kojarzę nazw szczepionek. Nie mogę wykluczyć, że kiedyś dostałam którąś z nich."],
      "pneumo-documentation": ["no", "Nie mam przy sobie karty szczepień. Mogę sprawdzić IKP, ale nie wiem, czy historia będzie kompletna."],
    },
  }),
  makePneumoCase({
    id: "patient-050",
    name: "Marek Zieliński",
    age: 56,
    vaccinationHistoryCompleteness: "complete",
    introduction: "Skończyłem 56 lat i chciałbym zabezpieczyć się przed zapaleniem płuc. Nigdy wcześniej nie szczepiłem się przeciw pneumokokom.",
    expectedOutcome: "proceed",
    explanation: "Wywiad wskazuje na osobę po ukończeniu 50 lat bez wcześniejszego szczepienia, z potwierdzoną dokumentacją. Można przejść do pełnej oceny i wyboru preparatu na podstawie aktualnych zaleceń, ChPL, dostępności i finansowania.",
    learningPoints: [...learning, "U osoby po ukończeniu 50 lat brak wcześniejszego szczepienia może pozwalać na przejście do pełnej oceny schematu."],
    responses: {
      ...commonClear,
      "age-50-plus-pneumo": ["yes", "Tak, mam 56 lat."],
      ...noPriorVaccine,
    },
  }),
  makePneumoCase({
    id: "patient-051",
    name: "Agnieszka Wójcik",
    age: 43,
    conditions: ["diabetes", "asthma"],
    vaccinationHistoryCompleteness: "complete",
    introduction: "Mam 43 lata, cukrzycę i astmę. Lekarz zasugerował szczepienie przeciw pneumokokom, ale chciałabym zrozumieć, czy rzeczywiście dotyczy mnie takie zalecenie.",
    diseases: ["Cukrzyca typu 2", "Astma"],
    medications: ["Metformina", "Wziewny glikokortykosteroid i lek rozszerzający oskrzela"],
    expectedOutcome: "proceed",
    explanation: "Pacjentka ma mniej niż 50 lat, ale zgłasza choroby przewlekłe mogące stanowić czynniki ryzyka. Po potwierdzeniu rozpoznań i braku wcześniejszych dawek można przejść do pełnej oceny wskazania i schematu.",
    learningPoints: [...learning, "U dorosłych w wieku 19–49 lat kluczowe jest ustalenie konkretnego czynnika ryzyka i jego potwierdzenie."],
    responses: {
      ...commonClear,
      "age-50-plus-pneumo": ["no", "Nie, mam 43 lata."],
      "risk-factor-pneumo": ["yes", "Tak. Mam rozpoznaną cukrzycę typu 2 i astmę. Mogę pokazać listę leków i dokumentację."],
      ...noPriorVaccine,
    },
  }),
  makePneumoCase({
    id: "patient-052",
    name: "Tadeusz Lewandowski",
    age: 69,
    qualificationAlgorithmId: "pneumococci-prevenar20-adults",
    requestedVaccine: "Prevenar 20 (PCV20)",
    questionnaireTitle: "Wywiad ukierunkowany — Prevenar 20 po PCV13",
    vaccinationHistoryCompleteness: "complete",
    vaccinations: [{"productId":"pcv13","productName":"Prevenar 13","vaccine":"pneumococci","date":{"value":null,"precision":"approximate","description":"Około dwa lata przed wizytą."},"status":"documented","source":{"kind":"medical_record","description":"Wpis w dokumentacji szczepień w scenariuszu."}}],
    introduction: "Mam 69 lat. Dwa lata temu dostałem Prevenar 13. Czy po takim odstępie mogę rozważyć Prevenar 20?",
    expectedOutcome: "proceed",
    explanation: "Pacjent potwierdza wcześniejsze PCV13 i odstęp co najmniej 12 miesięcy. Produktowa ścieżka PCV20 pozwala przejść do pełnej oceny możliwego szczepienia uzupełniającego; nie oznacza automatycznej decyzji o podaniu.",
    learningPoints: [...learning, "Po PCV13 sprawdź dokładną datę, wiek, czynniki ryzyka i wybrany produkt; nie przenoś tej samej reguły na PPSV23 ani PCV21 bez weryfikacji."],
    responses: {
      ...commonClear,
      "age-50-plus-pneumo": ["yes", "Tak, mam 69 lat."],
      "any-pneumo-vaccine": ["yes", "Tak. Dwa lata temu przyjąłem Prevenar 13. Mam wpis w dokumentacji."],
      "prior-pcv13": ["yes", "Tak, to był Prevenar 13. Data podania jest zapisana w karcie szczepień."],
      "prior-pcv15": ["no", "Nie otrzymałem Vaxneuvance."],
      "prior-pcv20": ["no", "Nie otrzymałem Prevenaru 20."],
      "prior-pcv21": ["no", "Nie otrzymałem Capvaxive."],
      "prior-ppsv23": ["no", "Nie otrzymałem Pneumovax 23."],
      "prior-pcv20-21": ["no", "Nie otrzymałem Prevenaru 20 ani Capvaxive."],
      "prior-pcv10-or-other": ["no", "Nie otrzymałem innych szczepionek pneumokokowych."],
      "interval-12m-pneumo": ["yes", "Tak, od podania minęły około dwa lata."],
      "pneumo-documentation": ["yes", "Tak, mam kartę szczepień z nazwą preparatu i datą."],
    },
  }),
  makePneumoCase({
    id: "patient-053",
    name: "Elżbieta Kamińska",
    age: 62,
    vaccinationHistoryCompleteness: "complete",
    vaccinations: [{"productId":"pcv13","productName":"Prevenar 13","vaccine":"pneumococci","date":{"value":null,"precision":"approximate","description":"Około cztery miesiące przed wizytą."},"status":"documented","source":{"kind":"medical_record","description":"Wpis w dokumentacji szczepień w scenariuszu."}}],
    introduction: "Mam 62 lata. Cztery miesiące temu zaszczepiłam się Prevenarem 13. Czy mogę już przyjąć kolejną szczepionkę?",
    expectedOutcome: "defer",
    explanation: "Po PCV13 nie upłynęło 12 miesięcy. Pacjentka nie zgłasza czynnika wysokiego ryzyka, który mógłby uzasadniać rozważenie krótszego odstępu. Nie planuj kolejnej dawki przed wymaganym terminem.",
    learningPoints: [...learning, "Krótszy odstęp po PCV13 nie jest regułą dla każdego pacjenta — wymaga określonych czynników wysokiego ryzyka i potwierdzenia schematu."],
    responses: {
      ...commonClear,
      "age-50-plus-pneumo": ["yes", "Tak, mam 62 lata."],
      "any-pneumo-vaccine": ["yes", "Tak, Prevenar 13 podano mi cztery miesiące temu."],
      "prior-pcv13": ["yes", "Tak, mam wpis: Prevenar 13."],
      "prior-pcv15": ["no", "Nie, nie miałam Vaxneuvance."],
      "prior-pcv20": ["no", "Nie, nie miałam Prevenaru 20."],
      "prior-pcv21": ["no", "Nie, nie miałam Capvaxive."],
      "prior-ppsv23": ["no", "Nie, nie miałam Pneumovax 23."],
      "prior-pcv20-21": ["no", "Nie, nie miałam Prevenaru 20 ani Capvaxive."],
      "prior-pcv10-or-other": ["no", "Nie przypominam sobie innych szczepionek pneumokokowych."],
      "interval-12m-pneumo": ["no", "Nie, minęły dopiero cztery miesiące."],
      "interval-8w-pneumo": ["yes", "Tak, minęło więcej niż osiem tygodni."],
      "pneumo-documentation": ["yes", "Tak, mam dokumentację z dokładną datą szczepienia."],
    },
  }),
  makePneumoCase({
    id: "patient-054",
    name: "Andrzej Pawlak",
    age: 74,
    vaccinationHistoryCompleteness: "complete",
    vaccinations: [{"productId":"pcv20","productName":"Prevenar 20","vaccine":"pneumococci","date":{"value":null,"precision":"approximate","description":"W zeszłym roku; dokładna data do potwierdzenia."},"status":"patient_reported","source":{"kind":"patient_statement","description":"Deklaracja pacjenta w scenariuszu."}}],
    introduction: "Mam 74 lata. W zeszłym roku przyjąłem Prevenar 20. Czy powinienem teraz powtórzyć szczepienie przeciw pneumokokom?",
    expectedOutcome: "need_more_information",
    explanation: "Pacjent potwierdza wcześniejsze PCV20. W standardowym schemacie dorosłych nie planuje się rutynowo kolejnej dawki, ale należy potwierdzić produkt, datę i ewentualne szczególne okoliczności kliniczne.",
    learningPoints: [...learning, "Po PCV20 nie zakładaj automatycznej potrzeby kolejnej dawki; potwierdź dokumentację i sytuacje szczególne."],
    responses: {
      ...commonClear,
      "age-50-plus-pneumo": ["yes", "Tak, mam 74 lata."],
      "any-pneumo-vaccine": ["yes", "Tak, w zeszłym roku dostałem Prevenar 20."],
      "prior-pcv13": ["no", "Nie, nie miałem Prevenaru 13."],
      "prior-pcv15": ["no", "Nie, nie miałem Vaxneuvance."],
      "prior-pcv20": ["yes", "Tak, otrzymałem Prevenar 20."],
      "prior-pcv21": ["no", "Nie otrzymałem Capvaxive."],
      "prior-ppsv23": ["no", "Nie, nie miałem Pneumovax 23."],
      "prior-pcv20-21": ["yes", "Tak, to był Prevenar 20. Data jest zapisana w IKP."],
      "prior-pcv10-or-other": ["no", "Nie, nie otrzymałem innych preparatów."],
      "interval-12m-pneumo": ["yes", "Tak, minął już ponad rok."],
      "pneumo-documentation": ["yes", "Tak, mam potwierdzenie nazwy i daty podania."],
    },
  }),
  makePneumoCase({
    id: "patient-055",
    name: "Monika Szymańska",
    age: 45,
    conditions: ["hematopoietic_transplant", "immunosuppressive_treatment"],
    vaccinationHistoryCompleteness: "partial",
    introduction: "Mam 45 lat i kilka lat temu przeszłam przeszczepienie szpiku. Chciałabym zaszczepić się przeciw pneumokokom, bo lekarz przypomniał mi o szczepieniach po przeszczepie.",
    diseases: ["Stan po przeszczepieniu komórek krwiotwórczych"],
    medications: ["Leczenie immunosupresyjne — szczegóły do potwierdzenia"],
    expectedOutcome: "consult",
    explanation: "Po przeszczepieniu komórek krwiotwórczych obowiązuje odrębny, wielodawkowy schemat. Nie należy stosować uproszczonego algorytmu dla pozostałych dorosłych; konieczny jest plan zespołu transplantacyjnego lub specjalisty.",
    learningPoints: [...learning, "Po HSCT nie stosuj rutynowego schematu dla pozostałych dorosłych — potrzebny jest odrębny plan specjalistyczny."],
    responses: {
      ...commonClear,
      "age-50-plus-pneumo": ["no", "Nie, mam 45 lat."],
      "risk-factor-pneumo": ["yes", "Tak. Jestem po przeszczepieniu szpiku i nadal pozostaję pod opieką poradni transplantacyjnej."],
      "high-risk-pneumo": ["yes", "Tak, po przeszczepieniu mam obniżoną odporność i przyjmuję leki immunosupresyjne."],
      "transplant-pneumo": ["yes", "Tak, przeszłam przeszczepienie komórek krwiotwórczych."],
      "any-pneumo-vaccine": ["unknown", "Nie pamiętam wszystkich dawek podanych po przeszczepieniu. Muszę sprawdzić plan szczepień w poradni."],
      "pneumo-documentation": ["yes", "Tak, dokumentację ma moja poradnia transplantacyjna."],
    },
  }),
];
