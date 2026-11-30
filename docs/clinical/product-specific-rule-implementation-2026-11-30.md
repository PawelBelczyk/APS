# Product-specific rule implementation — 2026-11-30

## Purpose

This note records the first code-level corrections made after the product SmPC audit. It is an implementation note, not a clinical validation report.

## Pneumococcal history

The adult pneumococcal interview is a **screening workflow**, not a product-specific qualification algorithm. Its product identifier is therefore `pneumococcal-adult-screening`; it must not be interpreted as a single shared SmPC for PCV20, PCV21, PCV13 and PPSV23.

Documented PCV20 and PCV21 history now have separate questions and separate rules:
- `prior-pcv20` / `pneumo-prior-pcv20` — Prevenar 20; the rule cites its own SmPC, including the adult single-dose schedule and the fact that the need for revaccination has not been established.
- `prior-pcv21` / `pneumo-prior-pcv21` — Capvaxive; its own SmPC must be checked. PCV20 dosing statements are not reused.

The patient-fact mapper now maps documented PCV20 and PCV21 records independently. Incomplete or patient-reported histories remain unresolved and do not produce a negative answer.

The broader pneumococcal sequence rules remain screening-level prompts based on national recommendations and require product, dates, age, risk group and the current SmPC to be reviewed before a regimen is selected. They do not authorize a dose.

## HPV schedules

Shared HPV schedule rules have been removed. The product algorithms now own their respective schedule rules:
- Gardasil 9: for first dose at age 9–14, two doses 5–13 months apart; if dose 2 is given earlier than 5 months after dose 1, a third dose is required. From age 15 at first dose, three doses at months 0, 2 and 6, with the minimum intervals described in the SmPC.
- Cervarix: for first dose at age 9–14, two doses 5–13 months apart; if dose 2 is given earlier than 5 months after dose 1, a third dose is required. From age 15 at first dose, three doses at months 0, 1 and 6.

A schedule from one HPV product must not be transferred to the other. The age threshold is based on age at the first dose.

## Verification

Regression tests were updated to cover:
- independent PCV20 and PCV21 product mapping;
- unresolved product identity in partial or patient-reported vaccination histories;
- product-specific two-dose and three-dose HPV rules.

GitHub Actions must pass on the final PR head before these code changes are considered technically verified. Passing automated tests does not establish clinical validity.

## Sources

- Prevenar 20 — official product information: https://webfiles.pfizer.com/chpl-Prevenar20
- Capvaxive — EMA product information: https://www.ema.europa.eu/en/medicines/human/EPAR/capvaxive
- Gardasil 9 — EMA Polish product information: https://www.ema.europa.eu/pl/documents/product-information/gardasil-9-epar-product-information_pl.pdf
- Cervarix — Polish Ministry of Health product information: https://www.gov.pl/attachment/e090d3b6-df5a-4e75-8f6c-30013680f2df
- NIZP PZH vaccine SmPC catalogue: https://szczepienia.pzh.gov.pl/dla-lekarzy/lista-szczepionek-oraz-chpl-do-pobrania-2/

## Safety boundary

APS remains an educational simulation. It is not a live P1/e-Karta Szczepień integration, does not independently qualify patients, and must not be used to authorize vaccination. Current official SmPCs, national guidance, the complete patient record and professional clinical judgment must be checked for each case. Independent clinical review remains necessary.
