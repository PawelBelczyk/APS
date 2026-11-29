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

function makeExpandedCase(input: ExpandedCaseInput): PatientCase {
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

const expandedPatients: PatientCase[] = [
  makeExpandedCase({
    id: "patient-017", name: "Michał Krawczyk", age: 36,
    vaccine: "Szczepienie przeciw kleszczowemu zapaleniu mózgu (KZM)",
    questionnaireId: "general", questionnaireTitle: "Kwestionariusz ogólny",
    intro: "Pracuję w lesie i chciałbym rozpocząć szczepienie przeciw KZM. Nie pamiętam, czy kiedyś dostałem dawkę.",
    health: "Czuję się dobrze, nie mam obecnie objawów infekcji.",
    fever: "Nie, temperatura 36,6°C.",
    allergy: "Nie znam alergii na leki ani szczepionki.",
    severe: "Nie przypominam sobie anafilaksji ani ciężkiej reakcji poszczepiennej.",
    chronic: "Nie leczę się przewlekle.",
    bleeding: "Nie mam zaburzeń krzepnięcia ani nie przyjmuję leków przeciwkrzepliwych.",
    previous: "Nie pamiętam, czy otrzymałem kiedyś szczepienie przeciw KZM.",
    recent: "Nie szczepiłem się w ostatnim miesiącu.",
    special: "Narażenie zawodowe na kleszcze. Trzeba ustalić historię dawek, ewentualną dokumentację i dobrać schemat do konkretnego preparatu.",
    learningPoints: ["Schemat podstawowy i przypominający zależy od preparatu oraz udokumentowanej historii dawek.", "Nie rozpoczynaj schematu od początku bez sprawdzenia, czy wcześniejsze dawki można potwierdzić.", "Szczepienie nie zastępuje ochrony przed ukąszeniami kleszczy."]
  }),
  makeExpandedCase({
    id: "patient-018", name: "Andrzej Wójcik", age: 59,
    vaccine: "Szczepienie przeciw błonicy i tężcowi (Td/T)",
    questionnaireId: "general", questionnaireTitle: "Kwestionariusz ogólny",
    intro: "Ostatnią dawkę przypominającą przeciw tężcowi przyjąłem chyba kilkanaście lat temu. Czy mogę ją uzupełnić?",
    health: "Czuję się dobrze.",
    fever: "Nie, temperatura 36,5°C.",
    allergy: "Nie znam alergii na składniki szczepionek.",
    severe: "Nie wystąpiła u mnie anafilaksja po szczepieniu.",
    chronic: "Mam dobrze kontrolowane nadciśnienie i przyjmuję leki hipotensyjne.",
    bleeding: "Nie mam zaburzeń krzepnięcia i nie przyjmuję leków przeciwkrzepliwych.",
    previous: "Pamiętam szczepienie przeciw tężcowi po skaleczeniu wiele lat temu, ale nie znam daty.",
    recent: "Nie szczepiłem się w ostatnich tygodniach.",
    special: "Brak wiarygodnej daty ostatniego szczepienia. Ustal dokumentację, rodzaj poprzedniego preparatu i ewentualne wskazania po zranieniu.",
    diseases: ["Nadciśnienie tętnicze"],
    medications: ["Leki hipotensyjne"],
    learningPoints: ["Ustal historię szczepień i rodzaj poprzedniego preparatu.", "Profilaktyka poekspozycyjna po zranieniu może wymagać odrębnego algorytmu.", "Nie utożsamiaj rutynowej dawki przypominającej z postępowaniem po zranieniu."]
  }),
  makeExpandedCase({
    id: "patient-019", name: "Karolina Baran", age: 32,
    vaccine: "Szczepienie przeciw błonicy, tężcowi i krztuścowi (Tdap)",
    questionnaireId: "general", questionnaireTitle: "Kwestionariusz ogólny",
    intro: "Chciałabym przyjąć dawkę przypominającą przeciw krztuścowi. W domu mam kontakt z noworodkiem.",
    health: "Czuję się dobrze.",
    fever: "Nie, temperatura 36,7°C.",
    allergy: "Nie znam alergii na składniki szczepionek.",
    severe: "Nie wystąpiła ciężka reakcja alergiczna po szczepieniu.",
    chronic: "Nie choruję przewlekle.",
    bleeding: "Nie mam zaburzeń krzepnięcia ani nie przyjmuję leków przeciwkrzepliwych.",
    previous: "Nie pamiętam daty ostatniej dawki przeciw krztuścowi.",
    recent: "Nie otrzymałam innych szczepień w ostatnich tygodniach.",
    special: "Kontakt z noworodkiem. Ustal datę ostatniej dawki, wcześniejsze reakcje i aktualne zalecenia dotyczące szczepienia przypominającego.",
    learningPoints: ["Ustal datę i rodzaj ostatniej dawki Tdap.", "Znaczenie ma aktualny stan pacjentki i zalecenia dotyczące ochrony osób z otoczenia noworodka.", "Nie zakładaj schematu bez identyfikacji preparatu."]
  }),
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
  }),
  makeExpandedCase({
    id: "patient-021", name: "Elżbieta Król", age: 66,
    vaccine: "Szczepienie przeciw półpaścowi",
    questionnaireId: "shingles", questionnaireTitle: "Kwestionariusz wywiadu — półpasiec",
    intro: "Mam 66 lat i chciałabym zaszczepić się przeciw półpaścowi. Kilka lat temu chorowałam na półpasiec.",
    health: "Obecnie czuję się dobrze, nie mam wysypki ani bólu.",
    fever: "Nie, temperatura 36,5°C.",
    allergy: "Nie znam alergii na składniki szczepionek.",
    severe: "Nie wystąpiła ciężka reakcja alergiczna po szczepieniu.",
    chronic: "Mam cukrzycę typu 2, leczoną doustnie. Nie przyjmuję leków immunosupresyjnych.",
    bleeding: "Nie mam zaburzeń krzepnięcia.",
    previous: "Nie byłam szczepiona przeciw półpaścowi. Przebyłam półpasiec kilka lat temu.",
    recent: "Nie otrzymałam innych szczepień w ostatnim miesiącu.",
    special: "Przebyta choroba półpaśca. Ustal datę epizodu, ewentualne powikłania, aktualny stan i schemat konkretnego preparatu.",
    diseases: ["Cukrzyca typu 2"],
    medications: ["Doustne leki przeciwcukrzycowe"],
    learningPoints: ["Przebycie półpaśca nie oznacza automatycznie braku wskazań do szczepienia.", "Ustal czas od epizodu i aktualny stan kliniczny.", "Sprawdź schemat dawek i warunki refundacji dla konkretnego preparatu."]
  }),
  makeExpandedCase({
    id: "patient-022", name: "Natalia Zając", age: 30,
    vaccine: "Szczepienie przeciw odrze, śwince i różyczce (MMR)",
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
  }),
  makeExpandedCase({
    id: "patient-023", name: "Piotr Dąbrowski", age: 41,
    vaccine: "Szczepienie przeciw poliomyelitis (polio)",
    questionnaireId: "general", questionnaireTitle: "Kwestionariusz ogólny",
    intro: "Wyjeżdżam do kraju, w którym zalecane jest szczepienie przeciw polio. Nie mam przy sobie książeczki szczepień.",
    health: "Czuję się dobrze.",
    fever: "Nie, temperatura 36,7°C.",
    allergy: "Nie znam alergii na składniki szczepionek.",
    severe: "Nie wystąpiła ciężka reakcja po szczepieniu.",
    chronic: "Nie choruję przewlekle.",
    bleeding: "Nie mam zaburzeń krzepnięcia.",
    previous: "Prawdopodobnie otrzymałem szczepienia w dzieciństwie, ale nie mam dokumentacji.",
    recent: "Nie szczepiłem się ostatnio.",
    special: "Podróż zagraniczna. Ustal kraj, termin wyjazdu, wymagania wjazdowe, historię szczepień i rodzaj szczepionki IPV.",
    learningPoints: ["Rozróżnij zalecenie medyczne od formalnego wymogu wjazdowego.", "Ustal historię dawek i termin wyjazdu.", "Zweryfikuj, czy potrzebna jest dawka przypominająca i odpowiedni dokument."]
  }),
  makeExpandedCase({
    id: "patient-024", name: "Monika Szymańska", age: 38,
    vaccine: "Szczepienie przeciw WZW A i/lub WZW B",
    questionnaireId: "general", questionnaireTitle: "Kwestionariusz ogólny",
    intro: "Za trzy miesiące wyjeżdżam do Azji. Chciałabym zaszczepić się przeciw WZW A i B.",
    health: "Czuję się dobrze.",
    fever: "Nie, temperatura 36,5°C.",
    allergy: "Nie znam alergii na składniki szczepionek.",
    severe: "Nie wystąpiła anafilaksja po szczepieniu.",
    chronic: "Nie choruję przewlekle.",
    bleeding: "Nie mam zaburzeń krzepnięcia.",
    previous: "Nie pamiętam, czy byłam szczepiona przeciw WZW B. Nie mam dokumentacji.",
    recent: "Nie otrzymałam ostatnio innych szczepień.",
    special: "Wyjazd za trzy miesiące i niepewna historia WZW B. Ustal kierunek podróży, ryzyko, wcześniejsze dawki, potrzebę szczepionki skojarzonej i czas do wyjazdu.",
    learningPoints: ["WZW A i WZW B mogą być podawane jako szczepionki monowalentne lub skojarzone.", "Schemat i odstępy zależą od preparatu.", "Nie zakładaj pełnej ochrony przed wyjazdem bez oceny czasu i liczby dawek."]
  }),
  makeExpandedCase({
    id: "patient-025", name: "Robert Michalski", age: 69,
    vaccine: "Szczepienie przeciw RSV",
    questionnaireId: "influenza-rsv-covid", questionnaireTitle: "Kwestionariusz wywiadu — grypa / RSV / COVID-19",
    intro: "Mam 69 lat i przewlekłą chorobę płuc. Słyszałem o szczepieniu przeciw RSV.",
    health: "Obecnie czuję się stabilnie, bez infekcji.",
    fever: "Nie, temperatura 36,6°C.",
    allergy: "Nie znam alergii na składniki szczepionek.",
    severe: "Nie wystąpiła ciężka reakcja po szczepieniu.",
    chronic: "Tak, przewlekła obturacyjna choroba płuc. Przyjmuję wziewne leki podtrzymujące.",
    bleeding: "Nie mam zaburzeń krzepnięcia.",
    previous: "Nie byłem szczepiony przeciw RSV.",
    recent: "Szczepienie przeciw grypie przyjąłem w poprzednim sezonie.",
    special: "POChP i wiek 69 lat. Ustal nasilenie choroby, wcześniejsze szczepienie RSV, konkretny preparat i aktualne wskazania wiekowe/kliniczne.",
    diseases: ["Przewlekła obturacyjna choroba płuc"],
    medications: ["Wziewne leki podtrzymujące"],
    learningPoints: ["Wskazania do szczepienia RSV zależą od wieku, ryzyka i aktualnych zaleceń.", "Ustal, czy pacjent nie otrzymał już dawki RSV.", "Sprawdź ChPL i zalecenia dla konkretnego preparatu."]
  }),
  makeExpandedCase({
    id: "patient-026", name: "Agnieszka Leśna", age: 29,
    vaccine: "Szczepienie przeciw ospie wietrznej",
    questionnaireId: "live-attenuated", questionnaireTitle: "Kwestionariusz dla szczepionek żywych atenuowanych",
    intro: "Nie pamiętam, czy chorowałam na ospę wietrzną. W pracy mam kontakt z małymi dziećmi.",
    health: "Czuję się dobrze.",
    fever: "Nie, temperatura 36,5°C.",
    allergy: "Nie znam alergii na składniki szczepionek.",
    severe: "Nie wystąpiła ciężka reakcja alergiczna po szczepieniu.",
    chronic: "Nie choruję przewlekle i nie przyjmuję leków immunosupresyjnych.",
    bleeding: "Nie mam zaburzeń krzepnięcia.",
    previous: "Nie pamiętam przebycia ospy ani szczepienia przeciw ospie.",
    recent: "Nie otrzymałam ostatnio szczepionki żywej.",
    special: "Nieznany status odporności i możliwość ciąży. Ustal historię choroby/szczepień, status ciąży i ewentualne wskazania do weryfikacji odporności.",
    learningPoints: ["Szczepionka przeciw ospie wietrznej jest żywa atenuowana.", "Przed podaniem trzeba wykluczyć przeciwwskazania właściwe dla szczepionek żywych.", "Schemat obejmuje więcej niż jedną dawkę w odstępie zależnym od ChPL."]
  }),
  makeExpandedCase({
    id: "patient-027", name: "Łukasz Kania", age: 34,
    vaccine: "Szczepienie przeciw durowi brzusznemu",
    questionnaireId: "general", questionnaireTitle: "Kwestionariusz ogólny",
    intro: "Za miesiąc wyjeżdżam do regionu, w którym zaleca się szczepienie przeciw durowi brzusznemu.",
    health: "Czuję się dobrze.",
    fever: "Nie, temperatura 36,6°C.",
    allergy: "Nie znam alergii na składniki szczepionek.",
    severe: "Nie wystąpiła anafilaksja po szczepieniu.",
    chronic: "Nie choruję przewlekle.",
    bleeding: "Nie mam zaburzeń krzepnięcia.",
    previous: "Nie byłem szczepiony przeciw durowi brzusznemu.",
    recent: "Nie szczepiłem się w ostatnim miesiącu.",
    special: "Podróż za miesiąc. Ustal dokładny kierunek, termin, rodzaj szczepionki dostępnej w Polsce i czas potrzebny na uzyskanie ochrony.",
    learningPoints: ["Zalecenie zależy od kierunku, charakteru podróży i ryzyka ekspozycji.", "Dostępne preparaty mogą różnić się drogą podania i schematem.", "Sprawdź termin wyjazdu względem schematu i ChPL."]
  }),
  makeExpandedCase({
    id: "patient-028", name: "Marta Głowacka", age: 45,
    vaccine: "Szczepienie skojarzone przeciw błonicy, tężcowi, krztuścowi i polio (Tdap-IPV)",
    questionnaireId: "general", questionnaireTitle: "Kwestionariusz ogólny",
    intro: "Potrzebuję dawki przypominającej przeciw błonicy, tężcowi, krztuścowi i polio przed wyjazdem.",
    health: "Czuję się dobrze.",
    fever: "Nie, temperatura 36,7°C.",
    allergy: "Nie znam alergii na składniki szczepionek.",
    severe: "Nie wystąpiła ciężka reakcja po szczepieniu.",
    chronic: "Nie choruję przewlekle.",
    bleeding: "Nie mam zaburzeń krzepnięcia.",
    previous: "Nie pamiętam, kiedy ostatnio otrzymałam szczepionkę z komponentą polio.",
    recent: "Nie otrzymałam szczepienia w ostatnim miesiącu.",
    special: "Ustal historię szczepień przeciw wszystkim komponentom, wskazanie podróżne i czy preparat skojarzony jest właściwy dla pacjentki.",
    learningPoints: ["Preparat skojarzony obejmuje kilka antygenów, ale nie zastępuje weryfikacji historii każdej składowej.", "Sprawdź właściwe odstępy i schemat przypominający.", "Dobór produktu zależy od wskazania i aktualnej dostępności."]
  }),
  makeExpandedCase({
    id: "patient-029", name: "Kamil Borkowski", age: 22,
    vaccine: "Szczepienie przeciw meningokokom typu B",
    questionnaireId: "general", questionnaireTitle: "Kwestionariusz ogólny",
    intro: "Zaczynam studia i będę mieszkał w akademiku. Chciałbym zaszczepić się przeciw meningokokom B.",
    health: "Czuję się dobrze.",
    fever: "Nie, temperatura 36,6°C.",
    allergy: "Nie znam alergii na składniki szczepionek.",
    severe: "Nie wystąpiła ciężka reakcja alergiczna po szczepieniu.",
    chronic: "Nie choruję przewlekle.",
    bleeding: "Nie mam zaburzeń krzepnięcia.",
    previous: "Nie byłem szczepiony przeciw meningokokom.",
    recent: "Nie otrzymałem ostatnio innych szczepień.",
    special: "Ustal ryzyko, historię dawek przeciw meningokokom, wybrany preparat i schemat dla wieku pacjenta.",
    learningPoints: ["Szczepionki MenB i MenACWY chronią przed różnymi grupami meningokoków.", "Schemat MenB zależy od produktu i wieku.", "Szczepienie nie chroni przed wszystkimi serogrupami meningokoków."]
  }),
  makeExpandedCase({
    id: "patient-030", name: "Weronika Czarnecka", age: 24,
    vaccine: "Szczepienie przeciw meningokokom typu ACWY",
    questionnaireId: "general", questionnaireTitle: "Kwestionariusz ogólny",
    intro: "Wyjeżdżam na wymianę studencką i uczelnia zaleca mi szczepienie przeciw meningokokom ACWY.",
    health: "Czuję się dobrze.",
    fever: "Nie, temperatura 36,5°C.",
    allergy: "Nie znam alergii na składniki szczepionek.",
    severe: "Nie wystąpiła anafilaksja po szczepieniu.",
    chronic: "Nie choruję przewlekle.",
    bleeding: "Nie mam zaburzeń krzepnięcia.",
    previous: "Nie pamiętam, czy otrzymałam szczepienie przeciw meningokokom.",
    recent: "Nie otrzymałam ostatnio innych szczepień.",
    special: "Wymagania uczelni i wyjazdu. Ustal kraj, termin, dokumenty, historię szczepień oraz czy wymagane jest MenACWY, MenB czy oba preparaty.",
    learningPoints: ["MenACWY i MenB nie są zamienne.", "Wymogi uczelni lub kraju mogą różnić się od zaleceń medycznych.", "Zweryfikuj, czy wymagany jest dokument potwierdzający szczepienie."]
  }),
  makeExpandedCase({
    id: "patient-031", name: "Tadeusz Malec", age: 51,
    vaccine: "Szczepienie przeciw żółtej gorączce (żółtej febrze)",
    questionnaireId: "live-attenuated", questionnaireTitle: "Kwestionariusz dla szczepionek żywych atenuowanych",
    intro: "Za sześć tygodni lecę do Afryki. Potrzebuję informacji o szczepieniu przeciw żółtej gorączce i certyfikacie.",
    health: "Czuję się dobrze.",
    fever: "Nie, temperatura 36,6°C.",
    allergy: "Mam alergię na białko jaja — nie wiem, czy ma to znaczenie dla tego preparatu.",
    severe: "Nie wystąpiła u mnie anafilaksja po szczepieniu, ale alergia pokarmowa wymaga dokładnego wywiadu.",
    chronic: "Nie choruję przewlekle i nie przyjmuję leków immunosupresyjnych.",
    bleeding: "Nie mam zaburzeń krzepnięcia.",
    previous: "Nie byłem szczepiony przeciw żółtej gorączce.",
    recent: "Nie otrzymałem ostatnio szczepionki żywej.",
    special: "Ustal kraj i trasę podróży, wymagania certyfikacyjne, alergię na białko jaja, wiek, choroby i immunosupresję oraz uprawnienia punktu do wystawienia międzynarodowego świadectwa.",
    allergies: ["Alergia na białko jaja — charakter reakcji do ustalenia"],
    learningPoints: ["Szczepionka przeciw żółtej gorączce jest żywa atenuowana.", "Wymaga szczególnie starannej oceny przeciwwskazań i ryzyka podróżnego.", "Zweryfikuj, czy punkt ma wymagane uprawnienia do realizacji szczepienia i wydania międzynarodowego świadectwa."]
  }),
];

