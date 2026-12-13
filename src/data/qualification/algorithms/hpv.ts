import type { QualificationAlgorithm } from "../types";
import { commonQuestions, commonRules } from "../shared";

const hpvLearningPoints = [
  "HPV obejmuje wiele typów wirusa. Typy wysokiego ryzyka mogą prowadzić do zmian przednowotworowych i nowotworów szyjki macicy, odbytu, sromu, pochwy, prącia oraz części nowotworów głowy i szyi; typy 6 i 11 odpowiadają przede wszystkim za większość kłykcin kończystych.",
  "Gardasil 9 obejmuje typy HPV 6, 11, 16, 18, 31, 33, 45, 52 i 58. Cervarix obejmuje typy 16 i 18. Obie szczepionki są rekombinowane i niezawierające żywego wirusa.",
  "Szczepienie jest profilaktyczne: nie leczy aktywnego zakażenia, dysplazji, raka ani kłykcin. Przebyte zakażenie jednym typem nie oznacza braku potencjalnej korzyści wobec pozostałych typów objętych szczepionką.",
  "Szczepienie dotyczy dziewcząt i chłopców. Największą korzyść populacyjną uzyskuje się przed ekspozycją na HPV, ale u dorosłych decyzja może być indywidualna.",
  "Szczepienie nie zastępuje badań przesiewowych szyjki macicy ani diagnostyki zmian. Pacjent powinien kontynuować badania zgodnie z aktualnym programem i zaleceniami lekarza.",
  "Po szczepieniu może wystąpić omdlenie wazowagalne. Szczególnie u młodzieży należy szczepić w bezpiecznej pozycji i obserwować pacjenta przez około 15 minut.",
  "Dawka każdego z preparatów wynosi 0,5 ml domięśniowo. Nie miesza się szczepionek w jednej strzykawce; przy jednoczesnym podaniu stosuje się odrębne miejsca wkłucia.",
];

const commonHpvQuestions = [
  ...commonQuestions.filter((question) => question.id !== "previous-dose"),
  { id: "hpv-adult-18-plus", evidenceRequirement: "patient_reported_allowed" as const, text: "Czy pacjent ukończył 18 lat?", purpose: "Apteczna ścieżka szczepień dotyczy osób dorosłych. Osoby niepełnoletnie kieruj do POZ lub punktu szczepień dzieci." },
  { id: "hpv-age-eligible", evidenceRequirement: "patient_reported_allowed" as const, text: "Czy pacjent ma ukończone 9 lat?", purpose: "Oba preparaty są wskazane od 9. roku życia." },
  { id: "hpv-adult-over26", evidenceRequirement: "patient_reported_allowed" as const, text: "Czy pacjent ma ukończone 27 lat?", purpose: "U osób powyżej 26 lat decyzja o szczepieniu jest indywidualna; oceń potencjalną korzyść, wcześniejszą ekspozycję i oczekiwania pacjenta." },
  { id: "hpv-first-dose-age-under15", evidenceRequirement: "patient_reported_allowed" as const, text: "Czy pierwszą dawkę podano (lub planuje się podać) przed ukończeniem 15. roku życia?", purpose: "Schemat z ChPL zależy od wieku w chwili pierwszej dawki, a nie od aktualnego wieku przy kolejnej dawce." },
  { id: "hpv-previous-doses", evidenceRequirement: "patient_reported_allowed" as const, text: "Czy pacjent otrzymał wcześniej jakąkolwiek dawkę szczepionki przeciw HPV?", purpose: "Ustal, czy rozpoczynasz cykl, czy go kontynuujesz. Nie rozpoczynaj automatycznie całego cyklu od początku." },
  { id: "hpv-dose-records", evidenceRequirement: "documented" as const, text: "Czy dokumentacja wcześniejszych dawek potwierdza nazwę preparatu, daty i liczbę dawek?", purpose: "Pytanie dotyczy osób z wcześniejszym szczepieniem. Nie zakładaj wymienności preparatów.", showWhen: { questionId: "hpv-previous-doses", answer: "yes" as const } },
  { id: "hpv-same-product", evidenceRequirement: "documented" as const, text: "Czy wszystkie wcześniejsze dawki podano tym samym preparatem, który ma być teraz kontynuowany?", purpose: "ChPL zaleca dokończenie cyklu tym samym produktem; dane o zamiennym stosowaniu są ograniczone lub niepotwierdzone.", showWhen: { questionId: "hpv-previous-doses", answer: "yes" as const } },
  { id: "hpv-immunosuppression", evidenceRequirement: "documented" as const, text: "Czy pacjent ma istotne zaburzenia odporności lub przyjmuje leczenie immunosupresyjne?", purpose: "Odpowiedź immunologiczna może być słabsza. Potrzebna jest indywidualna ocena i potwierdzenie schematu." },
  { id: "hpv-pregnancy", evidenceRequirement: "patient_reported_allowed" as const, text: "Czy pacjentka jest w ciąży lub podejrzewa ciążę?", purpose: "Nie rozpoczynaj ani nie kontynuuj planowych dawek w ciąży; odrocz pozostałe dawki do zakończenia ciąży." },
  { id: "hpv-existing-infection", evidenceRequirement: "patient_reported_allowed" as const, text: "Czy pacjent ma rozpoznane zakażenie HPV, nieprawidłowy wynik cytologii/HPV, dysplazję lub kłykciny?", purpose: "Szczepionka nie leczy istniejącej infekcji ani zmian. Sama dodatnia historia HPV nie jest automatycznie przeciwwskazaniem." },
  { id: "hpv-funding", evidenceRequirement: "patient_reported_allowed" as const, text: "Czy pacjent chce skorzystać z finansowania publicznego lub refundacji?", purpose: "Zasady różnią się zależnie od wieku, preparatu, daty rozpoczęcia cyklu i aktualnej dostępności.", required: false },
  { id: "hpv-syncope", evidenceRequirement: "patient_reported_allowed" as const, text: "Czy pacjent wcześniej mdlał podczas iniekcji lub szczepienia?", purpose: "Omdlenie nie jest przeciwwskazaniem, ale wymaga bezpiecznej pozycji i obserwacji po szczepieniu." },
];

