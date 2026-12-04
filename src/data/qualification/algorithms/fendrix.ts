import type { QualificationAlgorithm } from "../types";
import { commonQuestions, commonRules } from "../shared";

/**
 * Fendrix — adjuvanted HBV vaccine specifically indicated for renal insufficiency.
 * Special-population screening always routes to clinician/pharmacist review.
 */
export const fendrixAlgorithm: QualificationAlgorithm = {
  id: "hepatitis-b-fendrix-renal-adults",
  pathway: "routine",
  vaccineType: "recombinant",
  productId: "fendrix-eu-0299",
  vaccine: "WZW B",
  product: "Fendrix",
  version: "1.0.0",
  checkedAt: "2026-12-01",
  status: "draft_requires_pharmacist_review",
  indicationSummary: "Czynne uodparnianie przeciw HBV u osób od 15. roku życia z niewydolnością nerek, w tym przygotowywanych do hemodializy i hemodializowanych. Moduł APS obejmuje wyłącznie dorosłych i kieruje tę szczególną populację do indywidualnej oceny.",
  questions: [
    ...commonQuestions.filter((question) => question.id !== "previous-dose"),
    { id: "fendrix-adult-18-plus", evidenceRequirement: "patient_reported_allowed", text: "Czy pacjent ukończył 18 lat?", purpose: "Apteczna ścieżka APS dotyczy dorosłych; ChPL Fendrix obejmuje osoby od 15 lat." },
    { id: "fendrix-renal-indication", evidenceRequirement: "patient_reported_allowed", text: "Czy pacjent ma rozpoznaną niewydolność nerek?", purpose: "To podstawowe wskazanie rejestracyjne Fendrix. Ustal stadium PChN, eGFR, dokumentację i plan leczenia nefrologicznego." },
    { id: "fendrix-dialysis", evidenceRequirement: "patient_reported_allowed", text: "Czy pacjent jest przygotowywany do hemodializy lub jest hemodializowany?", purpose: "To szczególna grupa wskazana w ChPL; potrzebny jest plan monitorowania anty-HBs i dawek przypominających według zaleceń nefrologicznych." },
    { id: "fendrix-prior-doses", evidenceRequirement: "documented", text: "Czy pacjent otrzymał wcześniej dawki szczepionki przeciw WZW B lub ukończył cykl innym preparatem?", purpose: "Odtwórz produkt, dawki i daty oraz ustal, czy cykl jest niepełny, czy zakończony. Cykl podstawowy rozpoczęty Fendrix należy dokończyć Fendrix; po pełnym cyklu inną rekombinowaną szczepionką HBV Fendrix może być zastosowany jako dawka przypominająca." },
    { id: "fendrix-serology", evidenceRequirement: "documented", text: "Czy dostępne są wyniki HBsAg, anty-HBc lub anty-HBs?", purpose: "Zweryfikuj dokumentację. U pacjentów z ryzykiem słabej odpowiedzi należy rozważyć kontrolę anty-HBs po cyklu i dalsze postępowanie według zaleceń." },
    { id: "fendrix-immunocompromise", evidenceRequirement: "patient_reported_allowed", text: "Czy pacjent ma dodatkowo niedobór odporności lub przyjmuje leczenie immunosupresyjne?", purpose: "Odpowiedź może być niewystarczająca. Wymaga planu serologii i decyzji lekarza prowadzącego." },
    { id: "fendrix-other-hepatitis", evidenceRequirement: "patient_reported_allowed", text: "Czy pacjent ma przewlekłą chorobę wątroby, HIV lub zakażenie HCV?", purpose: "ChPL nie wyklucza automatycznie tych pacjentów, ale decyzję o szczepieniu w konkretnym przypadku podejmuje lekarz prowadzący." },
    { id: "fendrix-pregnancy", evidenceRequirement: "patient_reported_allowed", text: "Czy pacjentka jest w ciąży lub karmi piersią?", purpose: "Dane są ograniczone; ChPL dopuszcza szczepienie wyłącznie, gdy indywidualna ocena korzyści i ryzyka przemawia za podaniem." },
    { id: "fendrix-acute-fever", evidenceRequirement: "patient_reported_allowed", text: "Czy występuje ostra, ciężka choroba przebiegająca z gorączką?", purpose: "ChPL zaleca odroczenie w ostrej, ciężkiej chorobie z gorączką; łagodne przeziębienie nie jest przeciwwskazaniem." },
    { id: "fendrix-component-allergy", evidenceRequirement: "documented", text: "Czy wystąpiła nadwrażliwość na składniki Fendrix lub po wcześniejszej szczepionce przeciw WZW B?", purpose: "Nadwrażliwość na substancję czynną/składniki lub reakcja nadwrażliwości po wcześniejszej szczepionce HBV stanowi przeciwwskazanie." },
    { id: "fendrix-exposure", evidenceRequirement: "patient_reported_allowed", text: "Czy powodem zgłoszenia jest świeża ekspozycja na HBV, np. zakłucie igłą lub kontakt z krwią?", purpose: "To pilna ścieżka PEP; może wymagać HBIG i szczepienia. Nie prowadź rutynowej kwalifikacji." },
  ],
  rules: [
    ...commonRules,
    { id: "fendrix-under-18", when: [{ questionId: "fendrix-adult-18-plus", answer: "no" }], outcome: "medical_review", explanation: "Zakończ apteczną ścieżkę dla dorosłych. ChPL obejmuje osoby od 15 lat, ale wymaga odrębnej ścieżki.", source: "Katalog szczepień aptecznych dla dorosłych; ChPL Fendrix, punkt 4.1." },
    { id: "fendrix-no-renal-indication", when: [{ questionId: "fendrix-renal-indication", answer: "no" }], outcome: "verify_eligibility", explanation: "Nie potwierdzono wskazania rejestracyjnego Fendrix. Nie wybieraj tego produktu bez rozpoznanej niewydolności nerek.", source: "ChPL Fendrix, punkt 4.1." },
    { id: "fendrix-renal-review", when: [{ questionId: "fendrix-renal-indication", answer: "yes" }], outcome: "medical_review", explanation: "Fendrix jest przeznaczony dla osób z niewydolnością nerek. Przed wyborem produktu, schematu i monitorowania wymagana jest indywidualna ocena lekarza prowadzącego/nefrologa.", source: "ChPL Fendrix, punkty 4.1, 4.2 i 4.4." },
    { id: "fendrix-prior-doses", when: [{ questionId: "fendrix-prior-doses", answer: "yes" }], outcome: "verify_eligibility", explanation: "Odtwórz dokumentację i rozróżnij dwie sytuacje: niepełny cykl rozpoczęty Fendrix należy dokończyć Fendrix; po zakończonym cyklu podstawowym Fendrix lub inną rekombinowaną szczepionką HBV Fendrix może być zastosowany jako dawka przypominająca. Ustal wskazanie i plan monitorowania anty-HBs.", source: "ChPL Fendrix, punkt 4.2." },
    { id: "fendrix-serology", when: [{ questionId: "fendrix-serology", answer: "yes" }], outcome: "medical_review", explanation: "Wyniki serologiczne musi zinterpretować lekarz w kontekście zakażenia, odporności i odpowiedzi na wcześniejsze dawki.", source: "ChPL Fendrix, punkty 4.2 i 4.4." },
    { id: "fendrix-immunocompromise", when: [{ questionId: "fendrix-immunocompromise", answer: "yes" }], outcome: "medical_review", explanation: "Immunosupresja lub zaburzenia odporności mogą obniżyć odpowiedź. Wymagany jest indywidualny plan i ewentualna kontrola serologiczna.", source: "ChPL Fendrix, punkty 4.4 i 4.5." },
    { id: "fendrix-other-hepatitis", when: [{ questionId: "fendrix-other-hepatitis", answer: "yes" }], outcome: "medical_review", explanation: "ChPL wskazuje, że osoby z przewlekłą chorobą wątroby, HIV lub HCV nie powinny być automatycznie wykluczane, ale decyzję w konkretnym przypadku podejmuje lekarz prowadzący.", source: "ChPL Fendrix, punkt 4.4." },
    { id: "fendrix-pregnancy", when: [{ questionId: "fendrix-pregnancy", answer: "yes" }], outcome: "medical_review", explanation: "Dane dotyczące ciąży i laktacji są ograniczone. Szczepienie można rozważyć tylko, gdy indywidualny bilans korzyści i ryzyka przemawia za podaniem.", source: "ChPL Fendrix, punkt 4.6." },
    { id: "fendrix-acute-fever", when: [{ questionId: "fendrix-acute-fever", answer: "yes" }], outcome: "defer_and_reassess", explanation: "Odrocz szczepienie podczas ostrej, ciężkiej choroby przebiegającej z gorączką; łagodna infekcja nie jest automatycznym przeciwwskazaniem.", source: "ChPL Fendrix, punkt 4.3." },
    { id: "fendrix-allergy", when: [{ questionId: "fendrix-component-allergy", answer: "yes" }], outcome: "do_not_vaccinate", explanation: "Nadwrażliwość na składniki Fendrix lub po wcześniejszej szczepionce HBV jest przeciwwskazaniem. Nie podawaj produktu.", source: "ChPL Fendrix, punkt 4.3." },
    { id: "fendrix-exposure", when: [{ questionId: "fendrix-exposure", answer: "yes" }], outcome: "medical_review", explanation: "Przerwij rutynową ścieżkę i pilnie skieruj do oceny PEP HBV; może być potrzebna immunoglobulina HBIg oraz szczepienie w różne miejsca ciała.", source: "ChPL Fendrix, punkty 4.2 i 4.5." },
  ],
  alwaysVerify: [
    "Przed kwalifikacją sprawdź aktualną polską wersję ChPL Fendrix w dokumentacji EMA/URPL, zwłaszcza punkty 4.1–4.6.",
    "Fendrix zawiera 20 µg HBsAg w 0,5 ml z adiuwantem AS04C; jest wskazany od 15. roku życia wyłącznie u osób z niewydolnością nerek, w tym przygotowywanych do hemodializy i hemodializowanych.",
    "Schemat podstawowy: cztery dawki 0,5 ml w miesiącach 0, 1, 2 i 6.",
    "Niepełny cykl podstawowy rozpoczęty Fendrix należy dokończyć Fendrix; nie przełączaj automatycznie na inną szczepionkę HBV.",
    "Po zakończonym pełnym cyklu podstawowym Fendrix lub inną rekombinowaną szczepionką HBV, Fendrix może być zastosowany jako dawka przypominająca zgodnie z lokalnymi zaleceniami i planem utrzymania ochronnego anty-HBs.",
    "Fendrix podaje się domięśniowo w mięsień naramienny; nie podawać dożylnie ani śródskórnie, unikać okolicy pośladkowej.",
    "U pacjentów z ryzykiem braku seroprotekcji należy rozważyć badanie anty-HBs po cyklu; przy niewystarczającej odpowiedzi można rozważyć dodatkowe dawki zgodnie z zaleceniami.",
    "U pacjentów przygotowywanych do hemodializy i hemodializowanych należy monitorować utrzymanie ochronnego poziomu przeciwciał i rozważać dawki przypominające zgodnie z lokalnymi zaleceniami.",
    "Brak danych dotyczących jednoczesnego podawania z innymi szczepionkami; ChPL zaleca zachowanie odstępu co najmniej 2–3 tygodni między szczepieniami.",
    "Przeciwwskazania: nadwrażliwość na składniki lub reakcja nadwrażliwości po wcześniejszej szczepionce HBV; odroczyć w ostrej, ciężkiej chorobie z gorączką.",
    "Ciąża i laktacja: ograniczone dane; podanie tylko, gdy indywidualna ocena korzyści i ryzyka przemawia za szczepieniem.",
    "Świeża ekspozycja HBV może wymagać HBIg i szczepienia w różne miejsca; to pilna ścieżka PEP.",
    "Zapewnić możliwość leczenia anafilaksji i zapisać nazwę oraz numer serii produktu biologicznego.",
    "Przechowywanie 2–8°C; nie zamrażać; chronić przed światłem.",
  ],
  sources: [
    { label: "EMA — Fendrix, polska ChPL (aktualizacja 10.07.2026)", url: "https://www.ema.europa.eu/pl/documents/product-information/fendrix-epar-product-information_pl.pdf", sections: ["4.1–4.6", "6.4–6.6"] },
    { label: "EMA — Fendrix, EPAR Product Information (aktualizacja 10.07.2026)", url: "https://www.ema.europa.eu/en/documents/product-information/fendrix-epar-product-information_en.pdf", sections: ["4.1–4.6"] },
  ],
  learningPoints: [
    "Fendrix nie jest ogólną szczepionką HBV dla każdego dorosłego — jego wskazanie dotyczy niewydolności nerek.",
    "Schemat Fendrix 0–1–2–6 miesięcy nie jest zamienny z podstawowym schematem Engerix B.",
    "U pacjentów nefrologicznych ważne jest monitorowanie anty-HBs i indywidualne dawki przypominające.",
  ],
};
