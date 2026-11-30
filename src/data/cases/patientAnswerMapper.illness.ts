import type { PatientFacts } from "./patientFacts";
import type { ScreeningAnswer } from "../qualification/types";
import { normalized, setAnswer } from "./patientAnswerMapper.shared";
export function mapCurrentIllnessAnswers(facts: PatientFacts, algorithmId: string): Record<string, ScreeningAnswer> {
  const answers: Record<string, ScreeningAnswer> = {};
  const illness = facts.currentIllness;
  if (!illness || illness.status === "unknown") return answers;
  const description = normalized(illness.value);
  if (!description.trim()) return answers;
  // Nie interpretuj negacji jako obecności objawu (np. „bez gorączki”).
  const positiveDescription = description
    .replace(/\b(?:bez|brak)\s+(?:wysokiej\s+)?temperatury\b/g, "")
    .replace(/\b(?:bez|brak)\s+(?:wysokiej\s+)?goraczki\b/g, "")
    .replace(/\b(?:nie\s+mam|nie\s+ma|nie\s+wystepuje|nie\s+zglaszam|pacjent\s+nie\s+zglasza)\s+(?:wysokiej\s+)?goraczki\b/g, "")
    .replace(/\bgoraczki\s+nie\s+(?:mam|ma|wystepuje)\b/g, "")
    .replace(/\bnie\s+goraczkuje\b/g, "")
    .replace(/\bbez\s+dreszczy\b/g, "")
    .replace(/\bnie\s+mam\s+dreszczy\b/g, "");
  // Dla obu pytań wymagamy sygnałów, które rzeczywiście wskazują na umiarkowaną
  // lub ostrą chorobę; sam lekki objaw nie wystarcza.
  const severeSignals = ["goracz", "wysoka temperatura", "dreszcze", "pogorszenie stanu", "ciezki", "ciezka"];
  const moderateOrAcuteSignals = [
    ...severeSignals, "ostra infekcja", "umiarkowana choroba", "grypa",
    "zapalenie pluc", "ostre zapalenie", "infekcja wymagajaca leczenia",
  ];
  if (severeSignals.some((signal) => positiveDescription.includes(normalized(signal)))) {
    setAnswer(answers, algorithmId, "acute-severe-illness", "yes");
  }
  // Samo wpisanie dowolnej dolegliwości (np. kataru) nie oznacza
  // umiarkowanej/ostrej choroby wymagającej odroczenia szczepienia KZM.
  if (moderateOrAcuteSignals.some((signal) => positiveDescription.includes(normalized(signal)))) {
    setAnswer(answers, algorithmId, "tbe-acute-illness", "yes");
  }
  return answers;
}
