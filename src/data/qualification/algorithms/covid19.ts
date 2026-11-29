import type { QualificationAlgorithm } from "../types";
import { commonQuestions, commonRules } from "../shared";

/**
 * Wstępny przesiew dorosłych w aptecznym punkcie szczepień.
 * Schemat i organizacja odnoszą się do polskiego sezonu 2026/2027.
 * Nie zastępuje pełnej kwalifikacji, aktualnej ChPL ani decyzji lekarza.
 */
export const covid19Algorithms: QualificationAlgorithm[] = [
  {
    id: "covid19-adults",
      pathway: "routine",
      vaccineType: "inactivated",
      productId: "spikevax-xfg",
    vaccine: "COVID-19 — dorośli",
    product: "Spikevax XFG 50 µg/0,5 ml — sezon 2026/2027",
    version: "0.1.0",
    checkedAt: "2026-11-29",
    status: "draft_requires_pharmacist_review",
    indicationSummary: "W sezonie 2026/2027 w Polsce u osób od 12. roku życia stosuje się jedną dawkę Spikevax XFG 50 µg/0,5 ml. U osób z ciężkim niedoborem odporności lekarz może zdecydować o dodatkowej dawce po co najmniej 2 miesiącach. Algorytm obejmuje wyłącznie wstępny przesiew osób pełnoletnich w aptece. Osoby niepełnoletnie kieruj do POZ.",
    questions: [
      ...commonQuestions.filter((question) => question.id !== "previous-dose"),
      {
        id: "covid-adult-18-plus",
        text: "Czy pacjent ukończył 18 lat?",
        purpose: "Algorytm obejmuje apteczną ścieżkę dla dorosłych. W sezonie 2026/2027 osoby poniżej 18 lat są szczepione w POZ po kwalifikacji lekarskiej.",
      },
      {
        id: "covid-current-season-dose",
        text: "Czy pacjent otrzymał już dawkę szczepionki przeciw COVID-19 w sezonie 2026/2027?",
        purpose: "Ustal datę, nazwę preparatu i dawkę w dokumentacji. Standardowy schemat dla osób od 12 lat obejmuje jedną dawkę sezonową; dodatkowe dawki u osób z ciężkim niedoborem odporności wymagają decyzji lekarza.",
        showWhen: { questionId: "covid-adult-18-plus", answer: "yes" },
      },
      {
        id: "covid-severe-immunodeficiency",
        text: "Czy pacjent ma ciężki niedobór odporności lub jest w trakcie intensywnego leczenia immunosupresyjnego?",
        purpose: "Nie jest to automatyczne przeciwwskazanie. Lekarz indywidualnie decyduje o dodatkowej dawce; w sezonie 2026/2027 minimalny odstęp wynosi 2 miesiące od poprzedniej dawki.",
        showWhen: { questionId: "covid-adult-18-plus", answer: "yes" },
      },
      {
        id: "covid-risk-group",
        text: "Czy pacjent należy do grupy zwiększonego ryzyka ciężkiego COVID-19?",
        purpose: "Dopytaj o wiek ≥60 lat (szczególnie ≥75), choroby sercowo-naczyniowe, płuc, nerek lub wątroby, cukrzycę, otyłość, zaburzenia neurorozwojowe, aktywny nowotwór i immunosupresję.",
        showWhen: { questionId: "covid-adult-18-plus", answer: "yes" },
      },
      {
        id: "covid-pregnancy",
        text: "Czy pacjentka jest w ciąży?",
        purpose: "Ciąża jest szczególnym wskazaniem do szczepienia. Nie traktuj jej jako przeciwwskazania; zweryfikuj aktualny program, preparat i pełną kwalifikację.",
        showWhen: { questionId: "covid-adult-18-plus", answer: "yes" },
      },
      {
        id: "covid-healthcare-worker",
        text: "Czy pacjent pracuje w ochronie zdrowia i ma bezpośredni kontakt z pacjentami?",
        purpose: "To jedna z grup, dla których szczepienie jest szczególnie zalecane, zwłaszcza przy kontakcie z pacjentami lub pensjonariuszami opieki długoterminowej.",
        showWhen: { questionId: "covid-adult-18-plus", answer: "yes" },
      },
      {
        id: "covid-long-term-care",
        text: "Czy pacjent mieszka w placówce opieki długoterminowej albo jest jej opiekunem?",
        purpose: "Pensjonariusze placówek opieki długoterminowej i ich opiekunowie należą do grup szczególnie wskazanych do szczepienia.",
        showWhen: { questionId: "covid-adult-18-plus", answer: "yes" },
      },
      {
        id: "covid-myocarditis-history",
        text: "Czy po wcześniejszej dawce szczepionki przeciw COVID-19 rozpoznano zapalenie mięśnia sercowego lub osierdzia?",
        purpose: "Wymaga indywidualnej oceny lekarskiej przed kolejną dawką. Nie utożsamiaj samego bólu w miejscu wkłucia z zapaleniem mięśnia sercowego.",
        showWhen: { questionId: "covid-adult-18-plus", answer: "yes" },
      },
      {
        id: "covid-recent-infection",
        text: "Czy pacjent przebył COVID-19 w ostatnich 3 miesiącach?",
        purpose: "Zakażenie nie jest przeciwwskazaniem samo w sobie. Ustal datę rozpoznania i wyzdrowienia, a odstęp od zakażenia zweryfikuj według aktualnych wytycznych i decyzji osoby kwalifikującej.",
        showWhen: { questionId: "covid-adult-18-plus", answer: "yes" },
      },
      {
        id: "covid-product-confirmed",
        text: "Czy potwierdzono preparat, sezonową wersję, serię, termin ważności i warunki przechowywania?",
        purpose: "W sezonie 2026/2027 program publiczny wykorzystuje Spikevax XFG. Przed podaniem sprawdź etykietę, dawkę, ChPL i instrukcję rozmrażania/obrotu konkretnej ampułko-strzykawki.",
        showWhen: { questionId: "covid-adult-18-plus", answer: "yes" },
      },
    ],
    rules: [
      ...commonRules,
      {
        id: "covid-under-18",
        when: [{ questionId: "covid-adult-18-plus", answer: "no" }],
        outcome: "medical_review",
        explanation: "Pacjent nie ukończył 18 lat. Nie prowadź kwalifikacji według aptecznego algorytmu dla dorosłych. W sezonie 2026/2027 szczepienia osób niepełnoletnich realizuje POZ po kwalifikacji lekarskiej; obowiązuje dawka pediatryczna i schemat zależny od wieku oraz historii szczepień.",
        source: "Komunikat nr 39 Ministra Zdrowia z 07.09.2026 — COVID-19 2026/2027",
      },
      {
        id: "covid-already-vaccinated-this-season",
        when: [{ questionId: "covid-current-season-dose", answer: "yes" }],
        outcome: "verify_eligibility",
        explanation: "Pacjent otrzymał już dawkę w obecnym sezonie. Zweryfikuj dokumentację i nie planuj kolejnej dawki rutynowo. Dodatkowa dawka u osoby z ciężkim niedoborem odporności wymaga indywidualnej decyzji lekarza i zachowania minimalnego odstępu 2 miesięcy.",
        source: "Komunikat nr 39 Ministra Zdrowia z 07.09.2026 — COVID-19 2026/2027",
      },
      {
        id: "covid-severe-immunodeficiency-review",
        when: [{ questionId: "covid-severe-immunodeficiency", answer: "yes" }],
        outcome: "medical_review",
        explanation: "Ciężki niedobór odporności nie jest przeciwwskazaniem do szczepienia. Dodatkową dawkę i jej termin ustala lekarz; w sezonie 2026/2027 minimalny odstęp to 2 miesiące od ostatniej dawki.",
        source: "Komunikat nr 39 Ministra Zdrowia z 07.09.2026 — COVID-19 2026/2027",
      },
      {
        id: "covid-myocarditis-after-dose",
        when: [{ questionId: "covid-myocarditis-history", answer: "yes" }],
        outcome: "medical_review",
        explanation: "Zapalenie mięśnia sercowego lub osierdzia po poprzedniej dawce wymaga indywidualnej oceny lekarskiej przed kolejną dawką. Nie podejmuj samodzielnej decyzji o ponownym podaniu.",
        source: "EMA — Spikevax XFG, ChPL, punkty 4.4 i 4.8",
      },
      {
        id: "covid-recent-infection-review",
        when: [{ questionId: "covid-recent-infection", answer: "yes" }],
        outcome: "verify_eligibility",
        explanation: "Niedawne zakażenie nie jest samo w sobie przeciwwskazaniem, ale może wpływać na optymalny termin. Zweryfikuj datę zakażenia i aktualne zalecenia dotyczące odstępu przed szczepieniem.",
        source: "Ministerstwo Zdrowia — ogólne wytyczne szczepień COVID-19 2026/2027",
      },
      {
        id: "covid-product-not-confirmed",
        when: [{ questionId: "covid-product-confirmed", answer: "no" }],
        outcome: "verify_eligibility",
        explanation: "Nie potwierdzono preparatu i warunków jego użycia. Wstrzymaj podanie do czasu sprawdzenia aktualnej ChPL, dawki, serii, terminu ważności i ciągłości łańcucha chłodniczego.",
        source: "ChPL Spikevax XFG; Komunikat nr 39 Ministra Zdrowia",
      },
    ],
    alwaysVerify: [
      "Zakres świadczenia aptecznego: algorytm obejmuje osoby pełnoletnie; szczepienia osób <18 lat w sezonie 2026/2027 realizuje POZ po kwalifikacji lekarskiej.",
      "Aktualny sezon i preparat: w Polsce w sezonie 2026/2027 program wykorzystuje Spikevax XFG.",
      "Dawka dla osób ≥12 lat: 50 µg/0,5 ml, jedna dawka sezonowa; dodatkowe dawki przy ciężkim niedoborze odporności wyłącznie po indywidualnej decyzji lekarza.",
      "Ciężki niedobór odporności: dodatkowa dawka może być podana po co najmniej 2 miesiącach od poprzedniej dawki; lekarz ocenia indywidualną sytuację.",
      "Przebyte zakażenie: ustal datę i zweryfikuj aktualne zalecenia dotyczące odstępu; zakażenie nie jest samo w sobie przeciwwskazaniem.",
      "Anafilaksja/nadwrażliwość na substancję czynną lub składnik preparatu — przeciwwskazanie zgodnie z ChPL. Ciężka reakcja po wcześniejszej dawce wymaga wyjaśnienia przed kolejną.",
      "Zapalenie mięśnia sercowego lub osierdzia po poprzedniej dawce — indywidualna ocena lekarska.",
      "Ostra ciężka choroba gorączkowa lub ostra infekcja: odrocz szczepienie do poprawy. Łagodna infekcja bez istotnego pogorszenia nie musi być powodem odroczenia.",
      "Immunosupresja, choroba nowotworowa i HIV nie są automatycznymi przeciwwskazaniami; uwzględnij możliwie słabszą odpowiedź i plan lekarza prowadzącego.",
      "Ciąża, wiek ≥60 lat, choroby przewlekłe, opieka długoterminowa i bezpośredni kontakt z pacjentami w ochronie zdrowia zwiększają priorytet szczepienia.",
      "Koadministracja: szczepionkę COVID-19 można podawać w dowolnym czasie przed lub po innych szczepionkach; jednoczesne podanie z grypą jest zalecane. Nie mieszaj preparatów w jednej strzykawce.",
      "Podanie domięśniowe, preferencyjnie w mięsień naramienny; zachowaj ostrożność przy małopłytkowości i leczeniu przeciwkrzepliwym.",
      "Ryzyko zapalenia mięśnia sercowego/osierdzia: poinformuj o objawach alarmowych — utrzymujący się ból w klatce piersiowej, duszność, kołatanie serca — i konieczności pilnej oceny medycznej.",
      "Obserwacja po szczepieniu co najmniej 15 minut oraz gotowość do leczenia anafilaksji zgodnie z ChPL i procedurą punktu.",
      "Łańcuch chłodniczy, rozmrażanie, termin ważności po rozmrożeniu i transport: postępuj według aktualnej instrukcji producenta, etykiety oraz procedury RARS/PSSE. Nie przenoś parametrów przechowywania między sezonami.",
      "Kwalifikacja i podanie muszą być odnotowane w e-Karcie Szczepień. W sezonie 2026/2027 nie obowiązuje kwestionariusz wstępnego wywiadu przesiewowego.",
      "Refundacja i uprawnienia do świadczeń: sprawdź aktualne zasady programu; nie zakładaj, że finansowanie dotyczy każdej osoby niezależnie od prawa do świadczeń.",
    ],
    sources: [
      {
        label: "Ministerstwo Zdrowia — Komunikat nr 39, szczepienia COVID-19 2026/2027",
        url: "https://www.gov.pl/web/zdrowie/komunikat-nr-39-ministra-zdrowia-w-sprawie-realizacji-szczepien-przeciw-covid-19-w-sezonie-20262028",
        sections: ["schemat dawkowania", "grupy ryzyka", "koadministracja", "organizacja szczepień", "e-Karta Szczepień"],
      },
      {
        label: "Szczepienia.Info — COVID-19, sezon 2026/2027",
        url: "https://szczepienia.pzh.gov.pl/szczepionki/covid-19-2/",
        sections: ["wskazania", "dawkowanie", "grupy ryzyka", "organizacja szczepień"],
      },
      {
        label: "EMA — Spikevax, aktualna dokumentacja produktu",
        url: "https://www.ema.europa.eu/pl/medicines/human/EPAR/spikevax",
        sections: ["ChPL", "przeciwwskazania", "ostrzeżenia", "działania niepożądane"],
      },
      {
        label: "EMA — Spikevax XFG, informacje o bezpieczeństwie i ChPL",
        url: "https://www.ema.europa.eu/en/documents/product-information/spikevax-epar-product-information_en.pdf",
        sections: ["4.2", "4.3", "4.4", "4.5", "4.8", "6.4", "6.6"],
      },
    ],
    learningPoints: [
      "Materiał dotyczący XBB.1.5 jest historyczny; w sezonie 2026/2027 program w Polsce wykorzystuje Spikevax XFG.",
      "U dorosłych w sezonie 2026/2027 standardowy schemat to jedna dawka 50 µg/0,5 ml niezależnie od wcześniejszej historii szczepień.",
      "Dodatkowa dawka przy ciężkim niedoborze odporności wymaga decyzji lekarza i odstępu co najmniej 2 miesięcy.",
      "Immunosupresja i ciąża nie są automatycznymi przeciwwskazaniami.",
      "Przebyte zakażenie nie wyklucza szczepienia; znaczenie ma termin i aktualne zalecenia.",
      "Po szczepieniu poinformuj o objawach mogących wskazywać na zapalenie mięśnia sercowego lub osierdzia.",
      "Wstępny przesiew w grze nie jest ostateczną kwalifikacją ani zgodą na podanie.",
    ],
  },
];
