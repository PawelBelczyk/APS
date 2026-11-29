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

  if (/pregnancy-flu/.test(id)) {
    return [
      option("yes", "Tak, jestem w ciąży lub w okresie połogu", "Ustal etap ciąży lub połogu i dobierz właściwą ścieżkę."),
      option("no", "Nie, nie jestem w ciąży ani w połogu", "Ta sytuacja mnie obecnie nie dotyczy."),
      option("unknown", "Nie mogę tego potwierdzić", "Wymaga doprecyzowania."),
    ];
  }

  if (/tbe-pregnancy/.test(id)) {
    return [
      option("yes", "Tak, jestem w ciąży lub karmię piersią", "Ustal, która sytuacja dotyczy pacjentki i oceń ją według ChPL."),
      option("no", "Nie, nie jestem w ciąży ani nie karmię piersią", "Żadna z tych sytuacji mnie nie dotyczy."),
      option("unknown", "Nie mogę tego potwierdzić", "Wymaga doprecyzowania."),
    ];
  }

  if (/pregnancy-plans|plan.*ciąż|planuj.*ciąż/.test(key)) {
    return [
      option("yes", "Tak, planuję ciążę", "Uwzględnij planowany termin."),
      option("no", "Nie planuję ciąży", "Nie dotyczy mnie to obecnie."),
      option("unknown", "Nie mam jeszcze decyzji", "Wymaga doprecyzowania."),
    ];
  }

  if (/gestational-week/.test(id)) {
    return [
      option("yes", "Tak, jestem między 24. a 36. tygodniem ciąży", "Potwierdzono tydzień mieszczący się w rejestracyjnym oknie podania."),
      option("no", "Nie, jestem poza 24.–36. tygodniem ciąży", "To poza rejestracyjnym oknem podania Abrysvo."),
      option("unknown", "Nie potrafię potwierdzić tygodnia ciąży", "Ustal dokładny tydzień przed podjęciem decyzji."),
    ];
  }

  if (/hpv-existing-infection/.test(id)) {
    return [
      option("yes", "Tak, mam rozpoznane zakażenie HPV", "Ustal rozpoznanie i pamiętaj, że szczepienie nie leczy istniejącego zakażenia."),
      option("no", "Nie mam rozpoznanego zakażenia HPV", "Brak rozpoznanego zakażenia nie wyklucza potrzeby szczepienia."),
      option("unknown", "Nie znam wyniku / nie mam pewności", "Wymaga wyjaśnienia, jeśli ma znaczenie dla rozmowy."),
    ];
  }

  if (/recent-infection|covid-recent-infection|flu-recent-infection/.test(id)) {
    return [
      option("yes", "Tak, chorowałem/am niedawno", "Ustal datę rozpoznania, wyzdrowienia i aktualne zalecenia dotyczące odstępu."),
      option("no", "Nie, nie chorowałem/am niedawno", "Pacjent zaprzecza niedawnemu zakażeniu."),
      option("unknown", "Nie pamiętam daty lub rozpoznania", "Trzeba ustalić szczegóły."),
    ];
  }

  if (/active-zoster/.test(id)) {
    return [
      option("yes", "Tak, mam obecnie objawy półpaśca", "Aktywny epizod wymaga odrębnej oceny."),
      option("no", "Nie, nie mam obecnie półpaśca", "Ostry epizod nie występuje."),
      option("unknown", "Nie wiem, czy to półpasiec", "Wymaga oceny medycznej."),
    ];
  }

  if (/past-zoster/.test(id)) {
    return [
      option("yes", "Tak, przebyłem/am półpasiec", "Ustal, kiedy zakończył się ostry epizod."),
      option("no", "Nie, nigdy nie chorowałem/am na półpasiec", "Pacjent zaprzecza przebyciu choroby."),
      option("unknown", "Nie pamiętam / nie mam pewności", "Historia choroby wymaga doprecyzowania."),
    ];
  }

  if (/hpv-funding|funding/.test(id)) {
    return [
      option("yes", "Tak, chcę sprawdzić możliwość finansowania", "Zweryfikuj aktualny program, refundację i kryteria."),
      option("no", "Nie, nie potrzebuję finansowania", "Pacjent akceptuje odpłatność, jeśli szczepienie będzie wskazane."),
      option("unknown", "Nie wiem, jakie są możliwości finansowania", "Wyjaśnij aktualne zasady i dostępność."),
    ];
  }

  if (/covid-long-term-care/.test(id)) {
    return [
      option("yes", "Tak, mieszkam w takiej placówce lub jestem jej opiekunem", "Ta sytuacja może mieć znaczenie dla wskazania."),
      option("no", "Nie, nie dotyczy mnie opieka długoterminowa", "Pacjent nie należy do tej grupy."),
      option("unknown", "Nie mam pewności, czy spełniam kryterium", "Wymaga doprecyzowania."),
    ];
  }

  if (/contact-infant/.test(id)) {
    return [
      option("yes", "Tak, mam bliski kontakt z niemowlęciem", "Ustal wiek dziecka i charakter kontaktu."),
      option("no", "Nie, nie mam takiego kontaktu", "Pacjent nie zgłasza bliskiego kontaktu z niemowlęciem."),
      option("unknown", "Nie potrafię tego określić", "Wymaga doprecyzowania."),
    ];
  }

  if (/healthcare-worker/.test(id)) {
    return [
      option("yes", "Tak, pracuję w ochronie zdrowia", "Ustal charakter pracy i kontakt z pacjentami."),
      option("no", "Nie, nie pracuję w ochronie zdrowia", "Pacjent nie należy do tej grupy zawodowej."),
      option("unknown", "Nie mam pewności, czy kryterium mnie dotyczy", "Wymaga doprecyzowania."),
    ];
  }

  if (/near-exposure|tbe-near-exposure/.test(id)) {
    return [
      option("yes", "Tak, planuję ekspozycję w najbliższym czasie", "Ustal datę i charakter planowanej aktywności."),
      option("no", "Nie, nie planuję takiej ekspozycji", "Brak bliskiej planowanej ekspozycji."),
      option("unknown", "Nie mam jeszcze ustalonych planów", "Wymaga doprecyzowania."),
    ];
  }

  if (/product-confirmed/.test(id)) {
    return [
      option("yes", "Tak, preparat i jego dokumentacja są potwierdzone", "Sprawdź nazwę, serię, termin ważności i warunki przechowywania."),
      option("no", "Nie, preparat lub dokumentacja nie są potwierdzone", "Nie przechodź do podania bez weryfikacji."),
      option("unknown", "Nie mam jeszcze tych informacji", "Trzeba sprawdzić opakowanie i dokumentację."),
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

  if (/current-season-dose|already-vaccinated-this-season|flu-current-season-dose/.test(id)) {
    return [
      option("yes", "Tak, otrzymałem/am już dawkę w tym sezonie", "Ustal datę, preparat i liczbę dawek."),
      option("no", "Nie, nie otrzymałem/am jeszcze dawki w tym sezonie", "Potwierdź to w dokumentacji."),
      option("unknown", "Nie pamiętam / nie mam dokumentacji", "Trzeba zweryfikować historię szczepień."),
    ];
  }

  if (/shingrix-dose-history/.test(id)) {
    return [
      option("yes", "Tak, otrzymałem/am już co najmniej jedną dawkę Shingrix", "Ustal, czy podano jedną czy dwie dawki i sprawdź ich daty."),
      option("no", "Nie, nie otrzymałem/am jeszcze żadnej dawki Shingrix", "Można przejść do oceny rozpoczęcia pełnego schematu."),
      option("unknown", "Nie pamiętam, ile dawek i kiedy otrzymałem/am", "Sprawdź dokumentację przed planowaniem kolejnej dawki."),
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

  if (/tbe-product/.test(id)) {
    return [
      option("yes", "Tak, znam nazwę preparatu", "W następnym pytaniu wskaż, czy to FSME-IMMUN, czy Encepur."),
      option("no", "Nie wiem, który preparat podano", "Nie wyliczaj schematu bez ustalenia produktu."),
      option("unknown", "Nie mogę potwierdzić nazwy preparatu", "Sprawdź dokumentację lub opakowanie."),
    ];
  }

  if (/tbe-fsme-product/.test(id)) {
    return [
      option("yes", "Tak, to FSME-IMMUN 0,5 ml dla dorosłych", "Sprawdź granicę wieku 16 lat i schemat tego produktu."),
      option("no", "Nie, to Encepur Adults", "Sprawdź granicę wieku 12 lat i odrębny schemat Encepur."),
      option("unknown", "Nie mogę rozróżnić tych preparatów", "Nie kontynuuj wyliczania dawek bez identyfikacji produktu."),
    ];
  }

  if (/product|preparat|vaccine-type|nazwa.*szczepion/.test(key)) {
    return [
      option("yes", "Tak, to ten preparat", "Nazwa produktu została potwierdzona."),
      option("no", "Nie, to inny preparat", "Wcześniej użyto innego produktu."),
      option("unknown", "Nie pamiętam nazwy preparatu", "Nie można potwierdzić produktu."),
    ];
  }

  if (/neomycin/.test(id)) {
    return [
      option("yes", "Tak, wystąpiła ciężka reakcja nadwrażliwości na neomycynę", "To może być przeciwwskazanie do Priorix; ustal dokładny rodzaj reakcji."),
      option("no", "Nie, nie wystąpiła ciężka reakcja (lub była to tylko kontaktowa reakcja skórna)", "Kontaktowe zapalenie skóry po neomycynie samo w sobie nie jest przeciwwskazaniem."),
      option("unknown", "Nie znam rodzaju ani ciężkości reakcji", "Nie podawaj szczepionki przed wyjaśnieniem historii."),
    ];
  }

  if (/tbe-severe-egg-allergy/.test(id)) {
    return [
      option("yes", "Tak, po jajach lub białkach kurzych wystąpiła ciężka reakcja", "Np. anafilaksja, duszność lub obrzęk gardła — wymaga oceny specjalistycznej."),
      option("no", "Nie, nie wystąpiła ciężka reakcja", "Zwykła alergia lub dodatni test nie oznaczają automatycznie takiego samego ryzyka."),
      option("unknown", "Nie znam ciężkości reakcji", "Ustal objawy, czas wystąpienia i zastosowane leczenie."),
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
      option("yes", "Tak, ranę zaopatrzono z opóźnieniem ponad 24 godziny", "Od urazu do pierwszego zaopatrzenia rany minęła ponad doba."),
      option("no", "Nie, rana została zaopatrzona w ciągu 24 godzin", "Nie stwierdzono takiego opóźnienia."),
      option("unknown", "Nie wiem, kiedy rana została zaopatrzona", "Trzeba ustalić czas urazu i pierwszego zaopatrzenia."),
    ];
  }

  if (/adult-obesity|otyłość|otylosc/.test(key)) {
    return [
      option("yes", "Tak, mam rozpoznaną otyłość", "Ustal aktualne BMI i znaczenie kliniczne."),
      option("no", "Nie, nie mam rozpoznanej otyłości", "Pacjent zaprzecza rozpoznaniu."),
      option("unknown", "Nie wiem / nie znam swojego BMI", "Wymaga doprecyzowania."),
    ];
  }

  if (/hpv-first-dose-age-under15/.test(id)) {
    return [
      option("yes", "Tak, pierwszą dawkę podano przed 15. urodzinami", "Schemat zależy od wieku w dniu pierwszej dawki."),
      option("no", "Nie, pierwszą dawkę podano po ukończeniu 15 lat", "Zweryfikuj schemat trzydawkowy w ChPL."),
      option("unknown", "Nie pamiętam, w jakim wieku rozpoczęto cykl", "Sprawdź datę pierwszej dawki i datę urodzenia."),
    ];
  }

  if (/hpv-syncope/.test(id)) {
    return [
      option("yes", "Tak, zdarzały mi się omdlenia przy iniekcjach", "Zaplanuj szczepienie w bezpiecznej pozycji i obserwację."),
      option("no", "Nie, nie mdlałem/am podczas iniekcji", "Nie zgłaszam takich epizodów."),
      option("unknown", "Nie pamiętam / nie mam pewności", "Dopytaj o wcześniejsze reakcje."),
    ];
  }

  if (/hpv-funding/.test(id)) {
    return [
      option("yes", "Tak, chcę sprawdzić możliwość finansowania", "Zweryfikuj aktualny program, refundację i kryteria."),
      option("no", "Nie, nie potrzebuję finansowania", "Pacjent akceptuje odpłatność, jeśli szczepienie będzie wskazane."),
      option("unknown", "Nie wiem, jakie są możliwości finansowania", "Wyjaśnij aktualne zasady i dostępność."),
    ];
  }

  if (/abrysvo-age|age-|adult-patient|adult-18|age\d|wiek|lat.*ukoń|pełnoletn/.test(key)) {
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
