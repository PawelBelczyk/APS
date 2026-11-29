import type { AlgorithmQuestion, AlgorithmRule, QualificationAlgorithm } from "../types";

/**
 * Edukacyjny przesiew PEP tężca po zranieniu.
 * Nie jest narzędziem do samodzielnego leczenia rany ani kwalifikacji w aptece.
 * Każde naruszenie ciągłości skóry wymaga oceny klinicznej; PEP wdraża lekarz.
 */
const questions: AlgorithmQuestion[] = [
  {
    id: "adult-patient", evidenceRequirement: "patient_reported_allowed" as const,
    text: "Czy pacjent ukończył 18 lat?",
    purpose: "Ten moduł APS opisuje uproszczoną ścieżkę dla dorosłych. U dzieci dobór preparatu, schemat i odstępy zależą od wieku oraz realizacji PSO — skieruj do pilnej oceny lekarskiej.",
  },
  {
    id: "skin-break", evidenceRequirement: "patient_reported_allowed" as const,
    text: "Czy doszło do przerwania ciągłości skóry (rana, nakłucie, pogryzienie lub zadrapanie)?",
    purpose: "Profilaktyka poekspozycyjna tężca dotyczy osób zranionych. Sam kontakt z ziemią na nieuszkodzonej skórze nie stanowi takiej ekspozycji.",
  },
  {
    id: "tetanus-symptoms", evidenceRequirement: "patient_reported_allowed" as const,
    text: "Czy występują objawy mogące sugerować tężec: szczękościsk, trudności w połykaniu, bolesna sztywność lub skurcze mięśni?",
    purpose: "Podejrzenie rozwijającego się tężca jest stanem nagłym. Nie jest to już profilaktyka poekspozycyjna — konieczna jest natychmiastowa pomoc szpitalna.",
  },
  {
    id: "wound-emergency", evidenceRequirement: "patient_reported_allowed" as const,
    text: "Czy rana powoduje silne lub nieustępujące krwawienie, odsłania kość/ścięgno, zawiera wbite ciało obce albo towarzyszy jej utrata czucia lub ruchu?",
    purpose: "To czerwone flagi urazu wymagające pilnej oceny w SOR lub innym właściwym miejscu. Nie próbuj samodzielnie usuwać głęboko wbitych przedmiotów.",
    showWhen: { questionId: "skin-break", answer: "yes" },
  },
  {
    id: "high-risk-wound", evidenceRequirement: "patient_reported_allowed" as const,
    text: "Czy rana ma cechy dużego ryzyka tężca?",
    purpose: "Za rany ryzyka uznaje się m.in. głębokie rany kłute, miażdżone, postrzałowe, złamania otwarte, rany z ciałem obcym, pogryzienia w określonych okolicznościach oraz urazy zanieczyszczone ziemią, nawozem, odchodami lub śliną. Duże ryzyko obejmuje dodatkowo silne skażenie, zakażenie, rozległą martwicę lub opóźnione zaopatrzenie >24 h. W razie wątpliwości nie klasyfikuj rany jako niskiego ryzyka.",
    showWhen: { questionId: "skin-break", answer: "yes" },
  },
  {
    id: "wound-over-24h", evidenceRequirement: "patient_reported_allowed" as const,
    text: "Czy od zranienia do pierwszego zaopatrzenia rany minęło ponad 24 godziny?",
    purpose: "Opóźnione zaopatrzenie może zwiększać ryzyko. Ta informacja ma również znaczenie dla ustalenia dawki LIT przez lekarza.",
    showWhen: { questionId: "skin-break", answer: "yes" },
  },
  {
    id: "adult-obesity", evidenceRequirement: "patient_reported_allowed" as const,
    text: "Czy dorosły pacjent ma otyłość?",
    purpose: "W opracowaniu MP wskazano podwojenie dawki LIT u dorosłych z otyłością. Ostateczną dawkę ustala lekarz według aktualnego protokołu i preparatu.",
    showWhen: { questionId: "skin-break", answer: "yes" },
  },
  {
    id: "severe-immunodeficiency", evidenceRequirement: "patient_reported_allowed" as const,
    text: "Czy pacjent ma ciężki niedobór odporności lub jest w trakcie istotnego leczenia immunosupresyjnego?",
    purpose: "Sytuacje immunologiczne wymagają indywidualnej oceny lekarskiej. Nie ekstrapoluj automatycznie standardowej tabeli PSO na pacjenta z ciężkim niedoborem odporności.",
    showWhen: { questionId: "skin-break", answer: "yes" },
  },
  {
    id: "primary-series-complete", evidenceRequirement: "documented" as const,
    text: "Czy pacjent ma udokumentowane pełne szczepienie podstawowe przeciw tężcowi (co najmniej 3 dawki)?",
    purpose: "Nie opieraj się wyłącznie na pamięci pacjenta. Zweryfikuj IKP, książeczkę szczepień lub dokumentację POZ. Brak dokumentacji traktuj jako niepewną historię.",
    showWhen: { questionId: "skin-break", answer: "yes" },
  },
  {
    id: "last-dose-over-10y", evidenceRequirement: "documented" as const,
    text: "Czy od ostatniej dawki szczepionki zawierającej toksoid tężcowy minęło ponad 10 lat?",
    purpose: "W PSO 2027 jest to osobna kategoria tabeli PEP. Odpowiedz na podstawie udokumentowanej daty.",
    showWhen: { questionId: "primary-series-complete", answer: "yes" },
  },
  {
    id: "last-dose-5-10y", evidenceRequirement: "patient_reported_allowed" as const,
    text: "Czy ostatnią dawkę podano 5–10 lat temu?",
    purpose: "W PSO 2027 w tej kategorii zalecana jest jedna dawka przypominająca zarówno przy niskim, jak i wysokim ryzyku rany.",
    showWhen: { questionId: "last-dose-over-10y", answer: "no" },
  },
  {
    id: "last-dose-under-5y", evidenceRequirement: "patient_reported_allowed" as const,
    text: "Czy ostatnią dawkę podano mniej niż 5 lat temu?",
    purpose: "Zwykle nie jest potrzebna swoista immunoprofilaktyka. Przy szczególnie wysokim ryzyku lekarz może rozważyć jedną dawkę przypominającą.",
    showWhen: { questionId: "last-dose-5-10y", answer: "no" },
  },
];

