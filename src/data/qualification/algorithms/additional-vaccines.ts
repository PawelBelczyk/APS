import type { QualificationAlgorithm, VaccineType } from "../types";
import { commonQuestions, commonRules, liveVaccineSafetyQuestions, liveVaccineSafetyRules } from "../shared";

type DraftDefinition = {
  id: string;
  vaccine: string;
  product: string;
  vaccineType: VaccineType;
  summary: string;
  extraQuestion: string;
  extraPurpose: string;
  live?: boolean;
  sources: Array<{ label: string; url: string; sections: string[] }>;
};

function createDraft(definition: DraftDefinition): QualificationAlgorithm {
  const ageId = `${definition.id}-adult-18-plus`;
  const doseId = `${definition.id}-dose-history`;
  const questions = [
    ...commonQuestions.filter((question) => question.id !== "previous-dose"),
    {
      id: ageId,
      evidenceRequirement: "patient_reported_allowed" as const,
      text: "Czy pacjent ukończył 18 lat?",
      purpose: "Moduł przesiewowy przeznaczony do treningu ścieżki dla dorosłych. Zakres wieku i uprawnienia do realizacji szczepienia trzeba potwierdzić według aktualnych przepisów i ChPL.",
    },
    {
      id: `${definition.id}-indication`,
      evidenceRequirement: "patient_reported_allowed" as const,
      text: definition.extraQuestion,
      purpose: definition.extraPurpose,
    },
    {
      id: doseId,
      evidenceRequirement: "documented" as const,
      text: "Czy dostępna jest dokumentacja wcześniejszych dawek tej szczepionki lub szczepień przeciw tej chorobie?",
      purpose: "Ustal nazwę preparatu, daty, liczbę dawek, schemat i odstępy. Brak dokumentacji nie oznacza braku wcześniejszych szczepień.",
    },
    ...(definition.live ? liveVaccineSafetyQuestions : []),
  ];
  return {
    id: definition.id,
    pathway: "routine",
    vaccineType: definition.vaccineType,
    productId: `product-to-be-confirmed-${definition.id}`,
    vaccine: definition.vaccine,
    product: definition.product,
    version: "0.1.0",
    checkedAt: "2026-12-01",
    status: "draft_requires_pharmacist_review",
    indicationSummary: definition.summary,
    questions,
    rules: [
      ...commonRules,
      ...(definition.live ? liveVaccineSafetyRules : []),
      {
        id: `${definition.id}-under-18`,
        when: [{ questionId: ageId, answer: "no" }],
        outcome: "medical_review",
        explanation: "Pacjent nie ukończył 18 lat. Nie stosuj tego treningowego algorytmu dla dorosłych; zweryfikuj właściwą ścieżkę pediatryczną i miejsce realizacji.",
        source: "Aktualne przepisy dotyczące szczepień w aptece; PSO właściwy dla danego roku.",
      },
      {
        id: `${definition.id}-dose-history`,
        when: [{ questionId: doseId, answer: "yes" }],
        outcome: "verify_eligibility",
        explanation: "Przed ustaleniem kolejnej dawki odtwórz pełną historię szczepień i zweryfikuj schemat właściwy dla konkretnego produktu. Nie rozpoczynaj cyklu od początku bez sprawdzenia zaleceń.",
        source: "Aktualna ChPL wybranego produktu, punkt 4.2; aktualne zalecenia krajowe.",
      },
      {
        id: `${definition.id}-indication-review`,
        when: [{ questionId: `${definition.id}-indication`, answer: "yes" }],
        outcome: "proceed_to_full_assessment",
        explanation: "Odpowiedź wskazuje na możliwe wskazanie do szczepienia. Potwierdź dokładne wskazanie, grupę wieku, produkt, schemat i uprawnienia; to nie jest automatyczna zgoda na podanie.",
        source: "Aktualna ChPL wybranego produktu, punkt 4.1; aktualne zalecenia krajowe.",
      },
    ],
    alwaysVerify: [
      "Wybierz konkretny produkt i sprawdź jego aktualną polską ChPL, zwłaszcza punkty 4.1–4.6.",
      "Potwierdź wiek, wskazanie, uprawnienia farmaceuty i miejsce realizacji świadczenia.",
      "Zweryfikuj dokumentację wcześniejszych dawek, odstępy i schemat uzupełniający.",
      "Nie utożsamiaj braku danych z odpowiedzią przeczącą.",
      "Sprawdź możliwość jednoczesnego podania innych szczepionek i wymagane odstępy.",
      "W razie niejasnej historii alergii, ciężkiej reakcji lub immunosupresji zatrzymaj automatyczną ścieżkę i skieruj do oceny.",
      ...(definition.live ? [
        "To szczepionka żywa: osobno zweryfikuj ciążę, niedobory odporności, immunosupresję, preparaty krwi i odstępy od innych szczepionek żywych.",
      ] : []),
    ],
    sources: definition.sources,
    learningPoints: [
      "To wersja robocza do treningu, a nie narzędzie do podejmowania rzeczywistych decyzji klinicznych.",
      "Nie przenoś schematów ani przeciwwskazań pomiędzy różnymi produktami tej samej grupy.",
    ],
  };
}

const registrySources = [
  { label: "URPL — Rejestr Produktów Leczniczych (wyszukaj aktualną ChPL konkretnego preparatu)", url: "https://rejestry.ezdrowie.gov.pl/rpl/search/public", sections: ["4.1", "4.2", "4.3", "4.4", "4.5", "4.6"] },
  { label: "NIZP PZH — Szczepienia.Info", url: "https://szczepienia.pzh.gov.pl/", sections: ["zalecenia i schematy szczepień"] },
];


/**
 * Havrix Adult — inactivated hepatitis A vaccine, product-specific routine pathway.
 * The pathway is a screening aid and does not determine final clinical eligibility.
 */
