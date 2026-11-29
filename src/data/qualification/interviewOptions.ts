import type { AlgorithmQuestion, ScreeningAnswer } from "./types";

export type InterviewAnswerOption = {
  value: ScreeningAnswer;
  label: string;
  hint: string;
};

const option = (
  value: ScreeningAnswer,
  label: string,
  hint: string,
): InterviewAnswerOption => ({ value, label, hint });

/**
 * Tłumaczy techniczne wartości silnika na odpowiedzi, które farmaceuta może
 * naturalnie wybrać po wysłuchaniu pacjenta. Wartości yes/no/unknown pozostają
 * wewnętrznym kontraktem algorytmu.
 */
export function getInterviewAnswerOptions(question: Pick<AlgorithmQuestion, "id" | "text">): InterviewAnswerOption[] {
  const id = question.id.toLocaleLowerCase("pl");
  const text = question.text.toLocaleLowerCase("pl");
  const key = id + " " + text;

  if (/pregnancy-plans|plan.*ciąż|planuj.*ciąż/.test(key)) {
    return [
      option("yes", "Tak, planuję ciążę", "Uwzględnij planowany termin."),
      option("no", "Nie planuję ciąży", "Nie dotyczy mnie to obecnie."),
      option("unknown", "Nie mam jeszcze decyzji", "Wymaga doprecyzowania."),
    ];
  }

  if (/pregnan|ciąży|ciezar|ciężarn|karmieni/.test(key)) {
    return [
      option("yes", "Tak, jestem w ciąży", "Ta informacja dotyczy mnie."),
      option("no", "Nie, nie jestem w ciąży", "Ciąża mnie obecnie nie dotyczy."),
      option("unknown", "Nie mogę tego potwierdzić", "Status wymaga wyjaśnienia."),
    ];
  }

  if (/last-dose-over-10y/.test(id)) {
    return [
      option("yes", "Tak, ostatnia dawka była ponad 10 lat temu", "Od poprzedniej dawki minęło więcej niż 10 lat."),
      option("no", "Nie, minęło 10 lat lub mniej", "Odstęp jest krótszy niż 10 lat."),
      option("unknown", "Nie pamiętam daty dawki", "Trzeba sprawdzić dokumentację."),
    ];
  }

  if (/last-dose-5-10y/.test(id)) {
    return [
      option("yes", "Tak, ostatnia dawka była 5–10 lat temu", "Odstęp mieści się w przedziale 5–10 lat."),
      option("no", "Nie, odstęp był inny", "Ostatnia dawka była wcześniej lub później."),
      option("unknown", "Nie pamiętam daty dawki", "Trzeba sprawdzić dokumentację."),
    ];
  }

  if (/last-dose-under-5y/.test(id)) {
    return [
      option("yes", "Tak, ostatnia dawka była mniej niż 5 lat temu", "Od poprzedniej dawki minęło mniej niż 5 lat."),
      option("no", "Nie, minęło co najmniej 5 lat", "Odstęp jest dłuższy."),
      option("unknown", "Nie pamiętam daty dawki", "Trzeba sprawdzić dokumentację."),
    ];
  }

  if (/interval-12m/.test(id)) {
    return [
      option("yes", "Tak, minęło co najmniej 12 miesięcy", "Wymagany odstęp został osiągnięty."),
      option("no", "Nie, nie minęło jeszcze 12 miesięcy", "Odstęp jest zbyt krótki."),
      option("unknown", "Nie znam dokładnej daty", "Trzeba sprawdzić dokumentację."),
    ];
  }

  if (/interval-8w/.test(id)) {
    return [
      option("yes", "Tak, minęło co najmniej 8 tygodni", "Wymagany odstęp został osiągnięty."),
      option("no", "Nie, nie minęło jeszcze 8 tygodni", "Odstęp jest zbyt krótki."),
      option("unknown", "Nie znam dokładnej daty", "Trzeba sprawdzić dokumentację."),
    ];
  }

  if (/last-dose-over|last-dose-5-10|last-dose-under|interval-|minęło.*lat|odstęp.*minął|ponad.*lat/.test(key)) {
    return [
      option("yes", "Tak, wymagany okres już minął", "Odstęp od poprzedniej dawki spełnia ten warunek."),
      option("no", "Nie, okres jeszcze nie minął", "Odstęp może być zbyt krótki."),
      option("unknown", "Nie pamiętam daty dawki", "Trzeba sprawdzić dokumentację."),
    ];
  }

  if (/primary-series-complete|pełn.*cykl|cykl.*podstawow/.test(key)) {
    return [
      option("yes", "Tak, cykl jest pełny", "Mam potwierdzone wszystkie wymagane dawki."),
      option("no", "Nie, cykl jest niepełny", "Brakuje co najmniej jednej dawki."),
      option("unknown", "Nie znam swojej historii", "Nie mogę potwierdzić pełnego cyklu."),
    ];
  }

  if (/documentation|records|dokumentac|książeczk|książk/.test(key)) {
    return [
      option("yes", "Tak, mam dokumentację", "Mogę potwierdzić informacje na podstawie wpisów."),
      option("no", "Nie mam dokumentacji", "Nie mam teraz dokumentu potwierdzającego szczepienia."),
      option("unknown", "Nie pamiętam / muszę sprawdzić", "Informacja nie jest obecnie potwierdzona."),
    ];
  }

  if (/recent-live-vaccine|recent-other-vaccine|other-vaccine|inna.*szczepion/.test(key)) {
    return [
      option("yes", "Tak, otrzymałem/am inną szczepionkę", "Ustal jej nazwę i datę podania."),
      option("no", "Nie, nie otrzymywałem/am innych szczepionek", "Nie było ostatnio innych szczepień."),
      option("unknown", "Nie pamiętam, jaki to był preparat", "Trzeba sprawdzić dokumentację."),
    ];
  }

  if (/previous-dose|previous-vaccine|dose-history|previous-doses|wcześniej.*szczep|wcześniejsz.*dawk|histori.*szczep|otrzyma.*szczep/.test(key)) {
    return [
      option("yes", "Tak, byłem/am już szczepiony/a", "Otrzymałem/am wcześniej co najmniej jedną dawkę."),
      option("no", "Nie, to moje pierwsze szczepienie", "Nie otrzymałem/am wcześniej tej szczepionki."),
      option("unknown", "Nie pamiętam / nie mam pewności", "Trzeba ustalić historię i sprawdzić dokumentację."),
    ];
  }

  if (/blood-products|immunoglobulin|transfuz|preparat.*krwi|krew/.test(key)) {
    return [
      option("yes", "Tak, otrzymałem/am preparat krwi lub immunoglobulinę", "Ustal rodzaj preparatu i datę podania."),
      option("no", "Nie, nie otrzymywałem/am takich preparatów", "Pacjent zaprzecza takiemu leczeniu."),
      option("unknown", "Nie pamiętam", "Wymaga sprawdzenia dokumentacji."),
    ];
  }

  if (/product|preparat|vaccine-type|nazwa.*szczepion/.test(key)) {
    return [
      option("yes", "Tak, to ten preparat", "Nazwa produktu została potwierdzona."),
      option("no", "Nie, to inny preparat", "Wcześniej użyto innego produktu."),
      option("unknown", "Nie pamiętam nazwy preparatu", "Nie można potwierdzić produktu."),
    ];
  }

  if (/allerg|alerg|nadwrażliw|anafilaks|neomycin|egg/.test(key)) {
    return [
      option("yes", "Tak, wystąpiła reakcja alergiczna", "Opisz objawy, czas wystąpienia i zastosowane leczenie."),
      option("no", "Nie, nie wystąpiła taka reakcja", "Pacjent zaprzecza takiej reakcji."),
      option("unknown", "Nie pamiętam szczegółów", "Rodzaj reakcji i jej ciężkość wymagają wyjaśnienia."),
    ];
  }

  if (/tetanus-symptoms/.test(id)) {
    return [
      option("yes", "Tak, mam takie objawy", "Szczękościsk, trudności w połykaniu lub skurcze mięśni."),
      option("no", "Nie, nie mam takich objawów", "Pacjent zaprzecza objawom tężca."),
      option("unknown", "Nie potrafię ocenić", "Objawy wymagają pilnej oceny medycznej."),
    ];
  }

  if (/acute|illness|fever|gorącz|chorob|objaw|zakażen/.test(key)) {
    return [
      option("yes", "Tak, mam teraz objawy / gorączkę", "Ustal nasilenie i czas trwania objawów."),
      option("no", "Nie, obecnie czuję się dobrze", "Pacjent nie zgłasza tych objawów."),
      option("unknown", "Trudno mi to ocenić", "Stan wymaga dodatkowego ustalenia."),
    ];
  }

  if (/skin-break/.test(id)) {
    return [
      option("yes", "Tak, doszło do zranienia", "Skóra została przerwana."),
      option("no", "Nie, skóra nie została przerwana", "Nie doszło do rany."),
      option("unknown", "Nie mam pewności", "Trzeba obejrzeć miejsce urazu."),
    ];
  }

  if (/high-risk-wound/.test(id)) {
    return [
      option("yes", "Tak, rana ma cechy wysokiego ryzyka", "Np. jest głęboka, zabrudzona lub zawiera ciało obce."),
      option("no", "Nie, rana nie ma tych cech", "Nie stwierdzono cech rany wysokiego ryzyka."),
      option("unknown", "Nie potrafię tego ocenić", "Rodzaj rany wymaga oceny medycznej."),
    ];
  }

  if (/wound-emergency/.test(id)) {
    return [
      option("yes", "Tak, występują objawy alarmowe", "Uraz wymaga pilnej oceny."),
      option("no", "Nie, nie ma objawów alarmowych", "Pacjent ich nie zgłasza."),
      option("unknown", "Nie można tego ustalić", "Wymaga bezpośredniej oceny."),
    ];
  }

  if (/wound-over-24h/.test(id)) {
    return [
      option("yes", "Tak, minęło ponad 24 godziny", "Od urazu upłynęła ponad doba."),
      option("no", "Nie, minęło mniej niż 24 godziny", "Uraz jest świeższy."),
      option("unknown", "Nie pamiętam, kiedy doszło do urazu", "Trzeba ustalić czas zranienia."),
    ];
  }

  if (/age-|adult-patient|adult-18|age\d|wiek|lat.*ukoń|pełnoletn/.test(key)) {
    return [
      option("yes", "Tak, spełniam kryterium wieku", "Wiek mieści się w wymaganym zakresie."),
      option("no", "Nie, nie spełniam kryterium wieku", "Wiek jest poza wymaganym zakresem."),
      option("unknown", "Nie można potwierdzić wieku", "Trzeba ustalić datę urodzenia."),
    ];
  }

  if (/encephalopathy|guillain|gbs-|neurolog|myocarditis|osierdzi|omdlen|syncope/.test(key)) {
    return [
      option("yes", "Tak, wystąpiło takie rozpoznanie lub zdarzenie", "Ustal dokładne rozpoznanie, czas i związek ze szczepieniem."),
      option("no", "Nie, nic takiego nie wystąpiło", "Pacjent zaprzecza takiemu zdarzeniu."),
      option("unknown", "Nie pamiętam / nie znam rozpoznania", "Wymaga weryfikacji dokumentacji."),
    ];
  }

  if (/bleeding|coagulation|krwaw|krzepliw|małopłytk|antykoagul/.test(key)) {
    return [
      option("yes", "Tak, mam zaburzenia krzepnięcia lub stosuję takie leki", "Ustal rozpoznanie i konkretny lek."),
      option("no", "Nie, nie dotyczy mnie to", "Pacjent zaprzecza zaburzeniom i takiemu leczeniu."),
      option("unknown", "Nie mam pewności", "Trzeba sprawdzić choroby i przyjmowane leki."),
    ];
  }

  if (/immun|odporność|niedobór odpor|transplant|przeszczep/.test(key)) {
    return [
      option("yes", "Tak, mam obniżoną odporność / takie leczenie", "Ustal rozpoznanie i stosowane leki."),
      option("no", "Nie, nie dotyczy mnie to", "Pacjent zaprzecza niedoborowi odporności i immunosupresji."),
      option("unknown", "Nie wiem, czy to mnie dotyczy", "Wymaga sprawdzenia dokumentacji i leków."),
    ];
  }

  if (/risk|factor|chorob|disease|comorbid|cukrzyc|astm|niewydol|kontakt.*niemowl|healthcare|pracownik|exposure|ekspozy|kleszcz|kontakt/.test(key)) {
    return [
      option("yes", "Tak, dotyczy mnie ta sytuacja", "Pacjent potwierdza wskazany czynnik lub narażenie."),
      option("no", "Nie, nie dotyczy mnie to", "Pacjent zaprzecza wskazanemu czynnikowi."),
      option("unknown", "Nie mam pewności", "Trzeba dopytać lub sprawdzić dokumentację."),
    ];
  }

  return [
    option("yes", "Tak, ta informacja mnie dotyczy", "Potwierdzam opisaną sytuację."),
    option("no", "Nie, ta informacja mnie nie dotyczy", "Zaprzeczam opisanej sytuacji."),
    option("unknown", "Nie mam pewności — trzeba to sprawdzić", "Nie zgadujemy; informacja pozostaje nieustalona."),
  ];
}
