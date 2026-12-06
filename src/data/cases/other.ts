import type { PatientCase, PatientInterviewResponse } from "./shared";
import { makeExpandedCase } from "./shared";
import { qualificationAlgorithms } from "../qualificationAlgorithms";

export const otherPatients: PatientCase[] = [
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
      id: "patient-021", name: "Elżbieta Król", age: 66,
      vaccine: "Szczepienie przeciw półpaścowi",
      qualificationAlgorithmId: "shingrix",
      expectedOutcome: "proceed",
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
    })
];


function buildAlgorithmResponses(
  algorithmId: string,
  overrides: Record<string, PatientInterviewResponse>,
): Record<string, PatientInterviewResponse> {
  const algorithm = qualificationAlgorithms.find((item) => item.id === algorithmId);
  if (!algorithm) throw new Error("Missing qualification algorithm: " + algorithmId);
  return Object.fromEntries(algorithm.questions.map((question) => [
    question.id,
    overrides[question.id] ?? {
      answer: "no",
      response: "Nie zgłaszam tego problemu ani czynnika ryzyka.",
    },
  ]));
}

const varivaxCase = otherPatients.find((patient) => patient.id === "patient-026");
if (varivaxCase) {
  varivaxCase.qualificationAlgorithmId = "varicella-varivax-adults";
  varivaxCase.expectedOutcome = "need_more_information";
  varivaxCase.patientResponses = buildAlgorithmResponses("varicella-varivax-adults", {
    "varivax-adult-18-plus": { answer: "yes", response: "Mam 29 lat." },
    "varivax-indication": { answer: "yes", response: "Mam kontakt zawodowy z małymi dziećmi i chcę ustalić ochronę." },
    "varivax-prior-doses": { answer: "unknown", response: "Nie pamiętam, czy chorowałam na ospę ani czy byłam szczepiona." },
  });
}

const stamarilCase = otherPatients.find((patient) => patient.id === "patient-031");
if (stamarilCase) {
  stamarilCase.qualificationAlgorithmId = "yellow-fever-adults";
  stamarilCase.expectedOutcome = "need_more_information";
  stamarilCase.patientResponses = buildAlgorithmResponses("yellow-fever-adults", {
    "stamaril-adult-18-plus": { answer: "yes", response: "Mam 51 lat." },
    "stamaril-indication": { answer: "yes", response: "Wyjeżdżam do regionu, w którym występuje ryzyko żółtej gorączki." },
    "stamaril-site-verification": { answer: "yes", response: "Punkt ma potwierdzone uprawnienia i procedurę certyfikacji." },
    "stamaril-egg-allergy": { answer: "unknown", response: "Zgłaszam alergię na białko jaja, ale nie mam dokumentacji i nie znam dokładnego charakteru reakcji. Proszę zweryfikować, czy jest to potwierdzona nadwrażliwość na jaja lub białka kurze." },
  });
}

const avaximCase = otherPatients.find((patient) => patient.id === "patient-024");
if (avaximCase) {
  avaximCase.qualificationAlgorithmId = "hepatitis-a-avaxim-160-adults";
  avaximCase.expectedOutcome = "need_more_information";
  avaximCase.patientResponses = buildAlgorithmResponses("hepatitis-a-avaxim-160-adults", {
    "avaxim-adult-18-plus": { answer: "yes", response: "Mam 38 lat." },
    "avaxim-indication": { answer: "yes", response: "Wyjeżdżam za trzy miesiące do regionu o zwiększonym ryzyku WZW A." },
    "avaxim-prior-doses": { answer: "unknown", response: "Nie pamiętam wcześniejszych szczepień i nie mam dokumentacji." },
    "avaxim-serology": { answer: "unknown", response: "Nie mam wyniku anty-HAV IgG." },
  });
}

