import type { PatientCase } from "./shared";
import { makeExpandedCase } from "./shared";

export const hpvPatients: PatientCase[] = [
  makeExpandedCase({
      id: "patient-020", name: "Julia Pawłowska", age: 27,
      vaccine: "Szczepienie przeciw HPV",
      questionnaireId: "general", questionnaireTitle: "Kwestionariusz ogólny",
      intro: "Mam 27 lat i nigdy nie byłam szczepiona przeciw HPV. Czy mogę rozpocząć szczepienie?",
      health: "Czuję się dobrze.",
      fever: "Nie, temperatura 36,6°C.",
      allergy: "Nie znam alergii na składniki szczepionek.",
      severe: "Nie wystąpiła u mnie anafilaksja.",
      chronic: "Nie choruję przewlekle i nie przyjmuję leków immunosupresyjnych.",
      bleeding: "Nie mam zaburzeń krzepnięcia.",
      previous: "Nie przyjmowałam wcześniej szczepionki przeciw HPV.",
      recent: "Nie szczepiłam się w ostatnim miesiącu.",
      special: "Brak wcześniejszych dawek. Ustal wiek rozpoczęcia, historię dawek, status ciąży i właściwy schemat dla konkretnego preparatu.",
      learningPoints: ["Schemat HPV zależy m.in. od wieku rozpoczęcia i produktu.", "Szczepienie nie leczy istniejącego zakażenia HPV.", "Zweryfikuj wskazania, schemat i aktualne zasady refundacji."]
    })
];
