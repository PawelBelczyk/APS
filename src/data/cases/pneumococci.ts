import type { PatientCase } from "./shared";
import { makeQuestions } from "./shared";

export const pneumococciPatients: PatientCase[] = [
  {
      id: "patient-010", name: "Krystyna Duda", age: 71, requestedVaccine: "Szczepienie przeciw pneumokokom",
      qualificationAlgorithmId: "pneumococci-adults",
      questionnaireId: "general", questionnaireTitle: "Kwestionariusz ogólny",
      publicIntroduction: "Mam przewlekłą chorobę płuc. Lekarz wspominał, że warto zaszczepić się przeciw pneumokokom.",
      medicalHistory: { diseases: ["Przewlekła choroba płuc"], medications: ["Leczenie przewlekłe — do ustalenia"], allergies: [], previousReactions: [], currentSymptoms: [] },
      interviewQuestions: makeQuestions({health:"Mam rozpoznaną przewlekłą chorobę płuc, obecnie bez zaostrzenia.", fever:"Nie, temperatura 36,6°C.", allergy:"Nie znam alergii.", severe:"Nie.", chronic:"Tak, przewlekła choroba płuc. Lekarz zalecił rozważenie szczepienia.", bleeding:"Nie mam zaburzeń krzepnięcia ani nie przyjmuję leków przeciwkrzepliwych.", previous:"Nie szczepiłam się dotąd przeciw pneumokokom.", recent:"Nie otrzymałam ostatnio innych szczepień.", special:"Trzeba ustalić rozpoznanie, wcześniejsze dawki szczepionek pneumokokowych i aktualny schemat."}),
      expectedOutcome: "need_more_information",
      explanation: "Stabilna przewlekła choroba płuc nie jest sama w sobie przeciwwskazaniem. Należy ustalić wcześniejsze szczepienia, wskazania, schemat i uprawnienia do realizacji świadczenia.",
      learningPoints: ["Choroba przewlekła może zwiększać wskazania do szczepienia, a nie wykluczać je.", "Ustal historię szczepień i konkretny preparat.", "Konsultacja jest potrzebna, jeśli dane kliniczne lub schemat pozostają niejasne."]
    },
  {
    id: "patient-032",
    name: "Janina Kowalska",
    age: 68,
    requestedVaccine: "Szczepienie przeciw pneumokokom",
      qualificationAlgorithmId: "pneumococci-adults",
    questionnaireId: "general",
    questionnaireTitle: "Wywiad ukierunkowany — pneumokoki u dorosłych",
    publicIntroduction: "Dzień dobry. Mam 68 lat i słyszałam, że w moim wieku warto zaszczepić się przeciw pneumokokom. Nie wiem jednak, którą szczepionkę wybrać.",
    medicalHistory: {
      diseases: ["Cukrzyca typu 2", "Przewlekła choroba płuc — stabilna"],
      medications: ["Metformina", "Leki wziewne"],
      allergies: [],
      previousReactions: [],
      currentSymptoms: []
    },
    interviewQuestions: [
      { id: "pneumo-goal", question: "Co skłoniło Panią do rozważenia szczepienia przeciw pneumokokom?", answer: "Lekarz wspomniał o nim podczas wizyty. Mam cukrzycę i przewlekłą chorobę płuc, ale obecnie czuję się dobrze.", relevance: "Wiek i choroby współistniejące mogą wpływać na ryzyko choroby pneumokokowej. Rozpoznania i ich znaczenie trzeba potwierdzić w dostępnej dokumentacji lub wiarygodnym wywiadzie." },
      { id: "pneumo-history", question: "Czy była Pani wcześniej szczepiona przeciw pneumokokom? Może pamięta Pani nazwę szczepionki?", answer: "Nie przypominam sobie takiego szczepienia. Nie mam przy sobie dokumentacji.", relevance: "Nieznany status szczepienia nie jest równoznaczny z pewnością, że pacjentka jest nieszczepiona. Spróbuj ustalić historię w IKP/dokumentacji lub u poprzedniego świadczeniodawcy." },
      { id: "pneumo-product", question: "Czy kojarzy Pani nazwy Prevenar 13, Prevenar 20, Vaxneuvance albo Pneumovax 23?", answer: "Nie. Żadnej z tych nazw nie kojarzę.", relevance: "Schemat zależy od konkretnego preparatu: PCV13, PCV15, PCV20 i PPSV23 nie są automatycznie zamienne. Nie dobieraj schematu wyłącznie na podstawie liczby serotypów." },
      { id: "pneumo-immunity", question: "Czy ma Pani chorobę lub przyjmuje leki, które istotnie osłabiają odporność?", answer: "Nie przyjmuję leków obniżających odporność. Leczę cukrzycę i chorobę płuc.", relevance: "Ustal dokładne rozpoznania, leczenie i ewentualną immunosupresję. Czynniki ryzyka mogą wpływać na zalecany odstęp między dawkami." },
      { id: "pneumo-allergy", question: "Czy po szczepieniach albo lekach wystąpiła kiedyś ciężka reakcja alergiczna?", answer: "Nie. Po szczepieniu przeciw grypie miałam tylko bolące ramię przez dwa dni.", relevance: "Odróżnij typowy miejscowy odczyn od anafilaksji. W razie podejrzenia ciężkiej reakcji ustal preparat, składnik, objawy i czas wystąpienia." },
      { id: "pneumo-now", question: "Czy obecnie ma Pani gorączkę, ostrą infekcję lub zaostrzenie choroby przewlekłej?", answer: "Nie. Nie mam gorączki ani objawów infekcji. Choroba płuc jest stabilna.", relevance: "Łagodna infekcja bez istotnego pogorszenia stanu ogólnego nie musi oznaczać odroczenia. Ostra choroba o umiarkowanym lub ciężkim przebiegu może przemawiać za odroczeniem." },
      { id: "pneumo-recent", question: "Czy w ostatnim czasie otrzymała Pani inne szczepienia, na przykład przeciw grypie lub COVID-19?", answer: "Szczepienie przeciw grypie przyjęłam miesiąc temu. COVID-19 w poprzednim sezonie.", relevance: "Koadministrację i ewentualne odstępy weryfikuj dla konkretnych preparatów i aktualnych zaleceń. Nie zakładaj automatycznie wymaganego odstępu." },
      { id: "pneumo-records", question: "Czy może Pani sprawdzić historię szczepień lub skontaktować się z przychodnią, w której była Pani wcześniej szczepiona?", answer: "Mogę sprawdzić IKP, ale nie wiem, czy wszystkie szczepienia są tam zapisane.", relevance: "Przed wyborem schematu spróbuj potwierdzić daty i nazwy wcześniejszych dawek. Niepewność co do historii może wymagać uzupełnienia danych." },
      { id: "pneumo-final", question: "Czy ma Pani dokumentację chorób przewlekłych i listę przyjmowanych leków?", answer: "Mam listę leków w telefonie. Dokumentację choroby płuc mogę dostarczyć później.", relevance: "Zweryfikuj wskazania, uprawnienia do świadczenia, odpłatność/refundację i konkretny preparat. Nie deklaruj refundacji wyłącznie na podstawie wieku lub ustnego wywiadu." }
    ],
    expectedOutcome: "need_more_information",
    explanation: "Można kontynuować rozmowę, ale nie należy jeszcze wskazywać preparatu ani podawać szczepionki. Trzeba potwierdzić wcześniejsze dawki, dokładne czynniki ryzyka, wskazania, status refundacji oraz aktualny schemat dla konkretnego produktu.",
    learningPoints: [
      "PCV13, PCV15, PCV20 i PPSV23 różnią się składem i odpowiedzią immunologiczną; nie traktuj ich jako zamienników.",
      "Schemat zależy od wieku, czynników ryzyka, wcześniejszych dawek i konkretnego preparatu.",
      "PCV20 bywa stosowana jako schemat jednodawkowy, ale każdorazowo sprawdź aktualną ChPL i polskie zalecenia.",
      "Po PCV13 lub PCV15 możliwość i termin dawki PPSV23 zależą od indywidualnej sytuacji oraz aktualnych rekomendacji; nie kopiuj automatycznie tabeli z materiału historycznego.",
      "PPSV23 jest szczepionką polisacharydową, a PCV szczepionkami skoniugowanymi — różni je mechanizm odpowiedzi immunologicznej.",
      "Przed decyzją sprawdź aktualne zasady refundacji, kwalifikacji i realizacji szczepienia w aptece."
    ]
  }
];