const hpvCommonRules = [
  {
    id: "hpv-under-18-pharmacy",
    when: [{ questionId: "hpv-adult-18-plus", answer: "no" as const }],
    outcome: "medical_review" as const,
    explanation: "Pacjent nie ukończył 18 lat. Szczepienia HPV u osób niepełnoletnich realizuje się w POZ lub punkcie szczepień dzieci, nie w aptecznej ścieżce dla dorosłych.",
    source: "GIS — wykaz szczepień realizowanych w aptekach; PSO 2027, część II.A.",
  },
  {
    id: "hpv-existing-infection",
    when: [{ questionId: "hpv-existing-infection", answer: "yes" as const }],
    outcome: "proceed_to_full_assessment" as const,
    explanation: "Rozpoznane zakażenie HPV, dysplazja lub kłykciny nie są same w sobie przeciwwskazaniem. Szczepionka nie leczy istniejącej infekcji ani zmian, ale może chronić przed typami HPV, z którymi pacjent nie miał kontaktu. Kontynuuj diagnostykę i leczenie zgodnie z zaleceniami lekarza.",
    source: "Gardasil 9 / Cervarix ChPL, punkty 4.1 i 5.1; NIZP PZH — HPV.",
  },
  {
    id: "hpv-syncope",
    when: [{ questionId: "hpv-syncope", answer: "yes" as const }],
    outcome: "proceed_to_full_assessment" as const,
    explanation: "Przebyte omdlenie podczas iniekcji nie jest przeciwwskazaniem. Zaplanuj szczepienie w bezpiecznej pozycji i obserwację po podaniu przez około 15 minut.",
    source: "Gardasil 9 / Cervarix ChPL, punkt 4.4.",
  },
  {
    id: "hpv-two-dose-schedule",
    when: [{ questionId: "hpv-first-dose-age-under15", answer: "yes" as const }],
    outcome: "proceed_to_full_assessment" as const,
    explanation: "Pierwszą dawkę podano przed 15. urodzinami. U osób immunokompetentnych stosuje się zwykle schemat 2-dawkowy; potwierdź minimalny odstęp w ChPL. Jeśli odstęp między dwiema dawkami jest krótszy niż 5 miesięcy, potrzebna jest trzecia dawka.",
    source: "Gardasil 9 / Cervarix ChPL, punkt 4.2; PSO 2027.",
  },
  {
    id: "hpv-three-dose-schedule",
    when: [{ questionId: "hpv-first-dose-age-under15", answer: "no" as const }],
    outcome: "proceed_to_full_assessment" as const,
    explanation: "Pierwszą dawkę podano po ukończeniu 15 lat. Zastosuj schemat 3-dawkowy właściwy dla produktu: Gardasil 9 zwykle 0, 2, 6 miesięcy; Cervarix 0, 1, 6 miesięcy. Potwierdź minimalne odstępy w aktualnej ChPL.",
    source: "Gardasil 9 / Cervarix ChPL, punkt 4.2.",
  },
  {
    id: "hpv-continue-same-product",
    when: [
      { questionId: "hpv-previous-doses", answer: "yes" as const },
      { questionId: "hpv-dose-records", answer: "yes" as const },
      { questionId: "hpv-same-product", answer: "yes" as const },
    ],
    outcome: "proceed_to_full_assessment" as const,
    explanation: "Historia dawek i zgodność produktu zostały potwierdzone. Przejdź do pełnej oceny, oblicz brakujące dawki według wieku w chwili pierwszej dawki, dat i ChPL konkretnego preparatu.",
    source: "Gardasil 9 / Cervarix ChPL, punkt 4.2–4.4.",
  },
];

