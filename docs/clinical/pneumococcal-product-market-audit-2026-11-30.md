# Pneumococcal product registry and Polish market snapshot — 2026-11-30

## Scope

This change separates four independent concepts:
1. marketing authorisation / SmPC age indication;
2. Polish national recommendations (PSO and specialist recommendations);
3. APS adult workflow scope;
4. observed market availability in Poland.

The product registry is not a qualification algorithm and does not select or authorise a vaccine dose.

## Products

| Product | Type | SmPC scope relevant to registry | Adult APS scope | Polish market observation (2026-11-30) |
|---|---|---|---|---|
| Prevenar 13 | PCV13 | Paediatric use from 6 weeks and adult indication from 18 years | Yes | Regular retail presence observed |
| Vaxneuvance | PCV15 | Paediatric use from 6 weeks and adult indication from 18 years | Yes | Central procurement / not regular retail distribution |
| Prevenar 20 | PCV20 | Paediatric use from 6 weeks and adult indication from 18 years | Yes | Regular retail presence observed |
| Capvaxive | PCV21 | Adult indication from 18 years; also a defined 2–17-year-old group previously completing primary paediatric vaccination | Yes | Retail listings observed, low pharmacy coverage |
| Pneumovax 23 | PPSV23 | Indication from 2 years | Yes | Supply-constrained retail presence; product increasingly difficult to obtain |
| Synflorix | PCV10 | From 6 weeks to under 5 years | No | Paediatric retail listings observed; excluded from adult APS workflow |

Exact product information must be checked in the linked current SmPC, especially sections 4.1–4.6. The code stores minimum paediatric ages in days to avoid rounding the 6-week threshold to two calendar months.

## Availability evidence and limitations

- The PZH vaccine/SmPC catalogue lists all six products as pneumococcal vaccines: https://szczepienia.pzh.gov.pl/dla-lekarzy/lista-szczepionek-oraz-chpl-do-pobrania-2/
- The expert review dated 22.07.2026 reports PCV13, PCV20 and PCV21 available for adults in Poland; Vaxneuvance centrally procured for PSO and not normally available in retail pharmacies; Pneumovax 23 registered but increasingly difficult to obtain: https://www.mp.pl/szczepienia/ekspert/pneumokoki_ekspert/pneumo-schemat/444326,jak-optymalnie-realizowac-profilaktyke-inwazyjnej-choroby-pneumokokowej-u-doroslych
- Pharmacy aggregator listings on 30.11.2026 show regular listings for Prevenar 13 and Prevenar 20, low coverage for Capvaxive, Vaxneuvance and Pneumovax 23, and listings for paediatric Synflorix: https://www.gdziepolek.pl/kategorie/szczepionki-przeciw-pneumokokom
- For Pneumovax 23, the 22.07.2026 expert review says the registered product is increasingly difficult to obtain. This supports a supply-constrained status, not a categorical claim that the manufacturer's supply has stopped: https://www.mp.pl/szczepienia/ekspert/pneumokoki_ekspert/pneumo-schemat/444326,jak-optymalnie-realizowac-profilaktyke-inwazyjnej-choroby-pneumokokowej-u-doroslych

These are not equivalent evidence types. A pharmacy listing can reflect residual stock; a PZH catalogue entry or EU marketing authorisation does not prove active commercial supply; a central procurement route is not ordinary pharmacy retail availability. Availability must be rechecked at the time of use and cannot be inferred from SmPC status.

## SmPC references

- Prevenar 13: https://www.ema.europa.eu/pl/documents/product-information/prevenar-13-epar-product-information_pl.pdf
- Vaxneuvance: https://www.ema.europa.eu/en/medicines/human/EPAR/vaxneuvance (select current Polish product information)
- Prevenar 20: https://webfiles.pfizer.com/chpl-Prevenar20
- Capvaxive: https://www.ema.europa.eu/pl/documents/product-information/capvaxive-epar-product-information_pl.pdf
- Pneumovax 23: https://rejestrymedyczne.ezdrowie.gov.pl/api/rpl/medicinal-products/21888/characteristic
- Synflorix: https://www.ema.europa.eu/pl/documents/product-information/synflorix-epar-product-information_pl.pdf

The registry records source locations and sections for review; it does not claim that every rule in every section has undergone full product-by-product clinical validation in this commit.

## Safety and implementation boundary

- Five adult-indicated products remain in the adult pneumococcal product registry: PCV13, PCV15, PCV20, PCV21 and PPSV23.
- Synflorix is retained in the reference catalogue but excluded from the adult APS workflow because its SmPC has no adult indication.
- PCV and PPSV rules must remain separate. PCV20 single-dose statements must not be copied to PCV21, PCV15, PCV13 or PPSV23.
- PPSV23 repeat-dose intervals in its SmPC must not be confused with intervals in national PCV/PPSV sequential recommendations.
- Market availability is metadata only; it must never change clinical eligibility or produce an automatic product recommendation.
- APS remains an educational simulation. This registry is not an independent clinical validation and must not authorise vaccination.