export const hepatitisAVaccineAlgorithms: QualificationAlgorithm[] = [{
  id: "hepatitis-a-adults",
  pathway: "routine",
  vaccineType: "inactivated",
  productId: "havrix-adult-22429",
  vaccine: "WZW A",
  product: "Havrix Adult",
  version: "1.0.0",
  checkedAt: "2026-12-01",
  status: "draft_requires_pharmacist_review",
  indicationSummary: "Czynne uodparnianie przeciw WZW A u dorosłych i młodzieży od 16 lat. Wskazanie należy potwierdzić według oficjalnych zaleceń, ryzyka podróżnego, zawodowego lub indywidualnego. Nie jest to algorytm profilaktyki poekspozycyjnej.",
  questions: [
    ...commonQuestions.filter((question) => question.id !== "previous-dose"),
    { id: "havrix-adult-18-plus", evidenceRequirement: "patient_reported_allowed", text: "Czy pacjent ukończył 18 lat?", purpose: "Apteczna ścieżka APS dotyczy osób dorosłych; ChPL Havrix Adult obejmuje osoby od 16 lat." },
    { id: "havrix-indication", evidenceRequirement: "patient_reported_allowed", text: "Czy istnieje wskazanie do szczepienia przeciw WZW A, np. podróż do obszaru endemicznego, ryzyko zawodowe lub indywidualne?", purpose: "Ustal cel, miejsce i termin podróży, charakter ryzyka oraz oficjalne zalecenia. Sama prośba o szczepienie nie zastępuje potwierdzenia wskazania." },
    { id: "havrix-prior-doses", evidenceRequirement: "documented", text: "Czy pacjent otrzymał wcześniej dawkę Havrix lub innej szczepionki przeciw WZW A?", purpose: "Ustal produkt, dawkę i dokładną datę. Havrix można stosować zamiennie z innymi inaktywowanymi szczepionkami HAV; dawkę uzupełniającą zaleca się 6–12 miesięcy po pierwotnej, ale można ją podać do 5 lat." },
    { id: "havrix-serology", evidenceRequirement: "documented", text: "Czy dostępny jest wynik anty-HAV IgG lub udokumentowane przebyte WZW A?", purpose: "Nie interpretuj pojedynczego wyniku bez kontekstu. Udokumentowana odporność może zmieniać zasadność szczepienia; przy niejasnym wyniku skieruj do weryfikacji." },
    { id: "havrix-immunocompromise", evidenceRequirement: "patient_reported_allowed", text: "Czy pacjent ma obniżoną odporność lub przyjmuje leczenie immunosupresyjne?", purpose: "ChPL wskazuje na możliwą słabszą odpowiedź i wymóg dwóch dawek Havrix u osób z obniżoną odpornością. Wymaga ustalenia przyczyny i planu szczepienia." },
    { id: "havrix-pregnancy", evidenceRequirement: "patient_reported_allowed", text: "Czy pacjentka jest w ciąży lub może być w ciąży?", purpose: "ChPL dopuszcza rozważenie Havrix w ciąży, jeśli jest to konieczne. Potwierdź wskazanie i indywidualny bilans korzyści i ryzyka." },
    { id: "havrix-breastfeeding", evidenceRequirement: "patient_reported_allowed", text: "Czy pacjentka karmi piersią?", purpose: "ChPL zaleca stosowanie w laktacji tylko wtedy, gdy jest wyraźnie konieczne." },
    { id: "havrix-component-allergy", evidenceRequirement: "documented", text: "Czy wystąpiła nadwrażliwość na neomycynę, formaldehyd lub składnik Havrix?", purpose: "ChPL wymienia nadwrażliwość na substancję czynną, składniki pomocnicze, neomycynę lub formaldehyd jako przeciwwskazanie." },
    { id: "havrix-exposure", evidenceRequirement: "patient_reported_allowed", text: "Czy pacjent zgłasza świeży kontakt z osobą chorą na WZW A lub inne podejrzenie ekspozycji?", purpose: "To nie jest rutynowa ścieżka. Profilaktyka poekspozycyjna wymaga pilnej oceny czasu od kontaktu, wskazań do szczepionki i ewentualnej immunoglobuliny." },
  ],
  rules: [
    ...commonRules,
    { id: "havrix-under-18", when: [{ questionId: "havrix-adult-18-plus", answer: "no" }], outcome: "medical_review", explanation: "Zakończ apteczną ścieżkę dla dorosłych. ChPL obejmuje osoby od 16 lat, ale wymagana jest odrębna ścieżka dla niepełnoletnich.", source: "Katalog szczepień aptecznych dla dorosłych; ChPL Havrix, punkty 4.1–4.2." },
    { id: "havrix-no-indication", when: [{ questionId: "havrix-indication", answer: "no" }], outcome: "verify_eligibility", explanation: "Nie potwierdzono wskazania do szczepienia. Zweryfikuj aktualne zalecenia i ryzyko przed kontynuacją.", source: "ChPL Havrix, punkt 4.1; oficjalne zalecenia krajowe." },
    { id: "havrix-prior-doses", when: [{ questionId: "havrix-prior-doses", answer: "yes" }], outcome: "verify_eligibility", explanation: "Odtwórz historię. Po jednej dawce pierwotnej zaleca się dawkę uzupełniającą między 6. a 12. miesiącem; można ją podać do 5 lat. Havrix można stosować zamiennie z innymi inaktywowanymi szczepionkami HAV. Nie rozpoczynaj cyklu od nowa bez sprawdzenia dokumentacji.", source: "ChPL Havrix, punkt 4.2." },
    { id: "havrix-serology", when: [{ questionId: "havrix-serology", answer: "yes" }], outcome: "verify_eligibility", explanation: "Zweryfikuj wynik anty-HAV IgG i dokumentację przebytego zakażenia. Nie kwalifikuj automatycznie na podstawie samej informacji o wykonaniu badania.", source: "ChPL Havrix, punkt 4.1; aktualne zalecenia." },
    { id: "havrix-immunocompromise", when: [{ questionId: "havrix-immunocompromise", answer: "yes" }], outcome: "medical_review", explanation: "U osób z obniżoną odpornością ChPL wymaga dwóch dawek Havrix, ponieważ odpowiedź może być osłabiona. Ustal przyczynę immunosupresji i indywidualny plan szczepienia.", source: "ChPL Havrix, punkt 4.4." },
    { id: "havrix-pregnancy", when: [{ questionId: "havrix-pregnancy", answer: "yes" }], outcome: "medical_review", explanation: "Havrix można rozważyć w ciąży, jeżeli jest to konieczne. Potwierdź wskazanie i bilans korzyści/ryzyka przed decyzją.", source: "ChPL Havrix, punkt 4.6." },
    { id: "havrix-lactation", when: [{ questionId: "havrix-breastfeeding", answer: "yes" }], outcome: "medical_review", explanation: "W okresie laktacji ChPL zaleca stosowanie tylko wtedy, gdy jest wyraźnie konieczne. Wymagana indywidualna ocena wskazania.", source: "ChPL Havrix, punkt 4.6." },
    { id: "havrix-component-allergy", when: [{ questionId: "havrix-component-allergy", answer: "yes" }], outcome: "do_not_vaccinate", explanation: "Nadwrażliwość na neomycynę, formaldehyd, substancję czynną lub składnik pomocniczy stanowi przeciwwskazanie do Havrix. Nie podawaj tego produktu.", source: "ChPL Havrix, punkt 4.3." },
    { id: "havrix-exposure", when: [{ questionId: "havrix-exposure", answer: "yes" }], outcome: "medical_review", explanation: "Przerwij rutynową ścieżkę i pilnie skieruj do oceny profilaktyki poekspozycyjnej WZW A. Nie rozstrzygaj w tym algorytmie potrzeby immunoglobuliny ani terminu PEP.", source: "ChPL Havrix, punkty 4.1 i 4.4; aktualne zalecenia PEP." },
    { id: "havrix-proceed", when: [
      { questionId: "havrix-adult-18-plus", answer: "yes" },
      { questionId: "havrix-indication", answer: "yes" },
      { questionId: "havrix-prior-doses", answer: "no" },
      { questionId: "havrix-serology", answer: "no" },
      { questionId: "havrix-immunocompromise", answer: "no" },
      { questionId: "havrix-pregnancy", answer: "no" },
      { questionId: "havrix-breastfeeding", answer: "no" },
      { questionId: "havrix-component-allergy", answer: "no" },
      { questionId: "havrix-exposure", answer: "no" },
      { questionId: "acute-severe-illness", answer: "no" },
      { questionId: "severe-allergy-to-product", answer: "no" },
      { questionId: "uncertain-allergy-history", answer: "no" },
      { questionId: "bleeding-risk", answer: "no" },
    ], outcome: "proceed_to_full_assessment", explanation: "Wstępny przesiew nie wykazał opisanych przeszkód. ChPL: 1 ml domięśniowo jako dawka pierwotna; dawka uzupełniająca zalecana po 6–12 miesiącach, możliwa do 5 lat. Przejdź do pełnej oceny farmaceutycznej, potwierdź wskazanie, aktualną ChPL i uprawnienia. To nie jest automatyczna zgoda na podanie.", source: "ChPL Havrix, punkty 4.1–4.6." },
  ],
  alwaysVerify: [
    "Przed kwalifikacją sprawdź aktualną polską ChPL Havrix, zwłaszcza punkty 4.1–4.6.",
    "Havrix Adult: 1 ml zawiera 1440 jednostek ELISA inaktywowanego HAV; produkt przeznaczony od 16. roku życia.",
    "Schemat pierwotny: jedna dawka 1 ml domięśniowo; optymalnie co najmniej 2, najlepiej 4 tygodnie przed spodziewaną ekspozycją.",
    "Dawka uzupełniająca dla długotrwałej ochrony: 6–12 miesięcy po dawce pierwotnej; może być podana do 5 lat po pierwszej dawce.",
    "Havrix można stosować zamiennie z innymi inaktywowanymi szczepionkami HAV.",
    "U osób z obniżoną odpornością ChPL wskazuje konieczność podania dwóch dawek Havrix.",
    "Ciąża: można rozważyć, jeśli jest to konieczne. Laktacja: stosować tylko, gdy jest wyraźnie konieczne.",
    "Przeciwwskazania: nadwrażliwość na substancję czynną, składniki pomocnicze, neomycynę lub formaldehyd oraz nadwrażliwość po wcześniejszej szczepionce HAV.",
    "Odroczyć u osób z ostrą, ciężką chorobą przebiegającą z gorączką; łagodne przeziębienie samo w sobie nie wymaga odroczenia.",
    "Standardowo podawać domięśniowo w mięsień naramienny. Nie podawać donaczyniowo, w okolicę pośladka ani rutynowo podskórnie/śródskórnie.",
    "Przy małopłytkowości lub zaburzeniach krzepnięcia wymagana indywidualna ocena; ChPL opisuje ryzyko krwawienia i wyjątkowe zastosowanie drogi podskórnej zgodnie z oficjalnymi zaleceniami, mimo że nie jest to standardowa droga podania.",
    "Po podaniu zapewnić możliwość leczenia anafilaksji i obserwację przez co najmniej 15 minut; zapisać nazwę i numer serii.",
    "Havrix nie chroni przed WZW B, C ani E i nie jest leczeniem aktywnego zakażenia.",
    "Przechowywanie 2–8°C; nie zamrażać.",
  ],
  sources: [
    { label: "URPL — ChPL Havrix Adult, produkt 22429", url: "https://rejestrymedyczne.ezdrowie.gov.pl/api/rpl/medicinal-products/22429/characteristic", sections: ["4.1–4.6", "6.4–6.6"] },
    { label: "NIZP PZH — Szczepienia.Info", url: "https://szczepienia.pzh.gov.pl/", sections: ["WZW A — wskazania i zalecenia"] },
  ],
  learningPoints: [
    "Havrix Adult ma schemat jednej dawki pierwotnej i dawki uzupełniającej po 6–12 miesiącach; opóźnienie dawki uzupełniającej do 5 lat nie oznacza konieczności rozpoczynania cyklu od nowa.",
    "Osoby z obniżoną odpornością wymagają dwóch dawek zgodnie z ChPL.",
    "Świeża ekspozycja na HAV wymaga odrębnej, pilnej oceny PEP.",
  ],
}];

/**
 * Engerix B 20 µg — product-specific adult hepatitis B pathway.
 * PEP is deliberately routed to urgent medical assessment, not managed here.
 */
