import test from "node:test";
import assert from "node:assert/strict";
import { qualificationAlgorithms } from "../src/data/qualificationAlgorithms.ts";

test("COVID-19 adult pathway references the correct 2026/2027 MZ communication and Polish product information", () => {
  const algorithm = qualificationAlgorithms.find((item) => item.id === "covid19-adults");
  assert.ok(algorithm);
  assert.ok(algorithm.sources.some((source) =>
    source.url === "https://www.gov.pl/web/zdrowie/komunikat-nr-39-ministra-zdrowia-w-sprawie-realizacji-szczepien-przeciw-covid-19-w-sezonie-20262027"
  ));
  assert.ok(algorithm.sources.some((source) =>
    source.url === "https://www.ema.europa.eu/pl/documents/product-information/spikevax-epar-product-information_pl.pdf"
  ));
  assert.ok(!algorithm.sources.some((source) => source.url.includes("20262028")));
  assert.ok(!algorithm.sources.some((source) => source.url.endsWith("_en.pdf")));
});