const gardasilRules = [
  ...commonRules,
  ...hpvCommonRules,
  { id: "hpv-under-9", when: [{ questionId: "hpv-age-eligible", answer: "no" as const }], outcome: "verify_eligibility" as const, explanation: "Gardasil 9 jest wskazany od 9. roku życia. Dla młodszych dzieci standardowa ścieżka nie ma zastosowania; zweryfikuj aktualną ChPL.", source: "Gardasil 9 ChPL, punkt 4.1" },
  { id: "hpv-pregnancy", when: [{ questionId: "hpv-pregnancy", answer: "yes" as const }], outcome: "defer_and_reassess" as const, explanation: "Odrocz szczepienie do zakończenia ciąży. Jeśli cykl został rozpoczęty, pozostałe dawki podaj po ciąży.", source: "Gardasil 9 ChPL, punkt 4.6" },
  { id: "hpv-adult-over26", when: [{ questionId: "hpv-adult-over26", answer: "yes" as const }], outcome: "verify_eligibility" as const, explanation: "U osób powyżej 26 lat decyzja o szczepieniu powinna być indywidualna. Omów możliwą korzyść wobec typów HPV, z którymi pacjent nie miał kontaktu, oraz ograniczenia wynikające z wcześniejszej ekspozycji. Szczepionka nie leczy istniejącego zakażenia.", source: "ChPL Gardasil 9, punkt 4.4 i 5.1; zalecenia kliniczne" },
  { id: "hpv-immunosuppression", when: [{ questionId: "hpv-immunosuppression", answer: "yes" as const }], outcome: "medical_review" as const, explanation: "U osób z osłabioną odpornością odpowiedź na szczepienie może być niewystarczająca. Ustal przyczynę i stopień immunosupresji oraz potwierdź schemat; nie traktuj jej jako automatycznego przeciwwskazania.", source: "Gardasil 9 ChPL, punkt 4.4; aktualne zalecenia krajowe" },
  { id: "hpv-bleeding-risk", when: [{ questionId: "bleeding-risk", answer: "yes" as const }], outcome: "medical_review" as const, explanation: "Małopłytkowość, zaburzenia krzepnięcia lub leczenie przeciwkrzepliwe wymagają oceny ryzyka krwawienia po podaniu domięśniowym.", source: "Gardasil 9 ChPL, punkt 4.4" },
  { id: "hpv-dose-history-no-record", when: [{ questionId: "hpv-previous-doses", answer: "yes" as const }, { questionId: "hpv-dose-records", answer: "no" as const }], outcome: "verify_eligibility" as const, explanation: "Nie ustalono preparatu, dat lub liczby dawek. Odtwórz historię szczepienia przed kontynuacją.", source: "Gardasil 9 ChPL, punkt 4.2–4.4" },
  { id: "hpv-dose-history-unconfirmed", when: [{ questionId: "hpv-previous-doses", answer: "yes" as const }, { questionId: "hpv-dose-records", answer: "unknown" as const }], outcome: "verify_eligibility" as const, explanation: "Historia dawek wymaga potwierdzenia. Zweryfikuj produkt i daty przed kontynuacją.", source: "Gardasil 9 ChPL, punkt 4.2–4.4" },
  { id: "hpv-mixed-products", when: [{ questionId: "hpv-previous-doses", answer: "yes" as const }, { questionId: "hpv-same-product", answer: "no" as const }], outcome: "medical_review" as const, explanation: "Wcześniejsze dawki podano innym preparatem HPV. Nie zakładaj wymienności Gardasil 9 i Cervarix; ustal dalszy schemat na podstawie dokumentacji, ChPL i zaleceń lekarza.", source: "Gardasil 9 ChPL, punkt 4.2 i 4.4" },
  { id: "hpv-mixed-products-unknown", when: [{ questionId: "hpv-previous-doses", answer: "yes" as const }, { questionId: "hpv-same-product", answer: "unknown" as const }], outcome: "verify_eligibility" as const, explanation: "Nie potwierdzono, czy wcześniejsze dawki były tym samym preparatem. Odtwórz historię przed ustaleniem kolejnej dawki.", source: "Gardasil 9 ChPL, punkt 4.2 i 4.4" },
  { id: "hpv-funding-check", when: [{ questionId: "hpv-funding", answer: "yes" as const }], outcome: "verify_eligibility" as const, explanation: "Przed obietnicą finansowania sprawdź, do którego programu lub poziomu refundacji pacjent może należeć. Program bezpłatny dla młodych dorosłych 19–26 lat dotyczy wyłącznie Cervarix i jest realizowany w POZ, nie w aptekach. Nie utożsamiaj go z odrębnym wykazem szczepień HPV wykonywanych w aptekach; nie obiecuj bezpłatnego preparatu programu POZ w aptece.", source: "GIS, komunikaty dotyczące finansowania HPV od 1.10.2026; Ministerstwo Zdrowia" },
];