export const hepatitisBVaccineAlgorithms: QualificationAlgorithm[] = [{
  id: "hepatitis-b-adults",
  pathway: "routine",
  vaccineType: "recombinant",
  productId: "engerix-b-20-19604",
  vaccine: "WZW B",
  product: "Engerix B 20 µg",
  version: "1.0.0",
  checkedAt: "2026-12-01",
  status: "draft_requires_pharmacist_review",
  indicationSummary: "Czynne uodparnianie osób nieuodpornionych przeciw HBV. Algorytm dotyczy dorosłego produktu Engerix B 20 µg (1 ml). Nie prowadzi profilaktyki poekspozycyjnej; ekspozycja na HBV wymaga pilnej odrębnej oceny.",
  questions: [
    ...commonQuestions.filter((question) => question.id !== "previous-dose"),
    { id: "engerix-adult-18-plus", evidenceRequirement: "patient_reported_allowed", text: "Czy pacjent ukończył 18 lat?", purpose: "Apteczna ścieżka APS dotyczy dorosłych. Engerix B 20 µg jest produktem dla osób od 16 lat." },
    { id: "engerix-indication", evidenceRequirement: "patient_reported_allowed", text: "Czy pacjent ma wskazanie do szczepienia przeciw HBV lub nie ma udokumentowanego pełnego cyklu i odporności?", purpose: "Ustal ryzyko zawodowe, medyczne, domowe, seksualne, podróżne i inne wskazania według lokalnych zaleceń." },
    { id: "engerix-dose-history", evidenceRequirement: "documented", text: "Czy pacjent otrzymał wcześniej dawki szczepionki przeciw WZW B?", purpose: "Odtwórz produkt, dawkę, daty i schemat. Engerix B może dokończyć cykl rozpoczęty szczepionką osoczową lub inną rekombinowaną; nie rozpoczynaj cyklu od nowa bez weryfikacji." },
    { id: "engerix-serology", evidenceRequirement: "documented", text: "Czy dostępne są wyniki HBsAg, anty-HBc lub anty-HBs?", purpose: "Zweryfikuj dokumentację. HBsAg dodatni lub anty-HBc dodatni może wskazywać na zakażenie obecne/przebyte i wymaga interpretacji lekarskiej; anty-HBs ≥10 mIU/ml po pełnym cyklu jest poziomem ochronnym w grupach, w których monitorowanie jest zalecane." },
    { id: "engerix-renal-dialysis", evidenceRequirement: "patient_reported_allowed", text: "Czy pacjent ma niewydolność nerek lub jest dializowany?", purpose: "ChPL przewiduje dla osób od 16 lat z niewydolnością nerek/dializowanych cztery podwójne dawki (2 × 20 µg) w miesiącach 0, 1, 2 i 6 oraz dostosowanie według anty-HBs." },
    { id: "engerix-immunocompromise", evidenceRequirement: "patient_reported_allowed", text: "Czy pacjent ma niedobór odporności, zakażenie HIV lub inne schorzenie/leczenie mogące osłabiać odpowiedź poszczepienną?", purpose: "Odpowiedź może być słabsza; mogą być potrzebne badania anty-HBs, dodatkowe dawki i decyzja lekarza prowadzącego." },
    { id: "engerix-chronic-liver", evidenceRequirement: "patient_reported_allowed", text: "Czy pacjent ma przewlekłą chorobę wątroby lub jest nosicielem HCV?", purpose: "ChPL dopuszcza szczepienie, ale wskazuje na decyzję lekarza prowadzącego w konkretnym przypadku." },
    { id: "engerix-schedule", evidenceRequirement: "patient_reported_allowed", text: "Czy rozważany jest schemat przyspieszony z powodu ograniczonego czasu?", purpose: "ChPL opisuje 0,1,2 miesiące (z dawką czwartą po 12 miesiącach) oraz wyjątkowo u dorosłych 0,7,21 dni (czwarta dawka po 12 miesiącach). Wybór schematu wymaga potwierdzenia wskazania i zgodności z aktualnymi zaleceniami." },
    { id: "engerix-pregnancy", evidenceRequirement: "patient_reported_allowed", text: "Czy pacjentka jest w ciąży lub może być w ciąży?", purpose: "Engerix B można podać ciężarnej wyłącznie przy wyraźnym wskazaniu do uodpornienia, gdy korzyści dla matki przewyższają możliwe ryzyko dla płodu." },
    { id: "engerix-exposure", evidenceRequirement: "patient_reported_allowed", text: "Czy wystąpiła świeża ekspozycja na HBV, np. zakłucie igłą, kontakt z krwią lub kontakt seksualny wysokiego ryzyka?", purpose: "Pilna ścieżka PEP: ocena statusu źródła i pacjenta, HBIG oraz szczepienie zależnie od sytuacji. Nie prowadź tego postępowania w algorytmie rutynowym." },
    { id: "engerix-component-allergy", evidenceRequirement: "documented", text: "Czy wystąpiła ciężka nadwrażliwość na składnik Engerix B lub po wcześniejszej dawce tego preparatu?", purpose: "Nadwrażliwość na składnik lub reakcja nadwrażliwości po poprzedniej dawce Engerix B stanowi przeciwwskazanie." },
  ],
  rules: [
    ...commonRules,
    { id: "engerix-under-18", when: [{ questionId: "engerix-adult-18-plus", answer: "no" }], outcome: "medical_review", explanation: "Zakończ apteczną ścieżkę dla dorosłych. Engerix B 20 µg ma wskazanie od 16 lat, ale niepełnoletni wymagają odrębnej ścieżki.", source: "Katalog szczepień aptecznych dla dorosłych; ChPL Engerix B, punkt 4.2." },
    { id: "engerix-no-indication", when: [{ questionId: "engerix-indication", answer: "no" }], outcome: "verify_eligibility", explanation: "Nie potwierdzono wskazania ani braku odporności. Zweryfikuj historię i aktualne zalecenia przed kontynuacją.", source: "ChPL Engerix B, punkt 4.1." },
    { id: "engerix-dose-history", when: [{ questionId: "engerix-dose-history", answer: "yes" }], outcome: "verify_eligibility", explanation: "Odtwórz wszystkie dawki i zastosowane produkty. Engerix B może służyć do dokończenia cyklu rozpoczętego inną szczepionką HBV, ale należy sprawdzić odstępy i schemat.", source: "ChPL Engerix B, punkt 4.5." },
    { id: "engerix-serology", when: [{ questionId: "engerix-serology", answer: "yes" }], outcome: "medical_review", explanation: "Wyniki HBsAg/anty-HBc/anty-HBs wymagają interpretacji w kontekście historii szczepień i ryzyka. Nie szczep rutynowo bez wyjaśnienia możliwego aktywnego lub przebytego zakażenia.", source: "ChPL Engerix B, punkty 4.1 i 4.4." },
    { id: "engerix-renal-dialysis", when: [{ questionId: "engerix-renal-dialysis", answer: "yes" }], outcome: "medical_review", explanation: "Dla niewydolności nerek/dializ od 16 lat ChPL przewiduje cztery podwójne dawki 2 × 20 µg w miesiącach 0, 1, 2 i 6 oraz dostosowanie do anty-HBs ≥10 mIU/ml. To wymaga indywidualnego planu i monitorowania, nie standardowej ścieżki aptecznej.", source: "ChPL Engerix B, punkt 4.2." },
    { id: "engerix-immunocompromise", when: [{ questionId: "engerix-immunocompromise", answer: "yes" }], outcome: "medical_review", explanation: "U osób z niedoborem odporności odpowiedź może być niewystarczająca. Wymagane może być badanie anty-HBs po cyklu i dodatkowe dawki według zaleceń lekarza.", source: "ChPL Engerix B, punkty 4.2 i 4.4." },
    { id: "engerix-chronic-liver", when: [{ questionId: "engerix-chronic-liver", answer: "yes" }], outcome: "medical_review", explanation: "ChPL wskazuje, że osoby z przewlekłą chorobą wątroby lub HCV mogą być szczepione, ale decyzję w konkretnym przypadku podejmuje lekarz prowadzący.", source: "ChPL Engerix B, punkt 4.4." },
    { id: "engerix-accelerated", when: [{ questionId: "engerix-schedule", answer: "yes" }], outcome: "verify_eligibility", explanation: "ChPL: schemat 0, 1, 2 miesiące i dawka czwarta po 12 miesiącach; wyjątkowo u dorosłych można zastosować 0, 7, 21 dni z dawką czwartą po 12 miesiącach. Zweryfikuj, który schemat odpowiada sytuacji i lokalnym zaleceniom.", source: "ChPL Engerix B, punkt 4.2." },
    { id: "engerix-pregnancy", when: [{ questionId: "engerix-pregnancy", answer: "yes" }], outcome: "medical_review", explanation: "W ciąży Engerix B można podać wyłącznie przy wyraźnym wskazaniu, gdy korzyści dla matki przewyższają możliwe ryzyko dla płodu.", source: "ChPL Engerix B, punkt 4.6." },
    { id: "engerix-exposure", when: [{ questionId: "engerix-exposure", answer: "yes" }], outcome: "medical_review", explanation: "To pilna ekspozycja HBV. Skieruj niezwłocznie do właściwej ścieżki PEP w celu oceny HBIG i szczepienia. Nie opóźniaj konsultacji na potrzeby rutynowego wywiadu.", source: "ChPL Engerix B, punkt 4.2; lokalne zalecenia PEP." },
    { id: "engerix-component-allergy", when: [{ questionId: "engerix-component-allergy", answer: "yes" }], outcome: "do_not_vaccinate", explanation: "Nadwrażliwość na składnik Engerix B lub reakcja nadwrażliwości po wcześniejszej dawce stanowi przeciwwskazanie do tego preparatu.", source: "ChPL Engerix B, punkt 4.3." },
    { id: "engerix-proceed", when: [
      { questionId: "engerix-adult-18-plus", answer: "yes" },
      { questionId: "engerix-indication", answer: "yes" },
      { questionId: "engerix-dose-history", answer: "no" },
      { questionId: "engerix-serology", answer: "no" },
      { questionId: "engerix-renal-dialysis", answer: "no" },
      { questionId: "engerix-immunocompromise", answer: "no" },
      { questionId: "engerix-chronic-liver", answer: "no" },
      { questionId: "engerix-schedule", answer: "no" },
      { questionId: "engerix-pregnancy", answer: "no" },
      { questionId: "engerix-exposure", answer: "no" },
      { questionId: "engerix-component-allergy", answer: "no" },
      { questionId: "acute-severe-illness", answer: "no" },
      { questionId: "severe-allergy-to-product", answer: "no" },
      { questionId: "uncertain-allergy-history", answer: "no" },
      { questionId: "bleeding-risk", answer: "no" },
    ], outcome: "proceed_to_full_assessment", explanation: "Wstępny przesiew nie wykazał opisanych przeszkód. Dla Engerix B 20 µg standardowy schemat dorosłych to 1 ml domięśniowo w miesiącach 0, 1 i 6. Przejdź do pełnej oceny farmaceutycznej, potwierdź wskazanie, historię szczepień, aktualną ChPL i uprawnienia. To nie jest automatyczna zgoda na podanie.", source: "ChPL Engerix B, punkty 4.1–4.6." },
  ],
  alwaysVerify: [
    "Przed kwalifikacją sprawdź aktualną polską ChPL Engerix B 20 µg, zwłaszcza punkty 4.1–4.6.",
    "Engerix B 20 µg: 1 ml zawiera 20 µg rekombinowanego HBsAg; produkt przeznaczony od 16. roku życia.",
    "Standardowy schemat dorosłych: 1 ml domięśniowo w miesiącach 0, 1 i 6.",
    "Schemat przyspieszony: 0, 1, 2 miesiące; zalecana czwarta dawka po 12 miesiącach od pierwszej.",
    "Wyjątkowo u dorosłych, np. przed podróżą, gdy cyklu nie można przeprowadzić w schemacie 0, 1, 6: dawki w dniach 0, 7 i 21 oraz zalecana czwarta dawka po 12 miesiącach.",
    "Niewydolność nerek/hemodializa od 16 lat: cztery podwójne dawki 2 × 20 µg w miesiącach 0, 1, 2 i 6; modyfikować według anty-HBs, poziom ochronny ≥10 mIU/ml.",
    "U osób immunokompetentnych z prawidłową odpowiedzią po pełnym cyklu rutynowa dawka przypominająca nie jest obecnie wskazana. U osób z obniżoną odpornością, w tym dializowanych i HIV+, monitorować anty-HBs co 6–12 miesięcy i podawać dawki przypominające dla utrzymania ≥10 mIU/ml.",
    "Engerix B może dokończyć cykl rozpoczęty szczepionką osoczową lub inną rekombinowaną przeciw HBV; zawsze sprawdź wcześniejsze dawki i odstępy.",
    "Przeciwwskazania: nadwrażliwość na składnik szczepionki lub objawy nadwrażliwości po poprzedniej dawce Engerix B.",
    "Odroczyć w ostrych chorobach przebiegających z gorączką; łagodne infekcje nie stanowią przeciwwskazania.",
    "Ciąża: wyłącznie przy wyraźnym wskazaniu i gdy korzyści dla matki przewyższają możliwe ryzyko. Karmienie piersią nie jest ustalonym przeciwwskazaniem.",
    "Standardowo domięśniowo w mięsień naramienny. Wyjątkowo podskórnie przy małopłytkowości/zaburzeniach krzepnięcia; nie podawać dożylnie, śródskórnie ani w mięsień pośladkowy.",
    "Świeża ekspozycja HBV może wymagać jednoczesnego HBIG i szczepienia w różne miejsca; to pilna odrębna ścieżka PEP, nie rutynowa kwalifikacja.",
    "Engerix B nie chroni przed WZW A, C ani E; nie leczy aktywnego zakażenia.",
    "Zapewnić możliwość leczenia anafilaksji, zapobiegać urazom przy omdleniu, zapisać nazwę i numer serii.",
    "Przechowywanie 2–8°C; nie zamrażać.",
  ],
  sources: [
    { label: "URPL — ChPL Engerix B 20 µg, produkt 19604", url: "https://rejestrymedyczne.ezdrowie.gov.pl/api/rpl/medicinal-products/19604/characteristic", sections: ["4.1–4.6", "5.1", "6.4–6.6"] },
    { label: "NIZP PZH — Szczepienia.Info", url: "https://szczepienia.pzh.gov.pl/", sections: ["WZW B — wskazania i zalecenia"] },
  ],
  learningPoints: [
    "Engerix B 20 µg ma standardowy schemat 0–1–6 miesięcy; dwa przyspieszone warianty mają różne terminy i wymagania dotyczące czwartej dawki.",
    "Dializowani wymagają schematu czterech podwójnych dawek i monitorowania anty-HBs.",
    "Brak rutynowej dawki przypominającej u immunokompetentnych nie oznacza braku potrzeby monitorowania osób z obniżoną odpornością.",
    "Po ekspozycji HBV potrzebna jest pilna ocena PEP, w tym ewentualnego HBIG.",
  ],
}];


/**
 * Twinrix Adult — combined inactivated HAV + recombinant HBsAg vaccine.
 * Product-specific routine pathway. Not a post-exposure prophylaxis algorithm.
 * Status intentionally remains review-required until independent clinical review.
 */
