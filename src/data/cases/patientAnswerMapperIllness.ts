import type { PatientFacts } from "./patientFacts";
import type { ScreeningAnswer } from "../qualification/types";
import { normalized, questionRequiresDocumentation, setAnswer } from "./patientAnswerMapperShared";

export function mapCurrentIllnessAnswers(facts: PatientFacts, algorithmId: string): Record<string, ScreeningAnswer> {
  const answers: Record<string, ScreeningAnswer> = {};
  const illness = facts.currentIllness;
  if (!illness || illness.status === "unknown") return answers;

  const description = normalized(illness.value);
  if (!description.trim()) return answers;

  // Oceniaj osobno fragmenty wypowiedzi. Dzięki temu „bez gorączki, ale
  // mam dreszcze” zachowuje dodatni objaw, a „nie mam gorączki ani dreszczy”
  // nie zostanie uznane za ostrą chorobę.
  const clauses = description.split(/[,;.!?]|\bale\b|\bjednak\b/);
  const isNegatedClause = (clause: string) =>
    /(?:\bbez\b|\bbrak\b|\bnie\s+(?:mam|ma|wystepuje|wystepuja|odczuwam|zglasza|goraczkuje)\b)/.test(clause);
  const containsPositiveSignal = (signals: string[]) =>
    clauses.some((clause) =>
      !isNegatedClause(clause) && signals.some((signal) => clause.includes(normalized(signal))),
    );
  const canUseFact = (questionId: string) =>
    illness.status === "documented" || !questionRequiresDocumentation(algorithmId, questionId);

  // Unikamy ogólnych słów „ciężki/ciężka”, które mogą wystąpić w negacji
  // lub opisie niezwiązanym z nasileniem aktualnej choroby.
  const severeSignals = [
    "goracz", "wysoka temperatura", "dreszcze", "pogorszenie stanu",
    "stan ciezki", "ciezka choroba", "ciezki przebieg",
  ];
  const moderateOrAcuteSignals = [
    ...severeSignals, "ostra infekcja", "umiarkowana choroba", "grypa",
    "zapalenie pluc", "ostre zapalenie", "infekcja wymagajaca leczenia",
  ];

  if (canUseFact("acute-severe-illness") && containsPositiveSignal(severeSignals)) {
    setAnswer(answers, algorithmId, "acute-severe-illness", "yes");
  }
  // Lekki, izolowany objaw (np. katar) nie oznacza automatycznie
  // umiarkowanej/ostrej choroby wymagającej odroczenia szczepienia KZM.
  if (canUseFact("tbe-acute-illness") && containsPositiveSignal(moderateOrAcuteSignals)) {
    setAnswer(answers, algorithmId, "tbe-acute-illness", "yes");
  }

  return answers;
}
