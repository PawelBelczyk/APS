import type { PatientCase } from "./shared";
import { buildHpvPatientResponses, makeExpandedCase } from "./shared";

export const hpvPatients: PatientCase[] = [
  makeExpandedCase({
    id: "patient-020",
    expectedOutcome: "need_more_information", name: "Julia Pawłowska", age: 27,
    vaccine: "Szczepienie przeciw HPV — Gardasil 9",
    qualificationAlgorithmId: "gardasil-9",
    questionnaireId: "general", questionnaireTitle: "Wywiad dotyczący HPV",
    intro: "Mam 27 lat i nigdy nie byłam szczepiona przeciw HPV. Czy szczepienie może mi jeszcze pomóc?",
    health: "Czuję się dobrze.", fever: "Nie, temperatura 36,6°C.", allergy: "Nie znam alergii na składniki szczepionek.",
    severe: "Nie wystąpiła u mnie anafilaksja.", chronic: "Nie choruję przewlekle i nie przyjmuję leków immunosupresyjnych.",
    bleeding: "Nie mam zaburzeń krzepnięcia.", previous: "Nie przyjmowałam wcześniej szczepionki przeciw HPV.",
    recent: "Nie szczepiłam się w ostatnim miesiącu.", special: "Nie mam rozpoznanego zakażenia HPV. Chcę dowiedzieć się, jaki preparat wybrać.",
    learningPoints: ["U dorosłych decyzja o szczepieniu jest indywidualna.", "Szczepienie nie leczy istniejącego zakażenia HPV.", "Zweryfikuj wskazania, schemat i aktualne zasady refundacji."]
  }),
  makeExpandedCase({
    id: "patient-036",
    expectedOutcome: "consult", name: "Maja Zielińska", age: 12,
    vaccine: "Szczepienie przeciw HPV — Gardasil 9",
    qualificationAlgorithmId: "gardasil-9",
    questionnaireId: "general", questionnaireTitle: "Kontynuacja szczepienia HPV",
    intro: "Mam 12 lat. Pierwszą dawkę Gardasil 9 dostałam 10 miesięcy temu. Przyszłam na drugą dawkę.",
    health: "Czuję się dobrze, normalnie chodzę do szkoły.", fever: "Nie mam gorączki ani ostrej infekcji.",
    allergy: "Nie mam znanych alergii na składniki szczepionki.", severe: "Po pierwszej dawce nie wystąpiła ciężka reakcja alergiczna.",
    chronic: "Nie choruję przewlekle i nie przyjmuję leków wpływających na odporność.", bleeding: "Nie mam zaburzeń krzepnięcia.",
    previous: "Pierwsza dawka Gardasil 9 została podana 10 miesięcy temu; mam wpis w dokumentacji.",
    recent: "Nie otrzymałam innych szczepień w ostatnich tygodniach.", special: "Rodzic ma dokumentację z nazwą preparatu i datą pierwszej dawki. Pacjentka ma 12 lat, dlatego szczepienie należy zrealizować w POZ lub punkcie szczepień dzieci, a nie w aptece. Pacjentka nie jest w ciąży, nie ma rozpoznanego zakażenia HPV i nie wystąpiło omdlenie ani ciężki odczyn.",
    learningPoints: ["Wiek w chwili pierwszej dawki decyduje o schemacie.", "W programie dziecięcym druga dawka jest podawana po 6–12 miesiącach.", "Przed podaniem potwierdź datę i preparat w dokumentacji."]
  }),
  makeExpandedCase({
    id: "patient-037",
    expectedOutcome: "need_more_information", name: "Kacper Wójcik", age: 24,
    vaccine: "Szczepienie przeciw HPV — Cervarix",
    qualificationAlgorithmId: "cervarix",
    questionnaireId: "general", questionnaireTitle: "Szczepienie HPV — młody dorosły",
    intro: "Mam 24 lata, nigdy nie byłem szczepiony przeciw HPV. Słyszałem o bezpłatnym programie dla młodych dorosłych.",
    health: "Czuję się dobrze.", fever: "Nie mam gorączki ani ostrej infekcji.",
    allergy: "Nie znam alergii na składniki szczepionek.", severe: "Nie miałem anafilaksji po szczepieniu.",
    chronic: "Nie choruję przewlekle i nie przyjmuję leków immunosupresyjnych.", bleeding: "Nie mam zaburzeń krzepnięcia.",
    previous: "Nigdy nie otrzymałem szczepionki przeciw HPV.", recent: "Nie otrzymałem innych szczepień w ostatnim miesiącu.",
    special: "Nie rozpocząłem wcześniej cyklu. Nie dotyczy mnie ciąża, nie mam rozpoznanego zakażenia HPV ani omdleń po iniekcji. Chcę rozpocząć szczepienie przed 25. urodzinami; mogę zgłosić się do POZ i skorzystać z programu finansowania.",
    learningPoints: ["Program dla młodych dorosłych dotyczy Cervarix i wymaga rozpoczęcia przed 25. urodzinami.", "Schemat to 0, 1 i 6 miesięcy, z zakończeniem do 31 maja 2027 r.", "GIS informował o zakończeniu przyjmowania nowych zamówień od 1 listopada 2026 r.; trzeba potwierdzić dostępność w POZ."]
  }),
  makeExpandedCase({
    id: "patient-038",
    expectedOutcome: "need_more_information", name: "Anna Kamińska", age: 34,
    vaccine: "Szczepienie przeciw HPV — Gardasil 9",
    qualificationAlgorithmId: "gardasil-9",
    questionnaireId: "general", questionnaireTitle: "Szczepienie HPV u osoby dorosłej",
    intro: "Mam 34 lata. W badaniu wykryto u mnie HPV. Czy szczepionka może wyleczyć zakażenie?",
    health: "Czuję się dobrze.", fever: "Nie mam gorączki.", allergy: "Nie znam alergii na składniki szczepionek.",
    severe: "Nie miałam anafilaksji po szczepieniu.", chronic: "Nie przyjmuję leków immunosupresyjnych.",
    bleeding: "Nie mam zaburzeń krzepnięcia.", previous: "Nie byłam wcześniej szczepiona przeciw HPV.",
    recent: "Nie otrzymywałam ostatnio innych szczepień.",
    special: "Mam dodatni wynik HPV i jestem pod opieką ginekologa. Chcę wiedzieć, czy szczepienie może chronić przed innymi typami wirusa.",
    learningPoints: ["Szczepionka nie leczy aktualnego zakażenia ani zmian.", "Możliwa korzyść wobec typów HPV, z którymi pacjentka nie miała kontaktu, wymaga indywidualnej oceny.", "Kontynuuj diagnostykę i badania przesiewowe zgodnie z zaleceniami."]
  }),
  makeExpandedCase({
    id: "patient-039",
    expectedOutcome: "defer", name: "Ewa Lewandowska", age: 29,
    vaccine: "Szczepienie przeciw HPV — Cervarix",
    qualificationAlgorithmId: "cervarix",
    questionnaireId: "general", questionnaireTitle: "Szczepienie HPV — szczególne okoliczności",
    intro: "Mam 29 lat i chciałabym rozpocząć szczepienie przeciw HPV. Jestem w ciąży.",
    health: "Poza ciążą czuję się dobrze.", fever: "Nie mam gorączki.", allergy: "Nie znam alergii na składniki szczepionek.",
    severe: "Nie miałam ciężkiej reakcji alergicznej po szczepieniu.", chronic: "Nie przyjmuję leków immunosupresyjnych.",
    bleeding: "Nie mam zaburzeń krzepnięcia.", previous: "Nie otrzymywałam wcześniej szczepionki przeciw HPV.",
    recent: "Nie otrzymywałam ostatnio innych szczepień.",
    special: "Jestem w drugim trymestrze ciąży. Chciałabym ustalić, kiedy bezpiecznie rozpocząć cykl.",
    learningPoints: ["Cervarix należy odroczyć do zakończenia ciąży.", "Ciąża nie jest powodem do rozpoczynania szczepienia HPV.", "Po porodzie można ponownie ocenić wskazania i schemat."]
  })
];


for (const patient of hpvPatients) {
  patient.patientResponses = buildHpvPatientResponses(patient);
}