export const twinrixAdultAlgorithm: QualificationAlgorithm = {
  id: "twinrix-adult",
  pathway: "routine",
  vaccineType: "inactivated",
  productId: "twinrix-adult",
  vaccine: "WZW A + WZW B",
  product: "Twinrix Adult",
  version: "1.0.0",
  checkedAt: "2026-12-01",
  status: "draft_requires_pharmacist_review",
  indicationSummary: "Czynne uodparnianie wcześniej nieuodpornionych dorosłych przeciw WZW A i WZW B, gdy występuje narażenie na oba wirusy. Preparat skojarzony zawiera inaktywowany HAV i rekombinowany HBsAg. Nie jest przeznaczony do profilaktyki poekspozycyjnej, np. po zakłuciu igłą.",
  questions: [
    ...commonQuestions.filter((question) => question.id !== "previous-dose"),
    { id: "twinrix-adult-18-plus", evidenceRequirement: "patient_reported_allowed", text: "Czy pacjent ukończył 18 lat?", purpose: "Apteczna ścieżka APS dotyczy dorosłych. ChPL Twinrix Adult obejmuje osoby od ukończenia 16 lat, ale osoby niepełnoletnie wymagają odrębnej ścieżki." },
    { id: "twinrix-dual-indication", evidenceRequirement: "patient_reported_allowed", text: "Czy pacjent jest narażony zarówno na WZW A, jak i WZW B i nie ma udokumentowanego uodpornienia przeciw obu zakażeniom?", purpose: "Ustal ryzyko podróżne, zawodowe, medyczne i indywidualne. Preparat skojarzony jest wskazany u wcześniej nieuodpornionych osób narażonych na oba wirusy; jeśli wskazanie dotyczy tylko jednego wirusa, rozważ właściwy preparat monowalentny." },
    { id: "twinrix-prior-vaccine", evidenceRequirement: "documented", text: "Czy pacjent otrzymał wcześniej jakiekolwiek dawki Twinrix lub szczepionek monowalentnych przeciw WZW A albo WZW B?", purpose: "Odtwórz nazwy produktów, daty i liczbę dawek. Rozpoczęty cykl Twinrix należy dokończyć tym samym preparatem. Nie zakładaj automatycznej zamienności po wcześniejszych dawkach monowalentnych." },
    { id: "twinrix-schedule", evidenceRequirement: "patient_reported_allowed", text: "Czy wymagany jest wyjątkowy, przyspieszony schemat przed podróżą, ponieważ nie można zastosować schematu 0, 1 i 6 miesięcy?", purpose: "Schemat przyspieszony 0, 7, 21 dni jest przeznaczony wyłącznie dla wyjątkowych sytuacji u dorosłych; po nim zaleca się czwartą dawkę po 12 miesiącach od pierwszej." },
    { id: "twinrix-hav-hbv-serology", evidenceRequirement: "documented", text: "Czy dostępne są wyniki badań serologicznych WZW A lub WZW B albo rozpoznanie przebytego/aktywnego zakażenia?", purpose: "Jeżeli wyniki są dostępne, zweryfikuj HBsAg, anty-HBc, anty-HBs i — zależnie od sytuacji — anty-HAV IgG w kontekście klinicznym. Nie interpretuj pojedynczego wyniku bez oceny lekarskiej; szczepionka nie leczy aktywnego zakażenia." },
    { id: "twinrix-immunocompromise", evidenceRequirement: "patient_reported_allowed", text: "Czy pacjent ma niedobór odporności, jest leczony immunosupresyjnie lub jest dializowany?", purpose: "ChPL wskazuje, że odpowiedź może być niewystarczająca, a standardowy cykl może nie zapewnić ochronnych mian. Wymaga planu badań serologicznych i ewentualnych dodatkowych dawek zgodnie z zaleceniami specjalistycznymi." },
    { id: "twinrix-pregnancy", evidenceRequirement: "patient_reported_allowed", text: "Czy pacjentka jest w ciąży lub może być w ciąży?", purpose: "ChPL zaleca odłożenie szczepienia do czasu po porodzie, o ile nie ma pilnej potrzeby uodpornienia matki przeciw HBV. Wymaga indywidualnej oceny korzyści i ryzyka." },
    { id: "twinrix-breastfeeding", evidenceRequirement: "patient_reported_allowed", text: "Czy pacjentka karmi piersią?", purpose: "Brak danych o przenikaniu szczepionki do mleka. Decyzję podejmuje się po uwzględnieniu korzyści karmienia piersią i korzyści szczepienia dla matki." },
    { id: "twinrix-acute-fever", evidenceRequirement: "patient_reported_allowed", text: "Czy występuje obecnie ostra, ciężka choroba przebiegająca z gorączką?", purpose: "ChPL nakazuje odroczyć podanie podczas ostrej i ciężkiej choroby z gorączką. Łagodna infekcja bez ciężkiego przebiegu nie jest automatycznie przeciwwskazaniem." },
    { id: "twinrix-allergy-neomycin", evidenceRequirement: "documented", text: "Czy wystąpiła ciężka reakcja alergiczna na neomycynę, składniki Twinrix lub wcześniejszą szczepionkę przeciw WZW A albo WZW B?", purpose: "Nadwrażliwość na substancje czynne, substancje pomocnicze, neomycynę lub wcześniejsza nadwrażliwość po szczepionkach HAV/HBV stanowi przeciwwskazanie. Zweryfikuj dokumentację." },
    { id: "twinrix-bleeding-risk", evidenceRequirement: "patient_reported_allowed", text: "Czy pacjent ma małopłytkowość, zaburzenia krzepnięcia lub przyjmuje leki przeciwkrzepliwe?", purpose: "Standardowo podaje się domięśniowo. Wyjątkowo przy małopłytkowości lub zaburzeniach krzepnięcia ChPL dopuszcza podanie podskórne, ale odpowiedź immunologiczna może być mniej optymalna." },
    { id: "twinrix-pep", evidenceRequirement: "patient_reported_allowed", text: "Czy powodem zgłoszenia jest świeża ekspozycja, np. zakłucie igłą, kontakt z krwią lub kontakt z osobą zakażoną?", purpose: "Twinrix Adult nie jest zalecany do profilaktyki poekspozycyjnej. Nie prowadź rutynowej ścieżki; pilnie skieruj do właściwego postępowania poekspozycyjnego." },
  ],
  rules: [
    ...commonRules,
    { id: "twinrix-under-18", when: [{ questionId: "twinrix-adult-18-plus", answer: "no" }], outcome: "medical_review", explanation: "Pacjent nie ukończył 18 lat. Zakończ apteczną ścieżkę dla dorosłych; ChPL obejmuje osoby od 16 lat, ale wymaga to odrębnej ścieżki.", source: "Katalog szczepień aptecznych dla dorosłych; ChPL Twinrix Adult, punkt 4.1." },
    { id: "twinrix-no-dual-indication", when: [{ questionId: "twinrix-dual-indication", answer: "no" }], outcome: "verify_eligibility", explanation: "Nie potwierdzono wskazania do jednoczesnego uodpornienia przeciw HAV i HBV. Zweryfikuj, czy właściwsza jest szczepionka monowalentna lub czy istnieje inne wskazanie.", source: "ChPL Twinrix Adult, punkt 4.1." },
    { id: "twinrix-prior-vaccine", when: [{ questionId: "twinrix-prior-vaccine", answer: "yes" }], outcome: "verify_eligibility", explanation: "Odtwórz pełną historię. Rozpoczęty cykl Twinrix należy dokończyć tym samym preparatem. Po wcześniejszych dawkach monowalentnych lub niepełnym/nieznanym cyklu nie dobieraj automatycznie kolejnej dawki — zweryfikuj zalecenia dla obu antygenów.", source: "ChPL Twinrix Adult, punkt 4.2." },
    { id: "twinrix-serology", when: [{ questionId: "twinrix-hav-hbv-serology", answer: "yes" }], outcome: "verify_eligibility", explanation: "Przed decyzją zweryfikuj dokumentację i znaczenie wyników serologicznych. Podejrzenie lub rozpoznanie aktywnego WZW wymaga oceny lekarskiej; szczepionka nie leczy zakażenia.", source: "ChPL Twinrix Adult, punkty 4.1 i 4.4." },
    { id: "twinrix-immunocompromise", when: [{ questionId: "twinrix-immunocompromise", answer: "yes" }], outcome: "medical_review", explanation: "U pacjentów dializowanych lub z zaburzoną odpornością standardowy cykl może nie zapewnić odpowiednich mian anty-HAV i anty-HBs. Wymagany jest indywidualny plan serologii i ewentualnych dodatkowych dawek.", source: "ChPL Twinrix Adult, punkty 4.2 i 4.4." },
    { id: "twinrix-pregnancy", when: [{ questionId: "twinrix-pregnancy", answer: "yes" }], outcome: "medical_review", explanation: "ChPL zaleca odłożenie szczepienia do czasu po porodzie, chyba że występuje pilna potrzeba uodpornienia matki przeciw HBV. Wymagana indywidualna ocena korzyści i ryzyka.", source: "ChPL Twinrix Adult, punkt 4.6." },
    { id: "twinrix-acute-fever", when: [{ questionId: "twinrix-acute-fever", answer: "yes" }], outcome: "defer_and_reassess", explanation: "Odrocz szczepienie w trakcie ostrej, ciężkiej choroby przebiegającej z gorączką. Ponownie oceń po ustąpieniu ostrej fazy.", source: "ChPL Twinrix Adult, punkt 4.3." },
    { id: "twinrix-allergy", when: [{ questionId: "twinrix-allergy-neomycin", answer: "yes" }], outcome: "do_not_vaccinate", explanation: "Nadwrażliwość na składniki czynne/pomocnicze, neomycynę lub wcześniejsza nadwrażliwość po szczepionce HAV/HBV jest przeciwwskazaniem. Nie podawaj Twinrix Adult.", source: "ChPL Twinrix Adult, punkt 4.3." },
    { id: "twinrix-bleeding-risk", when: [{ questionId: "twinrix-bleeding-risk", answer: "yes" }], outcome: "verify_eligibility", explanation: "Ustal rozpoznanie i leczenie. ChPL wyjątkowo dopuszcza drogę podskórną przy małopłytkowości lub zaburzeniach krzepnięcia, z zastrzeżeniem możliwości słabszej odpowiedzi immunologicznej. Wymaga oceny osoby wykonującej szczepienie.", source: "ChPL Twinrix Adult, punkty 4.2 i 4.4." },
    { id: "twinrix-pep", when: [{ questionId: "twinrix-pep", answer: "yes" }], outcome: "medical_review", explanation: "Twinrix Adult nie jest zalecany do profilaktyki poekspozycyjnej, np. po zakłuciu igłą. Zakończ rutynowy algorytm i pilnie skieruj do właściwej ścieżki PEP.", source: "ChPL Twinrix Adult, punkt 4.4." },
    { id: "twinrix-accelerated", when: [{ questionId: "twinrix-schedule", answer: "yes" }], outcome: "verify_eligibility", explanation: "Wyjątkowy schemat dla dorosłych: 1 ml domięśniowo w dniach 0, 7 i 21; zalecana czwarta dawka po 12 miesiącach od pierwszej. Stosuj tylko gdy wymagane jest szybkie szczepienie i nie można zastosować schematu 0, 1, 6 miesięcy.", source: "ChPL Twinrix Adult, punkt 4.2." },
    { id: "twinrix-proceed", when: [{ questionId: "twinrix-adult-18-plus", answer: "yes" }, { questionId: "twinrix-dual-indication", answer: "yes" }, { questionId: "twinrix-prior-vaccine", answer: "no" }, { questionId: "twinrix-schedule", answer: "no" }, { questionId: "twinrix-hav-hbv-serology", answer: "no" }, { questionId: "twinrix-immunocompromise", answer: "no" }, { questionId: "twinrix-pregnancy", answer: "no" }, { questionId: "twinrix-breastfeeding", answer: "no" }, { questionId: "twinrix-acute-fever", answer: "no" }, { questionId: "twinrix-allergy-neomycin", answer: "no" }, { questionId: "twinrix-bleeding-risk", answer: "no" }, { questionId: "twinrix-pep", answer: "no" }], outcome: "proceed_to_full_assessment", explanation: "Wstępny przesiew nie wykazał opisanych przeszkód. Standardowy schemat Twinrix Adult: 1 ml domięśniowo w miesiącach 0, 1 i 6. Przejdź do pełnej oceny farmaceutycznej, potwierdź wskazanie do obu antygenów, historię szczepień, aktualną ChPL i uprawnienia. To nie jest automatyczna zgoda na podanie.", source: "ChPL Twinrix Adult, punkty 4.1–4.6." },
  ],
  alwaysVerify: [
    "Twinrix Adult zawiera 720 jednostek ELISA inaktywowanego HAV i 20 µg rekombinowanego HBsAg w dawce 1 ml.",
    "Wskazanie ChPL: wcześniej nieuodpornieni dorośli i młodzież od ukończenia 16 lat narażeni na HAV i HBV. Ścieżka apteczna APS obejmuje osoby ≥18 lat.",
    "Schemat standardowy: 1 ml domięśniowo w miesiącach 0, 1 i 6.",
    "Schemat przyspieszony wyłącznie w wyjątkowych sytuacjach u dorosłych: 1 ml domięśniowo w dniach 0, 7 i 21; zalecana dawka czwarta po 12 miesiącach od pierwszej dawki.",
    "Rozpoczęty cykl podstawowy Twinrix należy dokończyć tym samym preparatem.",
    "Nie zakładaj automatycznej zamienności po dawkach monowalentnych HAV/HBV. Odtwórz produkty i schematy; rozważ serologię zgodnie z zaleceniami.",
    "Nie ma ustalonego rutynowego obowiązku dawek przypominających u immunokompetentnych osób, które prawidłowo odpowiedziały na pełny cykl. W grupach ryzyka, np. hemodializowanych lub z zaburzeniami odporności, kontroluj anty-HBs; poziom ≥10 j.m./l jest wskazanym poziomem ochronnym.",
    "U dializowanych lub z zaburzoną odpornością standardowy cykl może być niewystarczający; mogą być potrzebne dodatkowe dawki i badania serologiczne.",
    "Przeciwwskazania: nadwrażliwość na substancje czynne, składniki pomocnicze, neomycynę lub wcześniejsza nadwrażliwość po szczepionkach HAV i/lub HBV.",
    "Odroczyć podczas ostrej, ciężkiej choroby przebiegającej z gorączką.",
    "Ciąża: zaleca się odłożenie do czasu po porodzie, chyba że istnieje pilna potrzeba uodpornienia przeciw HBV; wymagana indywidualna ocena.",
    "Karmienie piersią: brak danych o wydzielaniu do mleka; decyzja po rozważeniu korzyści dla dziecka i matki.",
    "Standardowa droga podania domięśniowo w mięsień naramienny. Wyjątkowo podskórnie przy małopłytkowości/zaburzeniach krzepnięcia, z możliwością słabszej odpowiedzi.",
    "Nie podawać donaczyniowo, śródskórnie ani domięśniowo w okolicę pośladkową.",
    "Twinrix Adult nie jest zalecany do profilaktyki poekspozycyjnej, np. po zakłuciu igłą. PEP wymaga odrębnego pilnego algorytmu.",
    "Nie chroni przed WZW C, WZW E ani innymi przyczynami zapalenia wątroby; nie leczy aktywnego zakażenia HAV/HBV.",
    "Przechowywanie 2–8°C, nie zamrażać, chronić przed światłem. Zapisać nazwę i numer serii produktu biologicznego.",
    "Zapewnić możliwość natychmiastowego leczenia anafilaksji i postępowanie zapobiegające urazom w razie omdlenia.",
  ],
  sources: [
    { label: "GSK Polska — ChPL Twinrix Adult, aktualizacja 04.08.2026", url: "https://pl.gsk.com/media/p5mnk1z3/twinrix-adult-druki-pl-h-0112-29_07_2026.pdf", sections: ["4.1–4.6", "5.1", "6.1–6.6"] },
    { label: "EMA — Twinrix Adult, informacja o produkcie", url: "https://www.ema.europa.eu/pl/documents/product-information/twinrix-adult-epar-product-information_pl.pdf", sections: ["ChPL"] },
    { label: "NIZP PZH — lista szczepionek i ChPL", url: "https://szczepienia.pzh.gov.pl/dla-lekarzy/lista-szczepionek-oraz-chpl-do-pobrania-2/", sections: ["WZW A", "WZW B", "Twinrix Adult"] },
  ],
  learningPoints: [
    "Twinrix Adult łączy inaktywowany HAV i rekombinowany antygen HBsAg; jest przeznaczony dla osób narażonych na oba wirusy.",
    "Schemat standardowy 0–1–6 miesięcy różni się od wyjątkowego przyspieszonego 0–7–21 dni + dawka w 12. miesiącu.",
    "Nie przerywaj i nie zamieniaj rozpoczętego cyklu Twinrix bez sprawdzenia ChPL i zaleceń.",
    "U pacjentów dializowanych i z zaburzoną odpornością odpowiedź może być słabsza; potrzebna jest serologia i indywidualne dawkowanie.",
    "Nie używaj Twinrix jako PEP po zakłuciu igłą lub innej ekspozycji.",
  ],
};

