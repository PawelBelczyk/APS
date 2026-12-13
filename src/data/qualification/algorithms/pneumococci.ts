import type { QualificationAlgorithm } from "../types";
import { commonQuestions, commonRules } from "../shared";

const pneumococciBaseAlgorithm: QualificationAlgorithm = {
      id: "pneumococci-adults",pathway: "routine",
      vaccineType: "mixed",
      productId: "pneumococci-adult-product-family",
      vaccine: "Pneumokoki — dorośli",
      product: "PCV20 / PCV21 / PCV13 / PPSV23",
      version: "0.4.0",
      checkedAt: "2026-12-13",
      status: "draft_requires_pharmacist_review",
      indicationSummary: "Pneumokoki przenoszą się drogą kropelkową i mogą powodować zakażenia nieinwazyjne (np. zapalenie płuc, zatok i ucha środkowego) oraz inwazyjne (np. sepsę i zapalenie opon mózgowo-rdzeniowych). Ryzyko ciężkiego przebiegu rośnie u seniorów i osób z chorobami przewlekłymi lub zaburzeniami odporności. PSO 2027 zaleca szczepienie dorosłych po ukończeniu 50 lat oraz dorosłych z grup ryzyka. Produktowe ChPL PCV20/PCV21 obejmują osoby od 18 lat; wiek 18 lat wymaga osobnej ścieżki weryfikacji, bez automatycznego stosowania reguł odstępów opisanych dla wieku 19–49 lat. Wybór preparatu i dalszych dawek zależy od wieku, historii szczepień, dat, ryzyka klinicznego, aktualnej ChPL, dostępności i finansowania. Algorytm nie wybiera automatycznie preparatu ani nie zastępuje konsultacji.",
      questions: [
        ...commonQuestions.filter((question) => question.id !== "previous-dose"),
        {
          id: "adult-19-plus", evidenceRequirement: "patient_reported_allowed" as const,
          text: "Czy pacjent ukończył 19 lat?",
          purpose: "Ten moduł dotyczy dorosłych. Szczepienia dzieci i młodzieży, w tym osób po przeszczepieniu, wymagają odrębnego schematu PSO i nie są prowadzone tym algorytmem aptecznym.",
        },
        {
          id: "adult-18-only", evidenceRequirement: "documented" as const,
          text: "Jeśli pacjent nie ukończył 19 lat: czy ma ukończone 18 lat?",
          purpose: "Wiek 18 lat mieści się w dorosłym zakresie katalogu aptecznego, a ChPL PCV20/PCV21 obejmuje osoby od 18 lat. Nie stosuj automatycznie reguł odstępów opisanych dla dorosłych 19–49 lat; wymagana jest osobna weryfikacja wskazania i produktu.",
          showWhen: { questionId: "adult-19-plus", answer: "no" },
        },
        {
          id: "age-50-plus-pneumo", evidenceRequirement: "patient_reported_allowed" as const,
          text: "Czy pacjent ukończył 50 lat?",
          purpose: "PSO 2027 zaleca szczepienie osobom po ukończeniu 50. roku życia niezależnie od dodatkowych czynników ryzyka.",
          showWhen: { questionId: "adult-19-plus", answer: "yes" },
        },
        {
          id: "risk-factor-pneumo", evidenceRequirement: "documented" as const,
          text: "Jeśli pacjent ma 19–49 lat: czy występuje choroba lub sytuacja zwiększająca ryzyko zakażenia pneumokokowego?",
          purpose: "Dopytaj konkretnie o przewlekłe choroby płuc (w tym POChP i astmę), serca, wątroby lub nerek, cukrzycę, uzależnienie od alkoholu, palenie tytoniu, niedobory odporności, HIV, białaczkę, chorobę Hodgkina, szpiczaka mnogiego, nowotwór związany z leczeniem immunosupresyjnym, przeszczepienie narządu, brak śledziony/funkcjonalną asplenię, niedokrwistość sierpowatokrwinkową i inne hemoglobinopatie, zespół nerczycowy, implant ślimakowy i wyciek płynu mózgowo-rdzeniowego. Ustal rozpoznanie, leczenie i dokumentację. Nie traktuj samej deklaracji „mam słabą odporność” jako rozpoznania.",
          showWhen: { questionId: "age-50-plus-pneumo", answer: "no" },
        },
        {
          id: "high-risk-pneumo", evidenceRequirement: "documented" as const,
          text: "Czy pacjent ma niedobór odporności (np. HIV, przewlekłą niewydolność nerek, zespół nerczycowy, brak śledziony, niedokrwistość sierpowatokrwinkową/inne hemoglobinopatie, nowotwór układu krwiotwórczego lub otrzymuje leczenie immunosupresyjne), implant ślimakowy albo wyciek płynu mózgowo-rdzeniowego?",
          purpose: "To wybrane grupy wysokiego ryzyka, w których rekomendacje eksperckie mogą dopuszczać krótszy odstęp 8 tygodni po wcześniejszym PCV13 lub PPSV23 przed PCV20/PCV21. Zweryfikuj konkretną chorobę i dokumentację; samo przeszczepienie narządu bez potwierdzonego niedoboru odporności nie skraca automatycznie odstępu. Po HSCT obowiązuje odrębny schemat.",
          showWhen: { questionId: "adult-19-plus", answer: "yes" },
        },
        {
          id: "transplant-pneumo", evidenceRequirement: "documented" as const,
          text: "Czy pacjent przeszedł przeszczepienie komórek krwiotwórczych?",
          purpose: "Po przeszczepieniu obowiązuje odrębny, wielodawkowy schemat i planowanie przez zespół prowadzący. Nie stosuj rutynowego schematu dla pozostałych dorosłych.",
          showWhen: { questionId: "adult-19-plus", answer: "yes" },
        },
        {
          id: "any-pneumo-vaccine", evidenceRequirement: "patient_reported_allowed" as const,
          text: "Czy pacjent kiedykolwiek otrzymał szczepionkę przeciw pneumokokom — również w dzieciństwie?",
          purpose: "Poproś o dokumentację szczepień, nazwę preparatu i datę każdej dawki. Nieznana lub niekompletna historia nie może być traktowana jak brak szczepienia.",
          showWhen: { questionId: "adult-19-plus", answer: "yes" },
        },
        {
          id: "prior-pcv13", evidenceRequirement: "documented" as const,
          text: "Czy w historii szczepień jest PCV13 (Prevenar 13)?",
          purpose: "PCV13 może wymagać uzupełnienia innym preparatem. Konieczna jest dokładna data podania oraz sprawdzenie wieku i czynników ryzyka.",
          showWhen: { questionId: "any-pneumo-vaccine", answer: "yes" },
        },
        {
          id: "prior-pcv15", evidenceRequirement: "documented" as const,
          text: "Czy pacjent otrzymał PCV15 (Vaxneuvance)?",
          purpose: "PCV15 jest elementem schematu sekwencyjnego. W typowym schemacie dorosłych dawkę PPSV23 rozważa się po co najmniej 12 miesiącach; w wybranych grupach wysokiego ryzyka możliwy jest krótszy odstęp. Potwierdź datę i dostępność preparatu — PCV15 może nie być dostępna w zwykłej dystrybucji aptecznej w Polsce.",
          showWhen: { questionId: "any-pneumo-vaccine", answer: "yes" },
        },
        {
          id: "prior-ppsv23", evidenceRequirement: "documented" as const,
          text: "Czy pacjent otrzymał PPSV23 (Pneumovax 23)?",
          purpose: "Po PPSV23 PCV20/PCV21 rozważa się zwykle po co najmniej 12 miesiącach, a u wybranych dorosłych 19–50 lat z niedoborem odporności, implantem ślimakowym lub wyciekiem PMR po co najmniej 8 tygodniach. PCV13 może być w Polsce substytutem PCV15 po PPSV23 w określonych sytuacjach; krótszy odstęp 8 tygodni dotyczy wybranych dorosłych 19–50 lat z niedoborem odporności, implantem ślimakowym lub wyciekiem PMR; dla wieku 50+ przy odstępie krótszym niż rok wymagana jest indywidualna weryfikacja. Powtórna PPSV23 nie jest rutynowa — ChPL dopuszcza ją u wybranych pacjentów po co najmniej 3 latach. Ustal datę i docelowy preparat.",
          showWhen: { questionId: "any-pneumo-vaccine", answer: "yes" },
        },
        {
          id: "prior-pcv20", evidenceRequirement: "documented" as const,
          text: "Czy pacjent otrzymał PCV20 (Prevenar 20)?",
          purpose: "Po pojedynczej dawce PCV20 nie planuje się rutynowo kolejnej dawki w standardowym schemacie dorosłych. Potwierdź produkt, datę i czy nie zachodzi szczególna sytuacja kliniczna, zwłaszcza po HSCT.",
          showWhen: { questionId: "any-pneumo-vaccine", answer: "yes" },
        },
        {
          id: "prior-pcv21", evidenceRequirement: "documented" as const,
          text: "Czy pacjent otrzymał PCV21 (Capvaxive)?",
          purpose: "PCV21 ma odrębną charakterystykę produktu i wskazania serotypowe. Potwierdź dokładny produkt, datę i właściwe zalecenia; nie traktuj go jako automatycznie wymiennego z PCV20.",
          showWhen: { questionId: "any-pneumo-vaccine", answer: "yes" },
        },
        {
          id: "prior-pcv10-or-other", evidenceRequirement: "documented" as const,
          text: "Czy pacjent otrzymał PCV10, PCV7 albo inny preparat lub nie potrafi ustalić, co dokładnie podano?",
          purpose: "Historia szczepień dziecięcych, mieszane schematy lub brak dokumentacji wymagają indywidualnej interpretacji — nie zakładaj automatycznej równoważności preparatów.",
          showWhen: { questionId: "any-pneumo-vaccine", answer: "yes" },
        },
        {
          id: "interval-12m-pneumo", evidenceRequirement: "documented" as const,
          text: "Czy od ostatniej dawki pneumokokowej minęło co najmniej 12 miesięcy?",
          purpose: "To podstawowy punkt kontrolny dla wielu schematów dorosłych. Odpowiedź musi wynikać z dat w dokumentacji, a nie z pamięci pacjenta.",
          showWhen: { questionId: "any-pneumo-vaccine", answer: "yes" },
        },
        {
          id: "interval-8w-pneumo", evidenceRequirement: "documented" as const,
          text: "Jeśli nie minęło 12 miesięcy: czy minęło co najmniej 8 tygodni od poprzedniej dawki?",
          purpose: "Dla sekwencji PCV13 → PPSV23 PSO 2027 wskazuje co najmniej 8 tygodni u dorosłych 19–49 lat z grup ryzyka. Po PPSV23 wybrani dorośli 19–50 lat z niedoborem odporności, implantem ślimakowym lub wyciekiem PMR mogą rozważyć PCV20/PCV21 lub PCV13 jako substytut PCV15 po co najmniej 8 tygodniach; dla pozostałych wymagany jest zwykle rok. Wiek 50 lat i osoby 51–64 lata wymagają indywidualnej weryfikacji przy odstępie krótszym niż rok. Zawsze uwzględnij docelowy preparat.",
          showWhen: { questionId: "interval-12m-pneumo", answer: "no" },
        },
        {
          id: "pneumo-documentation", evidenceRequirement: "documented" as const,
          text: "Czy można potwierdzić wcześniejsze szczepienia i czynniki ryzyka w dokumentacji (IKP, karta szczepień, dokumentacja medyczna)?",
          purpose: "Jeśli dokumentacji nie ma, nie odtwarzaj schematu na podstawie przypuszczeń. Zbierz dane i skieruj do weryfikacji.",
          showWhen: { questionId: "adult-19-plus", answer: "yes" },
        },
      ],
      rules: [
        ...commonRules,
        {
          id: "pneumo-18-year-old-adult",
          when: [
            { questionId: "adult-19-plus", answer: "no" },
            { questionId: "adult-18-only", answer: "yes" },
          ],
          outcome: "verify_eligibility",
          explanation: "Osoba w wieku 18 lat należy do dorosłego zakresu szczepień aptecznych od 18. roku życia, a ChPL PCV20/PCV21 obejmuje osoby od 18 lat. PSO 2027 nie opisuje odrębnego schematu dla 18-latków. Nie stosuj automatycznie reguł odstępów i wyjątków opisanych dla wieku 19–49 lat; zweryfikuj konkretny produkt, wskazanie i historię szczepień przed dalszą oceną.",
          source: "GIS — wykaz szczepień w aptekach dla osób od 18. roku życia; PSO 2027, część II.B; ChPL PCV20/PCV21, punkt 4.1–4.2.",
        },
        {
          id: "pneumo-under-19",
          when: [
            { questionId: "adult-19-plus", answer: "no" },
            { questionId: "adult-18-only", answer: "no" },
          ],
          outcome: "medical_review",
          explanation: "To algorytm dla dorosłych. Nie kontynuuj kwalifikacji według schematu dorosłych; skieruj pacjenta do punktu realizującego szczepienia dzieci i młodzieży według PSO.",
          source: "PSO 2027 — szczepienia obowiązkowe dzieci i młodzieży; odrębny schemat dla grup ryzyka",
        },
        {
          id: "pneumo-19-49-no-risk",
          when: [{ questionId: "adult-19-plus", answer: "yes" }, { questionId: "age-50-plus-pneumo", answer: "no" }, { questionId: "risk-factor-pneumo", answer: "no" }],
          outcome: "verify_eligibility",
          explanation: "U osoby w wieku 19–49 lat nie potwierdzono czynnika ryzyka wymaganego przez zalecenia dla dorosłych. Zweryfikuj wskazanie i aktualne krajowe kryteria przed wyborem preparatu.",
          source: "PSO 2027, część II.B — zalecenia dla dorosłych",
        },
        {
          id: "pneumo-risk-answer-conflict",
          when: [{ questionId: "risk-factor-pneumo", answer: "no" }, { questionId: "high-risk-pneumo", answer: "yes" }],
          outcome: "verify_eligibility",
          explanation: "Odpowiedzi są niespójne: implant ślimakowy, wyciek PMR lub niedobór odporności sam w sobie może stanowić czynnik ryzyka. Zweryfikuj rozpoznanie i dokumentację przed ustaleniem wskazania oraz odstępu.",
          source: "PSO 2027, część II.B; rekomendacje eksperckie dla dorosłych z 22.07.2026",
        },
        {
          id: "pneumo-post-transplant",
          when: [{ questionId: "transplant-pneumo", answer: "yes" }],
          outcome: "medical_review",
          explanation: "Po przeszczepieniu komórek krwiotwórczych stosuje się odrębny, wielodawkowy schemat. Nie używaj uproszczonego algorytmu dla pozostałych dorosłych; konieczny jest plan zespołu transplantacyjnego/specjalisty.",
          source: "PSO 2027 oraz specjalistyczne rekomendacje dla osób po HSCT",
        },
        {
          id: "pneumo-post-transplant-unconfirmed",
          when: [{ questionId: "transplant-pneumo", answer: "unknown" }],
          outcome: "medical_review",
          explanation: "W profilu znajduje się niepotwierdzona informacja o możliwym przeszczepieniu komórek krwiotwórczych albo nie można tego wykluczyć. Nie stosuj rutynowego schematu dla pozostałych dorosłych; przed wyborem schematu trzeba wyjaśnić historię z dokumentacją i zespołem transplantacyjnym/specjalistą.",
          source: "PSO 2027 oraz specjalistyczne rekomendacje dla osób po HSCT",
        },
        {
          id: "pneumo-high-risk-requires-product-pathway",
          when: [{ questionId: "high-risk-pneumo", answer: "yes" }],
          outcome: "verify_eligibility",
          explanation: "Potwierdzono wybrany czynnik wysokiego ryzyka. Przed dalszą kwalifikacją wybierz właściwy produkt i zastosuj jego odrębne zasady odstępów; ogólny algorytm nie powinien samodzielnie rozstrzygać schematu.",
          source: "Medycyna Praktyczna — rekomendacje eksperckie dla dorosłych, 22.07.2026; PSO 2027.",
        },
        {
          id: "pneumo-no-documentation",
          when: [{ questionId: "pneumo-documentation", answer: "no" }],
          outcome: "verify_eligibility",
          explanation: "Nie udało się potwierdzić historii szczepień lub czynników ryzyka w dokumentacji. Nie uznawaj samej niepewnej pamięci pacjenta za dowód braku wcześniejszych dawek; uzupełnij dane przed ustaleniem schematu.",
          source: "Zasada bezpieczeństwa algorytmu edukacyjnego — potwierdzenie dokumentacji szczepień i wskazania",
        },
        {
          id: "pneumo-no-prior-vaccine-50-plus",
          when: [{ questionId: "any-pneumo-vaccine", answer: "no" }, { questionId: "adult-19-plus", answer: "yes" }, { questionId: "age-50-plus-pneumo", answer: "yes" }],
          outcome: "proceed_to_full_assessment",
          explanation: "Wywiad wskazuje na brak wcześniejszego szczepienia u osoby po ukończeniu 50 lat. Zgodnie z PSO 2027 można rozważyć schemat PCV20/PCV21 albo PCV13 z PPSV23. Wybór zależy od dostępności, ChPL, wskazań i finansowania — nie wybieraj automatycznie preparatu.",
          source: "PSO 2027, część II.B i VII.C; rekomendacje eksperckie dla dorosłych z 22.07.2026",
        },
        {
          id: "pneumo-no-prior-vaccine-19-49-risk",
          when: [{ questionId: "any-pneumo-vaccine", answer: "no" }, { questionId: "adult-19-plus", answer: "yes" }, { questionId: "age-50-plus-pneumo", answer: "no" }, { questionId: "risk-factor-pneumo", answer: "yes" }],
          outcome: "proceed_to_full_assessment",
          explanation: "Wywiad wskazuje na brak wcześniejszego szczepienia u osoby w wieku 19–49 lat z czynnikiem ryzyka. Można rozważyć schemat dla grup ryzyka: PCV20/PCV21 albo PCV13 z PPSV23, z odstępem zależnym od rodzaju ryzyka i konkretnego schematu.",
          source: "PSO 2027, część II.B; rekomendacje eksperckie dla dorosłych z 22.07.2026",
        },
        {
          id: "pneumo-prior-pcv20",
          when: [{ questionId: "prior-pcv20", answer: "yes" }],
          outcome: "verify_eligibility",
          explanation: "Pacjent otrzymał PCV20. W standardowym schemacie dorosłych nie planuje się rutynowej kolejnej dawki. Potwierdź dokumentację, datę i czy nie zachodzi szczególna sytuacja kliniczna, zwłaszcza po HSCT.",
          source: "Prevenar 20 ChPL, punkt 4.2; PSO 2027.",
        },
        {
          id: "pneumo-prior-pcv21",
          when: [{ questionId: "prior-pcv21", answer: "yes" }],
          outcome: "verify_eligibility",
          explanation: "Pacjent otrzymał PCV21. Nie zakładaj automatycznej równoważności z PCV20 ani potrzeby kolejnej dawki. Zweryfikuj dokumentację, datę, wskazanie i aktualną ChPL Capvaxive.",
          source: "Capvaxive ChPL, punkt 4.2; PSO 2027.",
        },
        {
          id: "pneumo-prior-pcv13-interval-ok",
          when: [{ questionId: "prior-pcv13", answer: "yes" }, { questionId: "interval-12m-pneumo", answer: "yes" }],
          outcome: "verify_eligibility",
          explanation: "Po wcześniejszym PCV13 i odstępie co najmniej 12 miesięcy można rozważyć PCV20/PCV21 albo PPSV23. Dotyczy to osób w wieku 50 lat i starszych niezależnie od dodatkowych czynników ryzyka oraz osób w wieku 19–49 lat z odpowiednimi czynnikami ryzyka. Ustal dokładną datę, wskazanie, dostępność, ChPL i aktualne zalecenia — nie wybieraj automatycznie preparatu.",
          source: "Rekomendacje eksperckie dla dorosłych, Medycyna Praktyczna, 22.07.2026; PSO 2027",
        },
        {
          id: "pneumo-prior-pcv13-risk-group-8w",
          when: [
            { questionId: "prior-pcv13", answer: "yes" },
            { questionId: "adult-19-plus", answer: "yes" },
            { questionId: "age-50-plus-pneumo", answer: "no" },
            { questionId: "risk-factor-pneumo", answer: "yes" },
            { questionId: "interval-12m-pneumo", answer: "no" },
            { questionId: "interval-8w-pneumo", answer: "yes" },
          ],
          outcome: "verify_eligibility",
          explanation: "W sekwencji PCV13 → PPSV23 u osoby dorosłej w wieku 19–49 lat z grupy ryzyka PSO 2027 przewiduje odstęp co najmniej 8 tygodni. Nie przenoś automatycznie tego skróconego odstępu na PCV20/PCV21; dla tych produktów obowiązują odrębne zasady zależne od wybranej grupy wysokiego ryzyka. Potwierdź dokładną datę i docelowy produkt.",
          source: "PSO 2027, część II.B — szczepienia przeciw inwazyjnym zakażeniom Streptococcus pneumoniae.",

        },
        {
          id: "pneumo-prior-ppsv23-interval-ok",
          when: [{ questionId: "prior-ppsv23", answer: "yes" }, { questionId: "interval-12m-pneumo", answer: "yes" }],
          outcome: "verify_eligibility",
          explanation: "Po wcześniejszym PPSV23 można rozważyć PCV20/PCV21 po co najmniej 12 miesiącach u osób w wieku 50 lat i starszych oraz u osób w wieku 19–49 lat z odpowiednimi czynnikami ryzyka. Potwierdź wiek, wskazanie, datę, dostępność i ChPL; po HSCT obowiązuje odrębny schemat.",
          source: "Rekomendacje eksperckie dla dorosłych, Medycyna Praktyczna, 22.07.2026; PSO 2027",
        },
        {
          id: "pneumo-pcv13-age-50-under-12m",
          when: [
            { questionId: "prior-pcv13", answer: "yes" },
            { questionId: "age-50-plus-pneumo", answer: "yes" },
            { questionId: "interval-12m-pneumo", answer: "no" },
          ],
          outcome: "defer_and_reassess",
          explanation: "W ścieżce osób w wieku 50 lat i starszych PSO 2027 wskazuje odstęp co najmniej 1 roku między PCV13 a PPSV23. Nie przenoś minimalnego odstępu 8 tygodni z odrębnej ścieżki dorosłych 19–49 lat z grup ryzyka.",
          source: "PSO 2027, część II.B — szczepienia przeciw inwazyjnym zakażeniom Streptococcus pneumoniae.",
        },
        {
          id: "pneumo-ppsv23-short-interval",
          when: [{ questionId: "prior-ppsv23", answer: "yes" }, { questionId: "interval-12m-pneumo", answer: "no" }],
          outcome: "defer_and_reassess",
          explanation: "Po PPSV23 nie potwierdzono wymaganego odstępu co najmniej 12 miesięcy przed rozważeniem kolejnej dawki PCV20/PCV21. Nie przenoś krótszego odstępu z innych schematów.",
          source: "Rekomendacje eksperckie dla dorosłych, Medycyna Praktyczna, 22.07.2026",
        },
        {
          id: "pneumo-pcv13-interval-under-8w",
          when: [{ questionId: "prior-pcv13", answer: "yes" }, { questionId: "interval-12m-pneumo", answer: "no" }, { questionId: "interval-8w-pneumo", answer: "no" }],
          outcome: "defer_and_reassess",
          explanation: "Po PCV13 nie upłynął ani standardowy odstęp 12 miesięcy, ani minimalny odstęp 8 tygodni stosowany w wybranych grupach wysokiego ryzyka. Odrocz planowanie kolejnej dawki i zweryfikuj daty.",
          source: "PSO 2027, część II.B; rekomendacje eksperckie dla dorosłych z 22.07.2026",
        },
        {
          id: "pneumo-prior-pcv15",
          when: [{ questionId: "prior-pcv15", answer: "yes" }],
          outcome: "medical_review",
          explanation: "Po PCV15 należy zweryfikować schemat uzupełniający PPSV23 i odstęp. Z uwagi na ograniczoną dostępność PCV15 na polskim rynku aptecznym oraz możliwe zmiany rekomendacji nie wyliczaj kolejnej dawki automatycznie.",
          source: "ChPL Vaxneuvance; aktualne krajowe zalecenia i dostępność produktu",
        },
        {
          id: "pneumo-prior-old-or-unknown-product",
          when: [{ questionId: "prior-pcv10-or-other", answer: "yes" }],
          outcome: "medical_review",
          explanation: "PCV10, PCV7, mieszany schemat lub nieznany preparat wymaga indywidualnej interpretacji dokumentacji. Nie zakładaj, że można zastosować standardowy schemat dla osoby dotychczas nieszczepionej.",
          source: "PSO oraz ChPL konkretnych preparatów; indywidualna weryfikacja schematu",
        },
        {
          id: "pneumo-combined-history",
          when: [{ questionId: "prior-pcv13", answer: "yes" }, { questionId: "prior-ppsv23", answer: "yes" }],
          outcome: "medical_review",
          explanation: "Pacjent otrzymał już PCV13 i PPSV23. PSO 2027 nie ustanawia rutynowej dodatkowej dawki po takim pełnym schemacie. W wybranych sytuacjach zalecenia ACIP omawiane przez MP dopuszczają rozważenie pojedynczej dawki PCV20 po co najmniej 5 latach od ostatniej dawki, ale nie jest to rutynowy schemat PSO w Polsce. Zweryfikuj dokładne daty, wiek, ryzyko i wskazanie ze specjalistą; nie zatwierdzaj automatycznie PCV20 ani PCV21.",
          source: "PSO 2027; Medycyna Praktyczna — zalecenia ACIP dla dorosłych ≥65 lat, tabela 1, 2024/2025.",
        },
      ],
      alwaysVerify: [
        "Wiek i wskazanie: PSO 2027 zaleca szczepienie osobom po ukończeniu 50 lat oraz osobom po ukończeniu 19 lat z grup ryzyka.",
        "PSO 2027: u osób po ukończeniu 50 lat skrócony kalendarz wskazuje PCV13 + PPSV23 albo PCV20/PCV21; w wieku 19–49 lat szczepienie jest zalecane w grupach ryzyka.",
        "PCV20 (Prevenar 20) ma w ChPL dla dorosłych schemat pojedynczej dawki; nie ustalono potrzeby ponownego szczepienia PCV20. PCV21 (Capvaxive) ma odrębną ChPL — sprawdź jej dawkowanie.",
        "PCV13 i PCV15 to szczepionki skoniugowane; PPSV23 to szczepionka polisacharydowa. Nie opisuj PCV jako zapewniających stałą ochronę przez 4–5 lat — czas trwania ochrony nie jest uniwersalną regułą dawkowania.",
        "Pełna historia szczepień: PCV10, PCV13, PCV15, PCV20, PCV21 i PPSV23 — nazwa preparatu, data i kolejność dawek.",
        "Dokładne czynniki ryzyka, w szczególności niedobór odporności, implant ślimakowy, wyciek PMR i przeszczepienie komórek krwiotwórczych.",
        "Po przeszczepieniu komórek krwiotwórczych obowiązuje odrębny schemat wielodawkowy — konsultacja specjalistyczna.",
        "PSO 2027: PCV13 → PPSV23 — co najmniej 8 tygodni u dorosłych 19–49 lat z grup ryzyka i 1 rok u osób ≥50 lat. Po PPSV23 standardowo zachowaj ≥1 rok przed PCV20/PCV21 lub PCV13 stosowaną jako substytut PCV15; rekomendacja MP 22.07.2026 dopuszcza ≥8 tygodni u wybranych dorosłych 19–50 lat z niedoborem odporności, implantem ślimakowym lub wyciekiem PMR. Dla wieku 50+ przy odstępie krótszym niż rok wymagana jest indywidualna weryfikacja.",
        "U osób ≥50 lat z wybranymi czynnikami wysokiego ryzyka PSO 2027 wskazuje 1 rok, natomiast rekomendacja ekspercka MP 2026 dopuszcza 8 tygodni; przy takim przypadku algorytm wymaga indywidualnej weryfikacji klinicznej zamiast automatycznej decyzji.",
        "Po pełnym schemacie PCV13 + PPSV23 nie planuj rutynowo kolejnej dawki; wybrane zalecenia ACIP/MP dopuszczają rozważenie PCV20 po ≥5 latach, ale wymaga to indywidualnej oceny i nie jest rutynowym schematem PSO 2027.",
        "Refundacja PCV13, uprawnienie pacjenta, kod recepty i kryteria rozpoznania — sprawdź w aktualnym wykazie refundacyjnym; nie zakładaj refundacji na podstawie samego wieku.",
        "Aktualna polska ChPL konkretnego preparatu: punkty 4.1–4.4, 4.5, 4.8 i 6.6; dawka, droga podania, przeciwwskazania i środki ostrożności.",
        "Ostra choroba z gorączką może uzasadniać odroczenie; łagodne przeziębienie bez istotnego pogorszenia stanu nie jest automatycznym przeciwwskazaniem.",
        "Koadministracja z innymi szczepionkami, w tym przeciw grypie i COVID-19, zależy od ChPL konkretnego produktu.",
        "W aptece realizuj wyłącznie świadczenia mieszczące się w aktualnym zakresie uprawnień, umowy i procedur placówki.",
      ],
      learningPoints: [
        "Pneumokoki mogą wywoływać zakażenia nieinwazyjne (m.in. zapalenie płuc, zatok i ucha środkowego) oraz inwazyjne (m.in. sepsę i zapalenie opon mózgowo-rdzeniowych).",
        "PCV10 (Synflorix), PCV13 (Prevenar 13), PCV15 (Vaxneuvance), PCV20 (Prevenar 20) i PCV21 (Capvaxive) to szczepionki skoniugowane; PPSV23 (Pneumovax 23) jest szczepionką polisacharydową.",
        "Koniugacja polisacharydów z białkiem nośnikowym wpływa na charakter odpowiedzi immunologicznej; nie oznacza to, że każda szczepionka PCV jest zamienna z inną.",
        "Według informacji opublikowanych 22.07.2026 r. w Polsce dla dorosłych dostępne są PCV13, PCV20 i PCV21; PCV15 nie jest standardowo dostępna w aptekach, a PPSV23 bywa trudno dostępna. Sprawdzaj stan rynku w dniu wizyty.",
        "Dawka PCV20 dla dorosłych wynosi 0,5 ml domięśniowo. Nie przenoś drogi podania PPSV23 (IM lub SC) na szczepionki skoniugowane — sprawdź ChPL konkretnego produktu.",
        "Szczepienie przeciw pneumokokom można rozważać równolegle z innymi szczepieniami, ale zasady koadministracji trzeba sprawdzić w ChPL i aktualnych zaleceniach dla konkretnych produktów.",
        "Typowe działania niepożądane obejmują miejscowy ból i zaczerwienienie oraz przemijające objawy ogólne. Ciężka nadwrażliwość na składnik lub poprzednią dawkę jest przeciwwskazaniem; ostra choroba z gorączką może uzasadniać odroczenie.",
        "Łagodne przeziębienie bez istotnego pogorszenia stanu ogólnego nie jest automatycznym przeciwwskazaniem do szczepienia.",
      ],
      sources: [
        { label: "GIS — Program Szczepień Ochronnych na 2027 rok", url: "https://www.gov.pl/web/gis/program-szczepien-ochronnych-na-2027-rok", sections: ["Część II.B — szczepienia zalecane dla dorosłych", "VII.C — skrócony kalendarz dla dorosłych"] },
        { label: "Dziennik Urzędowy Ministra Zdrowia — PSO 2027, poz. 77 (tekst źródłowy)", url: "https://dziennikmz.mz.gov.pl/DUM_MZ/2026/77/akt.pdf", sections: ["Część II.B — pneumokoki, minimalne odstępy 8 tygodni i 1 rok", "Część VII.C — kalendarz wiekowy dorosłych"] },
        { label: "Medycyna Praktyczna — aktualne rekomendacje szczepień dorosłych (22.07.2026)", url: "https://www.mp.pl/szczepienia/ekspert/pneumokoki_ekspert/pneumo-schemat/444326,jak-optymalnie-realizowac-profilaktyke-inwazyjnej-choroby-pneumokokowej-u-doroslych", sections: ["schematy według wcześniejszych szczepień", "odstępy między dawkami", "dostępność PCV-15 i PCV-21"] },
        { label: "Medycyna Praktyczna — zalecenia ACIP dla dorosłych, w tym pełny schemat PCV13 + PPSV23", url: "https://www.mp.pl/szczepienia/artykuly/wytyczne/pneumokoki-wytyczne/341107,jak-szczepic-doroslych-przeciwko-pneumokokom", sections: ["tabele schematów według historii szczepień", "PCV20 po ≥5 latach po pełnym schemacie PCV13 + PPSV23"] },
        { label: "NIZP PZH — Szczepionka przeciw pneumokokom, schemat u dorosłych", url: "https://szczepienia.pzh.gov.pl/szczepionki/pneumokoki/", sections: ["schemat szczepienia dorosłych", "refundacja"] },
        { label: "EMA — Prevenar 20, polska ChPL", url: "https://www.ema.europa.eu/pl/documents/product-information/prevenar-20-epar-product-information_pl.pdf", sections: ["4.1", "4.2", "4.3", "4.4", "4.5", "4.8", "6.6"] },
        { label: "EMA — Capvaxive, polska ChPL", url: "https://www.ema.europa.eu/pl/documents/product-information/capvaxive-epar-product-information_pl.pdf", sections: ["4.1–4.6", "6.1", "6.4–6.6"] },
        { label: "EMA — Prevenar 13, polska ChPL", url: "https://www.ema.europa.eu/pl/documents/product-information/prevenar-13-epar-product-information_pl.pdf", sections: ["4.1–4.6", "6.1", "6.4–6.6"] },
        { label: "EMA — Pneumovax 23", url: "https://www.ema.europa.eu/en/medicines/human/EPAR/pneumovax-23", sections: ["4.1", "4.2", "4.3", "4.4", "4.8", "6.6"] },
        { label: "EMA — polska ChPL Vaxneuvance (PCV15), w tym wskazanie i dawkowanie dorosłych", url: "https://www.ema.europa.eu/pl/documents/product-information/vaxneuvance-epar-product-information_pl.pdf", sections: ["4.1", "4.2 — dorośli: jedna dawka 0,5 ml, nie określono potrzeby kolejnej dawki", "4.3–4.6", "6.1–6.6"] },
        { label: "URPL — polska ChPL Pneumovax 23 (RPL 21888)", url: "https://rejestrymedyczne.ezdrowie.gov.pl/api/rpl/medicinal-products/21888/characteristic", sections: ["4.1–4.6", "powtórne szczepienie po co najmniej 3 latach"] },
      ],
    };

