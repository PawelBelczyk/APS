import type { QualificationAlgorithm } from "../types";
import { commonQuestions, commonRules } from "../shared";

export const rsvAlgorithms: QualificationAlgorithm[] = [
  {
      id: "abrysvo",
      pathway: "routine",
      vaccineType: "recombinant",
      productId: "abrysvo",
      vaccine: "RSV",
      product: "Abrysvo",
      version: "0.1.0",
      checkedAt: "2026-11-29",
      status: "draft_requires_pharmacist_review",
      indicationSummary: "Rekombinowana, dwuwalentna szczepionka RSV. ChPL obejmuje aktywne uodparnianie dorosłych oraz szczepienie w ciąży w celu ochrony niemowlęcia. Wiek i tydzień ciąży, a także aktualne krajowe zalecenia muszą być sprawdzone dla konkretnej wizyty.",
      questions: [
        ...commonQuestions,
        {
          id: "abrysvo-age",
          text: "Ile lat ma pacjent?",
          purpose: "Sprawdź aktualne wskazanie i krajowe zalecenia dla dorosłych; samo wskazanie rejestracyjne nie przesądza o finansowaniu ani uprawnieniu do szczepienia w aptece.",
        },
        {
          id: "pregnant",
          text: "Czy pacjentka jest w ciąży?",
          purpose: "Abrysvo ma odrębne wskazanie w ciąży do ochrony niemowlęcia. Ustal tydzień ciąży i sprawdź aktualną polską ChPL.",
        },
        {
          id: "gestational-week",
          text: "Który to tydzień ciąży?",
          purpose: "Okno podania należy odczytać z aktualnej polskiej ChPL i zaleceń krajowych; nie opieraj decyzji na nieaktualnych materiałach.",
          showWhen: { questionId: "pregnant", answer: "yes" },
        },
        {
          id: "immunocompromised",
          text: "Czy pacjent ma immunosupresję lub niedobór odporności?",
          purpose: "Nie jest to automatyczne przeciwwskazanie; odpowiedź immunologiczna może być słabsza. Ustal terapię i stan kliniczny.",
        },
        {
          id: "guillain-barre-history",
          text: "Czy w wywiadzie występował zespół Guillaina-Barrégo lub inne poważne zdarzenie neurologiczne po szczepieniu?",
          purpose: "Wymaga indywidualnej oceny i sprawdzenia aktualnych ostrzeżeń/środków ostrożności w ChPL.",
        },
      ],
      rules: [
        ...commonRules,
        {
          id: "pregnancy",
          when: [{ questionId: "pregnant", answer: "yes" }],
          outcome: "verify_eligibility",
          explanation: "Przed decyzją potwierdź tydzień ciąży i aktualne okno podania w polskiej ChPL. Wersje dokumentów mogą różnić się po aktualizacjach; nie koduj sztywno dawnego przedziału.",
          source: "Abrysvo ChPL, punkty 4.1–4.2; polska wersja dokumentu z 2026 r.",
        },
        {
          id: "gb-syndrome",
          when: [{ questionId: "guillain-barre-history", answer: "yes" }],
          outcome: "medical_review",
          explanation: "Wymagana jest indywidualna ocena korzyści i ryzyka oraz weryfikacja aktualnego ostrzeżenia w ChPL. Nie traktuj samego wywiadu jako automatycznego przeciwwskazania.",
          source: "Abrysvo ChPL, punkt 4.4 — sprawdzić aktualną wersję",
        },
      ],
      alwaysVerify: [
        "Aktualna polska ChPL Abrysvo, zwłaszcza punkty 4.1, 4.2, 4.4 i 6.6.",
        "Wskazanie dorosłego vs szczepienie w ciąży — to odrębne ścieżki.",
        "Aktualny tydzień ciąży i krajowe zalecenia obowiązujące w dniu wizyty.",
        "Małopłytkowość/zaburzenia krzepnięcia przy podaniu domięśniowym.",
        "Rekonstytucja, kontrola wyglądu i pełna identyfikowalność serii.",
      ],
      sources: [
        { label: "EMA — Abrysvo, polska ChPL", url: "https://www.ema.europa.eu/pl/documents/product-information/abrysvo-epar-product-information_pl.pdf", sections: ["4.1", "4.2", "4.3", "4.4", "6.6"] },
      ],
    },
  {
      id: "arexvy",
      pathway: "routine",
      vaccineType: "recombinant",
      productId: "arexvy",
      vaccine: "RSV",
      product: "Arexvy",
      version: "0.1.0",
      checkedAt: "2026-11-29",
      status: "draft_requires_pharmacist_review",
      indicationSummary: "Rekombinowana, adiuwantowana szczepionka RSV. Aktualna informacja EMA obejmuje dorosłych ≥60 lat oraz osoby 18–59 lat ze zwiększonym ryzykiem choroby dolnych dróg oddechowych RSV. Nie jest to preparat do szczepienia w ciąży; nie przenoś na Arexvy wskazania ciążowego Abrysvo.",
      questions: [
        ...commonQuestions,
        {
          id: "age-60-plus",
          text: "Czy pacjent ma co najmniej 60 lat?",
          purpose: "Osoby w wieku 60 lat i starsze są objęte wskazaniem rejestracyjnym.",
        },
        {
          id: "age-18-59",
          text: "Jeśli pacjent nie ma 60 lat: czy ma co najmniej 18 lat?",
          purpose: "W wieku 18–59 lat wymagane jest zwiększone ryzyko choroby dolnych dróg oddechowych RSV.",
          showWhen: { questionId: "age-60-plus", answer: "no" },
        },
        {
          id: "increased-risk",
          text: "Jeśli pacjent ma 18–59 lat: czy występuje udokumentowane zwiększone ryzyko ciężkiej choroby dolnych dróg oddechowych RSV?",
          purpose: "Ustal rozpoznanie i podstawę zwiększonego ryzyka; nie uznawaj samego wieku poniżej 60 lat za wystarczające wskazanie.",
          showWhen: { questionId: "age-18-59", answer: "yes" },
        },
        {
          id: "pregnancy-arexvy",
          text: "Czy pacjentka jest w ciąży?",
          purpose: "Nie przenoś wskazania ciążowego Abrysvo na Arexvy. Zweryfikuj aktualną ChPL i krajowe zalecenia.",
        },
        {
          id: "gb-history",
          text: "Czy pacjent przebył zespół Guillaina-Barrégo lub wystąpiły u niego poważne objawy neurologiczne po szczepieniu?",
          purpose: "Sprawdź aktualne ostrzeżenia ChPL i przeprowadź indywidualną ocenę ryzyka.",
        },
        {
          id: "immunosuppression-arexvy",
          text: "Czy pacjent ma niedobór odporności lub przyjmuje leczenie immunosupresyjne?",
          purpose: "Nie jest to automatyczne przeciwwskazanie; może wpływać na odpowiedź immunologiczną i wymaga uwzględnienia stanu pacjenta.",
        },
      ],
      rules: [
        ...commonRules,
        {
          id: "younger-without-risk",
          when: [{ questionId: "age-60-plus", answer: "no" }, { questionId: "age-18-59", answer: "yes" }, { questionId: "increased-risk", answer: "no" }],
          outcome: "verify_eligibility",
          explanation: "U osoby w wieku 18–59 lat nie potwierdzono warunku zwiększonego ryzyka wymaganego we wskazaniu. Zweryfikuj kryteria z aktualnej ChPL.",
          source: "Arexvy ChPL, punkt 4.1",
        },
        {
          id: "arexvy-under-18",
          when: [{ questionId: "age-60-plus", answer: "no" }, { questionId: "age-18-59", answer: "no" }],
          outcome: "verify_eligibility",
          explanation: "Pacjent nie spełnia minimalnego wieku wskazania rejestracyjnego dla Arexvy. Nie kontynuuj kwalifikacji do podania tego produktu.",
          source: "Arexvy ChPL, punkt 4.1",
        },
        {
          id: "pregnancy",
          when: [{ questionId: "pregnancy-arexvy", answer: "yes" }],
          outcome: "medical_review",
          explanation: "Arexvy nie ma wskazania do szczepienia w ciąży analogicznego do Abrysvo. Nie podawaj na podstawie ekstrapolacji; zweryfikuj ChPL i skonsultuj sytuację.",
          source: "Arexvy ChPL, punkt 4.1 i 4.6",
        },
        {
          id: "gb-history",
          when: [{ questionId: "gb-history", answer: "yes" }],
          outcome: "medical_review",
          explanation: "Wymagana jest indywidualna ocena korzyści i ryzyka oraz sprawdzenie aktualnego ostrzeżenia w ChPL.",
          source: "Arexvy ChPL, punkt 4.4 — sprawdzić aktualną wersję",
        },
      ],
      alwaysVerify: [
        "Aktualna polska ChPL Arexvy, zwłaszcza punkty 4.1–4.4 i 6.6.",
        "Nie utożsamiaj wskazania Arexvy z Abrysvo — ścieżka ciążowa dotyczy innego produktu.",
        "Wiek i udokumentowane zwiększone ryzyko u osób 18–59 lat.",
        "Małopłytkowość/zaburzenia krzepnięcia i droga domięśniowa.",
        "Rekonstytucja proszku z zawiesiną zgodnie z punktem 6.6 ChPL.",
      ],
      sources: [
        { label: "EMA — Arexvy EPAR i aktualna dokumentacja produktu", url: "https://www.ema.europa.eu/pl/medicines/human/EPAR/arexvy", sections: ["4.1", "4.2", "4.3", "4.4", "6.6"] },
      ],
    }
];