export const varicellaVaccineAlgorithms: QualificationAlgorithm[] = [
  createDraft({
    id: "varicella-adults", vaccine: "Ospa wietrzna",
    product: "Szczepionka przeciw ospie wietrznej — produkt do wyboru",
    vaccineType: "live_attenuated",
    summary: "Przesiew przed szczepieniem żywą szczepionką przeciw ospie wietrznej. Kluczowe jest ustalenie dowodów odporności, ciąży, immunosupresji i historii preparatów krwi.",
    extraQuestion: "Czy pacjent nie chorował na ospę wietrzną i nie ma udokumentowanego szczepienia ani innego wiarygodnego dowodu odporności?",
    extraPurpose: "Ustal przebycie choroby, liczbę i daty dawek, dokumentację odporności oraz ewentualny kontakt z osobą chorą. Nie zakładaj podatności wyłącznie na podstawie braku pamięci.",
    live: true,
    sources: registrySources,
  }),
];

export const tetanusDiphtheriaVaccineAlgorithms: QualificationAlgorithm[] = [
  createDraft({
    id: "td-adult-booster", vaccine: "Błonica i tężec (Td)",
    product: "Szczepionka Td — produkt do wyboru",
    vaccineType: "inactivated",
    summary: "Rutynowe szczepienie przypominające przeciw błonicy i tężcowi u dorosłych. Nie zastępuje indywidualnego postępowania po zranieniu ani schematu uzupełniającego przy nieznanej historii szczepień.",
    extraQuestion: "Czy zbliża się termin dawki przypominającej przeciw błonicy i tężcowi lub istnieje wskazanie do uzupełnienia szczepień?",
    extraPurpose: "Ustal datę ostatniej dawki, pełność szczepienia podstawowego, rodzaj poprzedniego preparatu oraz czy sytuacja dotyczy rutynowej profilaktyki, czy ekspozycji/zranienia.",
    sources: registrySources,
  }),
];

