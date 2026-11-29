import type { PatientCase } from "./shared";
import { makeExpandedCase } from "./shared";

export const liveVaccinesPatients: PatientCase[] = [
  makeExpandedCase({
      id: "patient-022", name: "Natalia Zając", age: 30,
      vaccine: "Szczepienie przeciw odrze, śwince i różyczce (MMR)",
      qualificationAlgorithmId: "priorix-mmr",
      expectedOutcome: "need_more_information",
      questionnaireId: "live-attenuated", questionnaireTitle: "Kwestionariusz dla szczepionek żywych atenuowanych",
      intro: "Nie wiem, czy byłam szczepiona dwiema dawkami MMR. Chciałabym uzupełnić szczepienia przed planowaną ciążą.",
      health: "Czuję się dobrze.",
      fever: "Nie, temperatura 36,6°C.",
      allergy: "Nie znam alergii na składniki szczepionek.",
      severe: "Nie wystąpiła anafilaksja po szczepieniu.",
      chronic: "Nie choruję przewlekle i nie przyjmuję leków immunosupresyjnych.",
      bleeding: "Nie mam zaburzeń krzepnięcia.",
      previous: "Nie mam dokumentacji szczepień z dzieciństwa.",
      recent: "Nie otrzymałam ostatnio szczepienia.",
      special: "Planowanie ciąży i niepewna historia szczepień. Ustal możliwość ciąży, odporność/dokumentację i wymagany odstęp po szczepieniu żywym zgodnie z ChPL.",
      learningPoints: ["MMR jest szczepionką żywą atenuowaną.", "Ciąża i istotna immunosupresja wymagają szczególnej oceny przy szczepionkach żywych.", "Nie podawaj szczepionki bez wyjaśnienia statusu ciąży i odpowiednich zaleceń."]
    })
];
