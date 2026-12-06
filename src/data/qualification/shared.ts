import type { AlgorithmQuestion, AlgorithmRule } from "./types";

const commonQuestions: AlgorithmQuestion[] = [
  {
    id: "acute-severe-illness", evidenceRequirement: "patient_reported_allowed",
    text: "Czy obecnie występuje umiarkowana lub ciężka ostra choroba albo istotne pogorszenie stanu ogólnego?",
    purpose: "Odpowiedź TAK uruchamia odroczenie i ponowną ocenę. Łagodna infekcja lub niewielka gorączka bez istotnego pogorszenia stanu ogólnego nie powinny być automatycznie traktowane jako przeszkoda; oceń konkretny produkt i pacjenta.",
  },
  {
    id: "severe-allergy-to-product", evidenceRequirement: "patient_reported_allowed",
    text: "Czy po wcześniejszej dawce tego preparatu lub jego składniku wystąpiła ciężka reakcja nadwrażliwości?",
    purpose: "Ustal nazwę preparatu, składnik, objawy, czas wystąpienia, leczenie i dokumentację.",
  },
  {
    id: "uncertain-allergy-history", evidenceRequirement: "patient_reported_allowed",
    text: "Czy występuje niejasna historia ciężkiej alergii lub anafilaksji, której związku z preparatem nie ustalono?",
    purpose: "Wymaga doprecyzowania i oceny składu konkretnego produktu; nie utożsamiaj każdej alergii z przeciwwskazaniem.",
  },
  {
    id: "bleeding-risk", evidenceRequirement: "patient_reported_allowed",
    text: "Czy występuje małopłytkowość, zaburzenie krzepnięcia lub leczenie przeciwkrzepliwe?",
    purpose: "Znaczenie zależy od drogi podania, konkretnego produktu i ryzyka krwawienia; nie jest to automatycznie przeciwwskazanie.",
  },
  {
    id: "previous-dose", evidenceRequirement: "documented",
    text: "Czy pacjent otrzymał wcześniej dawkę tej szczepionki lub szczepionkę przeciw tej samej chorobie? Jeśli tak, kiedy i jaki preparat?",
    purpose: "Sprawdź dokumentację, odstępy, liczbę dawek i możliwość kontynuacji schematu.",
  },
];

const commonRules: AlgorithmRule[] = [
  {
    id: "acute-febrile-illness",
    when: [{ questionId: "acute-severe-illness", answer: "yes" }],
    outcome: "defer_and_reassess",
    explanation: "Odrocz ocenę do czasu poprawy stanu i ponownie przeprowadź kwalifikację. Jeśli objawy są ciężkie lub niepokojące, pacjent wymaga oceny medycznej.",
    source: "ChPL konkretnego produktu, punkt 4.4",
  },
  {
    id: "bleeding-risk-needs-route-review",
    when: [{ questionId: "bleeding-risk", answer: "yes" }],
    outcome: "verify_eligibility",
    explanation: "Ustal, czy chodzi o małopłytkowość, skazę krwotoczną czy leczenie przeciwkrzepliwe. Przed podaniem zweryfikuj drogę podania i środki ostrożności w ChPL konkretnego produktu. Samo zgłoszenie nie jest uniwersalnym przeciwwskazaniem do szczepienia.",
    source: "ChPL konkretnego produktu, punkty 4.2 i 4.4; indywidualna ocena ryzyka krwawienia",
  },
  {
    id: "known-severe-product-hypersensitivity",
    when: [{ questionId: "severe-allergy-to-product", answer: "yes" }],
    outcome: "medical_review",
    explanation: "Zgłoszona ciężka reakcja po tym preparacie lub podejrzenie nadwrażliwości na jego składnik oznacza: wstrzymaj podanie w aptece do czasu wyjaśnienia, nawet jeśli pacjent nie ma dokumentacji. Ustal objawy, czas wystąpienia, leczenie, nazwę produktu i podejrzany składnik. Potwierdzona nadwrażliwość na substancję czynną lub składnik wymieniony w ChPL jest przeciwwskazaniem do podania tego konkretnego produktu (ChPL, punkt 4.3). Nie traktuj braku dokumentacji jako braku reakcji ani nie zakładaj, że konsultacja automatycznie znosi przeciwwskazanie.",
    source: "ChPL konkretnego produktu, punkty 4.3–4.4; dalsze postępowanie wymaga oceny lekarskiej",
  },
  {
    id: "unclear-severe-allergy",
    when: [{ questionId: "uncertain-allergy-history", answer: "yes" }],
    outcome: "medical_review",
    explanation: "Wyjaśnij rodzaj reakcji, podejrzany alergen i związek czasowy. Nie podejmuj decyzji na podstawie samego określenia „alergia”. Wstrzymaj podanie w aptece i skieruj pacjenta do lekarza POZ z dostępną dokumentacją.",
    source: "ChPL konkretnego produktu, punkty 4.3–4.4",
  },
];