export const typhoidVaccineAlgorithms: QualificationAlgorithm[] = [
  {
    id: "typhoid-adults",
    pathway: "routine",
    vaccineType: "inactivated",
    productId: "typhim-vi-22441",
    vaccine: "Dur brzuszny",
    product: "Typhim Vi — iniekcyjna szczepionka polisacharydowa Vi",
    version: "1.0.0",
    checkedAt: "2026-12-01",
    status: "draft_requires_pharmacist_review",
    indicationSummary: "Czynne uodparnianie przeciw durowi brzusznemu u dorosłych, w szczególności przed podróżą do regionów endemicznych oraz w innych grupach narażonych. Moduł dotyczy wyłącznie iniekcyjnej szczepionki polisacharydowej Vi; nie obejmuje doustnej żywej szczepionki Ty21a (Vivotif) ani profilaktyki poekspozycyjnej.",
    questions: [
      ...commonQuestions.filter((question) => question.id !== "previous-dose"),
      { id: "typhim-adult-18-plus", evidenceRequirement: "patient_reported_allowed", text: "Czy pacjent ukończył 18 lat?", purpose: "Apteczna ścieżka w APS dotyczy dorosłych. ChPL Typhim Vi obejmuje także młodzież i dzieci po ukończeniu 2 lat, ale wymaga to odrębnej ścieżki." },
      { id: "typhim-travel-indication", evidenceRequirement: "patient_reported_allowed", text: "Czy pacjent ma wskazanie do szczepienia, np. podróż do regionu endemicznego, pobyt w warunkach zwiększonego ryzyka lub narażenie zawodowe?", purpose: "Ustal kraje i regiony, daty podróży, charakter pobytu, dostęp do bezpiecznej wody i żywności oraz aktualne zalecenia medycyny podróży. Samo szczepienie nie zastępuje higieny." },
      { id: "typhim-travel-date", evidenceRequirement: "patient_reported_allowed", text: "Czy do potencjalnej ekspozycji pozostało mniej niż 14 dni?", purpose: "ChPL opisuje pojawienie się odporności po około 1–3 tygodniach; planuj szczepienie z odpowiednim wyprzedzeniem. Przy krótkim terminie nie obiecuj ochrony przed wyjazdem." },
      { id: "typhim-prior-dose", evidenceRequirement: "documented", text: "Czy pacjent otrzymał wcześniej Typhim Vi lub inną szczepionkę przeciw durowi brzusznemu?", purpose: "Ustal dokładny produkt, datę, dawkę i drogę podania. Dla Typhim Vi dawka przypominająca jest zalecana co 3 lata, jeśli ryzyko nadal występuje. Nie przenoś schematu Vivotif." },
      { id: "typhim-immunosuppression", evidenceRequirement: "patient_reported_allowed", text: "Czy pacjent ma niedobór odporności albo jest w trakcie leczenia immunosupresyjnego?", purpose: "Immunogenność może być obniżona. ChPL zaleca odroczenie do zakończenia leczenia lub wyzdrowienia, ale w przewlekłym niedoborze odporności, np. HIV, szczepienie jest zalecane mimo możliwej słabszej odpowiedzi. Wymaga indywidualnej oceny." },
      { id: "typhim-pregnancy", evidenceRequirement: "patient_reported_allowed", text: "Czy pacjentka jest w ciąży lub może być w ciąży?", purpose: "ChPL nie zaleca rutynowego stosowania w ciąży; podanie tylko w razie konieczności po rozważeniu ryzyka i korzyści." },
      { id: "typhim-acute-fever", evidenceRequirement: "patient_reported_allowed", text: "Czy występuje obecnie ostra choroba z gorączką?", purpose: "ChPL nakazuje przełożyć szczepienie w przypadku ostrej choroby z gorączką." },
      { id: "typhim-bleeding-risk", evidenceRequirement: "patient_reported_allowed", text: "Czy występuje małopłytkowość, zaburzenie krzepnięcia lub leczenie przeciwkrzepliwe?", purpose: "Przy małopłytkowości lub zaburzeniach krzepnięcia ChPL wskazuje drogę podskórną. Ustal rozpoznanie, leki i ryzyko krwawienia; nie traktuj tego automatycznie jako przeciwwskazania." },
      { id: "typhim-component-allergy", evidenceRequirement: "documented", text: "Czy wystąpiła nadwrażliwość na składniki Typhim Vi, formaldehyd lub kazeinę, albo ciężka reakcja po wcześniejszej dawce?", purpose: "ChPL wymienia nadwrażliwość na substancję czynną, substancje pomocnicze, formaldehyd lub kazeinę (możliwe śladowe pozostałości) jako przeciwwskazanie. Zweryfikuj dokumentację." },
      { id: "typhim-exposure-not-routine", evidenceRequirement: "patient_reported_allowed", text: "Czy chodzi o rutynowe szczepienie przed podróżą, a nie o kontakt z osobą chorą lub podejrzenie zakażenia?", purpose: "Szczepionka nie leczy zakażenia i nie jest samodzielną profilaktyką poekspozycyjną. Podejrzenie duru lub kontakt wymagający pilnej oceny należy skierować do lekarza." },
    ],
    rules: [
      ...commonRules,
      { id: "typhim-under-18", when: [{ questionId: "typhim-adult-18-plus", answer: "no" }], outcome: "medical_review", explanation: "Pacjent nie ukończył 18 lat. Zakończ apteczną ścieżkę dla dorosłych i skieruj do właściwej ścieżki pediatrycznej. ChPL Typhim Vi obejmuje dzieci po ukończeniu 2 lat.", source: "Katalog szczepień aptecznych dla dorosłych; ChPL Typhim Vi, punkty 4.1–4.2." },
      { id: "typhim-no-indication", when: [{ questionId: "typhim-travel-indication", answer: "no" }], outcome: "verify_eligibility", explanation: "Nie ustalono wskazania do szczepienia. Zweryfikuj aktualne zalecenia podróżne i indywidualne czynniki ryzyka przed kontynuacją.", source: "ChPL Typhim Vi, punkt 4.1." },
      { id: "typhim-short-travel-window", when: [{ questionId: "typhim-travel-date", answer: "yes" }], outcome: "verify_eligibility", explanation: "Do ekspozycji pozostało mniej niż 14 dni. ChPL wskazuje, że odporność pojawia się po około 1–3 tygodniach; nie zakładaj pełnej ochrony przed wyjazdem. Pilnie zweryfikuj alternatywy z medycyną podróży.", source: "ChPL Typhim Vi, punkt 5.1." },
      { id: "typhim-immunosuppression", when: [{ questionId: "typhim-immunosuppression", answer: "yes" }], outcome: "medical_review", explanation: "Immunosupresja lub niedobór odporności może obniżyć immunogenność. ChPL zaleca odroczenie do zakończenia leczenia lub wyzdrowienia, natomiast w przewlekłym niedoborze odporności, np. HIV, szczepienie jest zalecane mimo możliwej ograniczonej odpowiedzi. Wstrzymaj standardową ścieżkę i skieruj do indywidualnej oceny lekarskiej.", source: "ChPL Typhim Vi, punkt 4.4." },
      { id: "typhim-pregnancy", when: [{ questionId: "typhim-pregnancy", answer: "yes" }], outcome: "medical_review", explanation: "ChPL nie zaleca stosowania w ciąży. Podanie może być rozważone tylko w razie konieczności po ocenie ryzyka i korzyści; nie kontynuuj standardowej ścieżki aptecznej.", source: "ChPL Typhim Vi, punkt 4.6." },
      { id: "typhim-fever", when: [{ questionId: "typhim-acute-fever", answer: "yes" }], outcome: "defer_and_reassess", explanation: "Odrocz szczepienie do ustąpienia ostrej choroby z gorączką i ponownie oceń pacjenta.", source: "ChPL Typhim Vi, punkt 4.3." },
      { id: "typhim-bleeding-risk", when: [{ questionId: "typhim-bleeding-risk", answer: "yes" }], outcome: "verify_eligibility", explanation: "Przy małopłytkowości lub zaburzeniach krzepnięcia ChPL wskazuje podanie podskórne. Ustal dokładny stan kliniczny i leczenie; sposób podania i bezpieczeństwo wymagają oceny osoby wykonującej szczepienie. Nie podawaj domięśniowo bez uwzględnienia tego ryzyka.", source: "ChPL Typhim Vi, punkt 4.4." },
      { id: "typhim-component-allergy", when: [{ questionId: "typhim-component-allergy", answer: "yes" }], outcome: "do_not_vaccinate", explanation: "Nadwrażliwość na substancję czynną, składnik pomocniczy, formaldehyd lub kazeinę jest przeciwwskazaniem do Typhim Vi. Nie podawaj tego produktu; skieruj do lekarza w celu oceny dalszego postępowania.", source: "ChPL Typhim Vi, punkt 4.3." },
      { id: "typhim-suspected-infection", when: [{ questionId: "typhim-exposure-not-routine", answer: "no" }], outcome: "medical_review", explanation: "To nie jest rutynowa ścieżka szczepienia. Podejrzenie zakażenia lub kontakt wymagający profilaktyki poekspozycyjnej wymaga pilnej oceny lekarskiej; szczepionka nie leczy duru i nie zastępuje takiej oceny.", source: "ChPL Typhim Vi, punkty 4.1 i 5.1; zasady postępowania klinicznego." },
      { id: "typhim-prior-dose", when: [{ questionId: "typhim-prior-dose", answer: "yes" }], outcome: "verify_eligibility", explanation: "Zweryfikuj datę i rodzaj poprzedniej szczepionki. Dla Typhim Vi dawkę przypominającą podaje się co 3 lata, jeśli narażenie nadal występuje. Nie stosuj schematu Vivotif (3 kapsułki) do preparatu iniekcyjnego.", source: "ChPL Typhim Vi, punkt 4.2." },
      { id: "typhim-proceed", when: [{ questionId: "typhim-adult-18-plus", answer: "yes" }, { questionId: "typhim-travel-indication", answer: "yes" }, { questionId: "typhim-travel-date", answer: "no" }, { questionId: "typhim-prior-dose", answer: "no" }, { questionId: "typhim-immunosuppression", answer: "no" }, { questionId: "typhim-pregnancy", answer: "no" }, { questionId: "typhim-acute-fever", answer: "no" }, { questionId: "typhim-bleeding-risk", answer: "no" }, { questionId: "typhim-component-allergy", answer: "no" }, { questionId: "typhim-exposure-not-routine", answer: "yes" }], outcome: "proceed_to_full_assessment", explanation: "Wstępny przesiew nie wykazał opisanych przeszkód. Przejdź do pełnej oceny farmaceutycznej i potwierdź aktualną ChPL oraz uprawnienia. Schemat Typhim Vi: jedna dawka 0,5 ml; dawka przypominająca co 3 lata, jeśli ryzyko utrzymuje się. Podanie domięśniowe lub podskórne; przy małopłytkowości/zaburzeniach krzepnięcia podskórnie. To nie jest automatyczna zgoda na podanie.", source: "ChPL Typhim Vi, punkty 4.1–4.6." },
    ],
    alwaysVerify: [
      "Produkt: Typhim Vi, polisacharyd Vi Salmonella Typhi szczep Ty2, 25 µg w 0,5 ml; iniekcyjna szczepionka nieżywa.",
      "Wskazanie: zapobieganie durowi brzusznemu, szczególnie podróże do regionów endemicznych, migranci oraz personel medyczny i wojskowy.",
      "Schemat: jedna dawka 0,5 ml; powtarzać co 3 lata, jeśli ryzyko zakażenia nadal występuje.",
      "Droga podania: domięśniowo lub podskórnie; nie podawać donaczyniowo.",
      "Przy małopłytkowości lub zaburzeniach krzepnięcia ChPL wymaga drogi podskórnej.",
      "Odporność pojawia się po około 1–3 tygodniach; nie obiecuj ochrony przy wyjeździe w krótszym terminie.",
      "Nie chroni przed Salmonella Paratyphi A/B ani niedurowymi pałeczkami Salmonella; nie zapewnia pełnej ochrony.",
      "Przeciwwskazanie: nadwrażliwość na substancję czynną, składniki pomocnicze, formaldehyd lub kazeinę (możliwe śladowe pozostałości).",
      "Odroczyć przy ostrej chorobie z gorączką.",
      "Niedobór odporności/immunosupresja: możliwa obniżona odpowiedź; ChPL zaleca odroczenie do zakończenia leczenia/wyzdrowienia, z odrębnym zastrzeżeniem dla przewlekłego niedoboru odporności, np. HIV.",
      "Ciąża: nie zaleca się rutynowego stosowania; wyłącznie w razie konieczności po ocenie ryzyka i korzyści. Karmienie piersią jest dopuszczone w ChPL.",
      "Może być podawany podczas tej samej sesji ze szczepionkami przeciw żółtej gorączce, błonicy, tężcowi, polio, wściekliźnie, meningokokom A/C, WZW A i WZW B — w oddzielne miejsca.",
      "Zapisać nazwę i numer serii produktu biologicznego; zapewnić możliwość leczenia anafilaksji i obserwację po szczepieniu.",
      "Przechowywanie 2–8°C, nie zamrażać; nie mieszać z innymi produktami leczniczymi.",
      "Szczepionka nie jest profilaktyką poekspozycyjną ani leczeniem duru brzusznego. Podejrzenie zakażenia wymaga oceny lekarskiej.",
      "Nie przenosić schematu Vivotif: Typhim Vi to jedna dawka iniekcyjna, Vivotif to trzy kapsułki doustne w dniach 1, 3 i 5.",
    ],
    sources: [
      { label: "URPL — ChPL Typhim Vi, produkt 22441", url: "https://rejestry.ezdrowie.gov.pl/api/rpl/medicinal-products/22441/characteristic", sections: ["4.1–4.8", "5.1", "6.1–6.6"] },
      { label: "NIZP PZH — Szczepienia.Info: dur brzuszny", url: "https://szczepienia.pzh.gov.pl/szczepionki/dur-brzuszny/", sections: ["wskazania i rodzaje szczepionek"] },
    ],
    learningPoints: [
      "Typhim Vi jest nieżywą szczepionką polisacharydową Vi podawaną w jednej dawce 0,5 ml; nie jest zamienna z doustną żywą szczepionką Ty21a.",
      "Dawka przypominająca Typhim Vi jest zalecana co 3 lata tylko wtedy, gdy utrzymuje się ryzyko zakażenia.",
      "Przy zaburzeniach krzepnięcia lub małopłytkowości ChPL wskazuje drogę podskórną.",
      "Szczepienie nie chroni przed S. Paratyphi A/B i nie zastępuje bezpiecznej wody, żywności ani higieny.",
    ],
  },
];
export const yellowFeverVaccineAlgorithms: QualificationAlgorithm[] = [
  createDraft({
    id: "yellow-fever-adults", vaccine: "Żółta gorączka",
    product: "Szczepionka przeciw żółtej gorączce — produkt do potwierdzenia",
    vaccineType: "live_attenuated",
    summary: "Przesiew przed szczepieniem żywą szczepionką przeciw żółtej gorączce. Szczepienie wymaga oceny ryzyka podróży, przeciwwskazań do szczepionki żywej oraz zasad wydawania Międzynarodowego Świadectwa Szczepienia. Nie każda apteczna ścieżka realizacji obejmuje certyfikację.",
    extraQuestion: "Czy pacjent podróżuje do obszaru, w którym szczepienie przeciw żółtej gorączce jest zalecane lub wymagane?",
    extraPurpose: "Ustal dokładny plan podróży, kraje tranzytowe, wymagania wjazdowe i termin wyjazdu. Potwierdź, czy punkt realizacji ma uprawnienia do wykonania szczepienia i wydania certyfikatu.",
    live: true,
    sources: [
      ...registrySources,
      { label: "WHO — International Travel and Health", url: "https://www.who.int/health-topics/yellow-fever", sections: ["country requirements", "contraindications and precautions"] },
    ],
  }),
];

