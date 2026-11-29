import { useState } from "react";
import { getDependentQuestionIds, getVisibleAlgorithmQuestions, type AlgorithmEvaluation, type QualificationAlgorithm, type ScreeningAnswer } from "../data/qualificationAlgorithms";
import type { PatientCase } from "../data/cases/shared";
import { getInterviewAnswerOptions } from "../data/qualification/interviewOptions";

type Props = {
  algorithm: QualificationAlgorithm;
  patient: PatientCase;
  answers: Record<string, ScreeningAnswer>;
  onAnswer: (questionId: string, answer: ScreeningAnswer, clearQuestionIds: string[]) => void;
  evaluation: AlgorithmEvaluation;
  allAnswered: boolean;
  onContinue: () => void;
};

type QuestionCategory = "indication" | "history" | "safety";

const hpvQuestionCategories: Array<{ id: QuestionCategory; title: string; description: string; questionIds: string[] }> = [
  { id: "indication", title: "1. Ustal wskazanie do szczepienia", description: "Wiek, oczekiwania pacjenta i sytuacja kliniczna.", questionIds: ["hpv-age-eligible", "hpv-adult-over26", "hpv-existing-infection", "hpv-funding"] },
  { id: "history", title: "2. Sprawdź historię szczepień", description: "Ustal preparat, daty i liczbę dawek oraz wiek przy pierwszej dawce.", questionIds: ["hpv-previous-doses", "hpv-dose-records", "hpv-same-product", "hpv-first-dose-age-under15"] },
  { id: "safety", title: "3. Oceń bezpieczeństwo", description: "Ciąża, odporność, alergie, ostra choroba i bezpieczeństwo iniekcji.", questionIds: ["acute-severe-illness", "severe-allergy-to-product", "uncertain-allergy-history", "hpv-immunosuppression", "hpv-pregnancy", "bleeding-risk", "hpv-syncope"] },
];

const rsvAbrysvoCategories: Array<{ id: QuestionCategory; title: string; description: string; questionIds: string[] }> = [
  { id: "indication", title: "1. Ustal wskazanie do szczepienia", description: "Oddziel szczepienie dorosłego od szczepienia w ciąży i sprawdź wiek oraz ryzyko.", questionIds: ["pregnant", "gestational-week", "abrysvo-age-50-plus", "abrysvo-age-18-plus", "abrysvo-increased-risk"] },
  { id: "history", title: "2. Sprawdź historię szczepień", description: "Ustal, czy pacjent otrzymał już szczepienie przeciw RSV.", questionIds: ["previous-dose"] },
  { id: "safety", title: "3. Oceń bezpieczeństwo podania", description: "Ostra choroba, alergie, odporność, wywiad neurologiczny i ryzyko krwawienia.", questionIds: ["acute-severe-illness", "severe-allergy-to-product", "uncertain-allergy-history", "immunocompromised", "guillain-barre-history", "bleeding-risk"] },
];
const rsvArexvyCategories: Array<{ id: QuestionCategory; title: string; description: string; questionIds: string[] }> = [
  { id: "indication", title: "1. Ustal wskazanie do szczepienia", description: "Wiek, krajowe kryteria ryzyka i wykluczenie ścieżki ciążowej.", questionIds: ["pregnancy-arexvy", "age-50-plus", "age-18-plus", "increased-risk"] },
  { id: "history", title: "2. Sprawdź historię szczepień", description: "Ustal, czy pacjent otrzymał już szczepienie przeciw RSV.", questionIds: ["previous-dose"] },
  { id: "safety", title: "3. Oceń bezpieczeństwo podania", description: "Alergie, neurologia, immunosupresja i ryzyko krwawienia.", questionIds: ["acute-severe-illness", "severe-allergy-to-product", "uncertain-allergy-history", "gb-history", "immunosuppression-arexvy", "bleeding-risk"] },
];
const rsvQuestionTileLabels: Record<string, string> = {
  "abrysvo-age-50-plus": "Wiek 50 lat lub więcej", "abrysvo-age-18-plus": "Wiek co najmniej 18 lat", "abrysvo-increased-risk": "Zwiększone ryzyko RSV", "pregnant": "Ciąża", "gestational-week": "Okno ciąży 24.–36. tydzień",
  "age-50-plus": "Wiek 50 lat lub więcej", "age-18-plus": "Wiek co najmniej 18 lat",
  "increased-risk": "Zwiększone ryzyko RSV", "pregnancy-arexvy": "Ciąża — Arexvy",
  "previous-dose": "Wcześniejsze szczepienie RSV", "immunocompromised": "Niedobór odporności",
  "immunosuppression-arexvy": "Immunosupresja", "guillain-barre-history": "Zespół Guillaina-Barrégo",
  "gb-history": "Wywiad neurologiczny", "acute-severe-illness": "Ostra choroba",
  "severe-allergy-to-product": "Ciężka reakcja alergiczna", "uncertain-allergy-history": "Niejasna historia alergii",
  "bleeding-risk": "Ryzyko krwawienia",
};