const rules: AlgorithmRule[] = [
  {
    id: "no-skin-break",
    when: [{ questionId: "skin-break", answer: "no" }],
    outcome: "verify_eligibility",
    explanation: "Nie stwierdzono przerwania ciągłości skóry, więc na podstawie tego wywiadu nie ma wskazania do swoistej profilaktyki przeciwtężcowej po zranieniu. Jeśli występuje inny uraz lub ekspozycja, wymaga odrębnej oceny.",
    source: "PSO 2027 — część I.C i tabela profilaktyki poekspozycyjnej przeciw tężcowi",
  },
  {
    id: "suspected-tetanus-emergency",
    when: [{ questionId: "tetanus-symptoms", answer: "yes" }],
    outcome: "medical_review",
    explanation: "Pojawiły się objawy alarmowe mogące wskazywać na tężec. Natychmiast skieruj pacjenta do SOR / wezwij pomoc ratunkową (112 lub 999 zależnie od stanu). Nie kontynuuj ścieżki profilaktycznej ani nie czekaj na dokumentację szczepień.",
    source: "Medycyna Praktyczna, „Szczepienia w stanach nagłych – tężec”, 15.07.2026",
  },
  {
    id: "urgent-trauma-assessment",
    when: [{ questionId: "wound-emergency", answer: "yes" }],
    outcome: "medical_review",
    explanation: "Uraz ma cechy wymagające pilnej pomocy medycznej. Skieruj pacjenta do SOR lub wezwij pomoc zależnie od ciężkości. Opracowanie rany i profilaktyka tężca muszą być ocenione równolegle.",
    source: "Medycyna Praktyczna, „Szczepienia w stanach nagłych – tężec”, 15.07.2026",
  },
  {
    id: "pediatric-patient",
    when: [{ questionId: "adult-patient", answer: "no" }],
    outcome: "medical_review",
    explanation: "Pacjent nie ukończył 18 lat. Dobór szczepionki i schematu zależy od wieku oraz dotychczasowego PSO. Pilnie skieruj do lekarza; nie stosuj uproszczonej ścieżki dla dorosłych.",
    source: "PSO 2027 — część I.A oraz część I.C",
  },
  {
    id: "immunodeficiency-review",
    when: [{ questionId: "severe-immunodeficiency", answer: "yes" }],
    outcome: "medical_review",
    explanation: "Ciężki niedobór odporności lub istotna immunosupresja wymaga indywidualnej oceny lekarskiej. Nie rozstrzygaj samodzielnie wskazania do LIT ani schematu szczepienia.",
    source: "Medycyna Praktyczna, „Szczepienia w stanach nagłych – tężec”, 15.07.2026; aktualna ChPL",
  },
  {
    id: "wound-risk-unknown",
    when: [{ questionId: "high-risk-wound", answer: "unknown" }],
    outcome: "medical_review",
    explanation: "Nie ustalono poziomu ryzyka rany. Nie zakładaj niskiego ryzyka. Konieczna jest pilna ocena kliniczna rany i historii szczepień.",
    source: "PSO 2027 — tabela profilaktyki poekspozycyjnej; Medycyna Praktyczna, 15.07.2026",
  },
  {
    id: "delayed-wound-risk-conflict",
    when: [{ questionId: "wound-over-24h", answer: "yes" }, { questionId: "high-risk-wound", answer: "no" }],
    outcome: "medical_review",
    explanation: "Odpowiedź wskazuje na opóźnione zaopatrzenie rany ponad 24 godziny, ale rana została jednocześnie oceniona jako niskiego ryzyka. To wymaga ponownej oceny — opóźnienie może być czynnikiem zwiększającym ryzyko tężca. Nie opieraj decyzji o LIT na sprzecznych danych.",
    source: "Medycyna Praktyczna — Szczepienia w stanach nagłych: tężec, 15.07.2026; PSO 2027, część I.E.",
  },
  {
    id: "lit-dose-500-obesity",
    when: [{ questionId: "high-risk-wound", answer: "yes" }, { questionId: "adult-obesity", answer: "yes" }],
    outcome: "medical_review",
    explanation: "Jeżeli tabela PSO wskazuje u tego pacjenta na LIT, otyłość dorosłego jest jednym z czynników, przy których lekarz może zastosować dawkę 500 j.m. zamiast standardowych 250 j.m. Sama otyłość nie stanowi wskazania do LIT, jeśli nie wynika ono z historii szczepień i ryzyka rany.",
    source: "Medycyna Praktyczna — Szczepienia w stanach nagłych: tężec, 15.07.2026; PSO 2027, część I.E.",
  },
  {
    id: "lit-dose-500-delayed",
    when: [{ questionId: "high-risk-wound", answer: "yes" }, { questionId: "wound-over-24h", answer: "yes" }],
    outcome: "medical_review",
    explanation: "Jeżeli tabela PSO wskazuje u tego pacjenta na LIT, opóźnione zaopatrzenie rany ponad 24 godziny może uzasadniać dawkę 500 j.m. zamiast standardowych 250 j.m. Ostateczną dawkę ustala lekarz według aktualnej ChPL i stanu rany.",
    source: "Medycyna Praktyczna — Szczepienia w stanach nagłych: tężec, 15.07.2026; PSO 2027, część I.E.",
  },
  {
    id: "incomplete-series-high-risk",
    when: [
      { questionId: "primary-series-complete", answer: "no" },
      { questionId: "high-risk-wound", answer: "yes" },
    ],
    outcome: "medical_review",
    explanation: "Wysokie ryzyko rany oraz brak pełnego szczepienia podstawowego: PSO 2027 wskazuje szczepionkę przeciw tężcowi (T) lub Td oraz swoistą immunoglobulinę przeciwtężcową LIT 250/500 j.m. Następnie należy kontynuować szczepienie podstawowe w schemacie 0, 1, 6 miesięcy. To pilna ścieżka lekarska — nie odsyłaj pacjenta do rutynowego terminu.",
    source: "PSO 2027 — tabela „Profilaktyka poekspozycyjna przeciw tężcowi”, wiersz 1, kolumna wysokiego ryzyka",
  },
  {
    id: "incomplete-series-low-risk",
    when: [
      { questionId: "primary-series-complete", answer: "no" },
      { questionId: "high-risk-wound", answer: "no" },
    ],
    outcome: "medical_review",
    explanation: "Niskie ryzyko rany, ale brak pełnego szczepienia podstawowego: PSO 2027 wskazuje szczepionkę T lub Td, a następnie kontynuację szczepienia podstawowego w schemacie 0, 1, 6 miesięcy. LIT nie jest rutynowo wskazana w tej kategorii. Skieruj do lekarza w celu wdrożenia PEP.",
    source: "PSO 2027 — tabela „Profilaktyka poekspozycyjna przeciw tężcowi”, wiersz 1, kolumna niskiego ryzyka",
  },
  {
    id: "unknown-series-high-risk",
    when: [
      { questionId: "primary-series-complete", answer: "unknown" },
      { questionId: "high-risk-wound", answer: "yes" },
    ],
    outcome: "medical_review",
    explanation: "Niepewna historia szczepień i rana wysokiego ryzyka: traktuj historię jako niepewną. PSO 2027 wskazuje szczepionkę T lub Td oraz LIT 250/500 j.m., a następnie kontynuację cyklu 0, 1, 6 miesięcy. Pilna ocena lekarska.",
    source: "PSO 2027 — tabela „Profilaktyka poekspozycyjna przeciw tężcowi”, wiersz 1, kolumna wysokiego ryzyka",
  },
  {
    id: "unknown-series-low-risk",
    when: [
      { questionId: "primary-series-complete", answer: "unknown" },
      { questionId: "high-risk-wound", answer: "no" },
    ],
    outcome: "medical_review",
    explanation: "Niepewna historia szczepień i rana niskiego ryzyka: PSO 2027 wskazuje szczepionkę T lub Td oraz uzupełnienie szczepienia podstawowego w schemacie 0, 1, 6 miesięcy. LIT nie jest rutynowo wskazana w tej kategorii. Zweryfikuj dokumentację, ale nie opóźniaj oceny rany.",
    source: "PSO 2027 — tabela „Profilaktyka poekspozycyjna przeciw tężcowi”, wiersz 1, kolumna niskiego ryzyka",
  },
  {
    id: "complete-over-10-high-risk",
    when: [
      { questionId: "primary-series-complete", answer: "yes" },
      { questionId: "last-dose-over-10y", answer: "yes" },
      { questionId: "high-risk-wound", answer: "yes" },
    ],
    outcome: "medical_review",
    explanation: "Pełne szczepienie, ostatnia dawka ponad 10 lat temu i rana wysokiego ryzyka: PSO 2027 wskazuje jedną dawkę przypominającą T lub Td, a u dorosłych w odpowiedniej sytuacji także Tdap (zakup Tdap może być odpłatny), oraz LIT 250/500 j.m. Lekarz ustala preparat i dawkę LIT; 500 j.m. rozważa się m.in. przy ranie powikłanej, opóźnieniu >24 h lub otyłości dorosłego.",
    source: "PSO 2027 — tabela PEP, wiersz 2, kolumna wysokiego ryzyka; Medycyna Praktyczna, 15.07.2026",
  },
  {
    id: "complete-over-10-low-risk",
    when: [
      { questionId: "primary-series-complete", answer: "yes" },
      { questionId: "last-dose-over-10y", answer: "yes" },
      { questionId: "high-risk-wound", answer: "no" },
    ],
    outcome: "medical_review",
    explanation: "Pełne szczepienie, ostatnia dawka ponad 10 lat temu i rana niskiego ryzyka: PSO 2027 wskazuje jedną dawkę przypominającą T, Td lub — w odpowiednich sytuacjach — Tdap. LIT nie jest rutynowo wskazana. Skieruj do lekarza w celu wdrożenia PEP.",
    source: "PSO 2027 — tabela PEP, wiersz 2, kolumna niskiego ryzyka",
  },
  {
    id: "complete-5-10-high-risk",
    when: [
      { questionId: "primary-series-complete", answer: "yes" },
      { questionId: "last-dose-5-10y", answer: "yes" },
      { questionId: "high-risk-wound", answer: "yes" },
    ],
    outcome: "medical_review",
    explanation: "Pełne szczepienie, ostatnia dawka 5–10 lat temu i rana wysokiego ryzyka: PSO 2027 wskazuje jedną dawkę przypominającą T, Td lub Tdap. W tej kategorii tabela nie wskazuje rutynowego podania LIT.",
    source: "PSO 2027 — tabela PEP, wiersz 3, kolumna wysokiego ryzyka",
  },
  {
    id: "complete-5-10-low-risk",
    when: [
      { questionId: "primary-series-complete", answer: "yes" },
      { questionId: "last-dose-5-10y", answer: "yes" },
      { questionId: "high-risk-wound", answer: "no" },
    ],
    outcome: "medical_review",
    explanation: "Pełne szczepienie, ostatnia dawka 5–10 lat temu i rana niskiego ryzyka: PSO 2027 wskazuje jedną dawkę przypominającą T, Td lub Tdap. Skieruj do lekarza w celu wdrożenia PEP.",
    source: "PSO 2027 — tabela PEP, wiersz 3, kolumna niskiego ryzyka",
  },
  {
    id: "complete-under-5-high-risk",
    when: [
      { questionId: "primary-series-complete", answer: "yes" },
      { questionId: "last-dose-under-5y", answer: "yes" },
      { questionId: "high-risk-wound", answer: "yes" },
    ],
    outcome: "medical_review",
    explanation: "Pełne szczepienie i ostatnia dawka mniej niż 5 lat temu: PSO 2027 zasadniczo nie wymaga swoistej immunoprofilaktyki. Przy szczególnie wysokim ryzyku lekarz może jednak rozważyć jedną dawkę przypominającą T lub Td. LIT nie jest rutynowo wskazana.",
    source: "PSO 2027 — tabela PEP, wiersz 4, kolumna wysokiego ryzyka",
  },
  {
    id: "complete-under-5-low-risk",
    when: [
      { questionId: "primary-series-complete", answer: "yes" },
      { questionId: "last-dose-under-5y", answer: "yes" },
      { questionId: "high-risk-wound", answer: "no" },
    ],
    outcome: "medical_review",
    explanation: "Pełne szczepienie i ostatnia dawka mniej niż 5 lat temu: PSO 2027 nie wskazuje swoistej immunoprofilaktyki przeciwtężcowej. Nadal konieczne jest właściwe oczyszczenie i ocena rany. Nie podawaj automatycznie kolejnej dawki.",
    source: "PSO 2027 — tabela PEP, wiersz 4, kolumna niskiego ryzyka",
  },
];