export const polioVaccineAlgorithms: QualificationAlgorithm[] = [
  createDraft({
    id: "polio-ipv-adults", vaccine: "Poliomyelitis (IPV)",
    product: "Inaktywowana szczepionka przeciw poliomyelitis — produkt do potwierdzenia",
    vaccineType: "inactivated",
    summary: "Przesiew przed szczepieniem IPV u dorosłych, w szczególności przed podróżą lub przy niepełnej dokumentacji szczepień. Nie łącz tej ścieżki z Tdap-IPV — produkt skojarzony ma odrębne wskazania i ChPL.",
    extraQuestion: "Czy pacjent ma wskazanie do dawki przypominającej IPV, np. z powodu podróży, ekspozycji lub niepełnego szczepienia?",
    extraPurpose: "Ustal historię szczepienia podstawowego, ostatnią dawkę, cel i termin podróży oraz aktualne zalecenia dla kraju docelowego.",
    sources: [
      ...registrySources,
      { label: "WHO — Poliomyelitis", url: "https://www.who.int/health-topics/poliomyelitis", sections: ["travel vaccination recommendations"] },
    ],
  }),
];

export const meningococcalBVaccineAlgorithms: QualificationAlgorithm[] = [
  createDraft({
    id: "meningococcal-b-adults", vaccine: "Meningokoki grupy B (MenB)",
    product: "Szczepionka MenB — produkt do potwierdzenia",
    vaccineType: "recombinant",
    summary: "Przesiew przed szczepieniem przeciw meningokokom grupy B. Wskazania zależą od wieku, czynników ryzyka, sytuacji epidemiologicznej i konkretnego produktu; schematy MenB nie są zamienne między preparatami.",
    extraQuestion: "Czy pacjent należy do grupy, której zaleca się szczepienie MenB, lub ma inne wskazanie epidemiologiczne/indywidualne?",
    extraPurpose: "Ustal asplenię, niedobory dopełniacza, leczenie inhibitorami dopełniacza, ekspozycję zawodową, ognisko epidemiczne i planowane podróże. Zweryfikuj wskazanie oraz schemat dla konkretnego preparatu.",
    sources: registrySources,
  }),
];

export const meningococcalACWYVaccineAlgorithms: QualificationAlgorithm[] = [
  createDraft({
    id: "meningococcal-acwy-adults", vaccine: "Meningokoki grup A, C, W, Y (MenACWY)",
    product: "Szczepionka MenACWY — produkt do potwierdzenia",
    vaccineType: "conjugate",
    summary: "Przesiew przed szczepieniem skoniugowaną szczepionką MenACWY. Ustal wskazanie, wcześniejsze dawki, rodzaj preparatu i ewentualne dawki przypominające; nie utożsamiaj MenACWY z MenB.",
    extraQuestion: "Czy pacjent ma wskazanie do szczepienia MenACWY, np. z powodu czynników ryzyka, podróży lub wymagań epidemiologicznych?",
    extraPurpose: "Ustal asplenię, niedobory dopełniacza, leczenie inhibitorami dopełniacza, ekspozycję, podróż i wymagania wjazdowe. Potwierdź konkretny serogrupowy zakres preparatu.",
    sources: [
      ...registrySources,
      { label: "WHO — Meningococcal disease", url: "https://www.who.int/news-room/fact-sheets/detail/meningitis", sections: ["meningococcal disease prevention"] },
    ],
  }),
];

export const tdapIpvVaccineAlgorithms: QualificationAlgorithm[] = [
  createDraft({
    id: "tdap-ipv-adults", vaccine: "Błonica, tężec, krztusiec i poliomyelitis (Tdap-IPV)",
    product: "Szczepionka skojarzona Tdap-IPV — produkt do potwierdzenia",
    vaccineType: "mixed",
    summary: "Odrębna ścieżka dla preparatu skojarzonego Tdap-IPV. Nie utożsamiaj jej z samym Tdap, Td ani monowalentnym IPV. Wskazanie i schemat zależą od konkretnego produktu oraz wcześniejszych dawek wszystkich składników.",
    extraQuestion: "Czy pacjent ma wskazanie do dawki przypominającej lub uzupełniającej preparatem Tdap-IPV, np. z powodu niepełnego szczepienia albo podróży?",
    extraPurpose: "Ustal osobno historię szczepień przeciw błonicy, tężcowi, krztuścowi i polio; sprawdź daty, preparaty, dawki i cel szczepienia. Nie składaj schematu z antygenów bez weryfikacji ChPL.",
    sources: registrySources,
  }),
];


/**
 * Vivotif (Ty21a) is intentionally separate from injectable Typhim Vi.
 * Product-specific rules are based on the Polish SmPC linked below.
 * This remains a pharmacist-review draft, not an autonomous clinical decision.
 */
