# Adult pneumococcal sequence assessment — product-specific rules (2026-11-30)

## What this implementation does

`src/data/qualification/pneumococcalAdultSequences.ts` adds a conservative, deterministic assessment of adult pneumococcal vaccination history. It is exposed through `algorithms/pneumococci.ts`.

It is deliberately separate from the shared interview questions and from the product registry. It returns candidate product options for subsequent review; it does not select, prescribe, qualify, or authorise a vaccine dose.

## Product-specific pathways

| Documented prior history | Candidate pathway in this implementation | Evidence basis |
|---|---|---|
| No previous pneumococcal dose | PCV20 or PCV21 as one-dose options; PCV13 or PCV15 only as the first part of a sequential pathway | Polish PSO 2027 / expert recommendations; separate SmPC for each product |
| PCV13 only | PPSV23 after the standard 12-month interval; ≥8 weeks only for specified high-risk groups | Adult expert recommendations; not a universal ChPL interval |
| PCV15 only | PPSV23 as sequential completion after applicable interval | Adult expert recommendations; availability and local procurement must be checked |
| PPSV23 only | PCV20 or PCV21 after at least 12 months | Adult expert recommendations; verify current product SmPC |
| PCV20 only | No routine additional dose identified by this screening module | Prevenar 20 SmPC section 4.2 says need for revaccination has not been established |
| PCV21 only | No automatic further dose; review its own SmPC and full clinical context | Capvaxive SmPC; do not inherit PCV20 text |
| Mixed or multiple products, PCV10/PCV7, HSCT | Specialist review | Complex/exceptional histories are outside the simplified adult sequence engine |

## Important separation: SmPC versus recommendations

The 12-month interval (and the conditional ≥8-week interval) in sequential PCV/PPSV pathways comes from adult vaccination recommendations, not from a universal interval rule shared by every product's SmPC.

The PPSV23 SmPC has its own section 4.2 rules for repeat PPSV23 administration, including restrictions on intervals shorter than 3 years and specific circumstances for revaccination. This implementation intentionally does **not** automate repeat PPSV23 dosing. It must not be inferred from the PCV→PPSV or PPSV→PCV sequence rules.

The adult recommendations used as the current Polish basis include:
- PSO 2027: vaccination recommended for adults after completing age 50 and for adults after completing age 19 with risk factors; PCV21 is listed as an alternative to PCV20.
- Expert review, 22.07.2026: adult sequence options by previous PCV13/PPSV23 history, PCV20/PCV21 one-dose options, PCV15 + PPSV23 and the special ≥8-week interval for selected high-risk groups.
- PZH adult information: historical Polish PCV13 + PPSV23 / PCV20 pathways. Where older PZH information differs from the newer PSO 2027 and 2026 expert update, the current dated source must be used and the difference retained in the audit trail.

## Safety behaviour

The evaluator returns no candidate product when:
- age is under 19 or the patient does not meet the age/risk recommendation threshold;
- vaccine history is incomplete or undocumented;
- dates are invalid or in the future;
- HSCT is reported;
- a paediatric-only product or mixed/complex history is present;
- the interval is shorter than the applicable recommendation threshold.

It does not interpret missing data as a negative answer. It does not infer a product from valency alone. It never uses market availability as a clinical eligibility condition.

## Test coverage

`tests/pneumococcal-adult-sequences.test.mjs` covers:
- age/risk boundaries;
- unknown history;
- unvaccinated adult options;
- PCV13→PPSV23 and PCV15→PPSV23;
- standard and conditional shortened intervals;
- PPSV23→PCV20/PCV21;
- separate PCV20 and PCV21 handling;
- HSCT, mixed histories, paediatric PCV10 and invalid/future dates.

## Sources

- PSO 2027 overview: https://www.mp.pl/szczepienia/programszczepien/polska/452584,co-nowego-w-pso-na-2027-rok
- Adult pneumococcal sequence recommendations (22.07.2026): https://www.mp.pl/szczepienia/ekspert/pneumokoki_ekspert/pneumo-schemat/444326,jak-optymalnie-realizowac-profilaktyke-inwazyjnej-choroby-pneumokokowej-u-doroslych
- PZH pneumococcal adult recommendations: https://szczepienia.pzh.gov.pl/szczepionki/pneumokoki/
- PZH current vaccine/SmPC catalogue: https://szczepienia.pzh.gov.pl/dla-lekarzy/lista-szczepionek-oraz-chpl-do-pobrania-2/
- Prevenar 20 SmPC: https://webfiles.pfizer.com/chpl-Prevenar20
- Capvaxive product information: https://www.ema.europa.eu/en/medicines/human/EPAR/capvaxive
- Vaxneuvance product information: https://www.ema.europa.eu/en/medicines/human/EPAR/vaxneuvance
- Pneumovax 23 SmPC: https://rejestrymedyczne.ezdrowie.gov.pl/api/rpl/medicinal-products/21888/characteristic
- Prevenar 13 product information: https://www.ema.europa.eu/en/medicines/human/EPAR/prevenar-13

## Validation boundary

Passing automated tests and TypeScript/build checks validates implementation behaviour, not the clinical correctness of the underlying recommendations. The source mapping and all product SmPC sections still require independent clinical review before any real-world use. APS remains an educational simulation.