const shinglesQuestionCategories: Array<{ id: QuestionCategory; title: string; description: string; questionIds: string[] }> = [
  { id: "indication", title: "1. Ustal wskazanie do szczepienia", description: "Wiek i ewentualne zwiększone ryzyko półpaśca.", questionIds: ["age-50-plus", "age-18-49", "increased-zoster-risk"] },
  { id: "history", title: "2. Sprawdź historię choroby i szczepień", description: "Przebycie półpaśca i wcześniejsze dawki Shingrix.", questionIds: ["past-zoster", "previous-dose", "shingrix-dose-history"] },
  { id: "safety", title: "3. Oceń bezpieczeństwo podania", description: "Aktywny półpasiec, odporność, alergie i ryzyko krwawienia.", questionIds: ["active-zoster", "immunosuppression", "acute-severe-illness", "severe-allergy-to-product", "uncertain-allergy-history", "bleeding-risk"] },
];

const mmrQuestionCategories: Array<{ id: QuestionCategory; title: string; description: string; questionIds: string[] }> = [
  { id: "indication", title: "1. Ustal wskazanie i planowanie ciąży", description: "Wiek, wcześniejsze dawki MMR i termin planowanej ciąży.", questionIds: ["adult-18-plus-mmr", "previous-dose", "pregnancy-plans"] },
  { id: "history", title: "2. Sprawdź historię i odstępy", description: "Preparaty krwi, immunoglobuliny i inne szczepionki żywe.", questionIds: ["blood-products", "recent-live-vaccine"] },
  { id: "safety", title: "3. Oceń bezpieczeństwo szczepionki żywej", description: "Ciąża, odporność, alergie i ostra choroba.", questionIds: ["pregnancy", "severe-immunodeficiency", "neomycin", "egg-allergy", "acute-severe-illness", "severe-allergy-to-product", "uncertain-allergy-history", "bleeding-risk"] },
];

const tetanusPepQuestionCategories: Array<{ id: QuestionCategory; title: string; description: string; questionIds: string[] }> = [
  { id: "indication", title: "1. Oceń uraz i pilność", description: "Najpierw ustal, czy doszło do zranienia i czy występują objawy alarmowe.", questionIds: ["adult-patient", "skin-break", "tetanus-symptoms", "wound-emergency", "high-risk-wound", "wound-over-24h"] },
  { id: "history", title: "2. Sprawdź historię szczepień", description: "Pełny cykl podstawowy i czas od ostatniej dawki.", questionIds: ["primary-series-complete", "last-dose-over-10y", "last-dose-5-10y", "last-dose-under-5y"] },
  { id: "safety", title: "3. Uwzględnij dodatkowe czynniki ryzyka", description: "Czynniki wpływające na pilność i postępowanie poekspozycyjne.", questionIds: ["adult-obesity", "severe-immunodeficiency"] },
];

const additionalQuestionTileLabels: Record<string, string> = {
  "age-50-plus": "Wiek 50 lat lub więcej",
  "age-18-49": "Wiek 18–49 lat",
  "increased-zoster-risk": "Zwiększone ryzyko półpaśca",
  "active-zoster": "Aktywny półpasiec",
  "past-zoster": "Przebycie półpaśca",
  "immunosuppression": "Immunosupresja",
  "shingrix-dose-history": "Historia dawek Shingrix",
  "pregnancy-plans": "Planowanie ciąży",
  "pregnancy": "Ciąża",
  "severe-immunodeficiency": "Ciężki niedobór odporności",
  "blood-products": "Krew lub immunoglobuliny",
  "recent-live-vaccine": "Inna szczepionka żywa",
  "neomycin": "Alergia na neomycynę",
  "egg-allergy": "Alergia na białko jaja",
  "adult-patient": "Wiek pacjenta",
  "skin-break": "Czy skóra została przerwana?",
  "tetanus-symptoms": "Objawy alarmowe tężca",
  "wound-emergency": "Czerwone flagi urazu",
  "high-risk-wound": "Ryzyko rany",
  "wound-over-24h": "Ponad 24 godziny od urazu",
  "adult-obesity": "Otyłość u dorosłego",
  "primary-series-complete": "Pełny cykl podstawowy",
  "last-dose-over-10y": "Ostatnia dawka ponad 10 lat",
  "last-dose-5-10y": "Ostatnia dawka 5–10 lat",
  "last-dose-under-5y": "Ostatnia dawka poniżej 5 lat",
};

