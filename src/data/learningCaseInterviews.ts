export type LearningInterviewQuestion = {
  id: string;
  prompt: string;
  response: string;
  evidence: "patient_report" | "not_available" | "conflicting";
  followUps: string[];
};

export type LearningCaseInterview = {
  openingQuestionIds: string[];
  questions: Record<string, LearningInterviewQuestion>;
};

/**
 * Dialogue content is restricted to facts already stated in the corresponding
 * educational case. Missing details stay explicitly unknown; no clinical fact
 * is inferred from silence or from an absent document.
 */
export const learningCaseInterviews: Record<string, LearningCaseInterview> = {
  "missing-vaccination-record": {
    openingQuestionIds: ["product", "date", "records"],
    questions: {
      product: { id: "product", prompt: "Czy pamięta Pan/Pani nazwę szczepionki?", response: "Pamiętam samo szczepienie, ale nie pamiętam nazwy preparatu.", evidence: "patient_report", followUps: ["where"] },
      date: { id: "date", prompt: "Kiedy mniej więcej odbyło się szczepienie?", response: "Nie potrafię podać daty ani nawet przybliżonego roku.", evidence: "patient_report", followUps: ["where"] },
      records: { id: "records", prompt: "Czy ma Pan/Pani dokumentację szczepienia?", response: "Nie mam teraz dokumentu potwierdzającego szczepienie.", evidence: "not_available", followUps: ["retrieve"] },
      where: { id: "where", prompt: "Gdzie wykonano szczepienie?", response: "Nie pamiętam, w jakiej placówce je wykonano.", evidence: "patient_report", followUps: ["retrieve"] },
      retrieve: { id: "retrieve", prompt: "Czy może Pan/Pani spróbować uzyskać dokumentację?", response: "Mogę spróbować skontaktować się z placówką, ale na razie nie mam potwierdzenia.", evidence: "not_available", followUps: [] }
    }
  },
  "product-monograph-mismatch": {
    openingQuestionIds: ["product", "variant", "source"],
    questions: {
      product: { id: "product", prompt: "Czy nazwa preparatu w notatce jest taka sama jak analizowanego produktu?", response: "Nie. To preparat z tej samej grupy, ale nazwa handlowa jest inna.", evidence: "patient_report", followUps: ["exact-product"] },
      variant: { id: "variant", prompt: "Czy potwierdzono dokładny wariant produktu?", response: "Nie, wariant produktu nie został potwierdzony.", evidence: "not_available", followUps: ["exact-product"] },
      source: { id: "source", prompt: "Czy wiadomo, z jakiej wersji ChPL pochodzi fragment?", response: "Nie mam informacji o dacie ani wersji dokumentu.", evidence: "not_available", followUps: ["exact-product"] },
      "exact-product": { id: "exact-product", prompt: "Czy można uzyskać ChPL dokładnie analizowanego produktu?", response: "Tak, można wyszukać dokumentację właściwego produktu i porównać odpowiednie sekcje.", evidence: "patient_report", followUps: [] }
    }
  },
  "conflicting-information": {
    openingQuestionIds: ["patient-date", "document-date", "document-identity"],
    questions: {
      "patient-date": { id: "patient-date", prompt: "Jaką datę szczepienia Pan/Pani pamięta?", response: "Podaję jedną datę, ale nie mam teraz dokumentu, który by ją potwierdzał.", evidence: "patient_report", followUps: ["verify"] },
      "document-date": { id: "document-date", prompt: "Jaką datę zawiera przedstawiony dokument?", response: "Dokument zawiera inną datę niż ta, którą pamiętam.", evidence: "conflicting", followUps: ["verify"] },
      "document-identity": { id: "document-identity", prompt: "Czy wiadomo, czy dokument dotyczy tego samego preparatu?", response: "Nie mam pewności, czy dokument dotyczy tego samego preparatu.", evidence: "not_available", followUps: ["verify"] },
      verify: { id: "verify", prompt: "Czy można sprawdzić oryginalny wpis lub potwierdzić tożsamość dokumentu?", response: "Tak, to wymaga dodatkowej weryfikacji. Na razie rozbieżność pozostaje nierozstrzygnięta.", evidence: "conflicting", followUps: [] }
    }
  },
  "uncertain-clinical-rule": {
    openingQuestionIds: ["product", "note-date", "current-source"],
    questions: {
      product: { id: "product", prompt: "Czy wiadomo, którego konkretnego preparatu dotyczy pytanie?", response: "Preparat trzeba jeszcze jednoznacznie ustalić.", evidence: "not_available", followUps: ["find-source"] },
      "note-date": { id: "note-date", prompt: "Czy notatka szkoleniowa jest aktualna?", response: "Nie. Dostępna notatka jest nieaktualna.", evidence: "patient_report", followUps: ["find-source"] },
      "current-source": { id: "current-source", prompt: "Czy zespół potrafi wskazać aktualne źródło?", response: "Nie potrafimy obecnie wskazać aktualnego źródła dla tej reguły.", evidence: "not_available", followUps: ["find-source"] },
      "find-source": { id: "find-source", prompt: "Co należy zrobić przed wykorzystaniem tej reguły?", response: "Trzeba ustalić właściwy produkt, odnaleźć aktualne źródło i postąpić zgodnie z procedurą konsultacji.", evidence: "patient_report", followUps: [] }
    }
  },
  "reported-severe-reaction": {
    openingQuestionIds: ["symptoms", "product", "records"],
    questions: {
      symptoms: { id: "symptoms", prompt: "Jakie objawy wystąpiły po szczepieniu?", response: "Pamiętam, że reakcja była ciężka, ale nie potrafię teraz opisać całego przebiegu.", evidence: "patient_report", followUps: ["timing", "treatment"] },
      product: { id: "product", prompt: "Czy pamięta Pan/Pani nazwę preparatu?", response: "Nie potrafię podać nazwy preparatu.", evidence: "not_available", followUps: ["where"] },
      records: { id: "records", prompt: "Czy ma Pan/Pani dokumentację tego zdarzenia?", response: "Nie mam przy sobie dokumentacji.", evidence: "not_available", followUps: ["retrieve"] },
      timing: { id: "timing", prompt: "Kiedy po podaniu rozpoczęły się objawy?", response: "Nie pamiętam dokładnego czasu wystąpienia objawów.", evidence: "not_available", followUps: ["retrieve"] },
      treatment: { id: "treatment", prompt: "Czy potrzebna była pomoc medyczna lub leczenie?", response: "Nie potrafię teraz podać szczegółów leczenia.", evidence: "not_available", followUps: ["retrieve"] },
      where: { id: "where", prompt: "Gdzie wykonano wcześniejsze szczepienie?", response: "Nie pamiętam, w jakiej placówce je wykonano.", evidence: "not_available", followUps: ["retrieve"] },
      retrieve: { id: "retrieve", prompt: "Czy można uzyskać dokumentację lub skontaktować się z placówką?", response: "Mogę spróbować uzyskać dokumentację. Do tego czasu szczegóły pozostają niepotwierdzone.", evidence: "not_available", followUps: [] }
    }
  }
};

export function getAvailableLearningInterviewQuestionIds(
  interview: LearningCaseInterview,
  askedIds: string[],
  unlockedIds: string[],
): string[] {
  return unlockedIds.filter((id) => Boolean(interview.questions[id]) && !askedIds.includes(id));
}
