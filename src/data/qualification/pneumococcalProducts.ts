/**
 * Product-level pneumococcal vaccine registry.
 *
 * Registration/SmPC eligibility, national recommendations, APS workflow scope
 * and current Polish market availability are deliberately separate dimensions.
 * Market observations are snapshots, not guarantees of stock at a wholesaler.
 */
export type PneumococcalProductId =
  | "prevenar-13"
  | "vaxneuvance"
  | "prevenar-20"
  | "capvaxive"
  | "pneumovax-23"
  | "synflorix";

export type PneumococcalMarketStatus =
  | "regular-retail-observed"
  | "limited-retail-observed"
  | "central-procurement-not-regular-retail"
  | "supply-constrained-retail-observed"
  | "manufacturer-supply-stopped-stock-may-remain"
  | "pediatric-retail-observed";

export type PneumococcalProductProfile = {
  id: PneumococcalProductId;
  brand: string;
  valency: 10 | 13 | 15 | 20 | 21 | 23;
  vaccineType: "PCV" | "PPSV";
  labelAge: {
    minimumAgeDays: number;
    maximumAgeMonths?: number;
    adultMinimumAgeYears?: number;
    adultIndication: boolean;
    note: string;
  };
  adultWorkflowScope: boolean;
  market: {
    status: PneumococcalMarketStatus;
    observedAt: "2026-11-30";
    note: string;
    sources: string[];
  };
  smpc: {
    source: string;
    sectionsToReview: string[];
    reviewedAt: "2026-11-30";
  };
};

const commonSections = ["4.1", "4.2", "4.3", "4.4", "4.5", "4.6", "4.8", "6.1", "6.4", "6.5", "6.6"];