const hepatitisBCase = makeExpandedCase({
  id: "patient-060",
  name: "Michał Nowicki",
  age: 42,
  vaccine: "Szczepienie przeciw WZW B — HBVaxPro 10 µg",
  qualificationAlgorithmId: "hepatitis-b-hbvaxpro-10-adults",
  expectedOutcome: "need_more_information",
  questionnaireId: "general",
  questionnaireTitle: "Kwestionariusz kwalifikacji — WZW B",
  intro: "Chciałbym uzupełnić szczepienie przeciw WZW B przed planowanym zabiegiem. Nie pamiętam wcześniejszych dawek.",
  health: "Czuję się dobrze.",
  fever: "Nie, nie mam gorączki ani ostrej infekcji.",
  allergy: "Nie znam alergii na składniki szczepionek.",
  severe: "Nie wystąpiła ciężka reakcja alergiczna po szczepieniu.",
  chronic: "Nie choruję przewlekle i nie przyjmuję leków immunosupresyjnych.",
  bleeding: "Nie mam zaburzeń krzepnięcia ani nie przyjmuję leków przeciwkrzepliwych.",
  previous: "Nie pamiętam, czy otrzymałem wcześniejsze dawki WZW B. Nie mam dokumentacji.",
  recent: "Nie szczepiłem się ostatnio.",
  special: "Przed zabiegiem chcę uzupełnić ochronę. Brak dokumentacji wcześniejszych dawek i wyników serologii.",
  learningPoints: [
    "Nie rozpoczynaj cyklu od nowa bez odtworzenia historii szczepień.",
    "Wyniki HBsAg, anti-HBc i anti-HBs mogą zmienić dalsze postępowanie.",
    "Dobierz produkt i schemat zgodnie z ChPL.",
  ],
});
hepatitisBCase.patientResponses = buildAlgorithmResponses("hepatitis-b-hbvaxpro-10-adults", {
  "hepatitis-b-hbvaxpro-10-adults-adult-18-plus": { answer: "yes", response: "Mam 42 lata." },
  "hepatitis-b-hbvaxpro-10-adults-indication": { answer: "yes", response: "Chcę uzupełnić ochronę przed planowanym zabiegiem." },
  "hepatitis-b-hbvaxpro-10-adults-dose-history": { answer: "unknown", response: "Nie pamiętam wcześniejszych dawek i nie mam dokumentacji." },
  "hepatitis-b-hbvaxpro-10-adults-serology": { answer: "unknown", response: "Nie mam wyników HBsAg, anti-HBc ani anti-HBs." },
});
otherPatients.push(hepatitisBCase);


const shinglesDialogue: Record<string, PatientInterviewResponse> = {
  "acute-severe-illness": { answer: "no", response: "Obecnie czuję się dobrze, nie mam gorączki ani ostrej infekcji." },
  "severe-allergy-to-product": { answer: "no", response: "Nie wystąpiła u mnie ciężka reakcja po szczepieniu ani na składniki Shingrix." },
  "uncertain-allergy-history": { answer: "no", response: "Nie mam niejasnej historii anafilaksji ani ciężkiej alergii." },
  "bleeding-risk": { answer: "no", response: "Nie mam zaburzeń krzepnięcia ani małopłytkowości." },
  "previous-dose": { answer: "no", response: "Nie otrzymałam wcześniej szczepionki przeciw półpaścowi." },
  "age-50-plus": { answer: "yes", response: "Mam 66 lat." },
  "pregnancy-shingrix": { answer: "no", response: "Nie jestem w ciąży i nie podejrzewam ciąży." },
  "active-zoster": { answer: "no", response: "Nie mam obecnie wysypki, bólu ani objawów aktywnego półpaśca." },
  "past-zoster": { answer: "yes", response: "Przebyłam półpasiec kilka lat temu. Ostry epizod już się zakończył." },
  "immunosuppression": { answer: "no", response: "Mam cukrzycę typu 2, ale nie przyjmuję leków immunosupresyjnych i nie mam rozpoznanego ciężkiego niedoboru odporności." },
  "shingrix-dose-history": { answer: "no", response: "Nie przyjęłam jeszcze pierwszej dawki Shingrix." },
};
for (const patient of otherPatients) {
  if (patient.qualificationAlgorithmId === "shingrix") patient.patientResponses = shinglesDialogue;
}