export const vivotifTyphoidAlgorithm: QualificationAlgorithm = {
  id: "typhoid-vivotif-adults",
  pathway: "routine",
  vaccineType: "live_attenuated",
  productId: "vivotif-38609",
  vaccine: "Dur brzuszny",
  product: "Vivotif — doustna szczepionka żywa Ty21a",
  version: "1.0.0",
  checkedAt: "2026-12-01",
  status: "draft_requires_pharmacist_review",
  indicationSummary: "Doustne czynne uodparnianie przeciw Salmonella Typhi u dorosłych. Vivotif jest odrębnym produktem żywym i nie może być traktowany zamiennie z iniekcyjną szczepionką polisacharydową Vi.",
  questions: [
    ...commonQuestions.filter((question) => question.id !== "previous-dose"),
    { id: "vivotif-adult-18-plus", evidenceRequirement: "patient_reported_allowed", text: "Czy pacjent ukończył 18 lat?", purpose: "Ten moduł dotyczy aptecznej ścieżki dla dorosłych. ChPL obejmuje również dzieci od 5 lat, ale nie rozszerza to zakresu kwalifikacji aptecznej." },
    { id: "vivotif-travel-indication", evidenceRequirement: "patient_reported_allowed", text: "Czy pacjent podróżuje do regionu występowania duru brzusznego lub ma inne wskazanie do szczepienia?", purpose: "Ustal kraj i region, daty pobytu, charakter podróży i aktualne zalecenia medycyny podróży. Szczepienie nie zastępuje higieny żywności i wody." },
    { id: "vivotif-travel-date", evidenceRequirement: "patient_reported_allowed", text: "Czy wyjazd do obszaru endemicznego nastąpi za mniej niż 14 dni?", purpose: "Pełny cykl trzeba ukończyć co najmniej tydzień przed wyjazdem; ochrona rozpoczyna się około 7–10 dni po trzeciej kapsułce. Krótki termin wymaga weryfikacji alternatywnej ścieżki." },
    { id: "vivotif-prior-dose", evidenceRequirement: "documented", text: "Czy pacjent przyjmował wcześniej Vivotif lub inny preparat przeciw durowi brzusznemu?", purpose: "Ustal dokładny produkt, daty wszystkich dawek i ukończenie cyklu. Nie przenoś schematu ani terminu przypominania z iniekcyjnej szczepionki Vi." },
    { id: "vivotif-antibiotics", evidenceRequirement: "patient_reported_allowed", text: "Czy pacjent przyjmuje, niedawno przyjmował lub ma rozpocząć antybiotyk albo sulfonamid o działaniu przeciwbakteryjnym?", purpose: "Ustal nazwę i daty. ChPL wymaga odroczenia podczas leczenia oraz co najmniej 3 dni przed jego rozpoczęciem i po zakończeniu; dla leków długo działających, np. azytromycyny, może być potrzebny dłuższy odstęp." },
    { id: "vivotif-antimalarial", evidenceRequirement: "patient_reported_allowed", text: "Czy pacjent planuje rozpocząć profilaktykę przeciwmalaryczną?", purpose: "Zasadniczo zakończ pełny cykl Vivotif przed profilaktyką malarii i zachowaj co najmniej 3 dni od ostatniej kapsułki do rozpoczęcia profilaktyki; sprawdź konkretny lek." },
    { id: "vivotif-immunosuppression", evidenceRequirement: "patient_reported_allowed", text: "Czy występuje wrodzony lub nabyty niedobór odporności albo leczenie immunosupresyjne lub antymitotyczne?", purpose: "Vivotif jest żywą szczepionką doustną. ChPL wymienia niedobór odporności, w tym związany z leczeniem immunosupresyjnym lub antymitotycznym, jako przeciwwskazanie." },
    { id: "vivotif-pregnancy", evidenceRequirement: "patient_reported_allowed", text: "Czy pacjentka jest w ciąży lub może być w ciąży?", purpose: "ChPL: nie podawać w ciąży, chyba że jest to bezwzględnie konieczne, np. przy zwiększonym ryzyku zakażenia. Wymaga indywidualnej oceny lekarskiej." },
    { id: "vivotif-breastfeeding", evidenceRequirement: "patient_reported_allowed", text: "Czy pacjentka karmi piersią?", purpose: "ChPL: nie podawać w okresie karmienia piersią, chyba że jest to bezwzględnie konieczne. Brak danych klinicznych; wymagana indywidualna ocena." },
    { id: "vivotif-acute-gi", evidenceRequirement: "patient_reported_allowed", text: "Czy obecnie występuje ostra choroba żołądkowo-jelitowa lub gorączka powyżej 38,5°C?", purpose: "ChPL nakazuje odroczyć szczepienie do czasu powrotu do zdrowia." },
    { id: "vivotif-sugar-intolerance", evidenceRequirement: "patient_reported_allowed", text: "Czy rozpoznano dziedziczną nietolerancję galaktozy, wrodzony niedobór laktazy, zespół złego wchłaniania glukozy-galaktozy, nietolerancję fruktozy lub niedobór sacharazy-izomaltazy?", purpose: "Wymienione zaburzenia są przeciwwskazaniem ze względu na zawartość laktozy i sacharozy. Nie utożsamiaj ich automatycznie ze zwykłą nietolerancją laktozy." },
    { id: "vivotif-ingredient-allergy", evidenceRequirement: "documented", text: "Czy wystąpiła nadwrażliwość na Ty21a lub którykolwiek składnik Vivotif, albo reakcja alergiczna po wcześniejszym przyjęciu tego produktu?", purpose: "Zweryfikuj konkretny składnik i opis reakcji. Nadwrażliwość na substancję czynną/składniki oraz reakcja alergiczna po wcześniejszym przyjęciu są przeciwwskazaniami." },
  ],
  rules: [
    ...commonRules,
    { id: "vivotif-under-18", when: [{ questionId: "vivotif-adult-18-plus", answer: "no" }], outcome: "medical_review", explanation: "Pacjent nie ukończył 18 lat. Zakończ apteczną ścieżkę dla dorosłych i skieruj do właściwego punktu/POZ. ChPL Vivotif obejmuje dzieci od 5 lat, ale wymaga to odrębnej ścieżki.", source: "Katalog szczepień aptecznych dla dorosłych; ChPL Vivotif 4.1." },
    { id: "vivotif-immunosuppression", when: [{ questionId: "vivotif-immunosuppression", answer: "yes" }], outcome: "do_not_vaccinate", explanation: "Wrodzony lub nabyty niedobór odporności albo leczenie immunosupresyjne/antymitotyczne stanowi przeciwwskazanie do Vivotif. Nie podawaj; skieruj do lekarza w celu oceny alternatywy.", source: "ChPL Vivotif, punkt 4.3." },
    { id: "vivotif-sugar-intolerance", when: [{ questionId: "vivotif-sugar-intolerance", answer: "yes" }], outcome: "do_not_vaccinate", explanation: "Zgłoszone rozpoznanie znajduje się wśród przeciwwskazań związanych z zawartością laktozy i sacharozy. Nie podawaj Vivotif; zweryfikuj dokumentację i skieruj do lekarza.", source: "ChPL Vivotif, punkt 4.4." },
    { id: "vivotif-ingredient-allergy", when: [{ questionId: "vivotif-ingredient-allergy", answer: "yes" }], outcome: "do_not_vaccinate", explanation: "Nadwrażliwość na substancję czynną/składniki lub reakcja alergiczna po wcześniejszym przyjęciu Vivotif jest przeciwwskazaniem. Nie podawaj produktu.", source: "ChPL Vivotif, punkt 4.3." },
    { id: "vivotif-acute-gi", when: [{ questionId: "vivotif-acute-gi", answer: "yes" }], outcome: "defer_and_reassess", explanation: "Odrocz przyjęcie Vivotif do czasu ustąpienia ostrej choroby gorączkowej lub żołądkowo-jelitowej, a następnie ponownie oceń pacjenta.", source: "ChPL Vivotif, punkt 4.3." },
    { id: "vivotif-pregnancy", when: [{ questionId: "vivotif-pregnancy", answer: "yes" }], outcome: "medical_review", explanation: "Nie prowadź standardowej ścieżki aptecznej. ChPL dopuszcza zastosowanie w ciąży wyłącznie, gdy jest bezwzględnie konieczne; wymagana indywidualna ocena korzyści i ryzyka przez lekarza.", source: "ChPL Vivotif, punkt 4.6." },
    { id: "vivotif-breastfeeding", when: [{ questionId: "vivotif-breastfeeding", answer: "yes" }], outcome: "medical_review", explanation: "Nie prowadź standardowej ścieżki aptecznej. ChPL dopuszcza zastosowanie podczas karmienia piersią wyłącznie, gdy jest bezwzględnie konieczne; wymagana indywidualna ocena.", source: "ChPL Vivotif, punkt 4.6." },
    { id: "vivotif-antibiotics", when: [{ questionId: "vivotif-antibiotics", answer: "yes" }], outcome: "verify_eligibility", explanation: "Nie ustalaj terminu bez sprawdzenia nazwy leku i dat. ChPL wymaga odstępu co najmniej 3 dni przed rozpoczęciem i po zakończeniu antybiotyku/sulfonamidu; dla leków długo działających może być potrzebny dłuższy okres.", source: "ChPL Vivotif, punkt 4.5." },
    { id: "vivotif-antimalarial", when: [{ questionId: "vivotif-antimalarial", answer: "yes" }], outcome: "verify_eligibility", explanation: "Ustal konkretny lek i datę rozpoczęcia. Pełny cykl Vivotif powinien być zakończony przed profilaktyką malarii, z co najmniej 3-dniowym odstępem od ostatniej kapsułki.", source: "ChPL Vivotif, punkt 4.5." },
    { id: "vivotif-prior-dose", when: [{ questionId: "vivotif-prior-dose", answer: "yes" }], outcome: "verify_eligibility", explanation: "Odtwórz udokumentowaną historię Vivotif i innych szczepień przeciw durowi. Dla Vivotif dawkę przypominającą zaleca się po 3 latach i obejmuje ponownie 3 kapsułki w dniach 1, 3 i 5; nie przenoś schematu z Typhim Vi.", source: "ChPL Vivotif, punkt 4.2." },
    { id: "vivotif-short-travel-window", when: [{ questionId: "vivotif-travel-date", answer: "yes" }], outcome: "verify_eligibility", explanation: "Termin jest zbyt krótki, by bezpiecznie zakładać uzyskanie ochrony zgodnie z ChPL. Pełny cykl trzeba ukończyć co najmniej tydzień przed wyjazdem, a ochrona rozpoczyna się około 7–10 dni po trzeciej kapsułce. Zweryfikuj alternatywy w medycynie podróży.", source: "ChPL Vivotif, punkt 4.2." },
    { id: "vivotif-no-indication", when: [{ questionId: "vivotif-travel-indication", answer: "no" }], outcome: "verify_eligibility", explanation: "Nie ustalono wskazania. Nie kieruj do szczepienia bez potwierdzenia ryzyka i aktualnych zaleceń dla podróży.", source: "ChPL Vivotif, punkt 4.1; oficjalne zalecenia medycyny podróży." },
    { id: "vivotif-proceed", when: [{ questionId: "vivotif-adult-18-plus", answer: "yes" }, { questionId: "vivotif-travel-indication", answer: "yes" }, { questionId: "vivotif-travel-date", answer: "no" }, { questionId: "vivotif-prior-dose", answer: "no" }, { questionId: "vivotif-antibiotics", answer: "no" }, { questionId: "vivotif-antimalarial", answer: "no" }, { questionId: "vivotif-immunosuppression", answer: "no" }, { questionId: "vivotif-pregnancy", answer: "no" }, { questionId: "vivotif-breastfeeding", answer: "no" }, { questionId: "vivotif-acute-gi", answer: "no" }, { questionId: "vivotif-sugar-intolerance", answer: "no" }, { questionId: "vivotif-ingredient-allergy", answer: "no" }], outcome: "proceed_to_full_assessment", explanation: "Wstępny przesiew nie wykazał opisanych przeszkód. Przejdź do pełnej oceny farmaceutycznej, sprawdź aktualną ChPL i zalecenia podróżne. Schemat: 1 kapsułka w dniach 1, 3 i 5; na czczo, co najmniej godzinę przed posiłkiem, połknąć bez rozgryzania, popić wodą ≤37°C. To nie jest automatyczna zgoda na podanie.", source: "ChPL Vivotif, punkty 4.1–4.6." },
  ],
  alwaysVerify: [
    "Vivotif jest żywą, doustną szczepionką Ty21a; nie jest zamienny z iniekcyjną szczepionką Vi (np. Typhim Vi).",
    "Apteczna ścieżka w APS dotyczy dorosłych ≥18 lat; ChPL Vivotif obejmuje również dzieci od 5 lat.",
    "Schemat: 1 kapsułka w dniach 1, 3 i 5. Pełny cykl to 3 kapsułki.",
    "Pełny cykl ukończ co najmniej tydzień przed wyjazdem do obszaru endemicznego; ochrona zaczyna się około 7–10 dni po trzeciej kapsułce.",
    "Dawkę przypominającą zaleca się po 3 latach; jest to ponownie pełny cykl 3 kapsułek w dniach 1, 3 i 5.",
    "Przyjmować na czczo, co najmniej godzinę przed posiłkiem; nie żuć; popić zimną/letnią wodą ≤37°C.",
    "Antybiotyki i sulfonamidy: odstęp co najmniej 3 dni przed rozpoczęciem i po zakończeniu; rozważ dłuższy odstęp dla leków długo działających, np. azytromycyny.",
    "Profilaktyka malarii: zakończyć cykl przed jej rozpoczęciem i zachować co najmniej 3 dni od ostatniej kapsułki.",
    "Nie stosować przy niedoborze odporności, leczeniu immunosupresyjnym/antymitotycznym, nadwrażliwości na składniki lub reakcji alergicznej po wcześniejszym Vivotif.",
    "Odroczyć przy ostrej chorobie gorączkowej lub żołądkowo-jelitowej do powrotu do zdrowia.",
    "Ciąża i karmienie piersią: nie stosować, chyba że jest to bezwzględnie konieczne po indywidualnej ocenie korzyści i ryzyka.",
    "Przeciwwskazania metaboliczne obejmują dziedziczną nietolerancję galaktozy, wrodzony niedobór laktazy, zespół złego wchłaniania glukozy-galaktozy, nietolerancję fruktozy i niedobór sacharazy-izomaltazy.",
    "Przechowywanie: 2–8°C, blister w opakowaniu zewnętrznym chroniącym przed światłem; nie stosować uszkodzonych kapsułek/blistra.",
    "Vivotif nie zapewnia pełnej ochrony; pacjent musi przestrzegać zasad higieny żywności i wody. Nie chroni przed S. Paratyphi.",
    "W razie gorączki lub objawów sugerujących dur brzuszny nie prowadź do szczepienia — potrzebna jest pilna ocena lekarska.",
  ],
  sources: [
    { label: "URPL — ChPL Vivotif, produkt 38609", url: "https://rejestry.ezdrowie.gov.pl/api/rpl/medicinal-products/38609/characteristic", sections: ["4.1–4.8", "6.1", "6.3–6.6"] },
    { label: "NIZP PZH — Szczepienia.Info: dur brzuszny", url: "https://szczepienia.pzh.gov.pl/szczepionki/dur-brzuszny/", sections: ["wskazania", "rodzaje szczepionek"] },
  ],
  learningPoints: [
    "Ty21a jest żywą atenuowaną szczepionką doustną; nie przenoś na nią schematów ani przeciwwskazań szczepionki iniekcyjnej Vi.",
    "Trzy kapsułki są konieczne do ukończenia zalecanego cyklu; niepełny cykl nie może być oznaczony jako ukończony.",
    "Szczepienie nie zastępuje bezpiecznej wody, żywności i higieny rąk.",
  ],
};