const pertussisQuestionCategories: Array<{ id: QuestionCategory; title: string; description: string; questionIds: string[] }> = [
  { id: "indication", title: "1. Ustal wskazanie do szczepienia", description: "Wiek, kontakt z niemowlętami i praca w ochronie zdrowia.", questionIds: ["adult-18-plus-pertussis", "contact-infant-pertussis", "healthcare-worker-pertussis"] },
  { id: "history", title: "2. Sprawdź historię szczepień", description: "Pełny cykl podstawowy i odstęp od ostatniej dawki przypominającej.", questionIds: ["primary-series-complete-pertussis", "last-dose-over-10y-pertussis"] },
  { id: "safety", title: "3. Oceń bezpieczeństwo podania", description: "Ciąża, reakcje neurologiczne, choroby układu nerwowego, alergie i ryzyko krwawienia.", questionIds: ["pregnancy-pertussis", "encephalopathy-after-pertussis", "gbs-after-tetanus-toxoid", "progressive-neuro-disease-pertussis", "product-confirmed-pertussis", "acute-severe-illness", "severe-allergy-to-product", "uncertain-allergy-history", "bleeding-risk"] },
];

const pertussisQuestionTileLabels: Record<string, string> = {
  "adult-18-plus-pertussis": "Wiek pacjenta",
  "contact-infant-pertussis": "Kontakt z niemowlęciem",
  "healthcare-worker-pertussis": "Praca w ochronie zdrowia",
  "primary-series-complete-pertussis": "Pełny cykl podstawowy",
  "last-dose-over-10y-pertussis": "Odstęp od ostatniej dawki",
  "pregnancy-pertussis": "Ciąża",
  "encephalopathy-after-pertussis": "Encefalopatia po szczepieniu",
  "gbs-after-tetanus-toxoid": "Zespół Guillaina-Barrégo",
  "progressive-neuro-disease-pertussis": "Choroba neurologiczna",
  "product-confirmed-pertussis": "Potwierdzenie preparatu",
  "acute-severe-illness": "Gorączka lub ostra choroba",
  "severe-allergy-to-product": "Ciężka reakcja alergiczna",
  "uncertain-allergy-history": "Niejasna historia alergii",
  "bleeding-risk": "Ryzyko krwawienia",
};

const kzmQuestionCategories: Array<{ id: QuestionCategory; title: string; description: string; questionIds: string[] }> = [
  { id: "indication", title: "1. Ustal wskazanie do szczepienia", description: "Ekspozycja na kleszcze, wiek i termin planowanej aktywności.", questionIds: ["tbe-exposure", "tbe-age", "tbe-near-exposure"] },
  { id: "history", title: "2. Sprawdź historię szczepień", description: "Preparat, wcześniejsze dawki i dokumentacja — schematy FSME-IMMUN i Encepur są różne.", questionIds: ["tbe-product", "tbe-fsme-product", "tbe-age-16", "tbe-dose-history", "tbe-dose-records"] },
  { id: "safety", title: "3. Oceń bezpieczeństwo podania", description: "Ostra choroba, alergia na białka jaja, choroby neurologiczne, odporność i ryzyko krwawienia.", questionIds: ["tbe-acute-illness", "tbe-severe-egg-allergy", "tbe-neurological-history", "tbe-immunosuppression", "tbe-pregnancy", "acute-severe-illness", "severe-allergy-to-product", "uncertain-allergy-history", "bleeding-risk"] },
];