type PneumococcalProductConfig = {
  id: string;
  product: string;
  productId: string;
  chplUrl: string;
  notes: string[];
};

type PneumococcalProductOverrides = {
  removeRuleIds: string[];
  questions: QualificationAlgorithm["questions"];
  rules: QualificationAlgorithm["rules"];
};

function getPneumococcalProductOverrides(config: PneumococcalProductConfig): PneumococcalProductOverrides {
  const overrides: PneumococcalProductOverrides = { removeRuleIds: [], questions: [], rules: [] };

  if (config.productId === "prevenar20-epar" || config.productId === "capvaxive-epar") {
    overrides.removeRuleIds.push("pneumo-high-risk-requires-product-pathway", "pneumo-prior-pcv13-interval-ok", "pneumo-prior-pcv13-risk-group-8w", "pneumo-prior-ppsv23-interval-ok", "pneumo-ppsv23-short-interval", "pneumo-pcv13-age-50-under-12m");
    overrides.rules.push(
      {
        id: "pneumo-pcv20-21-pcv13-50plus-12m",
        when: [
          { questionId: "prior-pcv13", answer: "yes" },
          { questionId: "prior-ppsv23", answer: "no" },
          { questionId: "age-50-plus-pneumo", answer: "yes" },
          { questionId: "interval-12m-pneumo", answer: "yes" },
        ],
        outcome: "proceed_to_full_assessment",
        explanation: "U osoby w wieku 50 lat i starszej po PCV13 upłynął wymagany odstęp co najmniej 12 miesięcy. Można przejść do pełnej oceny konkretnego produktu PCV20/PCV21; potwierdź dokumentację i wskazanie.",
        source: "Medycyna Praktyczna — rekomendacje eksperckie dla dorosłych, 22.07.2026; PSO 2027.",
      },
      {
        id: "pneumo-pcv20-21-pcv13-19-49-risk-12m",
        when: [
          { questionId: "prior-pcv13", answer: "yes" },
          { questionId: "prior-ppsv23", answer: "no" },
          { questionId: "adult-19-plus", answer: "yes" },
          { questionId: "age-50-plus-pneumo", answer: "no" },
          { questionId: "risk-factor-pneumo", answer: "yes" },
          { questionId: "interval-12m-pneumo", answer: "yes" },
        ],
        outcome: "proceed_to_full_assessment",
        explanation: "U osoby w wieku 19–49 lat z czynnikiem ryzyka po PCV13 upłynął standardowy odstęp co najmniej 12 miesięcy. Przejdź do pełnej oceny produktu PCV20/PCV21 i potwierdź wskazanie.",
        source: "Medycyna Praktyczna — rekomendacje eksperckie dla dorosłych, 22.07.2026.",
      },
      {
        id: "pneumo-pcv20-21-pcv13-19-49-no-risk-verify",
        when: [
          { questionId: "prior-pcv13", answer: "yes" },
          { questionId: "prior-ppsv23", answer: "no" },
          { questionId: "adult-19-plus", answer: "yes" },
          { questionId: "age-50-plus-pneumo", answer: "no" },
          { questionId: "risk-factor-pneumo", answer: "no" },
          { questionId: "interval-12m-pneumo", answer: "yes" },
        ],
        outcome: "verify_eligibility",
        explanation: "Nie potwierdzono wskazania do szczepienia pneumokokowego u osoby w wieku 19–49 lat bez czynnika ryzyka. Zweryfikuj wskazanie przed wyborem PCV20/PCV21.",
        source: "PSO 2027; Medycyna Praktyczna — rekomendacje eksperckie dla dorosłych, 22.07.2026.",
      },
      {
        id: "pneumo-pcv20-21-pcv13-50plus-8w-review",
        when: [
          { questionId: "prior-pcv13", answer: "yes" },
          { questionId: "age-50-plus-pneumo", answer: "yes" },
          { questionId: "high-risk-pneumo", answer: "yes" },
          { questionId: "interval-12m-pneumo", answer: "no" },
          { questionId: "interval-8w-pneumo", answer: "yes" },
        ],
        outcome: "medical_review",
        explanation: "PSO 2027 wskazuje 1 rok po PCV13 u osób ≥50 lat, natomiast rekomendacja ekspercka MP z 22.07.2026 dopuszcza skrócenie do ≥8 tygodni u osób z niedoborem odporności, implantem ślimakowym lub wyciekiem PMR. Z powodu rozbieżności nie podejmuj automatycznej decyzji — wymagana jest indywidualna weryfikacja kliniczna.",
        source: "PSO 2027, część II.B; Medycyna Praktyczna — rekomendacje eksperckie, 22.07.2026.",
      },
      {
        id: "pneumo-pcv20-21-pcv13-50plus-under12m",
        when: [
          { questionId: "prior-pcv13", answer: "yes" },
          { questionId: "age-50-plus-pneumo", answer: "yes" },
          { questionId: "interval-12m-pneumo", answer: "no" },
          { questionId: "interval-8w-pneumo", answer: "no" },
        ],
        outcome: "defer_and_reassess",
        explanation: "Nie upłynął wymagany odstęp 12 miesięcy po PCV13. Krótszy odstęp może być rozważany wyłącznie w wybranych grupach wysokiego ryzyka i wymaga indywidualnej oceny.",
        source: "PSO 2027, część II.B; Medycyna Praktyczna — rekomendacje eksperckie, 22.07.2026.",
      },
      {
        id: "pneumo-pcv20-21-pcv13-50plus-8w-not-high-risk",
        when: [
          { questionId: "prior-pcv13", answer: "yes" },
          { questionId: "age-50-plus-pneumo", answer: "yes" },
          { questionId: "high-risk-pneumo", answer: "no" },
          { questionId: "interval-12m-pneumo", answer: "no" },
          { questionId: "interval-8w-pneumo", answer: "yes" },
        ],
        outcome: "defer_and_reassess",
        explanation: "Samo osiągnięcie 8 tygodni po PCV13 nie wystarcza do skrócenia odstępu u osoby ≥50 lat bez wybranych czynników wysokiego ryzyka. Zachowaj odstęp 12 miesięcy.",
        source: "PSO 2027, część II.B; Medycyna Praktyczna — rekomendacje eksperckie, 22.07.2026.",
      },
      {
        id: "pneumo-pcv20-21-pcv13-8w-high-risk",
        when: [
          { questionId: "prior-pcv13", answer: "yes" },
          { questionId: "adult-19-plus", answer: "yes" },
          { questionId: "age-50-plus-pneumo", answer: "no" },
          { questionId: "risk-factor-pneumo", answer: "yes" },
          { questionId: "high-risk-pneumo", answer: "yes" },
          { questionId: "interval-12m-pneumo", answer: "no" },
          { questionId: "interval-8w-pneumo", answer: "yes" },
        ],
        outcome: "proceed_to_full_assessment",
        explanation: "Po PCV13 można rozważyć PCV20/PCV21 po co najmniej 8 tygodniach u wybranych dorosłych w wieku 19–49 lat z niedoborem odporności, implantem ślimakowym lub wyciekiem PMR. Dla pozostałych osób z przewlekłymi czynnikami ryzyka wymagany jest odstęp co najmniej 12 miesięcy. Potwierdź dokumentację i wskazanie.",
        source: "Medycyna Praktyczna — rekomendacje eksperckie dla dorosłych, 22.07.2026; PSO 2027.",
      },
      {
        id: "pneumo-pcv20-21-pcv13-8w-not-high-risk",
        when: [
          { questionId: "prior-pcv13", answer: "yes" },
          { questionId: "adult-19-plus", answer: "yes" },
          { questionId: "age-50-plus-pneumo", answer: "no" },
          { questionId: "risk-factor-pneumo", answer: "yes" },
          { questionId: "high-risk-pneumo", answer: "no" },
          { questionId: "interval-12m-pneumo", answer: "no" },
          { questionId: "interval-8w-pneumo", answer: "yes" },
        ],
        outcome: "defer_and_reassess",
        explanation: "Osiągnięcie 8 tygodni po PCV13 nie wystarcza do przejścia na PCV20/PCV21 u osoby z przewlekłym czynnikiem ryzyka bez niedoboru odporności, implantu ślimakowego lub wycieku PMR. Zachowaj co najmniej 12 miesięcy.",
        source: "Medycyna Praktyczna — rekomendacje eksperckie dla dorosłych, 22.07.2026.",
      },
      {
        id: "pneumo-pcv20-21-ppsv23-12m",
        when: [{ questionId: "prior-ppsv23", answer: "yes" }, { questionId: "interval-12m-pneumo", answer: "yes" }],
        outcome: "proceed_to_full_assessment",
        explanation: "Po wcześniejszym PPSV23 można rozważyć PCV20/PCV21 po co najmniej 12 miesiącach. Potwierdź datę, wiek, wskazanie i czy nie zachodzi odrębna sytuacja kliniczna.",
        source: "Medycyna Praktyczna — rekomendacje eksperckie dla dorosłych, 22.07.2026.",
      },
      {
        id: "pneumo-pcv20-21-ppsv23-8w-high-risk",
        when: [
          { questionId: "prior-ppsv23", answer: "yes" },
          { questionId: "adult-19-plus", answer: "yes" },
          { questionId: "age-50-plus-pneumo", answer: "no" },
          { questionId: "risk-factor-pneumo", answer: "yes" },
          { questionId: "high-risk-pneumo", answer: "yes" },
          { questionId: "interval-12m-pneumo", answer: "no" },
          { questionId: "interval-8w-pneumo", answer: "yes" },
        ],
        outcome: "proceed_to_full_assessment",
        explanation: "Rekomendacja ekspercka MP z 22.07.2026 dopuszcza skrócenie standardowego odstępu ≥1 roku do ≥8 tygodni u dorosłych 19–50 lat z niedoborem odporności, implantem ślimakowym lub wyciekiem PMR — również po wcześniejszym PPSV23. Potwierdź dokładny czynnik ryzyka, datę, produkt i aktualną ChPL. Nie stosuj wyjątku do samych chorób przewlekłych bez tych szczególnych czynników ani automatycznie do osób po 50. roku życia.",
        source: "Medycyna Praktyczna — rekomendacje eksperckie dla dorosłych, 22.07.2026, pkt 2–3; PSO 2027, część II.B.",
      },
      {
        id: "pneumo-pcv20-21-ppsv23-50plus-8w-review",
        when: [
          { questionId: "prior-ppsv23", answer: "yes" },
          { questionId: "age-50-plus-pneumo", answer: "yes" },
          { questionId: "high-risk-pneumo", answer: "yes" },
          { questionId: "interval-12m-pneumo", answer: "no" },
          { questionId: "interval-8w-pneumo", answer: "yes" },
        ],
        outcome: "medical_review",
        explanation: "Dla wieku ≥50 lat PSO 2027 wskazuje standardowo odstęp 1 roku po PPSV23. Rekomendacja MP opisuje skrócenie do ≥8 tygodni dla dorosłych 19–50 lat z wybranymi czynnikami wysokiego ryzyka, co tworzy niejednoznaczność na granicy wieku 50 lat i nie rozstrzyga grupy 51–64. Nie stosuj automatycznie krótszego odstępu; wymagana jest indywidualna weryfikacja kliniczna.",
        source: "PSO 2027, część II.B; Medycyna Praktyczna — rekomendacje eksperckie dla dorosłych, 22.07.2026, pkt 2–3.",
      },
      {
        id: "pneumo-pcv20-21-ppsv23-50plus-under12m",
        when: [{ questionId: "prior-ppsv23", answer: "yes" }, { questionId: "age-50-plus-pneumo", answer: "yes" }, { questionId: "interval-12m-pneumo", answer: "no" }],
        outcome: "defer_and_reassess",
        explanation: "U osoby w wieku 50 lat i starszej nie upłynął wymagany odstęp 12 miesięcy od PPSV23 przed rozważeniem PCV20/PCV21.",
        source: "Medycyna Praktyczna — rekomendacje eksperckie dla dorosłych, 22.07.2026; PSO 2027.",
      },
      {
        id: "pneumo-pcv20-21-ppsv23-chronic-risk-under12m",
        when: [
          { questionId: "prior-ppsv23", answer: "yes" },
          { questionId: "adult-19-plus", answer: "yes" },
          { questionId: "age-50-plus-pneumo", answer: "no" },
          { questionId: "risk-factor-pneumo", answer: "yes" },
          { questionId: "high-risk-pneumo", answer: "no" },
          { questionId: "interval-12m-pneumo", answer: "no" },
        ],
        outcome: "defer_and_reassess",
        explanation: "U osoby w wieku 19–49 lat z przewlekłym czynnikiem ryzyka, ale bez niedoboru odporności, implantu ślimakowego lub wycieku PMR, po PPSV23 zachowaj co najmniej 12 miesięcy przed PCV20/PCV21.",
        source: "Medycyna Praktyczna — rekomendacje eksperckie dla dorosłych, 22.07.2026.",
      },
      {
        id: "pneumo-pcv20-21-ppsv23-high-risk-under8w",
        when: [
          { questionId: "prior-ppsv23", answer: "yes" },
          { questionId: "adult-19-plus", answer: "yes" },
          { questionId: "age-50-plus-pneumo", answer: "no" },
          { questionId: "risk-factor-pneumo", answer: "yes" },
          { questionId: "high-risk-pneumo", answer: "yes" },
          { questionId: "interval-12m-pneumo", answer: "no" },
          { questionId: "interval-8w-pneumo", answer: "no" },
        ],
        outcome: "defer_and_reassess",
        explanation: "Po PPSV23 nie upłynął wymagany odstęp co najmniej 12 miesięcy przed PCV20/PCV21, również u osób z wybranym wysokim ryzykiem.",
        source: "Medycyna Praktyczna — rekomendacje eksperckie dla dorosłych, 22.07.2026.",
      },
    );
  }

  if (config.productId === "prevenar13-epar") {
    overrides.removeRuleIds.push(
      "pneumo-high-risk-requires-product-pathway",
      "pneumo-prior-pcv13-interval-ok",
      "pneumo-prior-pcv13-risk-group-8w",
      "pneumo-pcv13-age-50-under-12m",
      "pneumo-pcv13-interval-under-8w",
      "pneumo-prior-ppsv23-interval-ok",
      "pneumo-ppsv23-short-interval",
    );
    overrides.rules.push(
      {
        id: "pneumo-repeat-pcv13-review",
        when: [{ questionId: "prior-pcv13", answer: "yes" }],
        outcome: "medical_review",
        explanation: "Pacjent otrzymał już PCV13. Nie powtarzaj automatycznie tej samej szczepionki; zweryfikuj możliwość uzupełnienia schematu PCV20/PCV21 lub PPSV23 i dokładną historię dawek.",
        source: "PSO 2027; Medycyna Praktyczna — rekomendacje eksperckie dla dorosłych, 22.07.2026.",
      },
      {
        id: "pneumo-pcv13-after-ppsv23-12m",
        when: [
          { questionId: "prior-ppsv23", answer: "yes" },
          { questionId: "prior-pcv13", answer: "no" },
          { questionId: "interval-12m-pneumo", answer: "yes" },
        ],
        outcome: "proceed_to_full_assessment",
        explanation: "Po wcześniejszym PPSV23 można rozważyć PCV13 po co najmniej 12 miesiącach, gdy w polskich warunkach PCV13 jest stosowana jako alternatywa dla PCV15 w schemacie sekwencyjnym. Preferowaną alternatywą może być PCV20/PCV21; potwierdź aktualne zalecenia i dostępność.",
        source: "Medycyna Praktyczna — rekomendacje eksperckie dla dorosłych, 22.07.2026.",
      },
      {
        id: "pneumo-pcv13-after-ppsv23-50plus-8w-review",
        when: [
          { questionId: "prior-ppsv23", answer: "yes" },
          { questionId: "prior-pcv13", answer: "no" },
          { questionId: "age-50-plus-pneumo", answer: "yes" },
          { questionId: "high-risk-pneumo", answer: "yes" },
          { questionId: "interval-12m-pneumo", answer: "no" },
          { questionId: "interval-8w-pneumo", answer: "yes" },
        ],
        outcome: "medical_review",
        explanation: "Dla wieku ≥50 lat PSO 2027 wskazuje standardowo odstęp 1 roku po PPSV23. Rekomendacja MP opisuje skrócenie do ≥8 tygodni dla dorosłych 19–50 lat z wybranymi czynnikami wysokiego ryzyka, co tworzy niejednoznaczność na granicy wieku 50 lat i nie rozstrzyga grupy 51–64. Nie stosuj automatycznie krótszego odstępu; wymagana jest indywidualna weryfikacja kliniczna.",
        source: "PSO 2027, część II.B; Medycyna Praktyczna — rekomendacje eksperckie dla dorosłych, 22.07.2026, pkt 2–3.",
      },
      {
        id: "pneumo-pcv13-after-ppsv23-8w-high-risk",
        when: [
          { questionId: "prior-ppsv23", answer: "yes" },
          { questionId: "prior-pcv13", answer: "no" },
          { questionId: "adult-19-plus", answer: "yes" },
          { questionId: "age-50-plus-pneumo", answer: "no" },
          { questionId: "risk-factor-pneumo", answer: "yes" },
          { questionId: "high-risk-pneumo", answer: "yes" },
          { questionId: "interval-12m-pneumo", answer: "no" },
          { questionId: "interval-8w-pneumo", answer: "yes" },
        ],
        outcome: "proceed_to_full_assessment",
        explanation: "W polskich warunkach PCV13 może zastąpić PCV15 w schemacie po PPSV23. Rekomendacja ekspercka MP z 22.07.2026 dopuszcza skrócenie standardowego odstępu ≥1 roku do ≥8 tygodni u dorosłych 19–50 lat z niedoborem odporności, implantem ślimakowym lub wyciekiem PMR. Potwierdź dokładny czynnik ryzyka, datę, produkt i aktualną ChPL. Nie stosuj wyjątku do samych chorób przewlekłych bez tych szczególnych czynników ani automatycznie do osób po 50. roku życia.",
        source: "Medycyna Praktyczna — rekomendacje eksperckie dla dorosłych, 22.07.2026, pkt 2–3; PSO 2027, część II.B.",
      },
      {
        id: "pneumo-pcv13-after-ppsv23-8w-not-high-risk",
        when: [
          { questionId: "prior-ppsv23", answer: "yes" },
          { questionId: "prior-pcv13", answer: "no" },
          { questionId: "adult-19-plus", answer: "yes" },
          { questionId: "age-50-plus-pneumo", answer: "no" },
          { questionId: "risk-factor-pneumo", answer: "yes" },
          { questionId: "high-risk-pneumo", answer: "no" },
          { questionId: "interval-12m-pneumo", answer: "no" },
          { questionId: "interval-8w-pneumo", answer: "yes" },
        ],
        outcome: "defer_and_reassess",
        explanation: "U osoby w wieku 19–49 lat bez wybranych czynników wysokiego ryzyka 8 tygodni po PPSV23 nie wystarcza do rozważenia PCV13 jako substytutu PCV15. Zachowaj co najmniej 12 miesięcy.",
        source: "Medycyna Praktyczna — rekomendacje eksperckie dla dorosłych, 22.07.2026.",
      },
      {
        id: "pneumo-pcv13-after-ppsv23-50plus-under12m",
        when: [
          { questionId: "prior-ppsv23", answer: "yes" },
          { questionId: "prior-pcv13", answer: "no" },
          { questionId: "age-50-plus-pneumo", answer: "yes" },
          { questionId: "interval-12m-pneumo", answer: "no" },
        ],
        outcome: "defer_and_reassess",
        explanation: "U osoby w wieku 50 lat i starszej nie upłynął wymagany odstęp co najmniej 12 miesięcy od PPSV23 przed rozważeniem PCV13 jako substytutu PCV15.",
        source: "Medycyna Praktyczna — rekomendacje eksperckie dla dorosłych, 22.07.2026.",
      },
      {
        id: "pneumo-pcv13-after-ppsv23-high-risk-under8w",
        when: [
          { questionId: "prior-ppsv23", answer: "yes" },
          { questionId: "prior-pcv13", answer: "no" },
          { questionId: "adult-19-plus", answer: "yes" },
          { questionId: "age-50-plus-pneumo", answer: "no" },
          { questionId: "risk-factor-pneumo", answer: "yes" },
          { questionId: "high-risk-pneumo", answer: "yes" },
          { questionId: "interval-12m-pneumo", answer: "no" },
          { questionId: "interval-8w-pneumo", answer: "no" },
        ],
        outcome: "defer_and_reassess",
        explanation: "Po PPSV23 nie upłynął wymagany odstęp co najmniej 12 miesięcy przed PCV13 stosowaną jako substytut PCV15, również u osób z wybranym wysokim ryzykiem.",
        source: "Medycyna Praktyczna — rekomendacje eksperckie dla dorosłych, 22.07.2026.",
      },
    );
  }

  if (config.productId === "pneumovax-23-21888") {
    overrides.removeRuleIds.push("pneumo-high-risk-requires-product-pathway", "pneumo-prior-pcv13-interval-ok", "pneumo-prior-pcv13-risk-group-8w", "pneumo-prior-ppsv23-interval-ok", "pneumo-ppsv23-short-interval", "pneumo-pcv13-age-50-under-12m");
    overrides.questions.push({
      id: "pneumo-interval-3y",
      evidenceRequirement: "documented" as const,
      text: "Czy od ostatniej dawki PPSV23 minęły co najmniej 3 lata?",
      purpose: "ChPL Pneumovax 23 nie zaleca powtórnego szczepienia przed upływem 3 lat. Po 3 latach kolejną dawkę można rozważyć tylko u wybranych pacjentów z podwyższonym ryzykiem; nie jest to rutynowa dawka dla wszystkich.",
      showWhen: { questionId: "prior-ppsv23", answer: "yes" },
    });
    overrides.rules.push(
      {
        id: "pneumo-ppsv23-after-pcv13-50plus-12m",
        when: [
          { questionId: "prior-pcv13", answer: "yes" },
          { questionId: "prior-ppsv23", answer: "no" },
          { questionId: "age-50-plus-pneumo", answer: "yes" },
          { questionId: "interval-12m-pneumo", answer: "yes" },
        ],
        outcome: "proceed_to_full_assessment",
        explanation: "U osoby w wieku 50 lat i starszej po PCV13 upłynął wymagany odstęp co najmniej 12 miesięcy przed rozważeniem PPSV23. Potwierdź wskazanie i dokumentację.",
        source: "PSO 2027, część II.B.",
      },
      {
        id: "pneumo-ppsv23-after-pcv13-19-49-risk-12m",
        when: [
          { questionId: "prior-pcv13", answer: "yes" },
          { questionId: "prior-ppsv23", answer: "no" },
          { questionId: "adult-19-plus", answer: "yes" },
          { questionId: "age-50-plus-pneumo", answer: "no" },
          { questionId: "risk-factor-pneumo", answer: "yes" },
          { questionId: "interval-12m-pneumo", answer: "yes" },
        ],
        outcome: "proceed_to_full_assessment",
        explanation: "U osoby w wieku 19–49 lat z grupy ryzyka po PCV13 upłynął odstęp co najmniej 12 miesięcy. Przejdź do pełnej oceny PPSV23 zgodnie z PSO 2027.",
        source: "PSO 2027, część II.B.",
      },
      {
        id: "pneumo-ppsv23-after-pcv13-19-49-risk-8w",
        when: [
          { questionId: "prior-pcv13", answer: "yes" },
          { questionId: "prior-ppsv23", answer: "no" },
          { questionId: "adult-19-plus", answer: "yes" },
          { questionId: "age-50-plus-pneumo", answer: "no" },
          { questionId: "risk-factor-pneumo", answer: "yes" },
          { questionId: "interval-12m-pneumo", answer: "no" },
          { questionId: "interval-8w-pneumo", answer: "yes" },
        ],
        outcome: "proceed_to_full_assessment",
        explanation: "PSO 2027 przewiduje minimalny odstęp 8 tygodni między PCV13 a PPSV23 u dorosłych w wieku 19–49 lat z grupy ryzyka. Potwierdź dokładną datę, wskazanie i dokumentację.",
        source: "PSO 2027, część II.B.",
      },
      {
        id: "pneumo-ppsv23-after-pcv13-19-49-no-risk-verify",
        when: [
          { questionId: "prior-pcv13", answer: "yes" },
          { questionId: "prior-ppsv23", answer: "no" },
          { questionId: "adult-19-plus", answer: "yes" },
          { questionId: "age-50-plus-pneumo", answer: "no" },
          { questionId: "risk-factor-pneumo", answer: "no" },
          { questionId: "interval-12m-pneumo", answer: "yes" },
        ],
        outcome: "verify_eligibility",
        explanation: "Nie potwierdzono wskazania do szczepienia pneumokokowego u osoby w wieku 19–49 lat bez czynnika ryzyka. Zweryfikuj wskazanie przed rozważeniem PPSV23.",
        source: "PSO 2027, część II.B.",
      },
      {
        id: "pneumo-ppsv23-pcv13-50plus-8w-review",
        when: [
          { questionId: "prior-pcv13", answer: "yes" },
          { questionId: "age-50-plus-pneumo", answer: "yes" },
          { questionId: "high-risk-pneumo", answer: "yes" },
          { questionId: "interval-12m-pneumo", answer: "no" },
          { questionId: "interval-8w-pneumo", answer: "yes" },
        ],
        outcome: "medical_review",
        explanation: "PSO 2027 wskazuje 1 rok po PCV13 u osób ≥50 lat, natomiast rekomendacja ekspercka MP z 22.07.2026 dopuszcza skrócenie do ≥8 tygodni u osób z niedoborem odporności, implantem ślimakowym lub wyciekiem PMR. Z powodu rozbieżności nie podejmuj automatycznej decyzji o PPSV23 — wymagana jest indywidualna weryfikacja kliniczna.",
        source: "PSO 2027, część II.B; Medycyna Praktyczna — rekomendacje eksperckie, 22.07.2026.",
      },
      {
        id: "pneumo-ppsv23-pcv13-50plus-under12m",
        when: [
          { questionId: "prior-pcv13", answer: "yes" },
          { questionId: "age-50-plus-pneumo", answer: "yes" },
          { questionId: "interval-12m-pneumo", answer: "no" },
          { questionId: "interval-8w-pneumo", answer: "no" },
        ],
        outcome: "defer_and_reassess",
        explanation: "Nie upłynął wymagany odstęp 12 miesięcy po PCV13 u osoby ≥50 lat. Krótszy odstęp może być rozważany wyłącznie w wybranych grupach wysokiego ryzyka i wymaga indywidualnej oceny.",
        source: "PSO 2027, część II.B; Medycyna Praktyczna — rekomendacje eksperckie, 22.07.2026.",
      },
      {
        id: "pneumo-ppsv23-pcv13-50plus-8w-not-high-risk",
        when: [
          { questionId: "prior-pcv13", answer: "yes" },
          { questionId: "age-50-plus-pneumo", answer: "yes" },
          { questionId: "high-risk-pneumo", answer: "no" },
          { questionId: "interval-12m-pneumo", answer: "no" },
          { questionId: "interval-8w-pneumo", answer: "yes" },
        ],
        outcome: "defer_and_reassess",
        explanation: "Samo osiągnięcie 8 tygodni po PCV13 nie wystarcza do skrócenia odstępu u osoby ≥50 lat bez wybranych czynników wysokiego ryzyka. Zachowaj odstęp 12 miesięcy.",
        source: "PSO 2027, część II.B; Medycyna Praktyczna — rekomendacje eksperckie, 22.07.2026.",
      },
      {
        id: "pneumo-ppsv23-not-first-line",
        when: [{ questionId: "any-pneumo-vaccine", answer: "no" }],
        outcome: "verify_eligibility",
        explanation: "PPSV23 nie jest standardowym samodzielnym pierwszym wyborem w PSO 2027 dla dorosłych. Zalecany schemat sekwencyjny rozpoczyna się od PCV13, a alternatywą jest pojedyncza dawka PCV20/PCV21. Zweryfikuj wskazanie i docelowy preparat przed rozważeniem PPSV23.",
        source: "PSO 2027, część II.B; ChPL Pneumovax 23.",
      },
      {
        id: "pneumo-ppsv23-repeat-under3y",
        when: [{ questionId: "prior-ppsv23", answer: "yes" }, { questionId: "pneumo-interval-3y", answer: "no" }],
        outcome: "defer_and_reassess",
        explanation: "Nie upłynęły 3 lata od poprzedniej dawki PPSV23. ChPL nie zaleca powtórnego szczepienia w krótszym odstępie ze względu na ryzyko działań niepożądanych.",
        source: "ChPL Pneumovax 23, punkt 4.2.",
      },
      {
        id: "pneumo-ppsv23-repeat-after3y-review",
        when: [{ questionId: "prior-ppsv23", answer: "yes" }, { questionId: "pneumo-interval-3y", answer: "yes" }],
        outcome: "medical_review",
        explanation: "Po upływie co najmniej 3 lat ponowną dawkę PPSV23 można rozważyć tylko u wybranych pacjentów z podwyższonym ryzykiem, zwłaszcza w podeszłym wieku lub przy szybkim spadku przeciwciał. Nie jest to rutynowa dawka; wymaga indywidualnej oceny.",
        source: "ChPL Pneumovax 23, punkt 4.2.",
      },
    );
  }

  return overrides;
}

