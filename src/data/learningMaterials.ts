export type LearningSection = {
  id: string;
  title: string;
  intro: string;
  points: string[];
  sourceLabel: string;
  sourceUrl: string;
};

export const learningSections: LearningSection[] = [
  {
    id: "general-questionnaire",
    title: "Kwestionariusz ogólny — wywiad przesiewowy",
    intro: "Odrębny formularz ogólny. Przy każdym pytaniu pacjent zaznacza: TAK / NIE / NIE WIEM. Pytania 13–14 dotyczą pacjentek.",
    points: [
      "1. Czy obecnie czuje się Pani/Pan chora/chory?",
      "2. Czy w ciągu ostatnich 14 dni wystąpiła podwyższona temperatura ciała lub gorączka? Zanotuj pomiar temperatury w punkcie szczepień: .......... °C.",
      "3. Czy kiedykolwiek wystąpiła utrata przytomności po szczepieniu lub innej procedurze medycznej?",
      "4. Czy występuje uczulenie na leki, pokarmy, szczepionki lub substancje mogące wchodzić w skład szczepionek? Jeśli tak — jakie?",
      "5. Czy wystąpiła ciężka, uogólniona reakcja alergiczna (np. wstrząs anafilaktyczny, obrzęk twarzy lub krtani, duszność) po leku, pokarmie lub ukąszeniu owada?",
      "6. Czy kiedykolwiek wystąpiła niepożądana reakcja po szczepieniu? Jeśli tak — jaka?",
      "7. Czy występuje przewlekła choroba serca, astma lub inna choroba płuc, nerek, choroba metaboliczna (np. cukrzyca) albo niedokrwistość?",
      "8. Czy obecnie występuje zaostrzenie choroby przewlekłej?",
      "9. Czy występowały drgawki, zaburzenia ze strony mózgu lub inne objawy neurologiczne (np. zaburzenia świadomości, utrata przytomności, niedowład lub paraliż)?",
      "10. Czy występuje hemofilia lub inne poważne zaburzenie krzepnięcia albo pacjent aktualnie przyjmuje leki przeciwkrzepliwe?",
      "11. Czy w ciągu minionych 3 miesięcy lub obecnie pacjent otrzymywał krew/preparaty krwi, leki biologiczne lub immunoglobulinę, cytostatyki, radioterapię albo leczenie immunosupresyjne z powodu chorób zapalnych?",
      "12. Czy w ciągu ostatnich 12 miesięcy wystąpił półpasiec lub półpasiec oczny (zmiany skórne w okolicy czoła, grzbietu nosa, powieki górnej lub na oku)?",
      "13. (Tylko dla pań) Czy jest Pani w ciąży lub istnieje szansa, że będzie Pani w ciągu najbliższego miesiąca?",
      "14. (Tylko dla pań) Czy karmi Pani dziecko piersią?",
      "Odpowiedzi TAK lub NIE WIEM wymagają doprecyzowania i oceny w kontekście konkretnego preparatu; nie oznaczają automatycznie przeciwwskazania."
    ],
    sourceLabel: "mgr.farm — Formularz wywiadu ogólny",
    sourceUrl: "https://mgr.farm/wp-content/uploads/2026/03/Formularz-wywiadu-ogolny-1.pdf"
  },
  {
    id: "shingles-questionnaire",
    title: "Kwestionariusz przesiewowy — szczepienie przeciw półpaścowi",
    intro: "Osobny formularz przed szczepieniem przeciw półpaścowi. Odpowiedzi: TAK / NIE / NIE WIEM. Zachowujemy go oddzielnie od formularza ogólnego i formularza grypa/RSV/COVID-19.",
    points: [
      "1. Czy obecnie czuje się Pani/Pan chora/chory?",
      "2. Czy w ciągu ostatnich 14 dni wystąpiła podwyższona temperatura ciała lub gorączka? Zanotuj pomiar temperatury: .......... °C.",
      "3. Czy kiedykolwiek wystąpiła utrata przytomności po szczepieniu lub innej procedurze medycznej?",
      "4. Czy występuje uczulenie na leki, pokarmy, szczepionki lub substancje mogące wchodzić w skład szczepionek? Jeśli tak — jakie?",
      "5. Czy wystąpiła ciężka, uogólniona reakcja alergiczna (np. anafilaksja, obrzęk twarzy lub krtani, duszność) po leku, pokarmie lub ukąszeniu owada?",
      "6. Czy kiedykolwiek wystąpiła niepożądana reakcja po szczepieniu? Jeśli tak — jaka?",
      "7. Czy występuje przewlekła choroba serca, astma lub inna choroba płuc, nerek, choroba metaboliczna (np. cukrzyca) albo niedokrwistość?",
      "8. Czy obecnie występuje zaostrzenie choroby przewlekłej?",
      "9. Czy występowały drgawki, zaburzenia ze strony mózgu lub inne objawy neurologiczne (np. zaburzenia świadomości, utrata przytomności, niedowład lub paraliż)?",
      "10. Czy występuje hemofilia lub inne poważne zaburzenie krzepnięcia albo pacjent aktualnie przyjmuje leki przeciwkrzepliwe?",
      "11. Czy w ciągu minionych 3 miesięcy lub obecnie pacjent otrzymywał krew/preparaty krwi, leki biologiczne lub immunoglobulinę, cytostatyki, radioterapię albo leczenie immunosupresyjne z powodu chorób zapalnych?",
      "12. Czy w ciągu ostatnich 12 miesięcy wystąpił półpasiec lub półpasiec oczny (zmiany skórne w okolicy czoła, grzbietu nosa, powieki górnej lub na oku)?",
      "13. (Tylko dla pań) Czy jest Pani w ciąży lub istnieje szansa, że będzie Pani w ciągu najbliższego miesiąca?",
      "14. (Tylko dla pań) Czy karmi Pani dziecko piersią?",
      "Część kwalifikacyjna: zaznacz właściwe rozstrzygnięcie — TAK / NIE; czasowe przeciwwskazanie do szczepienia; trwałe przeciwwskazanie do szczepienia; wskazana konsultacja lekarska przed szczepieniem.",
      "Dokumentacja kwalifikacji: data i godzina oraz podpis i pieczątka osoby kwalifikującej do szczepienia.",
      "Wynik kwalifikacji wymaga oceny konkretnego preparatu, ChPL i sytuacji klinicznej; nie może być automatycznie wyliczany wyłącznie z odpowiedzi w kwestionariuszu."
    ],
    sourceLabel: "mgr.farm — formularze i materiały do pobrania",
    sourceUrl: "https://mgr.farm/zaszczep-swiadomosc/do-pobrania/"
  },
  {
    id: "room",
    title: "Organizacja punktu szczepień",
    intro: "Punkt powinien umożliwiać bezpieczne, intymne wykonanie świadczenia oraz udzielenie pomocy w razie nagłego pogorszenia stanu pacjenta.",
    points: [
      "Miejsce może być wydzielone w izbie ekspedycyjnej, zorganizowane w pomieszczeniu administracyjno-szkoleniowym z rozdziałem czasowym funkcji i pisemną procedurą albo w osobnym pomieszczeniu — z uwzględnieniem aktualnych wymagań.",
      "Zapewnij swobodny dostęp do pacjenta i wyposażenia oraz możliwość ułożenia pacjenta w pozycji leżącej.",
      "Zadbaj o dostęp do ciepłej i zimnej wody, oświetlenie, zasilanie i sprawną wymianę powietrza.",
      "Powierzchnie robocze i podłoga powinny być łatwe do utrzymania w czystości.",
      "Uwzględnij monitorowanie temperatury pomieszczenia i urządzeń chłodniczych zgodnie z procedurą oraz bezpieczne przechowywanie dokumentacji medycznej.",
      "Przy planowaniu pomieszczenia sprawdź wymagania właściwych organów i aktualne przepisy — checklista edukacyjna nie zastępuje oceny konkretnej apteki."
    ],
    sourceLabel: "mgr.farm — Organizacja punktu szczepień, checklista",
    sourceUrl: "https://mgr.farm/wp-content/uploads/2026/03/Organizacja-punktu-szczepien-chceck-lista-1.pdf"
  },
  {
    id: "consent",
    title: "Informacja i zgoda pacjenta",
    intro: "Zgoda na wykonanie szczepienia to osobny etap. Nie należy utożsamiać jej z potwierdzeniem przekazania informacji o przetwarzaniu danych.",
    points: [
      "Przed decyzją pacjent otrzymuje zrozumiałe informacje o celu szczepienia, zasadach jego przeprowadzenia, działaniu szczepionki i możliwych działaniach niepożądanych lub powikłaniach.",
      "Pacjent ma możliwość zadawania pytań i otrzymania zrozumiałych odpowiedzi.",
      "W dokumentacji zgody należy jednoznacznie powiązać zgodę z konkretnym preparatem; wzór mgr.farm przewiduje również nazwę, numer serii i termin ważności.",
      "Zgoda powinna być świadoma i dobrowolna. Pacjent może odmówić.",
      "Przekazanie klauzuli informacyjnej dotyczącej danych osobowych dokumentuj oddzielnie. Podstawę prawną i treść klauzuli trzeba zweryfikować dla konkretnego podmiotu i aktualnego stanu prawnego.",
      "Po szczepieniu pacjent pozostaje w punkcie przez czas wskazany w aktualnych zaleceniach i procedurze; wzór zgody mgr.farm wskazuje co najmniej 15 minut."
    ],
    sourceLabel: "mgr.farm — Zgoda na szczepienie",
    sourceUrl: "https://mgr.farm/wp-content/uploads/2026/03/Zgoda-na-szczepienie-1.pdf"
  },
  {
    id: "anaphylaxis",
    title: "Nagła reakcja — podejrzenie anafilaksji",
    intro: "To scenariusz szkoleniowy do rozpoznawania alarmowych objawów i uruchomienia pomocy. W praktyce postępuj według aktualnych wytycznych, przeszkolenia i procedury placówki.",
    points: [
      "Zadbaj o bezpieczeństwo miejsca zdarzenia i szybko oceń stan pacjenta.",
      "Zwróć uwagę na nagłe objawy z kilku układów: skórnego i śluzówkowego, oddechowego, krążenia oraz przewodu pokarmowego. Brak zmian skórnych nie powinien samodzielnie uspokajać.",
      "Niezwłocznie wezwij zespół ratownictwa medycznego — 112 lub 999 — i wskaż konkretnej osobie zadanie wezwania pomocy.",
      "Adrenalina jest lekiem pierwszego wyboru w anafilaksji; jej zastosowanie i dawkę należy realizować zgodnie z aktualnym protokołem, posiadanym wyposażeniem i zakresem uprawnień.",
      "Ułóż pacjenta odpowiednio do stanu klinicznego, nie pozwalaj mu gwałtownie wstawać i stale monitoruj oddech, tętno oraz świadomość.",
      "Przy utracie przytomności i braku prawidłowego oddechu rozpocznij RKO i użyj AED, jeśli jest dostępne."
    ],
    sourceLabel: "mgr.farm — Pierwsza pomoc w aptece: reakcja anafilaktyczna",
    sourceUrl: "https://mgr.farm/wp-content/uploads/2026/03/Pierwsza-pomoc-w-aptece-reakcja-anafilaktyczna.pdf"
  },
  {
    id: "syncope",
    title: "Nagła reakcja — omdlenie",
    intro: "Omdlenie wazowagalne, anafilaksja i napad paniki mogą mieć częściowo podobne objawy. Nie zakładaj przyczyny bez oceny pacjenta.",
    points: [
      "Sprawdź reakcję pacjenta na głos i delikatny bodziec, oceń oddech oraz ewentualne obrażenia.",
      "Jeśli pacjent oddycha prawidłowo i nie ma przeciwwskazań wynikających z urazu lub stanu klinicznego, ułóż go na plecach i rozważ uniesienie nóg.",
      "Zapewnij dostęp powietrza, poluzuj uciskającą odzież i obserwuj stan pacjenta.",
      "Jeżeli pacjent jest nieprzytomny, ale oddycha prawidłowo, zastosuj pozycję bezpieczną i wezwij pomoc zgodnie z oceną stanu.",
      "Jeśli oddech jest nieprawidłowy lub nieobecny, rozpocznij RKO i użyj AED.",
      "Nie pozwalaj pacjentowi od razu wstawać po odzyskaniu przytomności. Utrata przytomności, która się przedłuża, pierwszy epizod lub objawy alarmowe wymagają pilnej oceny medycznej."
    ],
    sourceLabel: "mgr.farm — Pierwsza pomoc w aptece: omdlenia",
    sourceUrl: "https://mgr.farm/wp-content/uploads/2026/03/Pierwsza-pomoc-w-aptece-omdlenia.pdf"
  }
];

export const furtherMaterials = [
  { title: "Formularz wywiadu ogólny", url: "https://mgr.farm/wp-content/uploads/2026/03/Formularz-wywiadu-ogolny-1.pdf" },
  { title: "Zgoda na szczepienie", url: "https://mgr.farm/wp-content/uploads/2026/03/Zgoda-na-szczepienie-1.pdf" },
  { title: "Klauzula informacyjna i oświadczenie dotyczące danych", url: "https://mgr.farm/wp-content/uploads/2026/03/Oswiadczenie-o-przetwarzaniu-danych-osobowych-Klauzula-informacyjna-RODO.pdf" },
  { title: "Biblioteka formularzy i procedur mgr.farm", url: "https://mgr.farm/zaszczep-swiadomosc/do-pobrania/" }
];