export const tetanusPostExposureAlgorithms: QualificationAlgorithm[] = [
  {
    id: "tetanus-post-exposure-adults",
    pathway: "post_exposure",
    vaccineType: "inactivated",
    productId: "tetanus-pep-protocol-2026",
    vaccine: "Tężec — profilaktyka poekspozycyjna po zranieniu",
    product: "Algorytm PEP: T / Td / Tdap oraz ludzka immunoglobulina przeciwtężcowa (LIT)",
    version: "0.3.0",
    checkedAt: "2026-11-29",
    status: "draft_requires_pharmacist_review",
    indicationSummary: "Odrębna ścieżka po naruszeniu ciągłości skóry. Łączy ocenę ryzyka rany i historii szczepień z tabelą PEP PSO 2027. To algorytm edukacyjny dla dorosłych — nie uprawnia do leczenia rany ani podania szczepionki/LIT w aptece. Pacjent wymaga pilnej oceny lekarskiej.",
    questions,
    rules,
    alwaysVerify: [
      "Każde naruszenie ciągłości skóry wymaga jak najszybszego oczyszczenia rany i oceny klinicznej — niezależnie od historii szczepień. Nie czekaj z konsultacją na odnalezienie dokumentacji.",
      "Wysokie ryzyko obejmuje m.in. głębokie rany kłute, miażdżone, postrzałowe, złamania otwarte, rany z ciałem obcym, silnie zabrudzone ziemią/nawozem/odchodami/śliną, zakażone lub z martwicą, a także opóźnione zaopatrzenie >24 h. Ostateczna klasyfikacja należy do lekarza.",
      "PSO 2027: niepełne/nieznane szczepienie + niskie ryzyko — szczepionka T lub Td i kontynuacja cyklu 0, 1, 6 miesięcy; wysokie ryzyko — T/Td oraz LIT 250/500 j.m. i kontynuacja cyklu.",
      "PSO 2027: pełne szczepienie, ostatnia dawka >10 lat — dawka przypominająca; przy wysokim ryzyku dodatkowo LIT 250/500 j.m.",
      "PSO 2027: pełne szczepienie, ostatnia dawka 5–10 lat — jedna dawka przypominająca niezależnie od kategorii ryzyka.",
      "PSO 2027: pełne szczepienie, ostatnia dawka <5 lat — zwykle brak swoistej profilaktyki; przy szczególnie wysokim ryzyku lekarz może rozważyć dawkę przypominającą.",
      "LIT podaje się głęboko domięśniowo, w inną okolicę anatomiczną niż szczepionkę. Według opracowania MP dawka standardowa wynosi 250 j.m.; 500 j.m. przy ranie powikłanej, opóźnieniu >24 h lub otyłości dorosłego. Ostateczną dawkę ustala lekarz według aktualnej ChPL i protokołu.",
      "Szczepienie podstawowe przeciw tężcowi u osoby dorosłej z niepełną historią: 3 dawki w schemacie 0, 1, 6 miesięcy. Kontynuację ustala lekarz z uwzględnieniem wcześniejszych dawek.",
      "U dzieci obowiązują schematy zależne od wieku i PSO. Noworodki oraz dzieci wymagają odrębnej ścieżki — ten algorytm nie służy do ich kwalifikacji.",
      "Ciężki niedobór odporności, immunosupresja, regularne przetoczenia immunoglobulin, ciąża i inne sytuacje szczególne wymagają indywidualnej oceny lekarskiej.",
      "Profilaktyka nieswoista: oczyszczenie i właściwe opracowanie rany, usunięcie ciał obcych i martwych tkanek przez personel medyczny. Antybiotyk nie zastępuje PEP i nie jest rutynową profilaktyką tężca; stosuje się go przy rozpoznanym zakażeniu według wskazań.",
      "Objawy sugerujące tężec (szczękościsk, dysfagia, sztywność lub bolesne skurcze mięśni) wymagają natychmiastowej pomocy szpitalnej, a nie profilaktyki poekspozycyjnej.",
      "Apteczny punkt szczepień nie jest miejscem opracowania rany ani samodzielnego wdrażania PEP po urazie. Kieruj pacjenta do właściwej pomocy medycznej.",
    ],
    sources: [
      {
        label: "GIS — Program Szczepień Ochronnych na rok 2027, część I.E — profilaktyka poekspozycyjna przeciw tężcowi",
        url: "https://www.gov.pl/attachment/1ec378a8-e24d-4b17-a3a3-d9f2bba01d60",
        sections: ["część I.E — profilaktyka poekspozycyjna przeciw tężcowi", "tabela PEP"],
      },
      {
        label: "Medycyna Praktyczna — Szczepienia w stanach nagłych: tężec (15.07.2026)",
        url: "https://www.mp.pl/szczepienia/praktyka/przypadki/400018%2Cszczepienia-w-stanach-naglych-tezec",
        sections: ["ryzyko związane z rodzajem rany", "ocena rany i profilaktyka nieswoista", "tabela PEP", "dawka LIT 250/500 j.m.", "preparaty zarejestrowane w Polsce"],
      },
      {
        label: "Ministerstwo Zdrowia — wytyczne profilaktyki tężca po zranieniu",
        url: "https://www.gov.pl/attachment/1ec378a8-e24d-4b17-a3a3-d9f2bba01d60",
        sections: ["tabela profilaktyki poekspozycyjnej"],
      },
    ],
    learningPoints: [
      "Najpierw oceń ranę, potem zestaw jej ryzyko z udokumentowaną historią szczepień.",
      "Niepełne lub nieznane szczepienie + rana wysokiego ryzyka oznacza szczepionkę i LIT, a nie samą dawkę przypominającą.",
      "Przy pełnym szczepieniu znaczenie ma czas od ostatniej dawki: >10 lat, 5–10 lat lub <5 lat.",
      "LIT i szczepionka są podawane w różne miejsca anatomiczne; LIT nie zastępuje szczepienia.",
      "Oczyszczenie i opracowanie rany jest konieczne niezależnie od decyzji o swoistej immunoprofilaktyce.",
      "Profilaktyka poekspozycyjna po zranieniu to ścieżka medyczna, a nie rutynowa wizyta szczepienna w aptece.",
    ],
  },
];
