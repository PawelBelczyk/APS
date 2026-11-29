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


function makeQuestions(answers: Record<string, string>): InterviewQuestion[] {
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

  {
    id: "patient-002", name: "Marek Zieliński", age: 52, requestedVaccine: "Szczepienie przeciw grypie",
    questionnaireId: "influenza-rsv-covid", questionnaireTitle: "Kwestionariusz grypa / RSV / COVID-19",
    publicIntroduction: "Od wczoraj mam gorączkę, ale chciałbym dziś zaszczepić się przeciw grypie.",
    medicalHistory: { diseases: [], medications: [], allergies: [], previousReactions: [], currentSymptoms: ["Gorączka 38,4°C, ból gardła, dreszcze i złe samopoczucie od wczoraj."] },
    interviewQuestions: makeQuestions({health:"Od wczoraj boli mnie gardło, mam dreszcze i gorączkę.", fever:"Tak. Temperatura zmierzona dziś: 38,4°C.", allergy:"Nie znam żadnych alergii.", severe:"Nie przypominam sobie ciężkiej reakcji alergicznej.", chronic:"Nie leczę się przewlekle i nie przyjmuję leków immunosupresyjnych.", bleeding:"Nie mam zaburzeń krzepnięcia i nie przyjmuję leków przeciwkrzepliwych.", previous:"Szczepię się przeciw grypie co roku, bez istotnych reakcji.", recent:"Nie otrzymałem ostatnio innych szczepień.", special:"Objawy ostrej choroby z gorączką od wczoraj."}),
    expectedOutcome: "defer",
    explanation: "Gorączka i objawy ostrej choroby przemawiają za odroczeniem szczepienia do czasu poprawy stanu. Nasilenie objawów i potrzebę konsultacji należy ocenić klinicznie.",
    learningPoints: ["Umiarkowana lub ciężka ostra choroba, zwłaszcza z gorączką, jest typowym powodem odroczenia.", "Nie utożsamiaj łagodnego kataru bez gorączki z ciężką ostrą chorobą.", "Po poprawie stanu przeprowadź aktualną kwalifikację i sprawdź ChPL."]
  },
  {
    id: "patient-003", name: "Zosia Kaczmarek", age: 16, requestedVaccine: "Szczepienie przeciw COVID-19",
    questionnaireId: "general", questionnaireTitle: "Kwestionariusz ogólny — wymaga weryfikacji zakresu",
    publicIntroduction: "Mam 16 lat i chciałabym zaszczepić się przeciw COVID-19.",
    medicalHistory: { diseases: [], medications: [], allergies: [], previousReactions: [], currentSymptoms: [] },
    interviewQuestions: makeQuestions({health:"Czuję się dobrze.", fever:"Nie, nie miałam gorączki. Temperatura 36,5°C.", allergy:"Nie znam alergii.", severe:"Nie.", chronic:"Nie choruję przewlekle.", bleeding:"Nie mam zaburzeń krzepnięcia ani nie przyjmuję takich leków.", previous:"Szczepienia zgodnie z kalendarzem.", recent:"Nie otrzymałam ostatnio szczepienia.", special:"Mam 16 lat. Trzeba zweryfikować aktualne kryteria wieku, uprawnienia i miejsce realizacji świadczenia."}),
    expectedOutcome: "need_more_information",
    explanation: "Nie zakładaj automatycznie, że pacjentka może zostać zaszczepiona w aptece ani że jest to wykluczone. Zweryfikuj aktualny zakres świadczenia, kryteria wieku, zasady zgody przedstawiciela ustawowego i właściwy punkt realizacji.",
    learningPoints: ["Wiek pacjenta wpływa na wskazania, preparat, dawkowanie i uprawnienia.", "Nie przenoś dawnych zasad organizacyjnych bez sprawdzenia aktualnych przepisów.", "W razie braku uprawnień skieruj pacjentkę do właściwego świadczeniodawcy."]
  },
  {
    id: "patient-004", name: "Halina Wrona", age: 67, requestedVaccine: "Szczepienie przeciw grypie",
    questionnaireId: "influenza-rsv-covid", questionnaireTitle: "Kwestionariusz grypa / RSV / COVID-19",
    publicIntroduction: "Po poprzednim szczepieniu miałam duszność i spuchła mi twarz. Czy mogę przyjąć kolejną dawkę?",
    medicalHistory: { diseases: [], medications: [], allergies: ["Nieustalony składnik lub preparat — wymaga wyjaśnienia"], previousReactions: ["Duszność i obrzęk twarzy po poprzednim szczepieniu; wezwana pomoc ratunkowa"], currentSymptoms: [] },
    interviewQuestions: makeQuestions({health:"Obecnie czuję się dobrze.", fever:"Nie, temperatura 36,8°C.", allergy:"Nie wiem, co dokładnie wywołało reakcję. Nie znam innych alergii.", severe:"Tak. Po poprzednim szczepieniu wystąpiły duszność i obrzęk twarzy; potrzebna była pomoc ratunkowa.", chronic:"Nie zgłaszam chorób przewlekłych ani immunosupresji.", bleeding:"Nie mam zaburzeń krzepnięcia i nie przyjmuję leków przeciwkrzepliwych.", previous:"Ciężka reakcja wystąpiła bezpośrednio po poprzednim szczepieniu. Nie mam dokumentacji przy sobie.", recent:"Nie szczepiłam się ostatnio.", special:"Konieczne ustalenie nazwy poprzedniego preparatu, czasu, objawów, leczenia i dokumentacji zdarzenia."}),
    expectedOutcome: "consult",
    explanation: "Opis może wskazywać na ciężką reakcję nadwrażliwości. Nie podawaj kolejnej dawki bez wyjaśnienia związku z konkretnym preparatem, oceny dokumentacji i konsultacji odpowiedniego specjalisty.",
    learningPoints: ["Duszność i obrzęk twarzy po szczepieniu to objawy alarmowe.", "Ustal nazwę preparatu, czas wystąpienia, przebieg, leczenie i rozpoznanie.", "Nie każda reakcja po szczepieniu oznacza alergię na wszystkie szczepionki."]
  },
  {
    id: "patient-005", name: "Ewa Mazur", age: 29, requestedVaccine: "Szczepienie przeciw grypie",
    questionnaireId: "influenza-rsv-covid", questionnaireTitle: "Kwestionariusz grypa / RSV / COVID-19",
    publicIntroduction: "Mam alergię na pyłki traw i katar sienny. Czy to przeszkadza w szczepieniu?",
    medicalHistory: { diseases: [], medications: ["Lek przeciwhistaminowy doraźnie"], allergies: ["Pyłki traw"], previousReactions: [], currentSymptoms: ["Okresowy katar sienny bez objawów ostrej infekcji"] },
    interviewQuestions: makeQuestions({health:"Poza katarem siennym czuję się dobrze.", fever:"Nie, temperatura 36,7°C.", allergy:"Alergia na pyłki traw. Nie znam alergii na leki ani składniki szczepionek.", severe:"Nie, nie miałam anafilaksji ani obrzęku dróg oddechowych.", chronic:"Nie choruję przewlekle.", bleeding:"Nie mam zaburzeń krzepnięcia i nie przyjmuję leków przeciwkrzepliwych.", previous:"Szczepiłam się przeciw grypie w poprzednich latach bez ciężkich reakcji.", recent:"Nie otrzymałam ostatnio innych szczepień.", special:"Alergia wziewna na pyłki; brak objawów ostrej choroby."}),
    expectedOutcome: "need_more_information",
    explanation: "Alergia na pyłki traw sama w sobie nie jest automatycznym przeciwwskazaniem do szczepienia. Należy sprawdzić skład wybranego preparatu i charakter wcześniejszych reakcji.",
    learningPoints: ["Rozróżniaj alergię na pyłki od nadwrażliwości na składnik konkretnej szczepionki.", "Ustal, czy wystąpiła anafilaksja lub reakcja na wcześniejszą dawkę.", "Nie podejmuj decyzji bez identyfikacji preparatu i sprawdzenia ChPL."]
  },
  {
    id: "patient-006", name: "Tomasz Lis", age: 73, requestedVaccine: "Szczepienie przeciw COVID-19",
    questionnaireId: "general", questionnaireTitle: "Kwestionariusz ogólny",
    publicIntroduction: "Mam 73 lata i chciałbym przyjąć aktualną dawkę szczepienia przeciw COVID-19.",
    medicalHistory: { diseases: [], medications: [], allergies: [], previousReactions: [], currentSymptoms: [] },
    interviewQuestions: makeQuestions({health:"Czuję się dobrze.", fever:"Nie, temperatura 36,5°C.", allergy:"Nie znam alergii.", severe:"Nie wystąpiła ciężka reakcja po poprzednich dawkach.", chronic:"Nie zgłaszam istotnych chorób przewlekłych.", bleeding:"Nie mam zaburzeń krzepnięcia ani nie przyjmuję leków przeciwkrzepliwych.", previous:"Przyjąłem cztery dawki szczepienia przeciw COVID-19, bez ciężkich reakcji.", recent:"Nie szczepiłem się w ostatnim czasie.", special:"Wiek 73 lata. Trzeba sprawdzić aktualne zalecenia sezonowe, odstępy, preparat i dostępność."}),
    expectedOutcome: "need_more_information",
    explanation: "Wiek może zwiększać korzyść z profilaktyki, ale nie przesądza o kwalifikacji do konkretnej dawki. Zweryfikuj aktualny program, odstęp od poprzedniej dawki, wskazania i ChPL.",
    learningPoints: ["Zalecenia dotyczące dawek i grup priorytetowych mogą zmieniać się sezonowo.", "Sprawdź datę i rodzaj ostatniej dawki.", "Nie zakładaj dostępności ani refundacji bez aktualnej weryfikacji."]
  },
  {
    id: "patient-007", name: "Jan Sadowski", age: 58, requestedVaccine: "Szczepienie przeciw grypie",
    questionnaireId: "influenza-rsv-covid", questionnaireTitle: "Kwestionariusz grypa / RSV / COVID-19",
    publicIntroduction: "Dwa tygodnie temu szczepiłem się przeciw COVID-19. Czy mogę teraz zaszczepić się przeciw grypie?",
    medicalHistory: { diseases: [], medications: [], allergies: [], previousReactions: [], currentSymptoms: [] },
    interviewQuestions: makeQuestions({health:"Czuję się dobrze.", fever:"Nie, temperatura 36,6°C.", allergy:"Nie znam alergii.", severe:"Nie.", chronic:"Nie choruję przewlekle.", bleeding:"Nie mam zaburzeń krzepnięcia i nie przyjmuję leków przeciwkrzepliwych.", previous:"Szczepienie przeciw COVID-19 dwa tygodnie temu; bez istotnych działań niepożądanych.", recent:"Tak, szczepienie przeciw COVID-19 14 dni temu.", special:"Należy sprawdzić aktualne zalecenia dotyczące koadministracji i konkretne preparaty."}),
    expectedOutcome: "need_more_information",
    explanation: "Samo szczepienie przeciw COVID-19 dwa tygodnie wcześniej nie oznacza automatycznie konieczności odroczenia szczepienia przeciw grypie. Zweryfikuj aktualne zalecenia i preparaty.",
    learningPoints: ["Nie zakładaj obowiązkowego odstępu między każdą parą szczepionek.", "Sprawdź aktualne zalecenia dotyczące jednoczesnego lub sekwencyjnego podania.", "Uwzględnij reakcje po poprzedniej dawce i stan pacjenta."]
  },
  {
    id: "patient-008", name: "Ola Bielecka", age: 31, requestedVaccine: "Szczepienie przeciw COVID-19",
    questionnaireId: "general", questionnaireTitle: "Kwestionariusz ogólny",
    publicIntroduction: "Chciałabym się dziś zaszczepić, ale od wczoraj mam kaszel i wysoką gorączkę.",
    medicalHistory: { diseases: [], medications: [], allergies: [], previousReactions: [], currentSymptoms: ["Kaszel i gorączka 39,0°C od wczoraj"] },
    interviewQuestions: makeQuestions({health:"Mam kaszel, dreszcze i czuję się wyraźnie gorzej.", fever:"Tak, temperatura 39,0°C.", allergy:"Nie znam alergii.", severe:"Nie.", chronic:"Nie choruję przewlekle.", bleeding:"Nie mam zaburzeń krzepnięcia i nie przyjmuję leków przeciwkrzepliwych.", previous:"Dwie wcześniejsze dawki bez ciężkich reakcji.", recent:"Nie szczepiłam się ostatnio.", special:"Wysoka gorączka i objawy ostrej choroby."}),
    expectedOutcome: "defer",
    explanation: "Wysoka gorączka i objawy ostrej choroby przemawiają za odroczeniem szczepienia do poprawy stanu oraz oceną, czy pacjentka wymaga konsultacji.",
    learningPoints: ["Oceń ciężkość aktualnej choroby, a nie samą obecność dowolnego objawu.", "Wysoka gorączka jest powodem, by nie przeprowadzać dziś szczepienia.", "Po ustąpieniu ostrej choroby wykonaj nową kwalifikację."]
  },
  {
    id: "patient-009", name: "Stefan Pawlak", age: 68, requestedVaccine: "Szczepienie przeciw grypie",
    questionnaireId: "influenza-rsv-covid", questionnaireTitle: "Kwestionariusz grypa / RSV / COVID-19",
    publicIntroduction: "Mam 68 lat. Chciałbym zaszczepić się przeciw grypie i zapytać o dostępny preparat.",
    medicalHistory: { diseases: [], medications: [], allergies: [], previousReactions: [], currentSymptoms: [] },
    interviewQuestions: makeQuestions({health:"Czuję się dobrze.", fever:"Nie, temperatura 36,4°C.", allergy:"Nie znam alergii.", severe:"Nie.", chronic:"Nie zgłaszam chorób przewlekłych.", bleeding:"Nie mam zaburzeń krzepnięcia i nie przyjmuję leków przeciwkrzepliwych.", previous:"Szczepię się co roku, bez ciężkich reakcji.", recent:"Nie szczepiłem się ostatnio.", special:"Wiek 68 lat. Wybór preparatu, wskazania i finansowanie wymagają aktualnego sprawdzenia."}),
    expectedOutcome: "need_more_information",
    explanation: "Można kontynuować ocenę, ale wiek nie wystarcza do automatycznego wyboru preparatu ani określenia odpłatności. Sprawdź aktualne wskazania, ChPL i zasady refundacji.",
    learningPoints: ["Nie zakładaj refundacji na podstawie samego wieku.", "Porównaj dostępne preparaty z aktualnymi zaleceniami dla grupy wieku.", "Sprawdź wskazania i przeciwwskazania konkretnej szczepionki."]
  },
  {
    id: "patient-010", name: "Krystyna Duda", age: 71, requestedVaccine: "Szczepienie przeciw pneumokokom",
    questionnaireId: "general", questionnaireTitle: "Kwestionariusz ogólny",
    publicIntroduction: "Mam przewlekłą chorobę płuc. Lekarz wspominał, że warto zaszczepić się przeciw pneumokokom.",
    medicalHistory: { diseases: ["Przewlekła choroba płuc"], medications: ["Leczenie przewlekłe — do ustalenia"], allergies: [], previousReactions: [], currentSymptoms: [] },
    interviewQuestions: makeQuestions({health:"Mam rozpoznaną przewlekłą chorobę płuc, obecnie bez zaostrzenia.", fever:"Nie, temperatura 36,6°C.", allergy:"Nie znam alergii.", severe:"Nie.", chronic:"Tak, przewlekła choroba płuc. Lekarz zalecił rozważenie szczepienia.", bleeding:"Nie mam zaburzeń krzepnięcia ani nie przyjmuję leków przeciwkrzepliwych.", previous:"Nie szczepiłam się dotąd przeciw pneumokokom.", recent:"Nie otrzymałam ostatnio innych szczepień.", special:"Trzeba ustalić rozpoznanie, wcześniejsze dawki szczepionek pneumokokowych i aktualny schemat."}),
    expectedOutcome: "need_more_information",
    explanation: "Stabilna przewlekła choroba płuc nie jest sama w sobie przeciwwskazaniem. Należy ustalić wcześniejsze szczepienia, wskazania, schemat i uprawnienia do realizacji świadczenia.",
    learningPoints: ["Choroba przewlekła może zwiększać wskazania do szczepienia, a nie wykluczać je.", "Ustal historię szczepień i konkretny preparat.", "Konsultacja jest potrzebna, jeśli dane kliniczne lub schemat pozostają niejasne."]
  },
  {
    id: "patient-011", name: "Magda Bąk", age: 39, requestedVaccine: "Szczepienie przeciw COVID-19",
    questionnaireId: "general", questionnaireTitle: "Kwestionariusz ogólny",
    publicIntroduction: "Chciałabym przyjąć szczepienie przeciw COVID-19 przed sezonem infekcyjnym.",
    medicalHistory: { diseases: [], medications: [], allergies: [], previousReactions: [], currentSymptoms: [] },
    interviewQuestions: makeQuestions({health:"Czuję się dobrze.", fever:"Nie, temperatura 36,7°C.", allergy:"Nie znam alergii.", severe:"Nie.", chronic:"Nie zgłaszam chorób przewlekłych.", bleeding:"Nie mam zaburzeń krzepnięcia i nie przyjmuję leków przeciwkrzepliwych.", previous:"Przyjmowałam szczepienia przeciw COVID-19 w poprzednich sezonach.", recent:"Nie szczepiłam się ostatnio.", special:"Trzeba sprawdzić aktualne kryteria sezonowe, odstęp od ostatniej dawki i dostępność."}),
    expectedOutcome: "need_more_information",
    explanation: "Sam wiek i wcześniejsze szczepienia nie przesądzają o aktualnej kwalifikacji. Zweryfikuj obowiązujące kryteria, odstępy i dostępność preparatu.",
    learningPoints: ["Kryteria programu szczepień mogą zmieniać się w czasie.", "Ustal datę i rodzaj ostatniej dawki.", "Nie utożsamiaj gotowości pacjenta z potwierdzonym wskazaniem."]
  },
  {
    id: "patient-012", name: "Roman Kruk", age: 61, requestedVaccine: "Szczepienie przeciw grypie",
    questionnaireId: "general", questionnaireTitle: "Kwestionariusz ogólny",
    publicIntroduction: "Jestem po przeszczepieniu nerki i przyjmuję leki immunosupresyjne. Czy mogę zaszczepić się przeciw grypie?",
    medicalHistory: { diseases: ["Stan po przeszczepieniu nerki"], medications: ["Leki immunosupresyjne"], allergies: [], previousReactions: [], currentSymptoms: [] },
    interviewQuestions: makeQuestions({health:"Czuję się dobrze, jestem pod opieką poradni transplantacyjnej.", fever:"Nie, temperatura 36,6°C.", allergy:"Nie znam alergii.", severe:"Nie.", chronic:"Tak. Jestem po przeszczepieniu nerki i stale przyjmuję leki immunosupresyjne.", bleeding:"Nie zgłaszam zaburzeń krzepnięcia.", previous:"Szczepiłem się przeciw grypie w poprzednim roku.", recent:"Nie szczepiłem się ostatnio.", special:"Wymaga ustalenia rodzaju preparatu, czasu od transplantacji, schematu immunosupresji i zaleceń zespołu prowadzącego."}),
    expectedOutcome: "consult",
    explanation: "Immunosupresja po przeszczepieniu wymaga indywidualnego planu. Nie oznacza automatycznie zakazu szczepień; znaczenie ma rodzaj szczepionki, czas od transplantacji i leczenie.",
    learningPoints: ["Niektóre szczepionki żywe mogą być przeciwwskazane przy istotnej immunosupresji.", "Szczepionki nieżywe mogą być zalecane, choć odpowiedź immunologiczna może być słabsza.", "Ustal plan z zespołem transplantacyjnym i sprawdź ChPL."]
  },
  {
    id: "patient-013", name: "Paweł Wilk", age: 45, requestedVaccine: "Szczepienie przeciw grypie",
    questionnaireId: "influenza-rsv-covid", questionnaireTitle: "Kwestionariusz grypa / RSV / COVID-19",
    publicIntroduction: "Mam silną alergię na białko jaja kurzego. Słyszałem, że nie mogę się szczepić przeciw grypie.",
    medicalHistory: { diseases: [], medications: [], allergies: ["Białko jaja kurzego — charakter i ciężkość reakcji do ustalenia"], previousReactions: [], currentSymptoms: [] },
    interviewQuestions: makeQuestions({health:"Czuję się dobrze.", fever:"Nie, temperatura 36,5°C.", allergy:"Mam silną alergię pokarmową na białko jaja kurzego. Musimy ustalić, jakie objawy występowały.", severe:"Nie zgłaszam anafilaksji po szczepionce. Reakcje po spożyciu jaja wymagają doprecyzowania.", chronic:"Nie choruję przewlekle.", bleeding:"Nie mam zaburzeń krzepnięcia i nie przyjmuję leków przeciwkrzepliwych.", previous:"Szczepiłem się przeciw grypie w poprzednich latach bez ciężkiej reakcji.", recent:"Nie szczepiłem się ostatnio.", special:"Sprawdź skład konkretnego preparatu i aktualne zalecenia dotyczące alergii na białko jaja."}),
    expectedOutcome: "need_more_information",
    explanation: "Alergia na białko jaja nie jest uniwersalnym automatycznym przeciwwskazaniem do każdej szczepionki przeciw grypie. Decyzję podejmij po sprawdzeniu konkretnego produktu, ChPL i aktualnych zaleceń.",
    learningPoints: ["Nie stosuj ogólnego zakazu bez sprawdzenia konkretnego preparatu.", "Ustal charakter i ciężkość reakcji alergicznej.", "Uwzględnij wcześniejszą tolerancję szczepionek i możliwość nadzoru."]
  },
  {
    id: "patient-014", name: "Wanda Sowa", age: 72, requestedVaccine: "Szczepienie przeciw grypie",
    questionnaireId: "influenza-rsv-covid", questionnaireTitle: "Kwestionariusz grypa / RSV / COVID-19",
    publicIntroduction: "Mam 72 lata i co roku szczepię się przeciw grypie. Jaki preparat będzie odpowiedni?",
    medicalHistory: { diseases: [], medications: [], allergies: [], previousReactions: [], currentSymptoms: [] },
    interviewQuestions: makeQuestions({health:"Czuję się dobrze.", fever:"Nie, temperatura 36,6°C.", allergy:"Nie znam alergii.", severe:"Nie.", chronic:"Nie zgłaszam chorób przewlekłych.", bleeding:"Nie mam zaburzeń krzepnięcia i nie przyjmuję leków przeciwkrzepliwych.", previous:"Szczepię się co roku, bez ciężkich reakcji.", recent:"Nie szczepiłam się ostatnio.", special:"Wiek 72 lata. Należy zweryfikować aktualne zalecenia dla seniorów i dostępne preparaty."}),
    expectedOutcome: "need_more_information",
    explanation: "U osób starszych mogą istnieć preferencje dotyczące określonych preparatów, ale wybór zależy od aktualnych zaleceń, dostępności, wskazań i ChPL.",
    learningPoints: ["Nie zakładaj, że każdy preparat jest równoważny dla każdej grupy wieku.", "Sprawdź aktualne zalecenia dla seniorów.", "Zweryfikuj dostępność, odpłatność i ChPL konkretnego produktu."]
  },
  {
    id: "patient-015", name: "Adam Kot", age: 37, requestedVaccine: "Szczepienie przeciw grypie",
    questionnaireId: "influenza-rsv-covid", questionnaireTitle: "Kwestionariusz grypa / RSV / COVID-19",
    publicIntroduction: "Miesiąc temu chorowałem na grypę. Czy szczepienie w tym sezonie ma jeszcze sens?",
    medicalHistory: { diseases: [], medications: [], allergies: [], previousReactions: [], currentSymptoms: ["Grypa przebyta miesiąc temu; obecnie bez objawów"] },
    interviewQuestions: makeQuestions({health:"Obecnie czuję się dobrze, objawy grypy ustąpiły miesiąc temu.", fever:"Nie, temperatura 36,6°C.", allergy:"Nie znam alergii.", severe:"Nie.", chronic:"Nie choruję przewlekle.", bleeding:"Nie mam zaburzeń krzepnięcia i nie przyjmuję leków przeciwkrzepliwych.", previous:"Dotychczas się nie szczepiłem przeciw grypie.", recent:"Nie otrzymałem ostatnio innych szczepień.", special:"Przebyta grypa w tym sezonie; należy sprawdzić aktualne zalecenia i stan pacjenta."}),
    expectedOutcome: "need_more_information",
    explanation: "Przebycie grypy nie musi automatycznie wykluczać szczepienia w tym samym sezonie, ponieważ możliwe jest zakażenie innym szczepem. Sprawdź aktualne zalecenia i indywidualne wskazania.",
    learningPoints: ["Przebyta infekcja nie daje pewnej ochrony przed wszystkimi szczepami.", "Nie szczep w trakcie ostrej choroby z gorączką.", "Po ustąpieniu objawów oceń pacjenta i konkretny preparat."]
  },
  {
    id: "patient-016", name: "Bartosz Lis", age: 44, requestedVaccine: "Szczepienie przeciw grypie",
    questionnaireId: "influenza-rsv-covid", questionnaireTitle: "Kwestionariusz grypa / RSV / COVID-19",
    publicIntroduction: "Byłem kwalifikowany trzy dni temu, ale szczepienie nie doszło do skutku. Czy mogę przyjąć je dzisiaj na podstawie tamtego badania?",
    medicalHistory: { diseases: [], medications: [], allergies: [], previousReactions: [], currentSymptoms: [] },
    interviewQuestions: makeQuestions({health:"Czuję się dobrze.", fever:"Nie, temperatura 36,6°C.", allergy:"Nie znam alergii.", severe:"Nie.", chronic:"Nie choruję przewlekle.", bleeding:"Nie mam zaburzeń krzepnięcia i nie przyjmuję leków przeciwkrzepliwych.", previous:"Szczepiłem się dwa lata temu.", recent:"Nie otrzymałem ostatnio szczepienia.", special:"Poprzednia kwalifikacja odbyła się trzy dni temu. Trzeba przeprowadzić aktualną kwalifikację przed dzisiejszym szczepieniem."}),
    expectedOutcome: "defer",
    explanation: "Nie opieraj dzisiejszego świadczenia na kwalifikacji sprzed trzech dni. Przeprowadź nowe badanie i sprawdź aktualne wymagania formalne.",
    learningPoints: ["Kwalifikacja dotyczy konkretnej wizyty i aktualnego stanu pacjenta.", "Wcześniejszy wywiad nie zastępuje ponownej oceny.", "Zweryfikuj aktualny okres ważności badania w obowiązujących przepisach."]
  }
];

// Dodatkowe przypadki pokrywające pozostałe pozycje oficjalnego wykazu szczepień
// wykonywanych w aptekach i mogących być finansowanych ze środków publicznych.
// Każdy przypadek wymaga weryfikacji konkretnego preparatu, ChPL i aktualnych zasad.
type ExpandedCaseInput = {
  id: string; name: string; age: number; vaccine: string;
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
    expectedOutcome: "need_more_information",
    explanation: "Nie podejmuj decyzji wyłącznie na podstawie krótkiego wywiadu. Ustal wskazanie, historię szczepień i odporności, konkretny preparat, schemat, przeciwwskazania oraz aktualne uprawnienia i zasady finansowania. Sprawdź aktualną ChPL.",
    learningPoints: input.learningPoints,
  };
}