const kzmQuestionTileLabels: Record<string, string> = {
  "tbe-exposure": "Kontakt z kleszczami",
  "tbe-age": "Wiek i wariant szczepionki",
  "tbe-near-exposure": "Planowana ekspozycja",
  "tbe-product": "Wybór preparatu",
  "tbe-fsme-product": "Czy to FSME-IMMUN?",
  "tbe-age-16": "Granica 16 lat",
  "tbe-dose-history": "Wcześniejsze dawki",
  "tbe-dose-records": "Dokumentacja szczepień",
  "tbe-acute-illness": "Ostra choroba",
  "tbe-severe-egg-allergy": "Ciężka alergia na jajo",
  "tbe-neurological-history": "Wywiad neurologiczny",
  "tbe-immunosuppression": "Odporność i leczenie",
  "tbe-pregnancy": "Ciąża lub karmienie",
};

const questionCategories: Array<{ id: QuestionCategory; title: string; description: string; questionIds: string[] }> = [
  {
    id: "indication",
    title: "1. Ustal, czy pacjent ma wskazanie",
    description: "Zacznij od wieku i chorób zwiększających ryzyko.",
    questionIds: ["adult-19-plus", "age-50-plus-pneumo", "risk-factor-pneumo", "high-risk-pneumo", "transplant-pneumo"],
  },
  {
    id: "history",
    title: "2. Sprawdź historię szczepień",
    description: "Ustal preparat, daty dawek i potwierdź informacje w dokumentacji.",
    questionIds: ["any-pneumo-vaccine", "prior-pcv13", "prior-pcv15", "prior-ppsv23", "prior-pcv20-21", "prior-pcv10-or-other", "interval-12m-pneumo", "interval-8w-pneumo", "pneumo-documentation"],
  },
  {
    id: "safety",
    title: "3. Oceń bezpieczeństwo podania",
    description: "Na końcu sprawdź stan pacjenta, alergie i ryzyko związane z podaniem.",
    questionIds: ["acute-severe-illness", "severe-allergy-to-product", "uncertain-allergy-history", "bleeding-risk"],
  },
];

const questionTileLabels: Record<string, string> = {
  "acute-severe-illness": "Gorączka lub ostra choroba",
  "severe-allergy-to-product": "Ciężka reakcja po szczepionce",
  "uncertain-allergy-history": "Niejasna historia alergii",
  "bleeding-risk": "Zaburzenia krzepnięcia i leki",
  "adult-19-plus": "Czy pacjent jest dorosły?",
  "age-50-plus-pneumo": "Wiek 50 lat lub więcej",
  "risk-factor-pneumo": "Choroby przewlekłe i czynniki ryzyka",
  "high-risk-pneumo": "Niedobór odporności, implant lub wyciek PMR",
  "transplant-pneumo": "Przeszczepienie komórek krwiotwórczych",
  "any-pneumo-vaccine": "Czy były wcześniejsze szczepienia?",
  "prior-pcv13": "PCV13 · Prevenar 13",
  "prior-pcv15": "PCV15 · Vaxneuvance",
  "prior-ppsv23": "PPSV23 · Pneumovax 23",
  "prior-pcv20-21": "PCV20 / PCV21",
  "prior-pcv10-or-other": "Inny lub nieznany preparat",
  "interval-12m-pneumo": "Czy minęło 12 miesięcy?",
  "interval-8w-pneumo": "Czy minęło 8 tygodni?",
  "pneumo-documentation": "Potwierdzenie w dokumentacji",
};

const outcomeLabels: Record<AlgorithmEvaluation["outcome"], string> = {
  do_not_vaccinate: "Nie podawać — przeciwwskazanie do wyjaśnienia",
  defer_and_reassess: "Odroczyć i ponownie ocenić",
  medical_review: "Wymagana konsultacja medyczna",
  verify_eligibility: "Wymagana dodatkowa weryfikacja",
  proceed_to_full_assessment: "Można przejść do pełnej oceny",
};

