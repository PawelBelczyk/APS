import type { QualificationAlgorithm } from "../types";
import { commonQuestions, commonRules } from "../shared";

const pneumococciBaseAlgorithm: QualificationAlgorithm = {
      id: "pneumococci-adults",pathway: "routine",
      vaccineType: "mixed",
      productId: "pneumococci-adult-product-family",
      vaccine: "Pneumokoki — dorośli",
      product: "PCV20 / PCV21 / PCV13 / PPSV23",
      version: "0.3.0",
      checkedAt: "2026-12-04",
      status: "draft_requires_pharmacist_review",
      indicationSummary: "Pneumokoki przenoszą się drogą kropelkową i mogą powodować zakażenia nieinwazyjne (np. zapalenie płuc, zatok i ucha środkowego) oraz inwazyjne (np. sepsę i zapalenie opon mózgowo-rdzeniowych). Ryzyko ciężkiego przebiegu rośnie u seniorów i osób z chorobami przewlekłymi lub zaburzeniami odporności. PSO 2027 zaleca szczepienie dorosłych po ukończeniu 50 lat oraz osób po ukończeniu 19 lat z grup ryzyka. Wybór preparatu i dalszych dawek zależy od wieku, historii szczepień, dat, ryzyka klinicznego, aktualnej ChPL, dostępności i finansowania. Algorytm nie wybiera automatycznie preparatu ani nie zastępuje konsultacji.",
      questions: [
        ...commonQuestions.filter((question) => question.id !== "previous-dose"),
        {
          id: "adult-19-plus", evidenceRequirement: "patient_reported_allowed" as const,
          text: "Czy pacjent ukończył 19 lat?",
          purpose: "Ten moduł dotyczy dorosłych. Szczepienia dzieci i młodzieży, w tym osób po przeszczepieniu, wymagają odrębnego schematu PSO i nie są prowadzone tym algorytmem aptecznym.",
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
          purpose: "Dopytaj konkretnie o przewlekłe choroby płuc (w tym POChP i astmę), serca, wątroby lub nerek, cukrzycę, uzależnienie od alkoholu, palenie tytoniu, niedobory odporności, HIV, białaczkę, chorobę Hodgkina, szpiczaka mnogiego, nowotwór związany z leczeniem immunosupresyjnym, przeszczepienie narządu, brak śledziony/funkcjonalną asplenię, implant ślimakowy i wyciek płynu mózgowo-rdzeniowego. Ustal rozpoznanie, leczenie i dokumentację. Nie traktuj samej deklaracji „mam słabą odporność” jako rozpoznania.",
          showWhen: { questionId: "age-50-plus-pneumo", answer: "no" },
        },
        {
          id: "high-risk-pneumo", evidenceRequirement: "documented" as const,
          text: "Czy pacjent ma zaburzenia odporności (w tym HIV lub leczenie immunosupresyjne), implant ślimakowy albo wyciek płynu mózgowo-rdzeniowego?",
          purpose: "Te trzy sytuacje mogą uzasadniać skrócenie odstępu po PCV13 do co najmniej 8 tygodni przed PCV20/PCV21 w wybranych schematach. Samo rozpoznanie choroby przewlekłej, wiek 50+ ani przeszczepienie narządu bez potwierdzonego zaburzenia odporności nie oznaczają automatycznie skrócenia odstępu. HSCT wymaga odrębnego schematu.",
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
          purpose: "Po PPSV23 kolejną decyzję podejmuje się z uwzględnieniem odstępu, wieku, ryzyka i liczby wcześniejszych dawek. Ustal dokładną datę każdej dawki; nie zakładaj, że ponowne PPSV23 jest rutynowe.",
          showWhen: { questionId: "any-pneumo-vaccine", answer: "yes" },
        },
        {
          id: "prior-ppsv23-multiple", evidenceRequirement: "documented" as const,
          text: "Czy pacjent otrzymał już co najmniej dwie dawki PPSV23?",
          purpose: "Wielokrotne wcześniejsze dawki PPSV23 wymagają indywidualnej interpretacji dokumentacji i nie powinny prowadzić do automatycznego podania kolejnej dawki.",
          showWhen: { questionId: "prior-ppsv23", answer: "yes" },
        },
        {
          id: "interval-3y-ppsv23", evidenceRequirement: "documented" as const,
          text: "Czy od ostatniej dawki PPSV23 minęły co najmniej 3 lata?",
          purpose: "ChPL Pneumovax 23 dopuszcza rozważenie ponownego szczepienia po co najmniej 3 latach u wybranych osób starszych ze zwiększonym ryzykiem; nie jest to rutynowy schemat dla wszystkich dorosłych.",
          showWhen: { questionId: "prior-ppsv23", answer: "yes" },
        },
        {
          id: "interval-5y-pneumo", required: false, evidenceRequirement: "documented" as const,
          text: "Jeśli pacjent otrzymał zarówno PCV13, jak i PPSV23: czy od ostatniej dawki pneumokokowej minęło co najmniej 5 lat?",
          purpose: "U osób po pełnym schemacie PCV13 + PPSV23 można rozważyć dodatkową dawkę PCV20 po co najmniej 5 latach; decyzja jest indywidualna i nie oznacza rutynowego doszczepiania.",
          showWhen: { questionId: "prior-ppsv23", answer: "yes" },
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
          purpose: "Krótszy odstęp może być rozważany wyłącznie w określonych grupach wysokiego ryzyka i zgodnie z konkretnym schematem. Nie stosuj go automatycznie.",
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
          id: "pneumo-under-19",
          when: [{ questionId: "adult-19-plus", answer: "no" }],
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
          id: "pneumo-post-transplant",
          when: [{ questionId: "transplant-pneumo", answer: "yes" }],
          outcome: "medical_review",
          explanation: "Po przeszczepieniu komórek krwiotwórczych stosuje się odrębny, wielodawkowy schemat. Nie używaj uproszczonego algorytmu dla pozostałych dorosłych; konieczny jest plan zespołu transplantacyjnego/specjalisty.",
          source: "PSO 2027 oraz specjalistyczne rekomendacje dla osób po HSCT",
        },
        {
          id: "pneumo-high-risk-requires-product-pathway",
          when: [{ questionId: "high-risk-pneumo", answer: "yes" }],
          outcome: "verify_eligibility",
          explanation: "Potwierdzono czynnik wysokiego ryzyka, który może wpływać na minimalny odstęp po PCV13. Wybierz właściwą ścieżkę produktu i sprawdź, czy pacjent spełnia kryteria skrócenia odstępu.",
          source: "Rekomendacje eksperckie dla dorosłych, Medycyna Praktyczna, 22.07.2026.",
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
          outcome: "proceed_to_full_assessment",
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
          outcome: "proceed_to_full_assessment",
          explanation: "Dotyczy wyłącznie przejścia z PCV13 na PPSV23 u osoby w wieku 19–49 lat z grupy ryzyka — PSO 2027 przewiduje w tym schemacie odstęp co najmniej 8 tygodni. Nie stosuj tej reguły do PCV20/PCV21. Osiągnięcie 8 tygodni pozwala przejść do pełnej oceny, nie oznacza automatycznej decyzji o podaniu.",
          source: "PSO 2027, część II.B — szczepienia przeciw inwazyjnym zakażeniom Streptococcus pneumoniae.",

        },
        {
          id: "pneumo-prior-ppsv23-interval-ok",
          when: [{ questionId: "prior-ppsv23", answer: "yes" }, { questionId: "interval-12m-pneumo", answer: "yes" }],
          outcome: "proceed_to_full_assessment",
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
          id: "pneumo-prior-ppsv23-multiple",
          when: [{ questionId: "prior-ppsv23-multiple", answer: "yes" }],
          outcome: "medical_review",
          explanation: "Dokumentacja wskazuje na co najmniej dwie wcześniejsze dawki PPSV23. Kolejnego szczepienia nie należy planować automatycznie; zweryfikuj daty, wskazanie, ryzyko i aktualną ChPL Pneumovax 23.",
          source: "ChPL Pneumovax 23, punkt 4.2; indywidualna ocena kliniczna.",
        },
        {
          id: "pneumo-combined-history",
          when: [{ questionId: "prior-pcv13", answer: "yes" }, { questionId: "prior-ppsv23", answer: "yes" }],
          outcome: "medical_review",
          explanation: "Pacjent otrzymał już PCV13 i PPSV23. Nie planuj kolejnej dawki automatycznie; uwzględnij wiek w chwili szczepienia, odstępy, choroby i ewentualne przejście do innej grupy wieku. U wybranych dorosłych można rozważyć PCV20 po co najmniej 5 latach od ostatniej dawki, ale wymaga to indywidualnej oceny.",
          source: "Rekomendacje eksperckie dla dorosłych, Medycyna Praktyczna, 22.07.2026.",
        },
        {
          id: "pneumo-combined-history-after-5y",
          when: [
            { questionId: "prior-pcv13", answer: "yes" },
            { questionId: "prior-ppsv23", answer: "yes" },
            { questionId: "interval-5y-pneumo", answer: "yes" },
          ],
          outcome: "medical_review",
          explanation: "Od ostatniej dawki PCV13/PPSV23 minęło co najmniej 5 lat. Można omówić dodatkową PCV20, ale nie jest to rutynowe doszczepienie i wymaga indywidualnej oceny.",
          source: "Medycyna Praktyczna, rekomendacje eksperckie dla dorosłych, 22.07.2026.",
        },
        {
          id: "pneumo-ppsv23-repeat-under-3y",
          when: [
            { questionId: "prior-ppsv23", answer: "yes" },
            { questionId: "interval-3y-ppsv23", answer: "no" },
          ],
          outcome: "defer_and_reassess",
          explanation: "Nie upłynęły 3 lata od poprzedniej dawki PPSV23. ChPL nie zaleca powtórnego szczepienia w krótszym odstępie.",
          source: "ChPL Pneumovax 23, punkt 4.2.",
        },
        {
          id: "pneumo-ppsv23-repeat-after-3y",
          when: [
            { questionId: "prior-ppsv23", answer: "yes" },
            { questionId: "interval-3y-ppsv23", answer: "yes" },
          ],
          outcome: "verify_eligibility",
          explanation: "Minęły co najmniej 3 lata od poprzedniej PPSV23, ale ponowne szczepienie jest przeznaczone wyłącznie dla wybranych osób starszych ze zwiększonym ryzykiem. Wymaga potwierdzenia wskazania i indywidualnej oceny; nie podawaj automatycznie.",
          source: "ChPL Pneumovax 23, punkt 4.2.",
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
        "Po PCV13 odstęp ≥8 tygodni dotyczy schematu PCV13 → PPSV23 w grupach ryzyka według PSO 2027. Przy przejściu PCV13 → PCV20/PCV21 krótszy odstęp ≥8 tygodni rozważaj wyłącznie u osób z zaburzeniami odporności, implantem ślimakowym lub wyciekiem PMR; w pozostałych sytuacjach wymagany jest co najmniej rok.",
        "Po ukończonym schemacie PCV13 + PPSV23 dodatkową dawkę PCV20 można rozważyć po ≥5 latach, po indywidualnej ocenie; nie przenoś tej rekomendacji automatycznie na PCV21.",
        "Powtórne PPSV23 nie jest rutynowe. ChPL pozwala rozważyć ponowienie po ≥3 latach u wybranych osób starszych ze zwiększonym ryzykiem; wymaga to weryfikacji klinicznej.",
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
        "Po pełnym schemacie PCV13 + PPSV23 nie zakładaj potrzeby kolejnej dawki; ewentualne PCV20 po ≥5 latach jest decyzją indywidualną, a nie rutynowym doszczepieniem.",
        "Dawka PCV20 dla dorosłych wynosi 0,5 ml domięśniowo. Nie przenoś drogi podania PPSV23 (IM lub SC) na szczepionki skoniugowane — sprawdź ChPL konkretnego produktu.",
        "Szczepienie przeciw pneumokokom można rozważać równolegle z innymi szczepieniami, ale zasady koadministracji trzeba sprawdzić w ChPL i aktualnych zaleceniach dla konkretnych produktów.",
        "Typowe działania niepożądane obejmują miejscowy ból i zaczerwienienie oraz przemijające objawy ogólne. Ciężka nadwrażliwość na składnik lub poprzednią dawkę jest przeciwwskazaniem; ostra choroba z gorączką może uzasadniać odroczenie.",
        "Łagodne przeziębienie bez istotnego pogorszenia stanu ogólnego nie jest automatycznym przeciwwskazaniem do szczepienia.",
      ],
      sources: [
        { label: "GIS — Program Szczepień Ochronnych na 2027 rok", url: "https://www.gov.pl/web/gis/program-szczepien-ochronnych-na-2027-rok", sections: ["Część II.B — szczepienia zalecane dla dorosłych", "VII.C — skrócony kalendarz dla dorosłych"] },
        { label: "Dziennik Urzędowy Ministra Zdrowia — PSO 2027, poz. 77 (tekst źródłowy)", url: "https://www.gov.pl/attachment/1ec378a8-e24d-4b17-a3a3-d9f2bba01d60", sections: ["Część II.B — pneumokoki, minimalne odstępy 8 tygodni i 1 rok", "Część VII.C — kalendarz wiekowy dorosłych"] },
        { label: "Medycyna Praktyczna — aktualne rekomendacje szczepień dorosłych (22.07.2026)", url: "https://www.mp.pl/szczepienia/ekspert/pneumokoki_ekspert/pneumo-schemat/444326,jak-optymalnie-realizowac-profilaktyke-inwazyjnej-choroby-pneumokokowej-u-doroslych", sections: ["schematy według wcześniejszych szczepień", "odstępy między dawkami", "dostępność PCV-15 i PCV-21"] },
        { label: "NIZP PZH — Szczepionka przeciw pneumokokom, schemat u dorosłych", url: "https://szczepienia.pzh.gov.pl/szczepionki/pneumokoki/", sections: ["schemat szczepienia dorosłych", "refundacja"] },
        { label: "EMA — Prevenar 20, polska ChPL", url: "https://www.ema.europa.eu/pl/documents/product-information/prevenar-20-epar-product-information_pl.pdf", sections: ["4.1", "4.2", "4.3", "4.4", "4.5", "4.8", "6.6"] },
        { label: "EMA — Capvaxive", url: "https://www.ema.europa.eu/en/medicines/human/EPAR/capvaxive", sections: ["4.1", "4.2", "4.3", "4.4", "4.8", "6.6"] },
        { label: "EMA — Prevenar 13", url: "https://www.ema.europa.eu/en/medicines/human/EPAR/prevenar-13", sections: ["4.1", "4.2", "4.3", "4.4", "4.8", "6.6"] },
        { label: "EMA — Pneumovax 23", url: "https://www.ema.europa.eu/en/medicines/human/EPAR/pneumovax-23", sections: ["4.1", "4.2", "4.3", "4.4", "4.8", "6.6"] },
      ],
    };

type PneumococcalProductConfig = {
  id: string;
  product: string;
  productId: string;
  chplUrl: string;
  notes: string[];
  excludeRuleIds?: string[];
  excludeQuestionIds?: string[];
  extraRules?: QualificationAlgorithm["rules"];
};

const pcv20ProductRules: QualificationAlgorithm["rules"] = [
  {
    id: "pneumo-pcv20-after-pcv13",
    when: [
      { questionId: "prior-pcv13", answer: "yes" },
      { questionId: "prior-ppsv23", answer: "no" },
      { questionId: "interval-12m-pneumo", answer: "yes" },
    ],
    outcome: "proceed_to_full_assessment",
    explanation: "Po PCV13 i odstępie co najmniej 12 miesięcy można przejść do pełnej oceny PCV20. Potwierdź dokładną datę, wskazanie i dokumentację.",
    source: "PSO 2027, część II.B; rekomendacje eksperckie dla dorosłych, Medycyna Praktyczna, 22.07.2026.",
  },
  {
    id: "pneumo-pcv20-after-pcv13-high-risk-8w",
    when: [
      { questionId: "prior-pcv13", answer: "yes" },
      { questionId: "prior-ppsv23", answer: "no" },
      { questionId: "adult-19-plus", answer: "yes" },
      { questionId: "age-50-plus-pneumo", answer: "no" },
      { questionId: "risk-factor-pneumo", answer: "yes" },
      { questionId: "high-risk-pneumo", answer: "yes" },
      { questionId: "interval-12m-pneumo", answer: "no" },
      { questionId: "interval-8w-pneumo", answer: "yes" },
    ],
    outcome: "proceed_to_full_assessment",
    explanation: "Po PCV13 można rozważyć PCV20 po co najmniej 8 tygodniach u wybranych dorosłych 19–49 lat z zaburzeniami odporności, implantem ślimakowym lub wyciekiem PMR. Zweryfikuj konkretny czynnik ryzyka i datę; nie rozszerzaj skróconego odstępu na wszystkie choroby przewlekłe.",
    source: "Rekomendacje eksperckie dla dorosłych, Medycyna Praktyczna, 22.07.2026.",
  },
  {
    id: "pneumo-pcv20-after-pcv13-8w-not-eligible",
    when: [
      { questionId: "prior-pcv13", answer: "yes" },
      { questionId: "prior-ppsv23", answer: "no" },
      { questionId: "adult-19-plus", answer: "yes" },
      { questionId: "age-50-plus-pneumo", answer: "no" },
      { questionId: "risk-factor-pneumo", answer: "yes" },
      { questionId: "high-risk-pneumo", answer: "no" },
      { questionId: "interval-12m-pneumo", answer: "no" },
      { questionId: "interval-8w-pneumo", answer: "yes" },
    ],
    outcome: "defer_and_reassess",
    explanation: "Osiągnięcie 8 tygodni nie wystarcza do przejścia z PCV13 na PCV20 u wszystkich osób z chorobami przewlekłymi. Jeśli nie ma zaburzeń odporności, implantu ślimakowego ani wycieku PMR, zachowaj odstęp co najmniej 12 miesięcy.",
    source: "Rekomendacje eksperckie dla dorosłych, Medycyna Praktyczna, 22.07.2026.",
  },
  {
    id: "pneumo-pcv20-after-ppsv23",
    when: [
      { questionId: "prior-ppsv23", answer: "yes" },
      { questionId: "prior-pcv13", answer: "no" },
      { questionId: "interval-12m-pneumo", answer: "yes" },
    ],
    outcome: "proceed_to_full_assessment",
    explanation: "Po PPSV23 można przejść do pełnej oceny PCV20 po co najmniej 12 miesiącach. Potwierdź liczbę i daty dawek PPSV23, wiek oraz grupę ryzyka.",
    source: "Rekomendacje eksperckie dla dorosłych, Medycyna Praktyczna, 22.07.2026.",
  },
  {
    id: "pneumo-pcv20-after-combined-5y",
    when: [
      { questionId: "prior-pcv13", answer: "yes" },
      { questionId: "prior-ppsv23", answer: "yes" },
      { questionId: "interval-5y-pneumo", answer: "yes" },
    ],
    outcome: "proceed_to_full_assessment",
    explanation: "Po pełnym schemacie PCV13 + PPSV23 można rozważyć dodatkową dawkę PCV20 po co najmniej 5 latach. To indywidualna decyzja po ocenie ryzyka i korzyści, nie rutynowe doszczepienie.",
    source: "Medycyna Praktyczna, rekomendacje eksperckie dla dorosłych, 22.07.2026.",
  },
  {
    id: "pneumo-pcv20-after-combined-under-5y",
    when: [
      { questionId: "prior-pcv13", answer: "yes" },
      { questionId: "prior-ppsv23", answer: "yes" },
      { questionId: "interval-5y-pneumo", answer: "no" },
    ],
    outcome: "defer_and_reassess",
    explanation: "Po pełnym schemacie PCV13 + PPSV23 nie upłynęło 5 lat. Nie planuj dodatkowej dawki PCV20 przed upływem tego okresu bez odrębnego wskazania specjalistycznego.",
    source: "Medycyna Praktyczna, rekomendacje eksperckie dla dorosłych, 22.07.2026.",
  },
];

const pcv21ProductRules: QualificationAlgorithm["rules"] = [
  {
    id: "pneumo-pcv21-after-pcv13",
    when: [
      { questionId: "prior-pcv13", answer: "yes" },
      { questionId: "prior-ppsv23", answer: "no" },
      { questionId: "interval-12m-pneumo", answer: "yes" },
    ],
    outcome: "proceed_to_full_assessment",
    explanation: "Po PCV13 i odstępie co najmniej 12 miesięcy można przejść do pełnej oceny PCV21. Potwierdź dokładną datę, wskazanie i aktualne zalecenia dla Capvaxive.",
    source: "PSO 2027, część II.B; rekomendacje eksperckie dla dorosłych, Medycyna Praktyczna, 22.07.2026.",
  },
  {
    id: "pneumo-pcv21-after-pcv13-high-risk-8w",
    when: [
      { questionId: "prior-pcv13", answer: "yes" },
      { questionId: "prior-ppsv23", answer: "no" },
      { questionId: "adult-19-plus", answer: "yes" },
      { questionId: "age-50-plus-pneumo", answer: "no" },
      { questionId: "risk-factor-pneumo", answer: "yes" },
      { questionId: "high-risk-pneumo", answer: "yes" },
      { questionId: "interval-12m-pneumo", answer: "no" },
      { questionId: "interval-8w-pneumo", answer: "yes" },
    ],
    outcome: "proceed_to_full_assessment",
    explanation: "Po PCV13 można rozważyć PCV21 po co najmniej 8 tygodniach u wybranych dorosłych 19–49 lat z zaburzeniami odporności, implantem ślimakowym lub wyciekiem PMR. Zweryfikuj konkretny czynnik ryzyka i datę.",
    source: "Rekomendacje eksperckie dla dorosłych, Medycyna Praktyczna, 22.07.2026.",
  },
  {
    id: "pneumo-pcv21-after-pcv13-8w-not-eligible",
    when: [
      { questionId: "prior-pcv13", answer: "yes" },
      { questionId: "prior-ppsv23", answer: "no" },
      { questionId: "adult-19-plus", answer: "yes" },
      { questionId: "age-50-plus-pneumo", answer: "no" },
      { questionId: "risk-factor-pneumo", answer: "yes" },
      { questionId: "high-risk-pneumo", answer: "no" },
      { questionId: "interval-12m-pneumo", answer: "no" },
      { questionId: "interval-8w-pneumo", answer: "yes" },
    ],
    outcome: "defer_and_reassess",
    explanation: "Osiągnięcie 8 tygodni nie wystarcza do przejścia z PCV13 na PCV21 u wszystkich osób z chorobami przewlekłymi. Jeśli nie ma zaburzeń odporności, implantu ślimakowego ani wycieku PMR, zachowaj odstęp co najmniej 12 miesięcy.",
    source: "Rekomendacje eksperckie dla dorosłych, Medycyna Praktyczna, 22.07.2026.",
  },
  {
    id: "pneumo-pcv21-after-ppsv23",
    when: [
      { questionId: "prior-ppsv23", answer: "yes" },
      { questionId: "prior-pcv13", answer: "no" },
      { questionId: "interval-12m-pneumo", answer: "yes" },
    ],
    outcome: "proceed_to_full_assessment",
    explanation: "Po PPSV23 można przejść do pełnej oceny PCV21 po co najmniej 12 miesiącach. Potwierdź liczbę i daty dawek PPSV23, wiek, ryzyko oraz ChPL Capvaxive.",
    source: "Rekomendacje eksperckie dla dorosłych, Medycyna Praktyczna, 22.07.2026.",
  },
];

const pcv13ProductRules: QualificationAlgorithm["rules"] = [
  {
    id: "pneumo-pcv13-repeat",
    when: [{ questionId: "prior-pcv13", answer: "yes" }],
    outcome: "verify_eligibility",
    explanation: "Pacjent otrzymał już PCV13. Nie planuj rutynowo powtórzenia tej samej szczepionki; oceń, czy właściwym kolejnym preparatem jest PPSV23, PCV20 lub PCV21 zgodnie z historią i zaleceniami.",
    source: "PSO 2027, część II.B; rekomendacje eksperckie dla dorosłych, Medycyna Praktyczna, 22.07.2026.",
  },
  {
    id: "pneumo-pcv13-after-ppsv23",
    when: [
      { questionId: "prior-ppsv23", answer: "yes" },
      { questionId: "prior-pcv13", answer: "no" },
      { questionId: "interval-12m-pneumo", answer: "yes" },
    ],
    outcome: "proceed_to_full_assessment",
    explanation: "Po PPSV23 i odstępie co najmniej 12 miesięcy można rozważyć PCV13 jako dostępną w Polsce alternatywę dla PCV15 w schemacie sekwencyjnym. Porównaj również możliwość zastosowania PCV20/PCV21.",
    source: "Medycyna Praktyczna, rekomendacje eksperckie dla dorosłych, 22.07.2026.",
  },
];

const ppsv23ProductRules: QualificationAlgorithm["rules"] = [
  {
    id: "pneumo-ppsv23-first-dose-not-appropriate",
    when: [{ questionId: "any-pneumo-vaccine", answer: "no" }],
    outcome: "verify_eligibility",
    explanation: "PPSV23 nie jest standardowym samodzielnym pierwszym wyborem w PSO 2027. W schemacie sekwencyjnym najpierw podaje się PCV13, a następnie PPSV23 po wymaganym odstępie; alternatywą jest pojedyncza dawka PCV20/PCV21.",
    source: "PSO 2027, część II.B.",
  },
  {
    id: "pneumo-ppsv23-repeat-under-3y",
    when: [
      { questionId: "prior-ppsv23", answer: "yes" },
      { questionId: "interval-3y-ppsv23", answer: "no" },
    ],
    outcome: "defer_and_reassess",
    explanation: "Nie upłynęły 3 lata od poprzedniej dawki PPSV23. ChPL nie zaleca powtórnego szczepienia w krótszym odstępie.",
    source: "ChPL Pneumovax 23, punkt 4.2.",
  },
  {
    id: "pneumo-ppsv23-repeat-after-3y",
    when: [
      { questionId: "prior-ppsv23", answer: "yes" },
      { questionId: "interval-3y-ppsv23", answer: "yes" },
    ],
    outcome: "verify_eligibility",
    explanation: "Minęły co najmniej 3 lata od poprzedniej PPSV23, ale ponowne szczepienie jest przeznaczone wyłącznie dla wybranych osób starszych ze zwiększonym ryzykiem. Wymaga potwierdzenia wskazania i indywidualnej oceny; nie podawaj automatycznie.",
    source: "ChPL Pneumovax 23, punkt 4.2.",
  },
];

function buildPneumococcalProductAlgorithm(config: PneumococcalProductConfig): QualificationAlgorithm {
  const excludedRules = new Set(config.excludeRuleIds ?? []);
  const excludedQuestions = new Set(config.excludeQuestionIds ?? []);
  return {
    ...pneumococciBaseAlgorithm,
    id: config.id,
    product: config.product,
    productId: config.productId,
    version: "1.1.0",
    questions: pneumococciBaseAlgorithm.questions.filter((question) => !excludedQuestions.has(question.id)),
    rules: [
      ...pneumococciBaseAlgorithm.rules.filter((rule) => !excludedRules.has(rule.id)),
      ...(config.extraRules ?? []),
    ],
    alwaysVerify: [...pneumococciBaseAlgorithm.alwaysVerify, ...config.notes],
    sources: [
      ...pneumococciBaseAlgorithm.sources,
      {
        label: "ChPL " + config.product,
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
    excludeRuleIds: [
      "pneumo-prior-pcv13-interval-ok",
      "pneumo-prior-pcv13-risk-group-8w",
      "pneumo-prior-ppsv23-interval-ok",
      "pneumo-combined-history",
      "pneumo-combined-history-after-5y",
      "pneumo-ppsv23-repeat-under-3y",
      "pneumo-ppsv23-repeat-after-3y",
      "pneumo-high-risk-requires-product-pathway",
    ],
    excludeQuestionIds: ["interval-3y-ppsv23"],
    extraRules: pcv20ProductRules,
    notes: [
      "Prevenar 20: 20 serotypów; jedna dawka 0,5 ml domięśniowo u dorosłych. Nie przenoś schematów PPSV23 na PCV20.",
      "Po pojedynczej dawce PCV20 rutynowa dawka PPSV23 nie jest standardowym dalszym elementem schematu; sprawdź PSO 2027 i aktualne zalecenia dla konkretnej grupy ryzyka.",
      "Po pełnym schemacie PCV13 + PPSV23 można rozważyć dodatkową PCV20 po co najmniej 5 latach; decyzja nie jest rutynowa.",
    ],
  }),
  buildPneumococcalProductAlgorithm({
    id: "pneumococci-capvaxive-adults",
    product: "Capvaxive (PCV21)",
    productId: "capvaxive-epar",
    chplUrl: "https://www.ema.europa.eu/en/medicines/human/EPAR/capvaxive",
    excludeRuleIds: [
      "pneumo-prior-pcv13-interval-ok",
      "pneumo-prior-pcv13-risk-group-8w",
      "pneumo-prior-ppsv23-interval-ok",
      "pneumo-combined-history-after-5y",
      "pneumo-ppsv23-repeat-under-3y",
      "pneumo-ppsv23-repeat-after-3y",
      "pneumo-high-risk-requires-product-pathway",
    ],
    excludeQuestionIds: ["interval-3y-ppsv23", "interval-5y-pneumo"],
    extraRules: pcv21ProductRules,
    notes: [
      "Capvaxive: jedna dawka 0,5 ml domięśniowo u dorosłych; obejmuje 21 serotypów pneumokoka.",
      "ChPL Capvaxive nie ustala potrzeby ponownego szczepienia kolejną dawką; nie planuj rutynowej dawki przypominającej.",
      "Nie zakładaj automatycznej wymienności z PCV20 ani PPSV23; sprawdź serotypy, historię szczepień i aktualne zalecenia.",
    ],
  }),
  buildPneumococcalProductAlgorithm({
    id: "pneumococci-prevenar13-adults",
    product: "Prevenar 13 (PCV13)",
    productId: "prevenar13-epar",
    chplUrl: "https://www.ema.europa.eu/en/medicines/human/EPAR/prevenar-13",
    excludeRuleIds: [
      "pneumo-prior-pcv13-interval-ok",
      "pneumo-prior-pcv13-risk-group-8w",
      "pneumo-prior-pcv13-age-50-under-12m",
      "pneumo-pcv13-interval-under-8w",
      "pneumo-prior-ppsv23-interval-ok",
      "pneumo-combined-history-after-5y",
      "pneumo-ppsv23-repeat-under-3y",
      "pneumo-ppsv23-repeat-after-3y",
      "pneumo-high-risk-requires-product-pathway",
    ],
    excludeQuestionIds: ["interval-3y-ppsv23", "interval-5y-pneumo", "high-risk-pneumo"],
    extraRules: pcv13ProductRules,
    notes: [
      "Prevenar 13: 13 serotypów; jedna dawka 0,5 ml domięśniowo u dorosłych. Współczesne zalecenia mogą preferować PCV20 lub PCV21; wybór zależy od PSO, refundacji i historii szczepień.",
      "U osoby dotychczas nieszczepionej PCV13 jest pierwszą dawką schematu sekwencyjnego PCV13 + PPSV23, a nie samodzielnym kompletnym schematem.",
      "Po PCV13 nie planuj rutynowo kolejnej dawki PCV13; zweryfikuj właściwy kolejny produkt i odstęp.",
    ],
  }),
  buildPneumococcalProductAlgorithm({
    id: "pneumococci-pneumovax23-adults",
    product: "Pneumovax 23 (PPSV23)",
    productId: "pneumovax-23-21888",
    chplUrl: "https://rejestrymedyczne.ezdrowie.gov.pl/api/rpl/medicinal-products/21888/characteristic",
    excludeRuleIds: [
      "pneumo-no-prior-vaccine-50-plus",
      "pneumo-no-prior-vaccine-19-49-risk",
      "pneumo-prior-ppsv23-interval-ok",
      "pneumo-ppsv23-short-interval",
      "pneumo-ppsv23-repeat-under-3y",
      "pneumo-ppsv23-repeat-after-3y",
      "pneumo-combined-history-after-5y",
      "pneumo-high-risk-requires-product-pathway",
    ],
    excludeQuestionIds: ["interval-5y-pneumo", "high-risk-pneumo"],
    extraRules: ppsv23ProductRules,
    notes: [
      "Pneumovax 23: 23 serotypy; jedna dawka 0,5 ml; ChPL dopuszcza podanie domięśniowe lub podskórne. Nie podawać donaczyniowo.",
      "W schemacie PSO 2027 PPSV23 jest drugą dawką po PCV13, a nie standardowym samodzielnym pierwszym wyborem.",
      "U wybranych pacjentów starszych ze zwiększonym ryzykiem ChPL dopuszcza rozważenie powtórzenia PPSV23 po co najmniej 3 latach; wymaga to indywidualnej weryfikacji.",
    ],
  }),
];