export { commonQuestions, commonRules };


// Wspólna warstwa bezpieczeństwa dla szczepionek żywych.
// Reguły ogólne wymagają doprecyzowania w algorytmie konkretnego produktu i jego ChPL.
export const liveVaccineSafetyQuestions: AlgorithmQuestion[] = [
  { id: "pregnancy", evidenceRequirement: "patient_reported_allowed", text: "Czy pacjentka jest w ciąży lub może być w ciąży?", purpose: "Ciąża może być przeciwwskazaniem do szczepionki żywej. Zastosuj reguły i ChPL konkretnego produktu." },
  { id: "severe-immunodeficiency", evidenceRequirement: "patient_reported_allowed", text: "Czy występuje ciężki niedobór odporności albo aktualne leczenie immunosupresyjne?", purpose: "Żywe szczepionki mogą być przeciwwskazane przy określonych niedoborach odporności lub terapiach. Ustal rozpoznanie, lek, dawkę i czas terapii." },
  { id: "blood-products", evidenceRequirement: "patient_reported_allowed", text: "Czy w ostatnim czasie podano krew, preparaty krwi lub immunoglobuliny?", purpose: "Przeciwciała biernie nabyte mogą zaburzać odpowiedź na niektóre żywe szczepionki. Ustal produkt i datę; odstęp zależy od ChPL." },
  { id: "recent-live-vaccine", evidenceRequirement: "patient_reported_allowed", text: "Czy w ostatnim czasie podano inną szczepionkę żywą? Jaki preparat i kiedy?", purpose: "Sprawdź wymagane odstępy między szczepionkami żywymi oraz możliwość podania tego samego dnia zgodnie z ChPL." },
];

export const liveVaccineSafetyRules: AlgorithmRule[] = [
  { id: "live-vaccine-pregnancy", when: [{ questionId: "pregnancy", answer: "yes" }], outcome: "medical_review", explanation: "Ciąża może być przeciwwskazaniem do konkretnej żywej szczepionki. Zatrzymaj decyzję i sprawdź, czy aktualna ChPL danego produktu wymienia ciążę jako przeciwwskazanie; nie przenoś tej reguły automatycznie na wszystkie produkty.", source: "ChPL konkretnej żywej szczepionki, punkty 4.3 i 4.6" },
  { id: "live-vaccine-severe-immunodeficiency", when: [{ questionId: "severe-immunodeficiency", answer: "yes" }], outcome: "medical_review", explanation: "Wstrzymaj decyzję i ustal dokładny rodzaj niedoboru odporności lub immunosupresji. Znaczenie i zakres przeciwwskazania zależą od produktu oraz sytuacji klinicznej.", source: "ChPL konkretnej żywej szczepionki, punkty 4.3–4.4" },
  { id: "live-vaccine-blood-products", when: [{ questionId: "blood-products", answer: "yes" }], outcome: "verify_eligibility", explanation: "Ustal rodzaj preparatu krwi/immunoglobuliny i datę podania. Zweryfikuj wymagany odstęp w ChPL konkretnej szczepionki; zastosuj regułę produktową, jeśli określa odroczenie lub konsultację.", source: "ChPL konkretnej żywej szczepionki, punkt 4.5" },
  { id: "live-vaccine-recent-live-vaccine", when: [{ questionId: "recent-live-vaccine", answer: "yes" }], outcome: "verify_eligibility", explanation: "Wstrzymaj decyzję do czasu ustalenia nazwy poprzedniej szczepionki żywej, daty i drogi podania. Zweryfikuj wymagany odstęp oraz możliwość podania tego samego dnia w ChPL obu produktów. Nie stosuj jednego odstępu jako reguły uniwersalnej.", source: "ChPL obu konkretnych szczepionek, punkty 4.4–4.5; właściwe zalecenia krajowe" },
];
