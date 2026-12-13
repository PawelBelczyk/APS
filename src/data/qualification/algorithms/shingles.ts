import type { QualificationAlgorithm } from "../types";
import { commonQuestions, commonRules } from "../shared";

export const shinglesAlgorithms: QualificationAlgorithm[] = [
  {
      id: "shingrix",pathway: "routine",
      vaccineType: "recombinant",
      productId: "shingrix",
      vaccine: "Półpasiec",
      product: "Shingrix",
      version: "0.3.0",
      checkedAt: "2026-12-13",
      status: "draft_requires_pharmacist_review",
      indicationSummary: "Szczepionka rekombinowana, z adiuwantem. ChPL obejmuje dorosłych od 50 lat oraz od 18 lat u osób ze zwiększonym ryzykiem półpaśca; PSO 2027 zaleca szczepienie wszystkim osobom po ukończeniu 50 lat oraz osobom od 18 lat z grup ryzyka. Schemat obejmuje dwie dawki; odstęp standardowy wynosi 2 miesiące, a w określonych sytuacjach może być zmieniony zgodnie z ChPL.",
      questions: [
        ...commonQuestions.filter((question) => question.id !== "previous-dose"),
        {
          id: "age-50-plus", evidenceRequirement: "patient_reported_allowed" as const,
          text: "Czy pacjent ma co najmniej 50 lat?",
          purpose: "To jedna z grup objętych wskazaniem rejestracyjnym. Osobno potwierdź krajowe kryteria realizacji i finansowania.",
        },
        {
          id: "age-18-49", evidenceRequirement: "patient_reported_allowed" as const,
          text: "Jeśli pacjent nie ma 50 lat: czy ma co najmniej 18 lat?",
          purpose: "Wiek 18–49 lat wymaga dodatkowego potwierdzenia zwiększonego ryzyka półpaśca.",
          showWhen: { questionId: "age-50-plus", answer: "no" },
        },
        {
          id: "increased-zoster-risk", evidenceRequirement: "documented" as const,
          text: "Jeśli pacjent ma 18–49 lat: czy istnieje udokumentowane zwiększone ryzyko półpaśca związane z chorobą lub leczeniem?",
          purpose: "Zweryfikuj konkretne grupy PSO 2027: niedobór odporności lub immunosupresja (w tym HIV, białaczka, chłoniak Hodgkina, szpiczak mnogi, przeszczepienie narządu lub HSCT), przewlekłe choroby serca, wątroby, płuc lub nerek, choroby autoimmunizacyjne, cukrzyca albo depresja. Ustal rozpoznanie, leczenie i dokumentację; samo ogólne stwierdzenie „obniżona odporność” nie wystarcza.",
          showWhen: { questionId: "age-18-49", answer: "yes" },
        },
        {
          id: "pregnancy-shingrix", evidenceRequirement: "patient_reported_allowed" as const,
          text: "Czy pacjentka jest w ciąży lub podejrzewa ciążę?",
          purpose: "Brak danych klinicznych dotyczących stosowania Shingrix w ciąży; ChPL zaleca unikanie szczepienia w tym okresie.",
        },
        {
          id: "active-zoster", evidenceRequirement: "patient_reported_allowed" as const,
          text: "Czy pacjent ma obecnie aktywny półpasiec lub objawy sugerujące aktywny epizod?",
          purpose: "Aktywna choroba wymaga odrębnej oceny i odroczenia szczepienia do czasu ustąpienia ostrego epizodu zgodnie z ChPL i zaleceniami.",
        },
        {
          id: "past-zoster", evidenceRequirement: "patient_reported_allowed" as const,
          text: "Czy pacjent przebył półpasiec? Jeśli tak, kiedy zakończył się epizod i czy występują nadal objawy?",
          purpose: "Przebycie półpaśca samo w sobie nie wyklucza szczepienia; ustal czas od epizodu i aktualny stan.",
        },
        {
          id: "immunosuppression", evidenceRequirement: "patient_reported_allowed" as const,
          text: "Czy pacjent ma niedobór odporności lub przyjmuje leczenie immunosupresyjne?",
          purpose: "Shingrix jest szczepionką niezawierającą żywego wirusa. Immunosupresja może wpływać na wskazanie i odpowiedź immunologiczną; ustal rodzaj leczenia i termin.",
        },
        {
          id: "shingrix-dose-history", evidenceRequirement: "patient_reported_allowed" as const,
          text: "Czy pacjent otrzymał już co najmniej jedną dawkę Shingrix? Jeśli tak, ile dawek i kiedy?",
          purpose: "Shingrix wymaga dwóch dawek. Ustal, czy cykl jest rozpoczęty lub zakończony, datę każdej dawki i odstęp; po dwóch dawkach nie planuj rutynowo kolejnych.",
        },
      ],
      rules: [
        ...commonRules,
        {
          id: "shingrix-pregnancy",
          when: [{ questionId: "pregnancy-shingrix", answer: "yes" }],
          outcome: "defer_and_reassess",
          explanation: "Jako środek ostrożności należy unikać stosowania Shingrix podczas ciąży z powodu braku danych klinicznych. Odrocz szczepienie do czasu po ciąży i ponownie oceń wskazanie.",
          source: "Shingrix ChPL, punkt 4.6; wersja EMA zaktualizowana 20.10.2026.",
        },
        {
          id: "active-zoster",
          when: [{ questionId: "active-zoster", answer: "yes" }],
          outcome: "defer_and_reassess",
          explanation: "Nie kwalifikuj do szczepienia w trakcie aktywnego epizodu półpaśca. Ustal ustąpienie ostrej fazy i odpowiedni termin według aktualnej ChPL/zaleceń.",
          source: "Shingrix ChPL, punkt 4.4; wymaga potwierdzenia aktualnego brzmienia polskiej ChPL",
        },
        {
          id: "young-adult-no-risk-data",
          when: [{ questionId: "age-50-plus", answer: "no" }, { questionId: "age-18-49", answer: "yes" }, { questionId: "increased-zoster-risk", answer: "no" }, { questionId: "immunosuppression", answer: "no" }],
          outcome: "verify_eligibility",
          explanation: "Dla osoby poniżej 50 lat nie wykazano w wywiadzie warunku zwiększonego ryzyka wymaganego przez wskazanie rejestracyjne. Zweryfikuj wiek, wskazanie i aktualne krajowe kryteria.",
          source: "EMA Shingrix EPAR — wskazanie",
        },
        {
          id: "shingrix-under-18",
          when: [{ questionId: "age-50-plus", answer: "no" }, { questionId: "age-18-49", answer: "no" }],
          outcome: "medical_review",
          explanation: "Pacjent nie ukończył 18 lat. Apteczna ścieżka szczepień dotyczy osób dorosłych; skieruj do POZ lub punktu szczepień dzieci, gdzie lekarz oceni wskazanie i dobierze postępowanie.",
          source: "EMA Shingrix EPAR — wskazanie od 18 lat w grupie zwiększonego ryzyka",
        },
        {
          id: "shingrix-prior-dose",
          when: [{ questionId: "shingrix-dose-history", answer: "yes" }],
          outcome: "verify_eligibility",
          explanation: "Pacjent otrzymał już co najmniej jedną dawkę Shingrix. Sprawdź liczbę i daty dawek: po jednej dawce może być potrzebna druga w odpowiednim odstępie, a po ukończeniu dwudawkowego cyklu nie planuje się rutynowo kolejnej dawki.",
          source: "Shingrix ChPL, punkt 4.2; PSO 2027, część II.B.",
        },
        {
          id: "shingrix-young-adult-risk-indication",
          when: [
            { questionId: "age-50-plus", answer: "no" },
            { questionId: "age-18-49", answer: "yes" },
            { questionId: "increased-zoster-risk", answer: "yes" },
          ],
          outcome: "proceed_to_full_assessment",
          explanation: "Pacjent ma 18–49 lat i zgłasza zwiększone ryzyko półpaśca. To grupa objęta wskazaniem rejestracyjnym; potwierdź rozpoznanie, leczenie i aktualną ChPL.",
          source: "Shingrix ChPL, punkt 4.1; PSO 2027, część II.B.",
        },
        {
          id: "shingrix-immunosuppression",
          when: [
            { questionId: "age-50-plus", answer: "yes" },
            { questionId: "immunosuppression", answer: "yes" },
          ],
          outcome: "proceed_to_full_assessment",
          explanation: "Shingrix jest szczepionką rekombinowaną, niezawierającą żywego wirusa. U osoby w wieku co najmniej 50 lat immunosupresja nie jest automatycznym przeciwwskazaniem; ustal rodzaj leczenia i optymalny termin, ponieważ odpowiedź może być słabsza.",
          source: "Shingrix ChPL, punkty 4.1, 4.4 i 4.5; PSO 2027, część II.B.",
        },
        {
          id: "shingrix-immunosuppression-under-50",
          when: [
            { questionId: "age-50-plus", answer: "no" },
            { questionId: "increased-zoster-risk", answer: "no" },
            { questionId: "immunosuppression", answer: "yes" },
          ],
          outcome: "verify_eligibility",
          explanation: "Shingrix jest szczepionką rekombinowaną, niezawierającą żywego wirusa, więc immunosupresja nie jest automatycznym przeciwwskazaniem. Sama deklaracja immunosupresji nie potwierdza jednak wskazania u osoby poniżej 50 lat: udokumentuj konkretną chorobę lub terapię zwiększającą ryzyko półpaśca i zweryfikuj termin szczepienia oraz aktualną ChPL.",
          source: "Shingrix ChPL, punkty 4.1, 4.4 i 4.5; PSO 2027, część II.B.",
        },
        {
          id: "shingrix-past-zoster",
          when: [{ questionId: "past-zoster", answer: "yes" }],
          outcome: "proceed_to_full_assessment",
          explanation: "Przebycie półpaśca nie wyklucza szczepienia Shingrix. Potwierdź ustąpienie ostrego epizodu, aktualny stan pacjenta i termin szczepienia; nie myl przebytego półpaśca z aktywną chorobą.",
          source: "Shingrix ChPL, punkt 4.1; NIZP PZH — szczepienia przeciw półpaścowi.",
        },
        {
          id: "shingrix-no-prior-dose",
          when: [{ questionId: "shingrix-dose-history", answer: "no" }],
          outcome: "proceed_to_full_assessment",
          explanation: "Pacjent nie otrzymał wcześniej Shingrix. Przejdź do pełnej oceny, potwierdź wskazanie, przeciwwskazania, produkt i aktualny schemat dwudawkowy.",
          source: "Shingrix ChPL, punkt 4.2; PSO 2027, część II.B.",
        },
      ],
      alwaysVerify: [
        "Aktualna polska ChPL Shingrix, w szczególności punkty 4.1–4.4, 4.5 i 6.6.",
        "Wskazanie i ewentualne kryteria refundacji/finansowania w dniu wizyty.",
        "Daty obu dawek i dokumentacja szczepień. Standardowy odstęp wynosi 2–6 miesięcy; u osób z niedoborem odporności lub gdy szybsze ukończenie cyklu jest korzystne, druga dawka może być podana po 1–2 miesiącach zgodnie z ChPL.",
        "Polska ChPL Shingrix obejmuje odrębne prezentacje: (1) proszek i zawiesinę w dwóch fiolkach — wymagają rekonstytucji zgodnie z punktem 6.6; (2) zawiesinę w ampułko-strzykawce — nie wymaga rekonstytucji, ale wymaga sprawdzenia wyglądu i montażu igły zgodnie z własną instrukcją w punkcie 6.6. Przed przygotowaniem sprawdź nazwę postaci i rzeczywiste opakowanie. Nigdy nie przenoś instrukcji z jednej prezentacji na drugą; przy niezgodności lub niejasności wstrzymaj przygotowanie.",
        "Nie utożsamiaj immunosupresji z przeciwwskazaniem do szczepionki rekombinowanej.",
      ],
      sources: [
        { label: "EMA — Shingrix EPAR i aktualna dokumentacja produktu (prezentacja fiolkowa)", url: "https://www.ema.europa.eu/en/medicines/human/EPAR/shingrix", sections: ["4.1–4.6", "6.1", "6.3–6.6"] },
        { label: "GSK Polska — ChPL Shingrix: prezentacja fiolkowa i ampułko-strzykawka", url: "https://pl.gsk.com/media/yrpn5pd2/shingrix-druki-pl-h-4336-vr-243671-18_12_2025.pdf", sections: ["4.1–4.6", "6.1–6.6; oddzielne instrukcje dla prezentacji fiolkowej i ampułko-strzykawki"] },
        { label: "GIS — PSO 2027", url: "https://www.gov.pl/attachment/1ec378a8-e24d-4b17-a3a3-d9f2bba01d60", sections: ["część II.B — szczepienia zalecane dorosłych, półpasiec"] },
      ],
    }
];