const cervarixRules = [
  ...commonRules,
  ...hpvCommonRules,
  { id: "hpv-under-9", when: [{ questionId: "hpv-age-eligible", answer: "no" as const }], outcome: "verify_eligibility" as const, explanation: "Cervarix jest przeznaczony do stosowania od 9. roku życia. Dla młodszych dzieci standardowa ścieżka nie ma zastosowania.", source: "Cervarix ChPL, punkt 4.1–4.2" },
  { id: "hpv-pregnancy", when: [{ questionId: "hpv-pregnancy", answer: "yes" as const }], outcome: "defer_and_reassess" as const, explanation: "Zaleca się odroczenie lub przerwanie cyklu do zakończenia ciąży. Kontynuuj szczepienie po ciąży, zgodnie z dokumentacją i ChPL.", source: "Cervarix ChPL, punkt 4.6" },
  { id: "hpv-adult-over26", when: [{ questionId: "hpv-adult-over26", answer: "yes" as const }], outcome: "verify_eligibility" as const, explanation: "U osób powyżej 26 lat decyzja o szczepieniu powinna być indywidualna. Omów potencjalną korzyść wobec typów HPV, z którymi pacjent nie miał kontaktu, oraz ograniczenia związane z wcześniejszą ekspozycją. Szczepionka nie leczy istniejącego zakażenia.", source: "Cervarix ChPL, punkt 4.4 i 5.1; zalecenia kliniczne" },
  { id: "hpv-immunosuppression", when: [{ questionId: "hpv-immunosuppression", answer: "yes" as const }], outcome: "medical_review" as const, explanation: "Leki immunosupresyjne mogą osłabiać odpowiedź na szczepienie. Nie jest to automatyczne przeciwwskazanie; potwierdź indywidualny schemat i oczekiwaną korzyść.", source: "Cervarix ChPL, punkt 4.4–4.5" },
  { id: "hpv-bleeding-risk", when: [{ questionId: "bleeding-risk", answer: "yes" as const }], outcome: "medical_review" as const, explanation: "Oceń ryzyko krwawienia po podaniu domięśniowym i zastosuj środki ostrożności odpowiednie dla pacjenta.", source: "Cervarix ChPL, punkt 4.4" },
  { id: "hpv-dose-history-cervarix", when: [{ questionId: "hpv-previous-doses", answer: "yes" as const }, { questionId: "hpv-dose-records", answer: "no" as const }], outcome: "verify_eligibility" as const, explanation: "Nie ustalono preparatu, dat lub liczby wcześniejszych dawek. Odtwórz historię szczepienia przed kontynuacją; zaleca się dokończenie cyklu tym samym preparatem.", source: "Cervarix ChPL, punkt 4.2–4.4" },
  { id: "hpv-dose-history-cervarix-unconfirmed", when: [{ questionId: "hpv-previous-doses", answer: "yes" as const }, { questionId: "hpv-dose-records", answer: "unknown" as const }], outcome: "verify_eligibility" as const, explanation: "Historia dawek wymaga potwierdzenia. Nie zakładaj wymienności Cervarix i Gardasil 9.", source: "Cervarix ChPL, punkt 4.2–4.4" },
  { id: "hpv-mixed-products-cervarix", when: [{ questionId: "hpv-previous-doses", answer: "yes" as const }, { questionId: "hpv-same-product", answer: "no" as const }], outcome: "medical_review" as const, explanation: "Wcześniejsze dawki podano innym preparatem HPV. Nie zakładaj wymienności Cervarix i Gardasil 9; ustal dalszy schemat na podstawie dokumentacji, ChPL i zaleceń lekarza.", source: "Cervarix ChPL, punkt 4.2 i 4.4" },
  { id: "hpv-mixed-products-cervarix-unknown", when: [{ questionId: "hpv-previous-doses", answer: "yes" as const }, { questionId: "hpv-same-product", answer: "unknown" as const }], outcome: "verify_eligibility" as const, explanation: "Nie potwierdzono, czy wcześniejsze dawki były tym samym preparatem. Odtwórz historię przed ustaleniem kolejnej dawki.", source: "Cervarix ChPL, punkt 4.2 i 4.4" },
  { id: "hpv-funding-check", when: [{ questionId: "hpv-funding", answer: "yes" as const }], outcome: "verify_eligibility" as const, explanation: "Bezpłatny program dla młodych dorosłych dotyczący Cervarix (19–26 lat; rozpoczęcie przed 25. urodzinami; 3 dawki 0, 1, 6 do 31.05.2027) jest realizowany wyłącznie w placówkach POZ, nie w aptekach. Nie utożsamiaj go z odrębnym wykazem szczepień HPV wykonywanych w aptekach. GIS informował 03.11.2026 o zakończeniu przyjmowania nowych zamówień od 1.11.2026; potwierdź, czy POZ ma przydzielony zapas. Nie gwarantuj dostępności ani bezpłatności w aptece.", source: "GIS, komunikat nr 2 z 03.11.2026; komunikat GIS z 02.10.2026" },
];