function buildPneumococcalProductAlgorithm(config: PneumococcalProductConfig): QualificationAlgorithm {
  const overrides = getPneumococcalProductOverrides(config);
  return {
    ...pneumococciBaseAlgorithm,
    id: config.id,
    product: config.product,
    productId: config.productId,
    version: "1.1.0",
    questions: [...pneumococciBaseAlgorithm.questions, ...overrides.questions],
    rules: [...pneumococciBaseAlgorithm.rules.filter((rule) => !overrides.removeRuleIds.includes(rule.id)), ...overrides.rules],
    alwaysVerify: [...pneumococciBaseAlgorithm.alwaysVerify, ...config.notes],
    sources: [
      ...pneumococciBaseAlgorithm.sources,
      {
        label: `ChPL ${config.product}`,
        url: config.chplUrl,
        sections: ["4.1–4.6", "6.4–6.6"],
      },
    ],
  };
}

export const pneumococciAlgorithms: QualificationAlgorithm[] = [
  pneumococciBaseAlgorithm,
  buildPneumococcalProductAlgorithm({
    id: "pneumococci-prevenar20-adults",
    product: "Prevenar 20 (PCV20)",
    productId: "prevenar20-epar",
    chplUrl: "https://www.ema.europa.eu/pl/documents/product-information/prevenar-20-epar-product-information_pl.pdf",
    notes: [
      "Prevenar 20: 20 serotypów; jedna dawka 0,5 ml domięśniowo u dorosłych. Nie przenoś schematów PPSV23 na PCV20.",
      "Po pojedynczej dawce PCV20 rutynowa dawka PPSV23 nie jest standardowym dalszym elementem schematu; sprawdź PSO 2027 i aktualne zalecenia dla konkretnej grupy ryzyka.",
      "Przed podaniem sprawdź wcześniejsze PCV13/PCV15/PCV20/PCV21/PPSV23 i odstępy; algorytm wspólny zawiera reguły historii produktu.",
    ],
  }),
  buildPneumococcalProductAlgorithm({
    id: "pneumococci-capvaxive-adults",
    product: "Capvaxive (PCV21)",
    productId: "capvaxive-epar",
    chplUrl: "https://www.ema.europa.eu/pl/documents/product-information/capvaxive-epar-product-information_pl.pdf",
    notes: [
      "Capvaxive: jedna dawka 0,5 ml domięśniowo u dorosłych; obejmuje 21 serotypów pneumokoka.",
      "Nie zakładaj automatycznej wymienności z PCV20 ani PPSV23; sprawdź serotypy, historię szczepień i aktualne zalecenia.",
      "Przed podaniem sprawdź wcześniejsze PCV13/PCV15/PCV20/PCV21/PPSV23 i odstępy.",
    ],
  }),
  buildPneumococcalProductAlgorithm({
    id: "pneumococci-prevenar13-adults",
    product: "Prevenar 13 (PCV13)",
    productId: "prevenar13-epar",
    chplUrl: "https://www.ema.europa.eu/pl/documents/product-information/prevenar-13-epar-product-information_pl.pdf",
    notes: [
      "Prevenar 13: 13 serotypów; jedna dawka 0,5 ml domięśniowo u dorosłych. Współczesne zalecenia mogą preferować PCV20 lub PCV21; wybór zależy od PSO, refundacji i historii szczepień.",
      "Po PCV13 dalszy schemat może wymagać PCV20/PCV21 lub PPSV23 po odpowiednim odstępie; stosuj algorytm historii szczepień i PSO 2027.",
    ],
  }),
  buildPneumococcalProductAlgorithm({
    id: "pneumococci-pneumovax23-adults",
    product: "Pneumovax 23 (PPSV23)",
    productId: "pneumovax-23-21888",
    chplUrl: "https://rejestrymedyczne.ezdrowie.gov.pl/api/rpl/medicinal-products/21888/characteristic",
    notes: [
      "Pneumovax 23: 23 serotypy; jedna dawka 0,5 ml; ChPL dopuszcza podanie domięśniowe lub podskórne. Nie podawać donaczyniowo.",
      "PPSV23 nie jest standardowym samodzielnym pierwszym wyborem w PSO 2027. Po PCV13 może być podana w odpowiednim odstępie; powtórną PPSV23 można rozważyć wyłącznie u wybranych pacjentów z podwyższonym ryzykiem po co najmniej 3 latach, po indywidualnej ocenie.",
      "Po wcześniejszym PCV odstępy i wskazanie do PPSV23 zależą od konkretnego schematu PSO i grupy ryzyka.",
    ],
  }),
];
