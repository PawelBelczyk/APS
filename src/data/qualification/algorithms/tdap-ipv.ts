import type { QualificationAlgorithm } from "../types";
import { commonQuestions, commonRules } from "../shared";

type TdapIpvProduct = {
  id: string;
  product: string;
  productId: string;
  chplUrl: string;
  chplVersion: string;
  boosterInterval: string;
  scheduleNote: string;
  specialNote: string;
};

function buildTdapIpvAlgorithm(config: TdapIpvProduct): QualificationAlgorithm {
  const p = config.id;
  const q = (suffix: string) => `${p}-${suffix}`;
  return {
    id: p,
    pathway: "routine",
    vaccineType: "mixed",
    productId: config.productId,
    vaccine: "Błonica, tężec, krztusiec i poliomyelitis (Tdap-IPV)",
    product: config.product,
    version: "1.0.0",
    checkedAt: "2026-12-01",
    status: "draft_requires_pharmacist_review",
    indicationSummary: `Produktowa ścieżka przesiewowa ${config.product} dla dorosłych. To szczepionka przypominająca, a nie samodzielny standardowy schemat podstawowy. Nie prowadzi profilaktyki po zranieniu — przypadki PEP są kierowane do pilnej oceny medycznej.`,
    questions: [
      ...commonQuestions.filter((question) => question.id !== "previous-dose"),
      {
        id: q("adult-18-plus"),
        evidenceRequirement: "patient_reported_allowed",
        text: "Czy pacjent ukończył 18 lat?",
        purpose: "Apteczna ścieżka APS dotyczy dorosłych; ChPL produktu obejmuje również młodsze grupy wiekowe.",
      },
      {
        id: q("indication"),
        evidenceRequirement: "patient_reported_allowed",
        text: "Czy istnieje wskazanie do dawki przypominającej Tdap-IPV lub szczepienia przeciw krztuścowi w ciąży?",
        purpose: "Ustal cel: dawka przypominająca po cyklu podstawowym, niepełna/nieznana historia albo ochrona niemowlęcia przez szczepienie matki. Sprawdź aktualne zalecenia krajowe.",
      },
      {
        id: q("dose-history"),
        evidenceRequirement: "documented",
        text: "Czy pacjent otrzymał wcześniej dawki szczepionek przeciw błonicy, tężcowi, krztuścowi lub polio?",
        purpose: "Odtwórz daty, preparaty, dawki i reakcje. Przy nieznanej lub niepełnej historii ChPL dopuszcza użycie produktu w ramach cyklu, ale może być konieczne uzupełnienie dT po 1 i 6 miesiącach od pierwszej dawki.",
      },
      {
        id: q("prior-encephalopathy"),
        evidenceRequirement: "documented",
        text: "Czy w ciągu 7 dni po wcześniejszej szczepionce zawierającej antygen krztuśca wystąpiła encefalopatia o nieznanej etiologii?",
        purpose: "Jest to przeciwwskazanie do szczepionek zawierających komponentę krztuścową. Konieczna jest ocena alternatyw bez komponenty krztuścowej.",
      },
      {
        id: q("prior-serious-reaction"),
        evidenceRequirement: "documented",
        text: "Czy po wcześniejszej dawce szczepionki przeciw błonicy, tężcowi, krztuścowi lub polio wystąpiła ciężka reakcja lub reakcja anafilaktyczna?",
        purpose: "Zweryfikuj rodzaj reakcji, produkt i dokumentację. Nie traktuj każdej gorączki lub odczynu miejscowego jako przeciwwskazania.",
      },
      {
        id: q("gbs"),
        evidenceRequirement: "documented",
        text: "Czy w ciągu 6 tygodni po wcześniejszej szczepionce zawierającej toksoid tężcowy wystąpił zespół Guillaina-Barrégo?",
        purpose: "Wymaga dokładnego rozważenia korzyści i ryzyka przed kolejną dawką zawierającą toksoid tężcowy.",
      },
      {
        id: q("neurological-disease"),
        evidenceRequirement: "documented",
        text: "Czy występuje postępująca lub niestabilna choroba neurologiczna, niekontrolowana padaczka albo postępująca encefalopatia?",
        purpose: "ChPL zaleca odroczenie szczepienia do czasu wyjaśnienia i ustabilizowania choroby.",
      },
      {
        id: q("immunosuppression"),
        evidenceRequirement: "patient_reported_allowed",
        text: "Czy pacjent ma niedobór odporności lub otrzymuje leczenie immunosupresyjne?",
        purpose: "Odpowiedź immunologiczna może być obniżona. HIV samo w sobie nie jest przeciwwskazaniem; decyzja zależy od stanu klinicznego i aktualnych zaleceń.",
      },
      {
        id: "pregnancy",
        evidenceRequirement: "patient_reported_allowed",
        text: "Czy pacjentka jest w ciąży?",
        purpose: "ChPL Adacel Polio i Boostrix Polio dopuszczają stosowanie w drugim i trzecim trymestrze zgodnie z oficjalnymi zaleceniami. Ustal ciążę i trymestr przed dalszą kwalifikacją.",
      },
      {
        id: q("pregnancy-trimester"),
        evidenceRequirement: "documented",
        text: "Jeśli pacjentka jest w ciąży, czy jest to drugi lub trzeci trymestr?",
        purpose: "Obie ChPL dopuszczają stosowanie w drugim i trzecim trymestrze zgodnie z oficjalnymi zaleceniami. Nie koduj szczepienia w pierwszym trymestrze jako rutynowej ścieżki.",
        showWhen: { questionId: "pregnancy", answer: "yes" },
      },
      {
        id: q("bleeding-risk"),
        evidenceRequirement: "patient_reported_allowed",
        text: "Czy występuje małopłytkowość, zaburzenie krzepnięcia lub leczenie przeciwzakrzepowe?",
        purpose: "Standardowa droga to IM. W wybranych sytuacjach ChPL dopuszcza rozważenie drogi podskórnej zgodnie z oficjalnymi zaleceniami.",
      },
      {
        id: q("exposure"),
        evidenceRequirement: "patient_reported_allowed",
        text: "Czy powodem wizyty jest zranienie, zakłucie lub inna możliwa ekspozycja na tężec?",
        purpose: "Przerwij rutynową ścieżkę APS. Ocena rany, historii dawek i ewentualnej immunoglobuliny wymaga pilnego postępowania medycznego.",
      },
    ],
    rules: [
      ...commonRules,
      {
        id: q("under-18"),
        when: [{ questionId: q("adult-18-plus"), answer: "no" }],
        outcome: "medical_review",
        explanation: "Zakończ apteczną ścieżkę dla dorosłych i skieruj do właściwej ścieżki szczepień.",
        source: "Katalog szczepień aptecznych dla dorosłych; ChPL produktu 4.1.",
      },
      {
        id: q("no-indication"),
        when: [{ questionId: q("indication"), answer: "no" }],
        outcome: "verify_eligibility",
        explanation: "Nie potwierdzono wskazania. Zweryfikuj historię szczepień, aktualny PSO i cel szczepienia.",
        source: `ChPL ${config.product} 4.1–4.2.`,
      },
      {
        id: q("dose-history"),
        when: [{ questionId: q("dose-history"), answer: "yes" }],
        outcome: "verify_eligibility",
        explanation: `Zweryfikuj pełny schemat i odstępy. ${config.scheduleNote} Nie zakładaj, że preparaty Tdap-IPV są wymienne bez sprawdzenia ChPL.`,
        source: `ChPL ${config.product} 4.2–4.4.`,
      },
      {
        id: q("encephalopathy"),
        when: [{ questionId: q("prior-encephalopathy"), answer: "yes" }],
        outcome: "do_not_vaccinate",
        explanation: "Encefalopatia o nieznanej etiologii w ciągu 7 dni po wcześniejszej szczepionce z komponentą krztuścową jest przeciwwskazaniem do kolejnej szczepionki Tdap-IPV. Wymaga oceny alternatywy bez komponenty krztuścowej.",
        source: `ChPL ${config.product} 4.3.`,
      },
      {
        id: q("prior-serious-reaction"),
        when: [{ questionId: q("prior-serious-reaction"), answer: "yes" }],
        outcome: "medical_review",
        explanation: "Ciężka reakcja po poprzedniej szczepionce wymaga weryfikacji dokumentacji i indywidualnej oceny. Nie podawaj automatycznie kolejnej dawki.",
        source: `ChPL ${config.product} 4.3–4.4.`,
      },
      {
        id: q("gbs"),
        when: [{ questionId: q("gbs"), answer: "yes" }],
        outcome: "medical_review",
        explanation: "GBS w ciągu 6 tygodni po szczepionce zawierającej toksoid tężcowy wymaga indywidualnego rozważenia korzyści i ryzyka.",
        source: `ChPL ${config.product} 4.4.`,
      },
      {
        id: q("neurological-disease"),
        when: [{ questionId: q("neurological-disease"), answer: "yes" }],
        outcome: "defer_and_reassess",
        explanation: "Odrocz szczepienie do czasu ustalenia rozpoznania i ustabilizowania choroby neurologicznej.",
        source: `ChPL ${config.product} 4.4.`,
      },
      {
        id: q("immunosuppression"),
        when: [{ questionId: q("immunosuppression"), answer: "yes" }],
        outcome: "medical_review",
        explanation: "Immunosupresja może zmniejszać odpowiedź. HIV samo w sobie nie jest przeciwwskazaniem; potrzebna jest ocena stanu klinicznego i czasu leczenia.",
        source: `ChPL ${config.product} 4.4.`,
      },
      {
        id: q("pregnancy"),
        when: [{ questionId: "pregnancy", answer: "yes" }],
        outcome: "medical_review",
        explanation: "Produkt może być stosowany w drugim lub trzecim trymestrze zgodnie z oficjalnymi zaleceniami. Potwierdź trymestr i wskazanie; nie traktuj tego jako automatycznej kwalifikacji.",
        source: `ChPL ${config.product} 4.2 i 4.6.`,
      },
      {
        id: q("pregnancy-trimester"),
        when: [{ questionId: q("pregnancy-trimester"), answer: "no" }],
        outcome: "medical_review",
        explanation: "Nie potwierdzono drugiego lub trzeciego trymestru. Skieruj do oceny lekarskiej i aktualnych zaleceń dotyczących szczepienia w ciąży.",
        source: `ChPL ${config.product} 4.2 i 4.6.`,
      },
      {
        id: q("bleeding-risk"),
        when: [{ questionId: q("bleeding-risk"), answer: "yes" }],
        outcome: "verify_eligibility",
        explanation: "Zweryfikuj zaburzenie krzepnięcia i drogę podania. W określonych przypadkach ChPL dopuszcza podanie podskórne zgodnie z oficjalnymi zaleceniami; nie stosuj automatycznie standardowej drogi IM.",
        source: `ChPL ${config.product} 4.2–4.4.`,
      },
      {
        id: q("exposure"),
        when: [{ questionId: q("exposure"), answer: "yes" }],
        outcome: "medical_review",
        explanation: "Zranienie lub możliwa ekspozycja na tężec wymaga pilnej oceny rany, historii szczepień i ewentualnej immunoglobuliny. Nie prowadź PEP w tym algorytmie.",
        source: `ChPL ${config.product} 4.2; aktualny PSO i zasady PEP.`,
      },
      {
        id: q("proceed"),
        when: [
          { questionId: q("adult-18-plus"), answer: "yes" },
          { questionId: q("indication"), answer: "yes" },
          { questionId: q("dose-history"), answer: "no" },
          { questionId: q("prior-encephalopathy"), answer: "no" },
          { questionId: q("prior-serious-reaction"), answer: "no" },
          { questionId: q("gbs"), answer: "no" },
          { questionId: q("neurological-disease"), answer: "no" },
          { questionId: q("immunosuppression"), answer: "no" },
          { questionId: "pregnancy", answer: "no" },
          { questionId: q("bleeding-risk"), answer: "no" },
          { questionId: q("exposure"), answer: "no" },
          { questionId: "acute-severe-illness", answer: "no" },
          { questionId: "severe-allergy-to-product", answer: "no" },
          { questionId: "uncertain-allergy-history", answer: "no" },
        ],
        outcome: "proceed_to_full_assessment",
        explanation: `Wstępny przesiew nie wykazał opisanych przeszkód. ${config.product}: jedna dawka 0,5 ml domięśniowo w mięsień naramienny. ${config.scheduleNote} Przejdź do pełnej oceny farmaceutycznej, potwierdź aktualne zalecenia, historię szczepień, ChPL i uprawnienia. To nie jest automatyczna zgoda na podanie.`,
        source: `ChPL ${config.product} 4.1–4.6.`,
      },
    ],
    alwaysVerify: [
      `Aktualna polska ChPL ${config.product}, produkt ${config.productId}, punkty 4.1–4.6 i 6.4–6.6.`,
      "Produkt zawiera antygeny błonicy, tężca, krztuśca i inaktywowanego poliowirusa typów 1, 2 i 3; dawka 0,5 ml.",
      "ChPL wskazuje pojedynczą dawkę 0,5 ml jako dawkę przypominającą. Nie traktuj Tdap-IPV jako standardowego samodzielnego cyklu podstawowego.",
      config.scheduleNote,
      config.specialNote,
      config.boosterInterval,
      "U osób z nieznaną lub niepełną historią szczepień może być konieczne uzupełnienie cyklu dT po 1 i 6 miesiącach od pierwszej dawki — sprawdź konkretną ChPL i oficjalny schemat.",
      "Encefalopatia o nieznanej etiologii w ciągu 7 dni po wcześniejszej szczepionce z komponentą krztuścową jest przeciwwskazaniem do Tdap-IPV.",
      "GBS w ciągu 6 tygodni po toksoidzie tężcowym, ciężkie reakcje po wcześniejszej dawce i niestabilne choroby neurologiczne wymagają indywidualnej oceny.",
      "Ciąża: ChPL dopuszcza szczepienie w II i III trymestrze zgodnie z oficjalnymi zaleceniami; potwierdź aktualny krajowy termin.",
      "Przy małopłytkowości lub zaburzeniach krzepnięcia rozważ drogę podskórną wyłącznie zgodnie z ChPL i oficjalnymi zaleceniami; standardem jest IM w mięsień naramienny.",
      "Zranienie/ekspozycja: skieruj do osobnej pilnej oceny PEP; nie prowadź profilaktyki tężca w rutynowym algorytmie.",
      "Immunosupresja może zmniejszać odpowiedź. HIV samo w sobie nie jest przeciwwskazaniem.",
      "Zapisz nazwę i numer serii, zapewnij gotowość do leczenia anafilaksji i obserwację po szczepieniu.",
      "Nie utożsamiaj produktów Adacel Polio i Boostrix Polio: zawsze sprawdź odrębną ChPL, wskazania, przeciwwskazania i odstępy.",
    ],
    sources: [
      {
        label: `URPL — ChPL ${config.product}`,
        url: config.chplUrl,
        sections: ["4.1–4.6", "6.4–6.6"],
      },
      {
        label: "NIZP PZH — lista szczepionek i aktualnych ChPL",
        url: "https://szczepienia.pzh.gov.pl/dla-lekarzy/lista-szczepionek-oraz-chpl-do-pobrania-2/",
        sections: ["Adacel Polio", "Boostrix Polio"],
      },
    ],
    learningPoints: [
      "Tdap-IPV jest szczepionką przypominającą i łączy cztery antygeny; nie zastępuje automatycznie wszystkich dawek cyklu podstawowego.",
      "Encefalopatia w ciągu 7 dni po szczepionce z komponentą krztuścową wyklucza kolejną dawkę komponenty krztuścowej.",
      "W ciąży szczepienie Tdap-IPV w II/III trymestrze wymaga potwierdzenia aktualnych zaleceń.",
      "Zranienie i ryzyko tężca wymagają odrębnej ścieżki PEP.",
    ],
  };
}