const commonAlwaysVerify = [
  "Wiek w dniu pierwszej dawki, nie tylko wiek aktualny.",
  "Daty, nazwy preparatów, liczbę dawek i odstępy; preferuj dokończenie cyklu tym samym preparatem. Nie zakładaj wymienności Cervarix i Gardasil 9.",
  "Dawka 0,5 ml domięśniowo. Gardasil 9: mięsień naramienny lub przednio-boczna część uda; Cervarix: mięsień naramienny.",
  "Ciąża: odroczyć szczepienie do jej zakończenia. Immunosupresja może ograniczać odpowiedź, ale nie jest automatycznym przeciwwskazaniem.",
  "Małopłytkowość i zaburzenia krzepnięcia wymagają ostrożności przy iniekcji domięśniowej.",
  "Omdlenie: bezpieczna pozycja i obserwacja około 15 minut. Nie mieszaj szczepionek w jednej strzykawce; przy koadministracji stosuj odrębne miejsca wkłucia i sprawdź ChPL.",
  "Szczepienie nie leczy zakażenia HPV ani zmian i nie zastępuje badań przesiewowych szyjki macicy.",
  "Przed obietnicą finansowania sprawdź aktualne kryteria wieku, preparat, datę rozpoczęcia cyklu, miejsce realizacji i rzeczywistą dostępność.",
];

