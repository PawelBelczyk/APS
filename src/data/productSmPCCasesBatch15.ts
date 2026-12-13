import type { LearningCase } from "./learningCases";

const bexseroChpl = "https://www.ema.europa.eu/pl/documents/product-information/bexsero-epar-product-information_pl.pdf";
const nimenrixChpl = "https://www.ema.europa.eu/pl/documents/product-information/nimenrix-epar-product-information_pl.pdf";
const menveoChpl = "https://www.ema.europa.eu/pl/documents/product-information/menveo-epar-product-information_pl.pdf";

/** Dodatkowe przypadki uczące rozróżniania preparatów i praktycznych ograniczeń ochrony meningokokowej. */
export const productSmPCCasesBatch15: LearningCase[] = [
  {
    id: "meningococcal-bexsero-no-universal-strain-protection",
    title: "Bexsero — czy chroni przed każdym szczepem MenB?",
    competency: "Meningokoki · zakres ochrony",
    estimatedMinutes: 2,
    brief: "Pacjent uważa, że szczepienie Bexsero gwarantuje ochronę przed każdym szczepem meningokoka grupy B.",
    task: "Jak skorygować tę informację?",
    options: [
      { label: "Bexsero zapewnia stuprocentową ochronę przed wszystkimi szczepami MenB.", feedback: "ChPL nie daje takiej gwarancji. Szczepy MenB różnią się antygenowo, a ochrona zależy od ekspresji antygenów." },
      { label: "Bexsero obejmuje antygeny MenB, ale nie należy obiecywać ochrony przed każdym szczepem; znaczenie ma zmienność antygenowa.", feedback: "Prawidłowo. ChPL podkreśla zróżnicowanie antygenowe szczepów MenB i odsyła do danych o pokryciu poszczególnych szczepów." },
      { label: "Bexsero chroni głównie przed serogrupami A, C, W i Y.", feedback: "To zakres szczepionek MenACWY, a nie Bexsero." }
    ],
    correctOption: 1,
    explanation: "Bexsero jest wskazane przeciw inwazyjnej chorobie meningokokowej grupy B. ChPL zwraca uwagę na zmienność antygenową szczepów MenB i opisuje ochronę wobec określonych szczepów w pkt 5.1. Nie należy przedstawiać szczepionki jako gwarancji ochrony przed każdym izolatem.",
    takeaway: "Bexsero = MenB, ale nie obiecuj ochrony przed każdym szczepem.",
    boundary: "Zakres antygenowy i immunogenność nie są równoznaczne z gwarancją indywidualnej ochrony klinicznej.",
    sources: [{ label: "ChPL Bexsero, pkt 4.1 i 5.1", url: bexseroChpl }]
  },
  {
    id: "meningococcal-bexsero-not-acwy",
    title: "Bexsero — pacjent pyta o ochronę ACWY",
    competency: "Meningokoki · dobór serogrupy",
    estimatedMinutes: 2,
    brief: "Pacjent otrzymał Bexsero i pyta, czy dzięki temu jest zabezpieczony również przed meningokokami A, C, W i Y.",
    task: "Która odpowiedź jest prawidłowa?",
    options: [
      { label: "Tak, Bexsero jest szczepionką pięciowalentną.", feedback: "Nie. Bexsero jest szczepionką przeciw serogrupie B." },
      { label: "Nie. Bexsero jest przeznaczone przeciw MenB; ochronę ACWY zapewniają odrębne szczepionki czterowalentne.", feedback: "Prawidłowo. Zakresy serogrup są różne i nie należy ich utożsamiać." },
      { label: "Tak, ale wyłącznie przez pierwszy rok po szczepieniu.", feedback: "ChPL nie opisuje takiej czasowej ochrony ACWY po Bexsero." }
    ],
    correctOption: 1,
    explanation: "Wskazanie Bexsero obejmuje inwazyjną chorobę meningokokową wywoływaną przez grupę B. Nie jest to szczepionka przeciw grupom A, C, W-135 i Y. ChPL Bexsero, pkt 4.1.",
    takeaway: "MenB i MenACWY to różne zakresy ochrony; jedna szczepionka nie zastępuje drugiej.",
    boundary: "Potrzebę szczepienia przeciw różnym serogrupom ocenia się według wieku, ryzyka i oficjalnych zaleceń.",
    sources: [{ label: "ChPL Bexsero, pkt 4.1", url: bexseroChpl }]
  },
  {
    id: "meningococcal-acwy-not-menb",
    title: "Nimenrix — czy obejmuje serogrupę B?",
    competency: "Meningokoki · zakres ochrony",
    estimatedMinutes: 2,
    brief: "Pacjent zaszczepiony Nimenrix twierdzi, że jest chroniony przed wszystkimi najważniejszymi serogrupami meningokoków, w tym B.",
    task: "Jakie wyjaśnienie jest zgodne z ChPL?",
    options: [
      { label: "Nimenrix obejmuje A, C, W-135 i Y, ale nie serogrupę B.", feedback: "Prawidłowo. Nimenrix jest szczepionką MenACWY." },
      { label: "Nimenrix obejmuje B, C, W i Y.", feedback: "Serogrupa B nie znajduje się w zakresie wskazania Nimenrix." },
      { label: "Nimenrix obejmuje wszystkie znane serogrupy meningokoków.", feedback: "ChPL wskazuje konkretne cztery serogrupy, a nie wszystkie." }
    ],
    correctOption: 0,
    explanation: "Nimenrix jest wskazany do czynnego uodparniania przeciw inwazyjnej chorobie meningokokowej wywoływanej przez serogrupy A, C, W-135 i Y. Serogrupa B nie jest objęta tym preparatem. ChPL Nimenrix, pkt 4.1.",
    takeaway: "Nimenrix = MenACWY; nie zapewnia ochrony przeciw MenB.",
    boundary: "Nie utożsamiaj ochrony przeciw czterem serogrupom z ochroną przed wszystkimi meningokokami.",
    sources: [{ label: "ChPL Nimenrix, pkt 4.1", url: nimenrixChpl }]
  },
  {
    id: "meningococcal-menveo-age-indication",
    title: "Menveo — czy można podać młodszemu dziecku?",
    competency: "Meningokoki · wskazania wiekowe",
    estimatedMinutes: 2,
    brief: "Rodzic przynosi receptę na Menveo dla 18-miesięcznego dziecka. Pyta, czy preparat ma takie samo wskazanie wiekowe jak Nimenrix.",
    task: "Co wynika z ChPL Menveo?",
    options: [
      { label: "Menveo jest wskazane od ukończenia 6. tygodnia życia.", feedback: "To nie odpowiada ChPL Menveo; od 6. tygodnia życia wskazany jest m.in. Nimenrix." },
      { label: "Menveo jest wskazane od ukończenia 2 lat; nie należy przenosić na nie wskazania wiekowego innego preparatu ACWY.", feedback: "Prawidłowo. ChPL Menveo określa wskazanie od 2. roku życia." },
      { label: "Menveo można podawać wyłącznie osobom dorosłym.", feedback: "ChPL obejmuje dzieci od 2 lat, młodzież i dorosłych z ryzykiem ekspozycji." }
    ],
    correctOption: 1,
    explanation: "Menveo jest przeznaczone do czynnego uodparniania dzieci od 2 lat, młodzieży i dorosłych narażonych na kontakt z serogrupami A, C, W-135 i Y. Różne preparaty MenACWY mogą mieć różne wskazania wiekowe. ChPL Menveo, pkt 4.1.",
    takeaway: "Nie przenoś wskazania wiekowego między szczepionkami MenACWY.",
    boundary: "Przed przygotowaniem szczepionki zawsze sprawdź konkretny produkt, wiek pacjenta i aktualną ChPL.",
    sources: [{ label: "ChPL Menveo, pkt 4.1", url: menveoChpl }]
  },
  {
    id: "meningococcal-acwy-carrier-not-tetanus",
    title: "Szczepionka MenACWY a ochrona przeciw tężcowi",
    competency: "Meningokoki · białko nośnikowe",
    estimatedMinutes: 2,
    brief: "Pacjent zauważa, że Nimenrix zawiera toksoid tężcowy jako białko nośnikowe. Uznaje, że może zaliczyć tę dawkę jako szczepienie przeciw tężcowi.",
    task: "Jak należy mu odpowiedzieć?",
    options: [
      { label: "Tak, każda szczepionka zawierająca toksoid tężcowy zastępuje dawkę przeciw tężcowi.", feedback: "Nie. Rola białka nośnikowego nie oznacza, że produkt jest szczepionką przeciw tężcowi." },
      { label: "Nie. Toksoid tężcowy pełni funkcję białka nośnikowego dla polisacharydów meningokokowych i nie zastępuje szczepienia przeciw tężcowi.", feedback: "Prawidłowo. ChPL wyraźnie zaznacza, że Nimenrix nie zastępuje szczepienia przeciw tężcowi." },
      { label: "Tak, ale tylko u osób poniżej 18 lat.", feedback: "ChPL nie ustanawia takiego wyjątku wiekowego." }
    ],
    correctOption: 1,
    explanation: "W Nimenrix toksoid tężcowy jest białkiem nośnikowym skoniugowanym z polisacharydami meningokokowymi. ChPL wskazuje, że szczepionka nie zastępuje szczepienia przeciw tężcowi. ChPL Nimenrix, pkt 4.4.",
    takeaway: "Białko nośnikowe nie oznacza, że preparat zastępuje szczepienie przeciw chorobie, od której pochodzi nośnik.",
    boundary: "Nie zmieniaj historii szczepień przeciw tężcowi na podstawie podania szczepionki MenACWY.",
    sources: [{ label: "ChPL Nimenrix, pkt 4.4", url: nimenrixChpl }]
  },
  {
    id: "meningococcal-close-contact-prophylaxis",
    title: "Kontakt z chorym na inwazyjną chorobę meningokokową",
    competency: "Meningokoki · profilaktyka poekspozycyjna",
    estimatedMinutes: 2,
    brief: "Pacjent zgłasza, że mieszkał z osobą, u której rozpoznano inwazyjną chorobę meningokokową. Chce przyjąć szczepionkę, aby uniknąć zakażenia.",
    task: "Co jest najważniejsze w pierwszej kolejności?",
    options: [
      { label: "Pilna ocena kontaktu przez właściwe służby medyczne; szczepienie nie zastępuje wskazanej chemioprofilaktyki.", feedback: "Prawidłowo. Bliski kontakt może wymagać pilnej chemioprofilaktyki, której nie zastępuje samo szczepienie." },
      { label: "Wystarczy podać dowolną szczepionkę meningokokową i uznać ekspozycję za zabezpieczoną.", feedback: "Szczepienie nie zapewnia natychmiastowej ochrony po ekspozycji i nie zastępuje chemioprofilaktyki, jeśli jest wskazana." },
      { label: "Nie trzeba nic robić, jeśli pacjent nie ma objawów.", feedback: "Brak objawów nie wyklucza potrzeby pilnej oceny i profilaktyki poekspozycyjnej." }
    ],
    correctOption: 0,
    explanation: "Bliscy i inni kwalifikujący się do kontaktu z chorym mogą wymagać pilnej chemioprofilaktyki zgodnie z zaleceniami zdrowia publicznego. Szczepienie nie zastępuje antybiotykowej profilaktyki poekspozycyjnej, gdy jest ona wskazana. To zagadnienie postępowania po ekspozycji, a nie schemat dawkowania konkretnej szczepionki.",
    takeaway: "Po bliskim kontakcie z przypadkiem inwazyjnej choroby meningokokowej najpierw pilna ocena wskazań do chemioprofilaktyki.",
    boundary: "Nie dobieraj samodzielnie antybiotyku ani nie opóźniaj kontaktu z lekarzem lub właściwymi służbami sanitarnymi.",
    sources: [{ label: "NIZP PZH — informacje o szczepionkach i profilaktyce meningokokowej", url: "https://szczepienia.pzh.gov.pl/" }]
  }
];
