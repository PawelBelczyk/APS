import type { PatientCase } from "./shared";
import { makeExpandedCase } from "./shared";

export const kzmPatients: PatientCase[] = [
  makeExpandedCase({
      id: "patient-017", name: "Michał Krawczyk", age: 36,
      vaccine: "Szczepienie przeciw kleszczowemu zapaleniu mózgu (KZM)",
      qualificationAlgorithmId: "tick-borne-encephalitis",
      expectedOutcome: "need_more_information",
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
  {
      id: "patient-033",
      name: "Michał Sokołowski",
      age: 38,
      requestedVaccine: "Szczepienie przeciw kleszczowemu zapaleniu mózgu (KZM)",
      qualificationAlgorithmId: "tick-borne-encephalitis",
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
      qualificationAlgorithmId: "tick-borne-encephalitis",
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
      qualificationAlgorithmId: "tick-borne-encephalitis",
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
];