patients.push(...expandedPatients);


// Pneumococcal visit: the pharmacist first establishes indication and vaccination history.
// The schedule is deliberately not auto-selected: product-specific ChPL and current Polish
// recommendations must be checked before a real clinical decision.
patients.push({
  id: "patient-032",
  name: "Janina Kowalska",
  age: 68,
  requestedVaccine: "Szczepienie przeciw pneumokokom",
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
});


patients.push(
  {
    id: "patient-033",
    name: "Michał Sokołowski",
    age: 38,
    requestedVaccine: "Szczepienie przeciw kleszczowemu zapaleniu mózgu (KZM)",
    questionnaireId: "general",
    questionnaireTitle: "Wywiad ukierunkowany — KZM",
    publicIntroduction: "Pracuję w lesie i od wiosny mam dużo kontaktu z kleszczami. Chciałbym rozpocząć szczepienie przeciw KZM.",
    medicalHistory: { diseases: [], medications: [], allergies: [], previousReactions: [], currentSymptoms: [] },
    interviewQuestions: [
      { id: "kzm-exposure", question: "Jak często przebywa Pan w lesie lub na terenach z kleszczami?", answer: "Praktycznie codziennie, pracuję jako leśnik.", relevance: "Stała ekspozycja zawodowa jest istotnym argumentem za profilaktyką." },
      { id: "kzm-history", question: "Czy był Pan wcześniej szczepiony przeciw KZM?", answer: "Nie, to będzie pierwsza dawka.", relevance: "Przy pierwszym szczepieniu trzeba ustalić konkretny produkt i zaplanować pełny cykl." },
      { id: "kzm-product", question: "Czy ma Pan już wybrany preparat?", answer: "Jeszcze nie. Chciałbym dowiedzieć się, czym różnią się dostępne szczepionki.", relevance: "Schematy FSME-IMMUN i Encepur różnią się terminem trzeciej dawki oraz dawkami przypominającymi." },
      { id: "kzm-allergy", question: "Czy wystąpiła u Pana ciężka reakcja alergiczna, np. anafilaksja po jajach lub szczepieniu?", answer: "Nie, nie miałem takich reakcji.", relevance: "Ustal ciężkie reakcje i składniki konkretnego produktu; nie utożsamiaj każdej alergii z przeciwwskazaniem." },
      { id: "kzm-health", question: "Czy obecnie choruje Pan z gorączką lub czuje się wyraźnie gorzej?", answer: "Nie, czuję się dobrze.", relevance: "Umiarkowana lub ostra choroba może wymagać odroczenia." },
      { id: "kzm-neuro", question: "Czy choruje Pan neurologicznie lub miał drgawki?", answer: "Nie, nie miałem takich problemów.", relevance: "Ciężkie choroby neurologiczne wymagają szczególnej uwagi, ale nie każda diagnoza jest bezwzględnym przeciwwskazaniem." },
      { id: "kzm-immunity", question: "Czy przyjmuje Pan leki osłabiające odporność?", answer: "Nie, nie przyjmuję takich leków.", relevance: "Immunosupresja może osłabić odpowiedź na szczepionkę inaktywowaną." }
    ],
    expectedOutcome: "need_more_information",
    explanation: "Pacjent ma wyraźną ekspozycję zawodową, ale przed podaniem trzeba wybrać preparat, sprawdzić aktualną ChPL i przeprowadzić pełną kwalifikację. Rozpoczęcie cyklu nie zapewnia natychmiastowej ochrony.",
    learningPoints: [
      "KZM jest chorobą wirusową, a szczepienie jest profilaktyką przed ekspozycją.",
      "FSME-IMMUN i Encepur mają różne schematy — zaplanuj cały cykl zgodnie z wybranym produktem.",
      "Szczepienie nie chroni przed boreliozą; nadal potrzebna jest ochrona przed kleszczami."
    ]
  },
  {
    id: "patient-034",
    name: "Barbara Lis",
    age: 64,
    requestedVaccine: "Szczepienie przeciw KZM — dawka przypominająca",
    questionnaireId: "general",
    questionnaireTitle: "Wywiad ukierunkowany — KZM",
    publicIntroduction: "Szczepiłam się kilka lat temu przeciw KZM, ale nie pamiętam, czy powinnam już przyjąć dawkę przypominającą.",
    medicalHistory: { diseases: ["Nadciśnienie tętnicze"], medications: ["Ramipryl"], allergies: [], previousReactions: [], currentSymptoms: [] },
    interviewQuestions: [
      { id: "kzm-product", question: "Czy pamięta Pani nazwę szczepionki?", answer: "Chyba FSME-IMMUN, ale muszę to sprawdzić.", relevance: "Nie należy ustalać odstępu przypominającego bez potwierdzenia preparatu." },
      { id: "kzm-dose", question: "Ile dawek podstawowych Pani otrzymała i kiedy?", answer: "Trzy dawki, ostatnia około cztery lata temu.", relevance: "Termin dawki przypominającej zależy od produktu, wieku i schematu." },
      { id: "kzm-records", question: "Czy ma Pani dokumentację szczepień?", answer: "Mogę znaleźć wpis w IKP lub poprosić poprzednią przychodnię.", relevance: "Potwierdź dokładne daty i produkt przed zaplanowaniem kolejnej dawki." },
      { id: "kzm-health", question: "Czy obecnie ma Pani gorączkę lub ostrą infekcję?", answer: "Nie, czuję się dobrze.", relevance: "Oceń aktualny stan zdrowia przed szczepieniem." }
    ],
    expectedOutcome: "need_more_information",
    explanation: "Wiek powyżej 60 lat ma znaczenie dla odstępów przypominających FSME-IMMUN, ale pacjentka musi najpierw potwierdzić preparat, schemat i datę ostatniej dawki.",
    learningPoints: [
      "Dla FSME-IMMUN u osób od 60 lat dawki przypominające podaje się co 3 lata.",
      "Dla Encepur Adults odstęp zależy od schematu podstawowego i wieku.",
      "Nie wolno stosować jednego uniwersalnego harmonogramu dla wszystkich szczepionek KZM."
    ]
  },
  {
    id: "patient-035",
    name: "Andrzej Krawczyk",
    age: 56,
    requestedVaccine: "Szczepienie przeciw KZM",
    questionnaireId: "general",
    questionnaireTitle: "Wywiad ukierunkowany — KZM",
    publicIntroduction: "Chciałbym zaszczepić się przeciw KZM. Po jajkach miałem kiedyś silną reakcję alergiczną i nie wiem, czy to ma znaczenie.",
    medicalHistory: { diseases: [], medications: [], allergies: ["Podejrzenie ciężkiej alergii na białko jaja"], previousReactions: [], currentSymptoms: [] },
    interviewQuestions: [
      { id: "kzm-egg", question: "Co dokładnie wydarzyło się po spożyciu jaj?", answer: "Po omlecie wystąpiła duszność i obrzęk gardła. Byłem leczony na SOR.", relevance: "Opis może wskazywać na ciężką reakcję na białko jaja/kurze; wymaga oceny przed wyborem preparatu." },
      { id: "kzm-product", question: "Czy wie Pan, który preparat miałby być zastosowany?", answer: "Nie, jeszcze nie wybraliśmy.", relevance: "Skład i ostrzeżenia należy sprawdzić w ChPL konkretnego preparatu." },
      { id: "kzm-history", question: "Czy był Pan wcześniej szczepiony przeciw KZM?", answer: "Nie, nigdy.", relevance: "Ustal pełną historię szczepień." },
      { id: "kzm-health", question: "Czy obecnie występuje gorączka lub ostra choroba?", answer: "Nie.", relevance: "Ocena aktualnego stanu jest elementem każdej kwalifikacji." }
    ],
    expectedOutcome: "consult",
    explanation: "Wywiad sugeruje ciężką reakcję alergiczną na białka jaja. Nie wybieraj ani nie podawaj preparatu bez weryfikacji ChPL i specjalistycznej oceny.",
    learningPoints: [
      "Ciężka reakcja anafilaktyczna na białko jaja ma inne znaczenie niż łagodna alergia lub dodatni test.",
      "Nie należy automatycznie uznawać wszystkich alergii pokarmowych za przeciwwskazanie.",
      "Wynik przesiewowy nie zastępuje konsultacji i oceny konkretnego preparatu."
    ]
  }
);