function PneumococcalConversation({ algorithm, patient, answers, onAnswer, evaluation, allAnswered, onContinue }: Props) {
  const [selectedQuestionId, setSelectedQuestionId] = useState<string | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<ScreeningAnswer | null>(null);
  const [askedQuestionIds, setAskedQuestionIds] = useState<string[]>([]);
  const [reviewMode, setReviewMode] = useState(false);
  const visibleQuestions = getVisibleAlgorithmQuestions(algorithm, answers);
  const unansweredQuestions = visibleQuestions.filter((question) => answers[question.id] === undefined);
  const isPneumococcal = algorithm.id === "pneumococci-adults";
  const isHpv = algorithm.id === "gardasil-9" || algorithm.id === "cervarix";
  const isKzm = algorithm.id === "tick-borne-encephalitis";
  const isPertussis = algorithm.id === "tdap-adacel-adults" || algorithm.id === "tdap-boostrix-adults";
  const isRsv = algorithm.id === "abrysvo" || algorithm.id === "arexvy";
  const isShingles = algorithm.id === "shingrix";
  const isMmr = algorithm.id === "priorix-mmr";
  const isTetanusPep = algorithm.id === "tetanus-post-exposure-adults";
  const categories = isPneumococcal
    ? questionCategories
    : isHpv
      ? hpvQuestionCategories
      : isKzm
        ? kzmQuestionCategories
        : isPertussis
          ? pertussisQuestionCategories
          : isRsv
            ? algorithm.id === "abrysvo" ? rsvAbrysvoCategories : rsvArexvyCategories
            : isShingles
              ? shinglesQuestionCategories
              : isMmr
                ? mmrQuestionCategories
                : isTetanusPep
                  ? tetanusPepQuestionCategories
                  : [{ id: "indication" as const, title: "Wywiad z pacjentem", description: "Wybierz temat, o który chcesz zapytać. Odpowiedzi pacjenta aktualizują ocenę algorytmu.", questionIds: visibleQuestions.map((question) => question.id) }];
  const selectedQuestion = visibleQuestions.find((question) => question.id === selectedQuestionId);
  const selectedAnswerOptions = selectedQuestion ? getInterviewAnswerOptions(selectedQuestion) : [];
  const selectedResponse = selectedQuestion
    ? patient.patientResponses?.[selectedQuestion.id] ?? {
      answer: "unknown" as const,
      response: "Nie potrafię teraz odpowiedzieć. Musimy to sprawdzić w dokumentacji.",
    }
    : null;
  const answeredCount = visibleQuestions.filter((question) => answers[question.id] !== undefined).length;
  const hasUnknown = visibleQuestions.some((question) => answers[question.id] === "unknown");
  const misinterpretedQuestions = visibleQuestions.filter((question) => answers[question.id] !== undefined && patient.patientResponses?.[question.id] && answers[question.id] !== patient.patientResponses[question.id].answer);

  function savePatientResponse() {
    if (!selectedQuestion || !selectedResponse || selectedAnswer === null) return;
    const answerToSave = selectedAnswer;
    const previousAnswer = answers[selectedQuestion.id];
    const answerChanged = previousAnswer !== answerToSave;
    const clearIds = answerChanged
      ? getDependentQuestionIds(algorithm, selectedQuestion.id)
      : [];
    onAnswer(selectedQuestion.id, answerToSave, clearIds);
    setAskedQuestionIds((current) => {
      const next = new Set(current);
      clearIds.forEach((id) => next.delete(id));
      next.add(selectedQuestion.id);
      return [...next];
    });
    setSelectedQuestionId(null);
    setSelectedAnswer(null);
  }

  return <section className="algorithm-module">
    <div className="game-section-head">
      <span className="game-eyebrow">ROZMOWA · {algorithm.vaccine}</span>
      <h2>Przeprowadź wywiad z pacjentem</h2>
      <p>To Ty prowadzisz rozmowę. Wybierz pytanie, wysłuchaj odpowiedzi i zdecyduj, o co warto dopytać.</p>
    </div>
    <div className="algorithm-product-note">
      <strong>{algorithm.product}</strong>
      <span>{algorithm.indicationSummary}</span>
      <small>Wersja edukacyjna · {algorithm.checkedAt} · wymaga sprawdzenia aktualnej polskiej ChPL.</small>
      {algorithm.learningPoints && <ul className="algorithm-learning-points">{algorithm.learningPoints.map((point) => <li key={point}>{point}</li>)}</ul>}
    </div>

    <div className="patient-dialogue">
      <span className="dialogue-avatar">🧑🏻</span>
      <div><small>{patient.name} · PACJENT</small><p>„{patient.publicIntroduction}”</p></div>
    </div>

    <div className="algorithm-progress">
      <span>INFORMACJE ZEBRANE W WYWIADZIE</span>
      <strong>{answeredCount}/{visibleQuestions.length}</strong>
      <div><i style={{ width: (answeredCount / Math.max(visibleQuestions.length, 1) * 100) + "%" }} /></div>
    </div>

    {askedQuestionIds.length > 0 && <details className="pneumo-dialogue-history">
      <summary>
        <span>Historia rozmowy</span>
        <b>{askedQuestionIds.length} {askedQuestionIds.length === 1 ? "odpowiedź" : askedQuestionIds.length < 5 ? "odpowiedzi" : "odpowiedzi"}</b>
        <i aria-hidden="true">⌄</i>
      </summary>
      <div className="pneumo-history-content" aria-live="polite">
        {askedQuestionIds.map((id) => {
          const question = algorithm.questions.find((item) => item.id === id);
          if (!question) return null;
          const response = patient.patientResponses?.[id]?.response ?? "Nie udało się ustalić tej informacji.";
          const recordedAnswer = answers[id];
          const answerLabel = getInterviewAnswerOptions(question).find((option) => option.value === recordedAnswer)?.label ?? "Brak zapisanej interpretacji";
          return <article className="pneumo-history-item" key={id}>
            <span>FARMACEUTA</span><p>{question.text}</p>
            <span>PACJENT</span><p>„{response}”</p>
            <small>Interpretacja farmaceuty: {answerLabel}</small>
          </article>;
        })}
      </div>
    </details>}

    {(!allAnswered || reviewMode) && <>
      {selectedQuestion && selectedResponse ? <article className="algorithm-current-question pneumo-selected-question">
        <span className="algorithm-question-purpose">FARMACEUTA PYTA</span>
        <h3>{selectedQuestion.text}</h3>
        <div className="patient-dialogue patient-reply">
          <span className="dialogue-avatar">🧑🏻</span>
          <div><small>{patient.name} · PACJENT</small><p>„{selectedResponse.response}”</p></div>
        </div>
        <div className="answer-relevance"><strong>Znaczenie kliniczne</strong>{selectedQuestion.purpose}</div>
        <div className="interview-answer-prompt">Co wynika z odpowiedzi pacjenta?</div>
        <div className="algorithm-answer-options contextual-answer-options" role="group" aria-label={"Interpretacja odpowiedzi pacjenta: " + selectedQuestion.text}>
          {selectedAnswerOptions.map((option) => <button type="button" key={option.value}
            className={selectedAnswer === option.value ? "selected" : ""}
            aria-pressed={selectedAnswer === option.value}
            onClick={() => setSelectedAnswer(option.value)}>
              <strong>{option.label}</strong><small>{option.hint}</small>
            </button>)}
        </div>
        <button type="button" className="game-primary" disabled={selectedAnswer === null} onClick={savePatientResponse}>Zapisz odpowiedź →</button>
      </article> : <div className="pneumo-question-picker">
        <div className="pneumo-picker-heading">
          <strong>O co chcesz zapytać?</strong>
          <span>{unansweredQuestions.length} pytań do uzupełnienia</span>
        </div>
        <div className="pneumo-question-categories">
          {categories.map((category) => {
            const categoryQuestions = category.questionIds
              .map((id) => visibleQuestions.find((question) => question.id === id))
              .filter((question): question is typeof visibleQuestions[number] => Boolean(question));
            if (categoryQuestions.length === 0) return null;
            const categoryAnswered = categoryQuestions.filter((question) => answers[question.id] !== undefined).length;
            return <section className="pneumo-question-category" key={category.id}>
              <div className="pneumo-category-heading">
                <div><h3>{category.title}</h3><p>{category.description}</p></div>
                <span>{categoryAnswered}/{categoryQuestions.length}</span>
              </div>
              <div className="pneumo-question-grid">
                {categoryQuestions.map((question) => {
                  const answer = answers[question.id];
                  const isAnswered = answer !== undefined;
                  const needsClarification = answer === "unknown";
                  return <button type="button"
                    className={"pneumo-question-choice" + (isAnswered ? " is-answered" : "") + (needsClarification ? " needs-clarification" : "")}
                    key={question.id}
                    onClick={() => {
                      setSelectedQuestionId(question.id);
                      setSelectedAnswer(answers[question.id] ?? null);
                    }}
                    aria-label={(needsClarification ? "Wymaga wyjaśnienia: " : isAnswered ? "Odpowiedź zapisana: " : "Zapytaj pacjenta: ") + question.text}>
                    <strong>{(isKzm ? kzmQuestionTileLabels[question.id] : isPertussis ? pertussisQuestionTileLabels[question.id] : isRsv ? rsvQuestionTileLabels[question.id] : isShingles || isMmr || isTetanusPep ? additionalQuestionTileLabels[question.id] : undefined) ?? questionTileLabels[question.id] ?? question.text}</strong>
                    {isAnswered
                      ? <small className="pneumo-question-status">{needsClarification ? "⚠ Do wyjaśnienia · zmień" : "✓ Odpowiedź zapisana · zmień"}</small>
                      : <b>Zapytaj <i aria-hidden="true">→</i></b>}
                  </button>;
                })}
              </div>
            </section>;
          })}
        </div>
      </div>}
      {selectedQuestion && <button type="button" className="algorithm-back" onClick={() => { setSelectedQuestionId(null); setSelectedAnswer(null); }}>← Wybierz inne pytanie</button>}
      {allAnswered && reviewMode && !selectedQuestion && <button type="button" className="game-primary" onClick={() => setReviewMode(false)}>Zakończ przegląd i wróć do wyniku →</button>}
    </>}

    {allAnswered && !reviewMode && <div className={hasUnknown || evaluation.outcome !== "proceed_to_full_assessment" ? "algorithm-result caution" : "algorithm-result"}>
      <strong>{outcomeLabels[evaluation.outcome]}</strong>
      <p>{evaluation.explanation}</p>
      {evaluation.matchedRuleIds.length > 0 && <small>Powód: {evaluation.matchedRuleIds.join(", ")}</small>}
      {hasUnknown && <small>Co najmniej jedna informacja pozostaje nieustalona. Nie traktuj jej jako potwierdzenia braku danego czynnika.</small>}
      {misinterpretedQuestions.length > 0 && <small className="algorithm-warning">{misinterpretedQuestions.length} odpowiedzi nie odpowiadają przygotowanym informacjom pacjenta. Wróć do rozmowy, aby poprawić interpretację.</small>}
      <div className="algorithm-footnote">
        <strong>Przed decyzją sprawdź:</strong>
        <ul>{algorithm.alwaysVerify.map((item) => <li key={item}>{item}</li>)}</ul>
        <div className="algorithm-source-links">{algorithm.sources.map((source) => <a key={source.url} href={source.url} target="_blank" rel="noreferrer">{source.label} ↗</a>)}</div>
      </div>
      <div className="algorithm-result-actions">
        <span>Wywiad zakończony: {answeredCount} informacji</span>
        <button type="button" className="algorithm-back" onClick={() => setReviewMode(true)}>← Wróć do rozmowy i sprawdź odpowiedzi</button>\n        <button className="game-primary" onClick={onContinue}>Przejdź do decyzji →</button>
      </div>
    </div>}
  </section>;
}

