import type { LearningCase } from "./learningCases";

const varilrixChpl = "https://pl.gsk.com/media/3lfjnyrp/varilrix-chpl-ii-1757-one-pfs-20_08_2026.pdf";

/** Dodatkowe przypadki Varilrix: decyzje praktyczne i niuanse bezpieczeństwa z ChPL. */
export const productSmPCCasesBatch14: LearningCase[] = [
  {
    id: "chpl-varilrix-prior-severe-hypersensitivity",
    title: "Varilrix — ciężka reakcja po poprzedniej dawce",
    competency: "ChPL · przeciwwskazania",
    estimatedMinutes: 2,
    brief: "Pacjent zgłasza, że po wcześniejszej dawce szczepionki przeciw ospie wietrznej wystąpiła u niego ciężka reakcja nadwrażliwości. Nie ma przy sobie dokumentacji, ale pamięta, że wymagał pilnej pomocy.",
    task: "Jak powinien postąpić farmaceuta przed ewentualnym podaniem Varilrix?",
    options: [
      { label: "Podać dawkę, jeśli od poprzedniej reakcji minęło kilka lat.", feedback: "Upływ czasu nie znosi przeciwwskazania. Ciężka reakcja nadwrażliwości po wcześniejszym szczepieniu wymaga wyjaśnienia i nie pozwala na rutynowe podanie kolejnej dawki." },
      { label: "Nie podawać preparatu rutynowo; wyjaśnić charakter reakcji i skierować pacjenta do oceny lekarskiej.", feedback: "Prawidłowo. ChPL wymienia nadwrażliwość po wcześniejszym podaniu szczepionki przeciw ospie wietrznej jako przeciwwskazanie." },
      { label: "Zmniejszyć dawkę o połowę, aby ograniczyć ryzyko ponownej reakcji.", feedback: "ChPL nie przewiduje zmniejszania dawki jako sposobu obejścia przeciwwskazania." }
    ],
    correctOption: 1,
    explanation: "ChPL wymienia nadwrażliwość po wcześniejszym podaniu szczepionki przeciw ospie wietrznej jako przeciwwskazanie. W praktyce trzeba ustalić, jaki preparat podano i jaki był charakter reakcji; nie wolno samodzielnie uznać, że ryzyko minęło. ChPL Varilrix, pkt 4.3.",
    takeaway: "Ciężka reakcja po wcześniejszej szczepionce przeciw ospie wymaga wyjaśnienia — nie omijaj przeciwwskazania zmniejszoną dawką.",
    boundary: "Nie diagnozuj rodzaju reakcji na podstawie samego opisu. Przy podejrzeniu ciężkiej nadwrażliwości wstrzymaj rutynowe podanie i skieruj pacjenta do oceny lekarskiej.",
    sources: [{ label: "ChPL Varilrix, pkt 4.3 (GSK, wersja 20.08.2026)", url: varilrixChpl }]
  },
  {
    id: "chpl-varilrix-mild-cold-vs-fever",
    title: "Varilrix — katar czy powód do odroczenia?",
    competency: "ChPL · odraczanie szczepienia",
    estimatedMinutes: 2,
    brief: "Pacjent zgłasza niewielki katar, bez gorączki i bez pogorszenia samopoczucia. Szczepienie Varilrix jest zaplanowane na dziś.",
    task: "Które stwierdzenie najwierniej oddaje zapis ChPL?",
    options: [
      { label: "Każda infekcja, nawet lekki katar, wymaga odroczenia o co najmniej tydzień.", feedback: "ChPL nie wymaga odraczania z powodu łagodnego zakażenia, takiego jak przeziębienie." },
      { label: "Można pominąć ocenę stanu pacjenta, ponieważ katar nigdy nie ma znaczenia.", feedback: "To zbyt daleko idący wniosek. ChPL mówi, że łagodne zakażenie nie powinno prowadzić do odroczenia, ale nadal trzeba ocenić stan pacjenta." },
      { label: "Łagodne przeziębienie samo w sobie nie powinno przesuwać szczepienia; ostrą, ciężką chorobę gorączkową należy odroczyć.", feedback: "Prawidłowo. ChPL rozróżnia łagodne zakażenie od ostrej, ciężkiej choroby przebiegającej z gorączką." }
    ],
    correctOption: 2,
    explanation: "Varilrix należy odroczyć w przypadku ostrej, ciężkiej choroby przebiegającej z gorączką. Łagodne zakażenie, takie jak przeziębienie, nie powinno jednak prowadzić do przesunięcia szczepienia. ChPL Varilrix, pkt 4.4.",
    takeaway: "Nie utożsamiaj lekkiego kataru z ostrą, ciężką chorobą gorączkową.",
    boundary: "To rozróżnienie z ChPL, a nie automatyczna kwalifikacja. Oceniaj rzeczywisty stan pacjenta i stosuj obowiązującą procedurę.",
    sources: [{ label: "ChPL Varilrix, pkt 4.4 (GSK, wersja 20.08.2026)", url: varilrixChpl }]
  },
  {
    id: "chpl-varilrix-no-guaranteed-protection",
    title: "Varilrix — czy szczepienie daje pewność ochrony?",
    competency: "ChPL · skuteczność i ograniczenia",
    estimatedMinutes: 2,
    brief: "Pacjent pyta, czy po przyjęciu pełnego schematu Varilrix może mieć pewność, że nie zachoruje na ospę wietrzną.",
    task: "Która odpowiedź jest zgodna z informacją zawartą w ChPL?",
    options: [
      { label: "Szczepienie zmniejsza ryzyko, ale nie u każdej osoby musi rozwinąć się ochronna odpowiedź immunologiczna.", feedback: "Prawidłowo. ChPL zaznacza, że nie wszystkie osoby zaszczepione uzyskują ochronną odpowiedź immunologiczną." },
      { label: "Pełny schemat gwarantuje całkowitą ochronę u każdej osoby.", feedback: "ChPL nie daje gwarancji ochrony u wszystkich zaszczepionych." },
      { label: "Jeśli po szczepieniu nie wystąpiła gorączka ani wysypka, oznacza to brak odpowiedzi immunologicznej.", feedback: "Brak typowych objawów po szczepieniu nie pozwala wnioskować o braku odpowiedzi immunologicznej." }
    ],
    correctOption: 0,
    explanation: "ChPL informuje, że nie u wszystkich zaszczepionych osób może rozwinąć się ochronna odpowiedź immunologiczna. Pacjentowi nie należy obiecywać stuprocentowej skuteczności ani oceniać odpowiedzi na podstawie wystąpienia lub braku typowych odczynów. ChPL Varilrix, pkt 4.4.",
    takeaway: "Szczepienie nie daje gwarancji ochrony każdej osobie; nie oceniaj odpowiedzi po samych odczynach.",
    boundary: "To informacja o ograniczeniach odpowiedzi immunologicznej, a nie indywidualna prognoza skuteczności u konkretnego pacjenta.",
    sources: [{ label: "ChPL Varilrix, pkt 4.4 (GSK, wersja 20.08.2026)", url: varilrixChpl }]
  },
  {
    id: "chpl-varilrix-breakthrough-varicella",
    title: "Ospa mimo szczepienia — czy to porażka szczepionki?",
    competency: "ChPL · zakażenie przełamujące",
    estimatedMinutes: 2,
    brief: "Pacjent zaszczepiony przeciw ospie wietrznej zachorował, ale przebieg jest łagodny i występuje niewiele zmian skórnych. Uważa, że szczepionka nie zadziałała.",
    task: "Jak wyjaśnić taką sytuację?",
    options: [
      { label: "Zakażenie po szczepieniu jest niemożliwe, więc rozpoznanie musi być błędne.", feedback: "ChPL opisuje przypadki ospy wietrznej u osób zaszczepionych." },
      { label: "Może to być zakażenie przełamujące; u zaszczepionych przebieg bywa łagodniejszy, z mniejszą liczbą zmian i niższą gorączką.", feedback: "Prawidłowo. ChPL opisuje łagodniejszy przebieg ospy u części zaszczepionych osób, choć zakażenie nadal jest możliwe." },
      { label: "Łagodny przebieg dowodzi, że pacjent jest zakażony wyłącznie wirusem szczepionkowym.", feedback: "Nie można tak wnioskować na podstawie samego przebiegu choroby. ChPL nie pozwala rozpoznać przyczyny w ten sposób." }
    ],
    correctOption: 1,
    explanation: "Po szczepieniu mogą wystąpić przypadki ospy wietrznej. U osób zaszczepionych choroba ma zwykle łagodniejszy przebieg, z mniejszą liczbą zmian skórnych i niższą gorączką. Nie oznacza to, że każdy łagodny przypadek ma określoną etiologię ani że szczepienie nie przyniosło korzyści. ChPL Varilrix, pkt 4.4.",
    takeaway: "Zakażenie przełamujące jest możliwe; szczepienie może złagodzić przebieg, ale nie wyklucza zachorowania.",
    boundary: "Podejrzenie ospy wymaga właściwej oceny klinicznej i ograniczenia narażania innych osób. Nie rozpoznawaj etiologii wyłącznie na podstawie wyglądu wysypki.",
    sources: [{ label: "ChPL Varilrix, pkt 4.4 (GSK, wersja 20.08.2026)", url: varilrixChpl }]
  },
  {
    id: "chpl-varilrix-neurological-red-flags",
    title: "Varilrix — objawy neurologiczne po szczepieniu",
    competency: "ChPL · objawy alarmowe",
    estimatedMinutes: 2,
    brief: "Kilka dni po szczepieniu pacjent zgłasza gorączkę, silny ból głowy i zaburzenia równowagi. Rodzina zauważyła też epizod drgawek.",
    task: "Jakie postępowanie jest właściwe?",
    options: [
      { label: "Zalecić obserwację w domu, ponieważ gorączka i ból głowy są typowymi odczynami.", feedback: "Nie wolno sprowadzać zaburzeń świadomości, drgawek lub ataksji do zwykłego odczynu poszczepiennego." },
      { label: "Zalecić zwykłą konsultację planową, jeśli objawy utrzymają się przez tydzień.", feedback: "Objawy neurologiczne wymienione w ostrzeżeniach ChPL wymagają pilnej oceny, a nie odległej konsultacji." },
      { label: "Potraktować objawy jako alarmowe i pilnie skierować pacjenta po pomoc medyczną.", feedback: "Prawidłowo. ChPL zwraca uwagę na zaburzenia świadomości, drgawki i ataksję z gorączką oraz bólem głowy." }
    ],
    correctOption: 2,
    explanation: "ChPL zawiera ostrzeżenie dotyczące zapalenia mózgu. Zaburzenia świadomości, drgawki lub ataksja współwystępujące z gorączką i bólem głowy wymagają pilnej oceny medycznej. Nie należy przypisywać ich automatycznie łagodnej reakcji poszczepiennej. ChPL Varilrix, pkt 4.4.",
    takeaway: "Drgawki, zaburzenia świadomości lub ataksja z gorączką i bólem głowy = pilna pomoc medyczna.",
    boundary: "Nie rozpoznawaj zapalenia mózgu w aptece. Rozpoznanie wymaga pilnej oceny lekarskiej.",
    sources: [{ label: "ChPL Varilrix, pkt 4.4 (GSK, wersja 20.08.2026)", url: varilrixChpl }]
  },
  {
    id: "chpl-varilrix-forbidden-routes",
    title: "Varilrix — droga podania ma znaczenie",
    competency: "ChPL · bezpieczeństwo podania",
    estimatedMinutes: 2,
    brief: "Przed podaniem Varilrix członek zespołu pyta, czy można zastosować drogę dożylną, jeśli uzyskanie dostępu domięśniowego lub podskórnego jest trudne.",
    task: "Które drogi podania dopuszcza ChPL?",
    options: [
      { label: "Podskórną lub domięśniową; nigdy dożylną ani śródskórną.", feedback: "Prawidłowo. ChPL dopuszcza drogę podskórną lub domięśniową i wyraźnie zabrania podania dożylnego oraz śródskórnego." },
      { label: "Wyłącznie dożylną, ponieważ preparat zawiera żywy wirus.", feedback: "To nieprawda. Podanie dożylne jest zabronione." },
      { label: "Dowolną drogę, jeśli dawka wynosi 0,5 ml.", feedback: "Objętość dawki nie znosi ograniczeń dotyczących drogi podania." }
    ],
    correctOption: 0,
    explanation: "Varilrix podaje się podskórnie lub domięśniowo. ChPL wyraźnie stwierdza, że szczepionki nie wolno podawać dożylnie ani śródskórnie. Przy zaburzeniach krzepnięcia ChPL wskazuje drogę podskórną. ChPL Varilrix, pkt 4.2 i 4.4.",
    takeaway: "Varilrix: SC lub IM; nigdy IV ani śródskórnie.",
    boundary: "Wybór drogi i miejsca podania musi uwzględniać ChPL, stan pacjenta i procedurę punktu szczepień.",
    sources: [{ label: "ChPL Varilrix, pkt 4.2 i 4.4 (GSK, wersja 20.08.2026)", url: varilrixChpl }]
  },
  {
    id: "chpl-varilrix-batch-documentation",
    title: "Varilrix — co zapisać po podaniu?",
    competency: "ChPL · identyfikowalność produktu",
    estimatedMinutes: 2,
    brief: "Szczepienie Varilrix zostało wykonane. Farmaceuta chce zakończyć dokumentację, ale w notatce ma jedynie datę i nazwę choroby, przeciw której szczepiono.",
    task: "Jaką informację produktową należy dodatkowo udokumentować zgodnie z ChPL?",
    options: [
      { label: "Wyłącznie nazwę producenta, bez numeru serii.", feedback: "Sama nazwa producenta nie zapewnia identyfikowalności konkretnego podanego produktu." },
      { label: "Nazwę handlową szczepionki i numer serii podanego produktu.", feedback: "Prawidłowo. ChPL zaleca odnotowanie nazwy i numeru serii, aby zachować identyfikowalność produktu." },
      { label: "Numer recepty, który zastępuje nazwę produktu i numer serii.", feedback: "Numer recepty nie zastępuje informacji o faktycznie podanym produkcie i jego serii." }
    ],
    correctOption: 1,
    explanation: "ChPL zaleca, aby w celu poprawy identyfikowalności biologicznych produktów leczniczych wyraźnie zapisać nazwę podanego produktu oraz numer serii. Informacja ta powinna być zgodna z rzeczywiście użytym opakowaniem. ChPL Varilrix, pkt 4.4.",
    takeaway: "Po podaniu zapisz nazwę Varilrix i numer serii — to podstawa identyfikowalności.",
    boundary: "To nie zastępuje pełnej dokumentacji wymaganej prawem i procedurą punktu szczepień.",
    sources: [{ label: "ChPL Varilrix, pkt 4.4 (GSK, wersja 20.08.2026)", url: varilrixChpl }]
  },
  {
    id: "chpl-varilrix-high-risk-live-coadministration",
    title: "Varilrix — pacjent z grupy wysokiego ryzyka i druga żywa szczepionka",
    competency: "ChPL · koadministracja w grupach ryzyka",
    estimatedMinutes: 2,
    brief: "Pacjent z grupy wysokiego ryzyka ma zaplanowane szczepienie Varilrix oraz inną żywą, atenuowaną szczepionkę. Zespół chce podać oba preparaty podczas jednej wizyty.",
    task: "Które rozróżnienie zawiera ChPL Varilrix?",
    options: [
      { label: "U każdego pacjenta można bez ograniczeń podać jednocześnie dowolne szczepionki żywe.", feedback: "To uogólnienie pomija szczególne zalecenie dotyczące pacjentów z grup wysokiego ryzyka." },
      { label: "Żywych szczepionek nie wolno podawać tej samej osobie w żadnym odstępie czasu.", feedback: "ChPL nie ustanawia takiego ogólnego zakazu; opisuje zasady odstępu i szczególne ograniczenie dla grup wysokiego ryzyka." },
      { label: "U pacjentów z grup wysokiego ryzyka nie należy podawać Varilrix jednocześnie z innymi żywymi, atenuowanymi szczepionkami; szczepionki inaktywowane podlegają innym zasadom.", feedback: "Prawidłowo. ChPL odróżnia grupy wysokiego ryzyka od zdrowych osób i osobno opisuje szczepionki inaktywowane." }
    ],
    correctOption: 2,
    explanation: "ChPL wskazuje, że u pacjentów z grup wysokiego ryzyka Varilrix nie powinien być podawany jednocześnie z innymi żywymi, atenuowanymi szczepionkami. Szczepionki inaktywowane mogą być podawane w dowolnym czasie, w inne miejsca ciała. Zasady koadministracji u zdrowych osób są opisane osobno. ChPL Varilrix, pkt 4.5.",
    takeaway: "Nie przenoś zasad koadministracji u zdrowych osób automatycznie na pacjentów z grup wysokiego ryzyka.",
    boundary: "To szczególna zasada z ChPL. Konkretne planowanie szczepień u pacjenta wysokiego ryzyka wymaga indywidualnej oceny i konsultacji zgodnie z procedurą.",
    sources: [{ label: "ChPL Varilrix, pkt 4.5 (GSK, wersja 20.08.2026)", url: varilrixChpl }]
  },
  {
    id: "chpl-varilrix-unavoidable-high-risk-contact",
    title: "Varilrix — gdy kontaktu z osobą wysokiego ryzyka nie da się uniknąć",
    competency: "ChPL · transmisja szczepu szczepionkowego",
    estimatedMinutes: 2,
    brief: "Pacjent po szczepieniu Varilrix mieszka z osobą z ciężkim niedoborem odporności. Nie ma możliwości czasowego unikania wspólnego mieszkania.",
    task: "Jak ChPL zaleca rozważać taką sytuację?",
    options: [
      { label: "Zignorować ryzyko, ponieważ transmisja szczepu szczepionkowego nigdy nie występuje.", feedback: "ChPL opisuje rzadkie przypadki przeniesienia szczepu Oka od osoby zaszczepionej." },
      { label: "Nie zakładać automatycznie, że kontakt jest bezpieczny; porównać potencjalne ryzyko transmisji wirusa szczepionkowego z ryzykiem zakażenia i transmisji dzikiego wirusa.", feedback: "Prawidłowo. ChPL zaleca indywidualne rozważenie obu ryzyk, jeśli kontaktu z osobą podatną z grupy wysokiego ryzyka nie można uniknąć." },
      { label: "Zawsze zalecić natychmiastowe zerwanie kontaktu na stałe.", feedback: "ChPL opisuje unikanie kontaktu przez 6 tygodni, ale gdy kontakt jest nieunikniony, zaleca porównanie ryzyk — nie automatyczne, stałe zerwanie kontaktu." }
    ],
    correctOption: 1,
    explanation: "Po szczepieniu zaleca się unikanie kontaktu z podatnymi osobami z grup wysokiego ryzyka przez 6 tygodni. ChPL zaznacza, że transmisja szczepu Oka jest rzadka. Jeśli kontaktu nie można uniknąć, należy porównać potencjalne ryzyko przeniesienia wirusa szczepionkowego z ryzykiem zakażenia i transmisji dzikiego wirusa ospy wietrznej. ChPL Varilrix, pkt 4.4.",
    takeaway: "Gdy unikanie kontaktu jest niemożliwe, ChPL każe porównać ryzyko szczepu szczepionkowego z ryzykiem dzikiego wirusa.",
    boundary: "Nie podejmuj samodzielnie decyzji o ekspozycji osoby z ciężkim niedoborem odporności. Wymagana jest indywidualna konsultacja i uwzględnienie aktualnych zaleceń.",
    sources: [{ label: "ChPL Varilrix, pkt 4.4 (GSK, wersja 20.08.2026)", url: varilrixChpl }]
  }
];