export const pneumococcalProductProfiles: readonly PneumococcalProductProfile[] = [
  {
    id: "prevenar-13",
    brand: "Prevenar 13",
    valency: 13,
    vaccineType: "PCV",
    labelAge: { minimumAgeDays: 42, adultMinimumAgeYears: 18, adultIndication: true, note: "ChPL obejmuje niemowlęta od 6. tygodnia życia, dzieci, młodzież i dorosłych; dla dorosłych wskazanie od 18 lat. Zweryfikuj właściwy schemat dla wieku i wcześniejszych dawek." },
    adultWorkflowScope: true,
    market: {
      status: "regular-retail-observed",
      observedAt: "2026-11-30",
      note: "Wyraźna obecność w monitorowanych aptekach; obserwacja agregatora nie gwarantuje stanu konkretnej hurtowni.",
      sources: ["https://www.gdziepolek.pl/kategorie/szczepionki-przeciw-pneumokokom", "https://szczepienia.pzh.gov.pl/dla-lekarzy/lista-szczepionek-oraz-chpl-do-pobrania-2/"],
    },
    smpc: { source: "https://www.ema.europa.eu/pl/documents/product-information/prevenar-13-epar-product-information_pl.pdf", sectionsToReview: commonSections, reviewedAt: "2026-11-30" },
  },
  {
    id: "vaxneuvance",
    brand: "Vaxneuvance",
    valency: 15,
    vaccineType: "PCV",
    labelAge: { minimumAgeDays: 42, adultMinimumAgeYears: 18, adultIndication: true, note: "ChPL obejmuje populację pediatryczną od 6. tygodnia życia oraz dorosłych od 18 lat. Wiek i schemat należy interpretować według aktualnej ChPL." },
    adultWorkflowScope: true,
    market: {
      status: "central-procurement-not-regular-retail",
      observedAt: "2026-11-30",
      note: "Źródło eksperckie opisuje zakup centralny do realizacji PSO i brak regularnej dostępności na rynku aptecznym; pojedyncze oferty lub śladowe wskazania w agregatorach nie oznaczają regularnej dystrybucji detalicznej.",
      sources: ["https://www.mp.pl/szczepienia/ekspert/pneumokoki_ekspert/pneumo-schemat/444326,jak-optymalnie-realizowac-profilaktyke-inwazyjnej-choroby-pneumokokowej-u-doroslych", "https://www.gdziepolek.pl/atc/J07AL/szczepionki-przeciw-pneumokokom"],
    },
    smpc: { source: "https://www.ema.europa.eu/en/medicines/human/EPAR/vaxneuvance", sectionsToReview: commonSections, reviewedAt: "2026-11-30" },
  },
  {
    id: "prevenar-20",
    brand: "Prevenar 20",
    valency: 20,
    vaccineType: "PCV",
    labelAge: { minimumAgeDays: 42, adultMinimumAgeYears: 18, adultIndication: true, note: "ChPL obejmuje dzieci od 6. tygodnia życia oraz dorosłych od 18 lat. ChPL dla dorosłych opisuje pojedynczą dawkę 0,5 ml; nie ustalono potrzeby rutynowego ponownego szczepienia kolejną dawką Prevenar 20." },
    adultWorkflowScope: true,
    market: {
      status: "regular-retail-observed",
      observedAt: "2026-11-30",
      note: "Wyraźna obecność w monitorowanych aptekach.",
      sources: ["https://www.gdziepolek.pl/kategorie/szczepionki-przeciw-pneumokokom", "https://szczepienia.pzh.gov.pl/dla-lekarzy/lista-szczepionek-oraz-chpl-do-pobrania-2/"],
    },
    smpc: { source: "https://webfiles.pfizer.com/chpl-Prevenar20", sectionsToReview: commonSections, reviewedAt: "2026-11-30" },
  },
  {
    id: "capvaxive",
    brand: "Capvaxive",
    valency: 21,
    vaccineType: "PCV",
    labelAge: { minimumAgeDays: 730, adultMinimumAgeYears: 18, adultIndication: true, note: "Wskazanie dla dorosłych od 18 lat oraz określone zastosowanie u dzieci i młodzieży od 2 lat. EMA opisuje także określone zastosowanie u dzieci i młodzieży 2–17 lat po ukończeniu podstawowego schematu pediatrycznego; nie przenosić zasad PCV20." },
    adultWorkflowScope: true,
    market: {
      status: "limited-retail-observed",
      observedAt: "2026-11-30",
      note: "Produkt jest notowany w polskich aptekach, ale jego obecność w monitorowanych aptekach jest niska; potwierdzić realną dostępność przed planowaniem.",
      sources: ["https://www.gdziepolek.pl/kategorie/szczepionki-przeciw-pneumokokom", "https://www.mp.pl/szczepienia/ekspert/pneumokoki_ekspert/pneumo-schemat/444326,jak-optymalnie-realizowac-profilaktyke-inwazyjnej-choroby-pneumokokowej-u-doroslych"],
    },
    smpc: { source: "https://www.ema.europa.eu/pl/documents/product-information/capvaxive-epar-product-information_pl.pdf", sectionsToReview: commonSections, reviewedAt: "2026-11-30" },
  },
  {
    id: "pneumovax-23",
    brand: "Pneumovax 23",
    valency: 23,
    vaccineType: "PPSV",
    labelAge: { minimumAgeDays: 730, adultMinimumAgeYears: 18, adultIndication: true, note: "ChPL obejmuje osoby od 2 lat; w dorosłej ścieżce APS uwzględniaj osoby od 18 lat. Szczególne zasady ponownego szczepienia i minimalnych odstępów należy sprawdzać w punkcie 4.2; nie utożsamiać ich z odstępami w krajowych schematach sekwencyjnych." },
    adultWorkflowScope: true,
    market: {
      status: "manufacturer-supply-stopped-stock-may-remain",
      observedAt: "2026-11-30",
      note: "Produkt jest zarejestrowany, ale według aktualnego przeglądu eksperckiego coraz trudniej dostępny; nie zakładaj stałej dostępności w aptece ani hurtowni. Wymaga potwierdzenia stanu na dzień planowania.",
      sources: ["https://www.mp.pl/szczepienia/ekspert/pneumokoki_ekspert/pneumo-schemat/444326,jak-optymalnie-realizowac-profilaktyke-inwazyjnej-choroby-pneumokokowej-u-doroslych", "https://www.gdziepolek.pl/atc/J07AL/szczepionki-przeciw-pneumokokom"],
    },
    smpc: { source: "https://rejestrymedyczne.ezdrowie.gov.pl/api/rpl/medicinal-products/21888/characteristic", sectionsToReview: commonSections, reviewedAt: "2026-11-30" },
  },
  {
    id: "synflorix",
    brand: "Synflorix",
    valency: 10,
    vaccineType: "PCV",
    labelAge: { minimumAgeDays: 42, maximumAgeMonths: 60, adultIndication: false, note: "ChPL: niemowlęta od 6. tygodnia życia i dzieci do ukończenia 5 lat. Brak wskazania dla dorosłych." },
    adultWorkflowScope: false,
    market: {
      status: "pediatric-retail-observed",
      observedAt: "2026-11-30",
      note: "Produkt pediatryczny, obecny w zestawieniach aptecznych; wykluczony z dorosłej ścieżki APS niezależnie od dostępności.",
      sources: ["https://www.gdziepolek.pl/kategorie/szczepionki-przeciw-pneumokokom", "https://szczepienia.pzh.gov.pl/dla-lekarzy/lista-szczepionek-oraz-chpl-do-pobrania-2/"],
    },
    smpc: { source: "https://www.ema.europa.eu/pl/documents/product-information/synflorix-epar-product-information_pl.pdf", sectionsToReview: commonSections, reviewedAt: "2026-11-30" },
  },
] as const;

export const adultPneumococcalProductProfiles = pneumococcalProductProfiles.filter(
  (product) => product.adultWorkflowScope && product.labelAge.adultIndication,
);

export function getPneumococcalProductProfile(id: PneumococcalProductId) {
  return pneumococcalProductProfiles.find((product) => product.id === id);
}