export const tdapIpvVaccineAlgorithms: QualificationAlgorithm[] = [
  buildTdapIpvAlgorithm({
    id: "tdap-ipv-adacel-polio-adults",
    product: "Adacel Polio",
    productId: "adacel-polio-42477",
    chplUrl: "https://rejestrymedyczne.ezdrowie.gov.pl/api/rpl/medicinal-products/42477/characteristic",
    chplVersion: "2026-12-01",
    boosterInterval: "Dla Adacel Polio ChPL podaje możliwość powtarzania dawek w odstępach 5–10 lat w celu wzmocnienia odporności przeciw błonicy, tężcowi i krztuścowi; każdorazowo sprawdź oficjalne zalecenia.",
    scheduleNote: "W niepełnym/nieznanym cyklu ChPL opisuje dodatkową dawkę dT po miesiącu i trzecią dawkę dT 6 miesięcy po pierwszej dawce.",
    specialNote: "Adacel Polio ChPL dopuszcza również zastosowanie w postępowaniu z ranami, ale ten moduł APS kieruje takie przypadki do odrębnej oceny PEP.",
  }),
  buildTdapIpvAlgorithm({
    id: "tdap-ipv-boostrix-polio-adults",
    product: "Boostrix Polio",
    productId: "boostrix-polio-18229",
    chplUrl: "https://rejestrymedyczne.ezdrowie.gov.pl/api/rpl/medicinal-products/18229/characteristic",
    chplVersion: "2026-12-01",
    boosterInterval: "Dla Boostrix Polio ChPL odsyła do oficjalnych zaleceń dotyczących odstępów między dawkami przypominającymi; nie przenoś interwału 5–10 lat z Adacel Polio.",
    scheduleNote: "W niepełnym/nieznanym cyklu ChPL opisuje dwie dodatkowe dawki preparatu zawierającego dT po 1 i 6 miesiącach od pierwszej dawki.",
    specialNote: "Boostrix Polio ChPL opisuje możliwość zastosowania przy ranie u osoby z ukończonym cyklem podstawowym, z równoległą immunoglobuliną przeciwtężcową zgodnie z oficjalnymi zaleceniami; ten moduł kieruje PEP do oceny medycznej.",
  }),
];
