import type { LearningCase } from "./learningCases";

const pzhAdultCalendar = "https://szczepienia.pzh.gov.pl/wp-content/uploads/2026/01/szczepienia_ochrona-zdrowia_wyd_3_-poprawiony.pdf";
const pzhPertussis = "https://szczepienia.pzh.gov.pl/faq/jaka-szczepionke-przeciw-krztuscowi-mozna-podac-osobie-doroslej-i-w-jakim-schemacie/";
const pzhPregnancy = "https://szczepienia.pzh.gov.pl/wszystko-o-szczepieniach/jakie-szczepienia-zaleca-sie-kobietom-w-ciazy/";
const niaPharmacy = "https://www.nia.gov.pl/szczepienia-w-aptece/";

/** Praktyczne szczepienia dorosłych przeciw błonicy, tężcowi i krztuścowi. */
export const generalVaccinationCasesBatch06: LearningCase[] = [
  {
    id: "adult-tdap-booster-ten-years",
    title: "Minęło 10 lat od ostatniego szczepienia",
    competency: "Tdap · dawki przypominające",
    estimatedMinutes: 2,
    brief: "Do apteki zgłasza się 42-letni pacjent. Ma udokumentowane szczepienie podstawowe przeciw błonicy, tężcowi i krztuścowi oraz dawkę przypominającą sprzed 11 lat. Pyta, czy powinien ponownie się zaszczepić.",
    task: "Która odpowiedź najlepiej odpowiada zaleceniom dla dorosłych?",
    options: [
      { label: "Dawki przypominające u dorosłych zaleca się co 10 lat; należy ocenić dokumentację i konkretny preparat.", feedback: "Prawidłowo. Aktualny kalendarz szczepień dorosłych wskazuje dawkę przypominającą co 10 lat." },
      { label: "Po szczepieniu w dzieciństwie ochrona jest dożywotnia.", feedback: "Nie. Odporność przeciw błonicy, tężcowi i krztuścowi zmniejsza się z czasem." },
      { label: "Dawkę przypominającą można podać wyłącznie po zranieniu.", feedback: "Nie. Szczepienia przypominające są zalecane również rutynowo, niezależnie od zranienia." }
    ],
    correctOption: 0,
    explanation: "Kalendarz szczepień dorosłych PZH na 2026 r. wskazuje dawkę przypominającą przeciw błonicy, tężcowi i krztuścowi co 10 lat. Przed podaniem trzeba zweryfikować historię szczepień, aktualne wskazania, przeciwwskazania oraz ChPL wybranego produktu.",
    takeaway: "U dorosłych sprawdzaj termin dawki przypominającej — standardowy odstęp zalecany w kalendarzu to 10 lat.",
    boundary: "Pytanie dotyczy rutynowych dawek przypominających, a nie profilaktyki po zranieniu. W sytuacji poekspozycyjnej obowiązuje odrębna ocena rany i historii szczepień.",
    sources: [
      { label: "PZH — Kalendarz szczepień dorosłych 2026", url: pzhAdultCalendar },
      { label: "NIA — Szczepienia w aptece", url: niaPharmacy }
    ]
  },
  {
    id: "tdap-vs-td-pertussis-component",
    title: "Td czy Tdap — jaka jest różnica?",
    competency: "Tdap · dobór preparatu",
    estimatedMinutes: 2,
    brief: "Pacjent pokazuje zalecenie szczepienia przypominającego i pyta, czy preparat Td zapewni mu taką samą ochronę przed krztuścem jak Tdap.",
    task: "Które wyjaśnienie jest prawidłowe?",
    options: [
      { label: "Td i Tdap zawierają składnik krztuścowy, różnią się wyłącznie nazwą.", feedback: "Nie. Skrót Td oznacza składniki przeciw tężcowi i błonicy; nie obejmuje antygenów krztuśca." },
      { label: "Td chroni przed tężcem i błonicą, a Tdap dodatkowo zawiera składnik przeciw krztuścowi.", feedback: "Prawidłowo. Tdap jest szczepionką trójskładnikową ze zmniejszoną zawartością antygenów błonicy i krztuśca dla młodzieży i dorosłych." },
      { label: "Tdap jest szczepionką żywą, a Td — inaktywowaną.", feedback: "Nie. Szczepionki Td i Tdap są preparatami inaktywowanymi." }
    ],
    correctOption: 1,
    explanation: "Td zawiera toksoidy tężcowy i błoniczy. Tdap zawiera dodatkowo antygeny krztuśca w zmniejszonej zawartości przeznaczonej do szczepień przypominających młodzieży i dorosłych. Jeżeli celem jest również przypomnienie ochrony przeciw krztuścowi, nie należy traktować Td i Tdap jako równoważnych pod tym względem.",
    takeaway: "Td = tężec + błonica. Tdap = tężec + błonica + krztusiec.",
    boundary: "Nie dobieraj produktu wyłącznie na podstawie skrótu — sprawdź wskazanie, historię szczepień i ChPL konkretnego preparatu.",
    sources: [
      { label: "PZH — Szczepionka przeciw krztuścowi dla dorosłych", url: pzhPertussis },
      { label: "PZH — Kalendarz szczepień dorosłych 2026", url: pzhAdultCalendar }
    ]
  },
  {
    id: "tdap-pregnancy-window",
    title: "Pacjentka w ciąży pyta o szczepienie przeciw krztuścowi",
    competency: "Tdap · ciąża",
    estimatedMinutes: 2,
    brief: "Pacjentka w 30. tygodniu ciąży pyta w aptece o szczepienie przeciw krztuścowi. Chce zmniejszyć ryzyko zakażenia noworodka w pierwszych tygodniach życia.",
    task: "Która informacja jest najtrafniejsza?",
    options: [
      { label: "Szczepienie Tdap jest zalecane w każdej ciąży, standardowo między ukończonym 27. a 36. tygodniem; w uzasadnionych sytuacjach ryzyka porodu przedwczesnego może być rozważone wcześniej, po 20. tygodniu.", feedback: "Prawidłowo. Taki przedział podaje aktualna informacja dla pacjentek i zalecenia PZH." },
      { label: "Szczepienie jest przeciwwskazane przez całą ciążę, ponieważ Tdap zawiera żywe bakterie.", feedback: "Nie. Tdap jest szczepionką inaktywowaną i jest zalecana w ciąży." },
      { label: "Szczepienie należy wykonać dopiero po porodzie, aby uniknąć ekspozycji płodu.", feedback: "Nie. Szczepienie w ciąży ma zapewnić przeciwciała matczyne, które chronią dziecko w okresie, gdy samo jest zbyt małe na szczepienie." }
    ],
    correctOption: 0,
    explanation: "PZH zaleca szczepienie przeciw krztuścowi szczepionką Tdap w każdej ciąży. Standardowo podaje się je po ukończeniu 27. do 36. tygodnia ciąży; w uzasadnionych przypadkach zagrożenia porodem przedwczesnym może być podane po ukończeniu 20. tygodnia. Należy sprawdzić aktualne zasady organizacyjne i refundacyjne oraz ChPL produktu.",
    takeaway: "Tdap w każdej ciąży — standardowo 27.–36. tydzień; szczególne sytuacje wcześniejszego porodu wymagają indywidualnej oceny.",
    boundary: "Pytanie sprawdza zalecany termin, nie zastępuje kwalifikacji ani weryfikacji aktualnych zasad finansowania i organizacji szczepienia.",
    sources: [
      { label: "PZH — Szczepienia zalecane kobietom w ciąży", url: pzhPregnancy },
      { label: "Pacjent.gov.pl — Szczepienia w ciąży", url: "https://pacjent.gov.pl/aktualnosc/czy-w-czasie-ciazy-mozna-sie-szczepic" }
    ]
  },
  {
    id: "tdap-household-newborn-contact",
    title: "Pacjent będzie opiekować się noworodkiem",
    competency: "Tdap · ochrona osób z otoczenia",
    estimatedMinutes: 2,
    brief: "Pacjent za miesiąc zostanie dziadkiem. Ostatnie szczepienie przeciw błonicy, tężcowi i krztuścowi otrzymał wiele lat temu. Pyta, czy warto uwzględnić krztusiec przed bliskim kontaktem z noworodkiem.",
    task: "Jak najlepiej odpowiedzieć?",
    options: [
      { label: "Nie ma to znaczenia, ponieważ dorośli nie chorują na krztusiec.", feedback: "Nie. Dorośli mogą chorować, czasem z mniej typowymi objawami, i stanowić źródło zakażenia dla niemowląt." },
      { label: "Warto sprawdzić historię szczepień i termin dawki przypominającej; Tdap jest szczególnie rekomendowana dorosłym mającym kontakt z noworodkami i niemowlętami.", feedback: "Prawidłowo. PZH wskazuje szczególne znaczenie szczepienia ze składnikiem krztuścowym u osób z bliskiego otoczenia małych dzieci." },
      { label: "Wystarczy przyjąć Td, ponieważ zapewnia ona taką samą ochronę przed krztuścem jak Tdap.", feedback: "Nie. Td nie zawiera składnika krztuścowego." }
    ],
    correctOption: 1,
    explanation: "Krztusiec u dorosłych może mieć mniej typowy przebieg, a zakażenie stanowi zagrożenie dla niemowląt. PZH rekomenduje szczepionkę ze składnikiem krztuścowym szczególnie dorosłym mającym kontakt z noworodkami i niemowlętami. Należy sprawdzić datę i rodzaj ostatniej dawki oraz zalecenia dotyczące dawki przypominającej.",
    takeaway: "Przed bliskim kontaktem z noworodkiem sprawdź, czy dorosły ma aktualną ochronę Tdap — Td nie chroni przed krztuścem.",
    boundary: "Szczepienie bliskich nie zastępuje szczepienia kobiety w ciąży ani innych elementów ochrony niemowlęcia.",
    sources: [
      { label: "PZH — Kalendarz szczepień dorosłych 2026", url: pzhAdultCalendar },
      { label: "PZH — Szczepionka przeciw krztuścowi dla dorosłych", url: pzhPertussis }
    ]
  },
  {
    id: "tetanus-shot-product-unknown-pertussis",
    title: "Pacjent pamięta zastrzyk przeciw tężcowi, ale nie zna preparatu",
    competency: "Historia szczepień · identyfikacja preparatu",
    estimatedMinutes: 2,
    brief: "Pacjent mówi, że dwa lata temu po skaleczeniu otrzymał „zastrzyk na tężec”. Nie pamięta nazwy preparatu ani nie ma dokumentacji. Teraz pyta, czy ma również aktualną ochronę przeciw krztuścowi.",
    task: "Jaki jest najwłaściwszy sposób postępowania?",
    options: [
      { label: "Uznać, że skoro otrzymał zastrzyk przeciw tężcowi, na pewno dostał również składnik krztuścowy.", feedback: "Nie. Określenie „zastrzyk na tężec” nie identyfikuje preparatu; mógł to być produkt bez składnika krztuścowego albo immunoglobulina." },
      { label: "Nie wyciągać wniosku o ochronie przeciw krztuścowi; spróbować ustalić nazwę i datę preparatu na podstawie dokumentacji, a następnie ocenić dalsze potrzeby.", feedback: "Prawidłowo. Bez identyfikacji preparatu nie można zakładać, że pacjent otrzymał Tdap." },
      { label: "Przyjąć, że każdy preparat podawany po zranieniu jest szczepionką Tdap.", feedback: "Nie. Postępowanie po zranieniu może obejmować różne preparaty zależnie od historii szczepień i charakteru rany." }
    ],
    correctOption: 1,
    explanation: "Potoczne określenie „zastrzyk przeciw tężcowi” nie pozwala ustalić, czy pacjent otrzymał szczepionkę Td, Tdap, czy immunoglobulinę przeciwtężcową. Nie wolno na tej podstawie przypisywać ochrony przeciw krztuścowi. Należy poszukać wiarygodnej dokumentacji, ustalić nazwę produktu i datę podania, a przy braku możliwości weryfikacji postępować zgodnie z aktualnymi zaleceniami dla niepewnej historii szczepień.",
    takeaway: "Nie utożsamiaj „zastrzyku na tężec” z Tdap — ustal, jaki produkt rzeczywiście podano.",
    boundary: "Pytanie nie rozstrzyga indywidualnego schematu pacjenta. Przy niepewnej historii należy odnieść się do aktualnych zaleceń i właściwej procedury.",
    sources: [
      { label: "PZH — Kalendarz szczepień dorosłych 2026", url: pzhAdultCalendar },
      { label: "NIA — Ocena statusu szczepień w aptece", url: niaPharmacy }
    ]
  }
];