export const hpvAlgorithms: QualificationAlgorithm[] = [
  {
    id: "gardasil-9",
      pathway: "routine",
      vaccineType: "recombinant",
      productId: "gardasil-9",
    vaccine: "HPV",
    product: "Gardasil 9",
    version: "1.1.0",
    checkedAt: "2026-11-29",
    status: "draft_requires_pharmacist_review",
    indicationSummary: "9-walentna rekombinowana szczepionka profilaktyczna przeciw HPV 6, 11, 16, 18, 31, 33, 45, 52 i 58, wskazana od 9. roku życia. Wiek przy pierwszej dawce: 9–14 lat — 2 dawki (0, 6–12 mies. w polskim programie; ChPL 5–13 mies.); od 15 lat — 3 dawki (0, 2, 6 mies.).",
    questions: commonHpvQuestions,
    rules: gardasilRules,
    alwaysVerify: [
      ...commonAlwaysVerify,
      "Schemat 3-dawkowy Gardasil 9: 0, 2, 6 miesięcy; dawka 2 co najmniej 1 miesiąc po dawce 1, dawka 3 co najmniej 3 miesiące po dawce 2; wszystkie w ciągu roku.",
      "W schemacie 2-dawkowym Gardasil 9 ChPL dopuszcza 5–13 miesięcy; w polskim programie dziecięcym odstęp wynosi 6–12 miesięcy. Jeśli druga dawka została podana przed 5. miesiącem, ChPL wymaga trzeciej dawki.",
      "Program bezpłatny dla dorosłych 19–26 lat dotyczy Cervarix i jest realizowany wyłącznie w POZ, nie w aptekach. Apteczny wykaz szczepień HPV jest odrębnym kanałem świadczenia i finansowania; nie przenoś do apteki zasad dostaw i finansowania programu POZ.",
      "Nie ma danych potwierdzających wymienność Gardasil 9 z preparatami dwuwalentnymi lub czterowalentnymi. Wcześniejszy cykl innym preparatem wymaga weryfikacji.",
      "Gardasil 9: karmienie piersią jest dopuszczalne według ChPL.",
    ],
    sources: [
      { label: "EMA — Gardasil 9, polska ChPL", url: "https://www.ema.europa.eu/pl/documents/product-information/gardasil-9-epar-product-information_pl.pdf", sections: ["4.1", "4.2", "4.3", "4.4", "4.5", "4.6"] },
      { label: "Ministerstwo Zdrowia — zalecenia dla świadczeniodawców", url: "https://www.gov.pl/web/zdrowie/dla-swiadczeniodawcow", sections: ["I", "II"] },
      { label: "GIS — finansowanie HPV dla młodych dorosłych", url: "https://www.gov.pl/web/gis/komunikat-gis-bezplatne-szczepienia-przeciw-hpv-dla-osob-w-wieku-1926-lat--zasady-od-1-pazdziernika-2026-r", sections: ["kryteria", "schemat", "termin", "realizacja wyłącznie w POZ — nie w aptekach"] },
      { label: "NFZ — wykaz szczepień realizowanych w aptekach 2026", url: "https://www.nfz.gov.pl/aktualnosci/aktualnosci-centrali/szczepienia-w-aptece-2026-pelna-lista-szczepien-dla-doroslych-finansowanych-przez-nfz,8892.html", sections: ["HPV w wykazie szczepień aptecznych; odrębnie od bezpłatnego programu POZ 19–26 lat"] },
    ],
    learningPoints: hpvLearningPoints,
  },
  {
    id: "cervarix",
      pathway: "routine",
      vaccineType: "recombinant",
      productId: "cervarix",
    vaccine: "HPV",
    product: "Cervarix",
    version: "1.1.0",
    checkedAt: "2026-12-13",
    status: "draft_requires_pharmacist_review",
    indicationSummary: "2-walentna rekombinowana szczepionka profilaktyczna przeciw onkogennym typom HPV 16 i 18, wskazana od 9. roku życia. Wiek przy pierwszej dawce: 9–14 lat — 2 dawki (0, 6–12 mies. w polskim programie; ChPL 5–13 mies.); od 15 lat — 3 dawki (0, 1, 6 mies.).",
    questions: commonHpvQuestions,
    rules: cervarixRules,
    alwaysVerify: [
      ...commonAlwaysVerify,
      "Schemat Cervarix: od 15 lat — 3 dawki 0, 1, 6 miesięcy; jeśli druga dawka w schemacie 2-dawkowym została podana przed upływem 5 miesięcy od pierwszej, ChPL wymaga trzeciej dawki.",
      "Zaleca się dokończenie cyklu Cervarix tym samym preparatem. Nie zakładaj wymienności z Gardasil 9.",
      "Cervarix: przy jednoczesnym podaniu innych szczepionek stosuj odrębne miejsca wkłucia.",
      "Program dziecięcy: rozpoczęcie przed ukończeniem 14. roku życia, 2 dawki w odstępie 6–12 miesięcy; druga dawka może być podana po 14. urodzinach, jeśli pierwsza została podana w odpowiednim wieku.",
      "Program dla młodych dorosłych (stan na 29.11.2026): Cervarix, osoby 19–26 lat, które nie rozpoczęły wcześniej szczepienia; pierwsza dawka przed 25. urodzinami; 3 dawki 0, 1, 6 do 31.05.2027. GIS informował 03.11.2026 o zakończeniu przyjmowania nowych zamówień; potwierdź zapas w konkretnej placówce POZ.",
      "Program bezpłatny dla dorosłych 19–26 lat jest realizowany wyłącznie w POZ, nie w aptekach. Apteczny wykaz szczepień HPV stanowi odrębny kanał świadczenia i finansowania.",
      "Poza programem sprawdź aktualną refundację i wskazania konkretnego pacjenta. Nie utożsamiaj rejestracji produktu z kryteriami finansowania.",
    ],
    sources: [
      { label: "EMA — Cervarix, polska ChPL (aktualizacja 09.07.2026)", url: "https://www.ema.europa.eu/pl/documents/product-information/cervarix-epar-product-information_pl.pdf", sections: ["4.1–4.6", "6.1", "6.4–6.6"] },
      { label: "Ministerstwo Zdrowia — zalecenia dla świadczeniodawców", url: "https://www.gov.pl/web/zdrowie/dla-swiadczeniodawcow", sections: ["I", "II"] },
      { label: "GIS — komunikat nr 2 z 03.11.2026", url: "https://www.gov.pl/web/gis/komunikat-nr-2-glownego-inspektora-sanitarnego-ws-bezplatnych-szczepien-przeciw-wirusowi-brodawczaka-ludzkiego-hpv-u-osob-doroslych-w-wieku-19-26-lat---przekazanie-dodatkowych-dawek-szczepionki-2-walentnej", sections: ["kryteria", "dostępność", "schemat"] },
      { label: "GIS — komunikat z 02.10.2026 o programie 19–26 lat", url: "https://www.gov.pl/web/gis/komunikat-gis-bezplatne-szczepienia-przeciw-hpv-dla-osob-w-wieku-1926-lat--zasady-od-1-pazdziernika-2026-r", sections: ["kryteria", "schemat", "termin", "realizacja wyłącznie w POZ — nie w aptekach"] },
      { label: "NFZ — wykaz szczepień realizowanych w aptekach 2026", url: "https://www.nfz.gov.pl/aktualnosci/aktualnosci-centrali/szczepienia-w-aptece-2026-pelna-lista-szczepien-dla-doroslych-finansowanych-przez-nfz,8892.html", sections: ["HPV w wykazie szczepień aptecznych; odrębnie od bezpłatnego programu POZ 19–26 lat"] },
    ],
    learningPoints: hpvLearningPoints,
  },
];
