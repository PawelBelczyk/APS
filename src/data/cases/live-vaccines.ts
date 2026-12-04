import type { PatientCase, PatientInterviewResponse } from "./shared";
import { makeExpandedCase } from "./shared";

export const liveVaccinesPatients: PatientCase[] = [
  makeExpandedCase({
      id: "patient-022", name: "Natalia Zając", age: 30,
      vaccine: "Szczepienie przeciw odrze, śwince i różyczce (MMR)",
      qualificationAlgorithmId: "priorix-mmr",
      expectedOutcome: "defer",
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


const mmrDialogue: Record<string, PatientInterviewResponse> = {
  "adult-18-plus-mmr": { answer: "yes", response: "Mam 30 lat." },
  "acute-severe-illness": { answer: "no", response: "Czuję się dobrze, nie mam gorączki ani ostrej infekcji." },
  "severe-allergy-to-product": { answer: "no", response: "Nie wystąpiła u mnie ciężka reakcja po szczepieniu ani na składniki Priorix." },
  "uncertain-allergy-history": { answer: "no", response: "Nie mam niejasnej historii anafilaksji ani ciężkiej alergii." },
  "bleeding-risk": { answer: "no", response: "Nie mam zaburzeń krzepnięcia ani małopłytkowości." },
  "mmr-complete-series": { answer: "unknown", response: "Nie wiem, czy otrzymałam dwie dawki MMR. Nie mam dokumentacji szczepień z dzieciństwa." },
  "pregnancy": { answer: "no", response: "Nie jestem obecnie w ciąży." },
  "priorix-pku-hyperprolinemia": { answer: "no", response: "Nie mam fenyloketonurii ani hiperprolinemii." },
  "priorix-breastfeeding-risk": { answer: "no", response: "Nie karmię piersią dziecka z rozpoznanym lub podejrzewanym niedoborem odporności." },
  "priorix-neurological-history": { answer: "no", response: "Nie mam zaburzeń OUN, drgawek ani rodzinnego wywiadu drgawek." },
  "priorix-thrombocytopenia-history": { answer: "no", response: "Nie miałam małopłytkowości po wcześniejszej dawce MMR ani rozpoznanej nawracającej małopłytkowości." },
  "severe-immunodeficiency": { answer: "no", response: "Nie mam rozpoznanego ciężkiego niedoboru odporności i nie przyjmuję leków immunosupresyjnych." },
  "blood-products": { answer: "no", response: "Nie otrzymywałam ostatnio transfuzji, preparatów krwi ani immunoglobulin." },
  "priorix-blood-products-under-3m": { answer: "no", response: "Nie otrzymywałam transfuzji krwi/osocza ani ludzkiej immunoglobuliny w ostatnich 3 miesiącach." },
  "priorix-human-immunoglobulin-3to11m": { answer: "no", response: "Nie otrzymywałam ludzkiej immunoglobuliny w okresie od 3 do 11 miesięcy przed planowanym szczepieniem." },
  "recent-live-vaccine": { answer: "no", response: "Nie otrzymywałam ostatnio innych szczepionek żywych." },
  "pregnancy-plans": { answer: "yes", response: "Planuję ciążę w najbliższym czasie. Chcę ustalić bezpieczny odstęp po szczepieniu." },
  "neomycin": { answer: "no", response: "Nie miałam ciężkiej reakcji nadwrażliwości na neomycynę ani Priorix." },
  "egg-allergy": { answer: "no", response: "Nie mam alergii na białko jaja kurzego." },
};
for (const patient of liveVaccinesPatients) {
  if (patient.qualificationAlgorithmId === "priorix-mmr") patient.patientResponses = mmrDialogue;
}