export default function QualificationInterview({ algorithm, patient, answers, onAnswer, evaluation, allAnswered, onContinue }: Props) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [reviewMode, setReviewMode] = useState(false);
  if (patient.qualificationAlgorithmId) {
    return <PneumococcalConversation
      algorithm={algorithm}
      patient={patient}
      answers={answers}
      onAnswer={onAnswer}
      evaluation={evaluation}
      allAnswered={allAnswered}
      onContinue={onContinue}
    />;
  }

  const visibleQuestions = getVisibleAlgorithmQuestions(algorithm, answers);
  const currentQuestion = visibleQuestions[Math.min(currentIndex, Math.max(visibleQuestions.length - 1, 0))];
  const answeredCount = visibleQuestions.filter((question) => answers[question.id] !== undefined).length;
  const hasUnknown = visibleQuestions.some((question) => answers[question.id] === "unknown");

  function chooseAnswer(answer: ScreeningAnswer) {
    if (!currentQuestion) return;
    const answerChanged = answers[currentQuestion.id] !== answer;
    const clearIds = answerChanged ? getDependentQuestionIds(algorithm, currentQuestion.id) : [];
    const nextAnswers = { ...answers };
    clearIds.forEach((id) => delete nextAnswers[id]);
    nextAnswers[currentQuestion.id] = answer;
    const nextVisibleQuestions = getVisibleAlgorithmQuestions(algorithm, nextAnswers);
    const currentPosition = nextVisibleQuestions.findIndex((question) => question.id === currentQuestion.id);
    const nextUnansweredPosition = nextVisibleQuestions.findIndex(
      (question, index) => index > currentPosition && nextAnswers[question.id] === undefined,
    );
    const firstUnansweredPosition = nextVisibleQuestions.findIndex((question) => nextAnswers[question.id] === undefined);
    onAnswer(currentQuestion.id, answer, clearIds);
    setCurrentIndex(nextUnansweredPosition >= 0 ? nextUnansweredPosition : firstUnansweredPosition >= 0 ? firstUnansweredPosition : Math.max(currentPosition, 0));
    setReviewMode(false);
  }

  return <section className="algorithm-module">
    <div className="game-section-head">
      <span className="game-eyebrow">WYWIAD · {algorithm.product.toUpperCase()}</span>
      <h2>Krótki wywiad kwalifikacyjny</h2>
      <p>Jedno pytanie na ekranie. Wybierz odpowiedź pacjenta, a przejdziemy dalej.</p>
    </div>
    <div className="algorithm-product-note">
      <strong>{algorithm.product}</strong>
      <span>{algorithm.indicationSummary}</span>
      <small>Wersja edukacyjna · {algorithm.checkedAt} · wymaga sprawdzenia aktualnej polskiej ChPL.</small>
      {algorithm.learningPoints && <ul className="algorithm-learning-points">{algorithm.learningPoints.map((point) => <li key={point}>{point}</li>)}</ul>}
    </div>
    {(!allAnswered || reviewMode) && currentQuestion && <>
      <div className="algorithm-progress">
        <span>PYTANIE {Math.min(currentIndex + 1, visibleQuestions.length)} Z {visibleQuestions.length}</span>
        <strong>{answeredCount}/{visibleQuestions.length}</strong>
        <div><i style={{ width: (answeredCount / Math.max(visibleQuestions.length, 1) * 100) + "%" }} /></div>
      </div>
      <article className="algorithm-current-question">
        <span className="algorithm-question-purpose">DLACZEGO O TO PYTAMY?</span>
        <h3>{currentQuestion.text}</h3>
        <p>{currentQuestion.purpose}</p>
        <div className="interview-answer-prompt">Który opis najlepiej pasuje do odpowiedzi pacjenta?</div>
        <div className="algorithm-answer-options contextual-answer-options" role="group" aria-label={"Interpretacja odpowiedzi: " + currentQuestion.text}>
          {getInterviewAnswerOptions(currentQuestion).map((option) => <button type="button" key={option.value}
            className={answers[currentQuestion.id] === option.value ? "selected" : ""}
            aria-pressed={answers[currentQuestion.id] === option.value}
            onClick={() => chooseAnswer(option.value)}>
              <strong>{option.label}</strong><small>{option.hint}</small>
            </button>)}
        </div>
      </article>
      <div className="algorithm-navigation">
        <button type="button" className="algorithm-back" disabled={currentIndex === 0} onClick={() => setCurrentIndex((index) => Math.max(0, index - 1))}>← Wstecz</button>
        <span>Wybierz opis, który najlepiej oddaje odpowiedź pacjenta.</span>
      </div>
    </>}
    {allAnswered && !reviewMode && <div className={hasUnknown || evaluation.outcome !== "proceed_to_full_assessment" ? "algorithm-result caution" : "algorithm-result"}>
      <strong>{outcomeLabels[evaluation.outcome]}</strong>
      <p>{evaluation.explanation}</p>
      {evaluation.matchedRuleIds.length > 0 && <small>Powód: {evaluation.matchedRuleIds.join(", ")}</small>}
      {hasUnknown && <small>Co najmniej jedna informacja pozostaje nieustalona i wymaga wyjaśnienia.</small>}
      <div className="algorithm-footnote">
        <strong>Przed decyzją sprawdź:</strong>
        <ul>{algorithm.alwaysVerify.map((item) => <li key={item}>{item}</li>)}</ul>
        <div className="algorithm-source-links">{algorithm.sources.map((source) => <a key={source.url} href={source.url} target="_blank" rel="noreferrer">{source.label} ↗</a>)}</div>
      </div>
      <div className="algorithm-result-actions">
        <button type="button" className="algorithm-back" onClick={() => { setCurrentIndex(0); setReviewMode(true); }}>← Wróć do pytań</button>
        <button className="game-primary" onClick={onContinue}>Przejdź do decyzji →</button>
      </div>
    </div>}
  </section>;
}
