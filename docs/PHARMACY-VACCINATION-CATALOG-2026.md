# Katalog szczepień aptecznych APS — zakres 2026

**Status:** katalog zakresu prawnego i mapowanie na aktualny rejestr algorytmów. Nie jest to potwierdzenie gotowości klinicznej ani gwarancja dostępności szczepionki w każdej aptece.

## Podstawa zakresu

Podstawą jest Obwieszczenie Ministra Zdrowia z 23 grudnia 2025 r. w sprawie wykazu szczepień ochronnych przeprowadzanych w aptece, które mogą być w całości lub w części finansowane ze środków publicznych (Dz. Urz. Min. Zdrowia 2025 poz. 103). Wykaz zawiera **18 pozycji prawnych** dla osób po ukończeniu 18. roku życia:
- pozycje 1–12 objęte finansowaniem od 25.08.2025;
- pozycje 13–18 objęte finansowaniem od 01.02.2026.

Nie należy mylić 18 pozycji wykazu z liczbą pojedynczych chorób, produktów ani algorytmów. Przykładowo jedna pozycja łączy WZW A i WZW B oraz dopuszcza preparat monowalentny lub skojarzony.

## Zasady interpretacji dla APS

1. **Zakres prawny ≠ refundacja konkretnego opakowania.** Wykaz dotyczy szczepień wykonywanych w aptece, które mogą być w całości lub części finansowane publicznie. Odpłatność samej szczepionki zależy od aktualnych kryteriów refundacyjnych i pacjenta.
2. **Finansowanie usługi ≠ bezpłatny produkt.** NFZ finansuje kwalifikację i podanie w ramach właściwej umowy; nie oznacza to, że każdy preparat jest bezpłatny dla każdego pacjenta.
3. **Wykaz ≠ dostępność w każdej aptece.** Punkt musi spełniać warunki realizacji i mieć właściwą umowę. Żółta gorączka wymaga dodatkowo weryfikacji uprawnień punktu do szczepienia i wydania międzynarodowego świadectwa.
4. **Wskazanie rejestracyjne ≠ wskazanie do refundacji.** W APS należy osobno pokazać wskazanie z ChPL, zalecenia kliniczne, kryteria finansowania oraz zakres realizacji świadczenia.
5. **Obecność algorytmu ≠ gotowość kliniczna.** Wszystkie algorytmy w obecnym rejestrze mają status `draft_requires_pharmacist_review`; katalog nie może przedstawiać ich jako zatwierdzonych.

## Mapa 18 pozycji wykazu na rejestr APS

| Poz. | Szczepienie | Data objęcia finansowaniem | Powiązane algorytmy APS | Stan pokrycia |
|---:|---|---|---|---|
| 1 | COVID-19 | 25.08.2025 | `covid19-adults` | Algorytm istnieje; aktualizacja sezonowa |
| 2 | Grypa | 25.08.2025 | `influenza-adults` | Algorytm istnieje; wybór produktu/sezonu |
| 3 | KZM | 25.08.2025 | `tick-borne-encephalitis` | Algorytm istnieje; rozdzielić produkty |
| 4 | Błonica i tężec | 25.08.2025 | `td-adult-booster` | Częściowe pokrycie postaci produktu |
| 5 | Błonica, tężec, krztusiec | 25.08.2025 | `tdap-adacel-adults`, `tdap-boostrix-adults` | Algorytmy produktowe istnieją |
| 6 | HPV | 25.08.2025 | `gardasil-9`, `cervarix` | Algorytmy produktowe istnieją |
| 7 | Pneumokoki | 25.08.2025 | `pneumococci-adults` | Algorytm istnieje; złożone sekwencje |
| 8 | Półpasiec | 25.08.2025 | `shingrix` | Algorytm istnieje |
| 9 | MMR | 25.08.2025 | `priorix-mmr` | Algorytm istnieje |
| 10 | Poliomyelitis | 25.08.2025 | `polio-ipv-adults` | Szkielet rutynowy, nie PEP |
| 11 | WZW A i/lub B | 25.08.2025 | `hepatitis-a-adults`, `hepatitis-b-adults` | Brak osobnej ścieżki preparatu skojarzonego |
| 12 | RSV | 25.08.2025 | `abrysvo`, `arexvy` | Algorytmy produktowe istnieją |
| 13 | Ospa wietrzna | 01.02.2026 | `varicella-adults` | Generyczny szkielet |
| 14 | Dur brzuszny | 01.02.2026 | `typhoid-adults` | Szkielet iniekcyjny; brak Vivotif w rejestrze kwalifikacji |
| 15 | Tdap-IPV | 01.02.2026 | `tdap-ipv-adults` | Generyczny szkielet |
| 16 | MenB | 01.02.2026 | `meningococcal-b-adults` | Generyczny szkielet |
| 17 | MenACWY | 01.02.2026 | `meningococcal-acwy-adults` | Generyczny szkielet |
| 18 | Żółta gorączka | 01.02.2026 | `yellow-fever-adults` | Generyczny szkielet; wymagany uprawniony punkt |

## Priorytety uzupełnienia

### P0 — wiarygodność katalogu
- Używać tej listy jako jednego źródła zakresu 18 pozycji.
- Zachować numer pozycji i datę wejścia w finansowanie.
- Nie oznaczać algorytmu jako gotowego tylko dlatego, że ID istnieje w rejestrze.

### P1 — luki pokrycia
1. WZW A/B: osobny algorytm dla szczepionki skojarzonej i mapowanie do właściwego produktu.
2. Td: sprawdzić pełny zakres produktów objętych pozycją 4 wykazu.
3. Tdap-IPV: wybrać konkretny preparat i rozwinąć szkic w reguły produktowe.
4. Ospa, dur brzuszny, MenB, MenACWY i żółta gorączka: zastąpić `createDraft()` algorytmami produktowymi.
5. IPV: oddzielić rutynowe uzupełnianie szczepień od sytuacji ekspozycji; nie tworzyć fikcyjnej automatycznej PEP.

### P2 — dane operacyjne oddzielone od kwalifikacji klinicznej
- Kryteria refundacji i odpłatność konkretnego opakowania.
- Recepta/e-skierowanie i sposób pozyskania preparatu.
- Weryfikacja, czy apteka ma umowę i może wykonać dane świadczenie.
- Szczególne uprawnienia punktu, w tym żółta gorączka.
- Aktualność sezonu, produktu, ChPL i komunikatów bezpieczeństwa.

## Źródła urzędowe

- Obwieszczenie Ministra Zdrowia z 23.12.2025 r., Dz. Urz. Min. Zdrowia 2025 poz. 103: https://www.gov.pl/attachment/140983f6-0625-4a80-898f-d4484bd4f620
- NFZ, „Szczepienia w aptece 2026 – pełna lista szczepień dla dorosłych finansowanych przez NFZ” (05.02.2026): https://www.nfz.gov.pl/aktualnosci/aktualnosci-centrali/szczepienia-w-aptece-2026-pelna-lista-szczepien-dla-doroslych-finansowanych-przez-nfz%2C8892.html
- GIS, „Katalog szczepień dostępnych w aptekach poszerzony” (14.01.2026): https://www.gov.pl/web/gis/katalog-szczepien-dostepnych-w-aptekach-poszerzony

W razie rozbieżności pierwszeństwo ma aktualny akt prawny i obowiązujące zarządzenia NFZ, a nie opis informacyjny.
