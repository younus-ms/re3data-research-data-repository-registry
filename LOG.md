# Project log — re3data research data repository registry (Open Data, one source)

**Date:** 26 December 2026
**Requested by:** Mohamed, via Instinct (Open Data project, one full bilingual analysis-and-simulation app per source; this is the re3data source, built to the shape of the WHO pilot in the same folder).
**Delivered:** `re3data-Repositories.html` + source + README (AR/EN) + this log + CODE-GUIDE.md + 12 screenshots, in a new subfolder of the «Open Data» Drive folder.

## 1. Source check (before building)
- `https://www.re3data.org/` reachable on 26 Dec 2026. The registry is run by KIT and Purdue University Libraries.
- The official **daily data export** answered: `https://www.re3data.org/export/re3data-repositories.zip` — 7,427,542 bytes, 3,553 XML files, 36 MB unpacked, re3data metadata schema 4.0 (August 2023, doi:10.48440/re3.014).
- The REST API (`/api/v40/repositories`, `/api/v40/repository/{id}`) also answers and returns the same records one at a time. The full export was used because it is one request instead of 3,553 and is the source's own published file.
- Licence: **CC0 1.0** for the database entries, **CC BY 4.0** for other site content. **No commercial restriction.** Read from `/terms` and `/data` on 26 Dec 2026.
- `/analytics` is behind a bot check ("cat-a-log" interstitial). Not needed; not used.

## 2. Egypt: the finding that shaped the build
Egypt has **one** record: `r3d100011021` "Egypt's Information Portal", Egyptian Cabinet IDSC, added 2014-09-15, last updated 2024-12-11, `<r3d:offline>2024</r3d:offline>`, and its own description reads "This repository is no longer available."

So Egypt has **zero active repositories** in this registry. The app says this on the overview screen, in the sources screen, in analyses 11–12 and 52, and points to the other projects in the same Drive folder that do cover Egypt. The peer set (Saudi Arabia 2, Morocco 0, Jordan 0, Türkiye 4, South Africa 22) is shown next to it.

## 3. Data errors and traps caught by the checks
1. **The export is called "all online repositories" but contains 486 records with an end date** (392 `offline`, 94 `closed`), 83 of them dated 2026. A naive "the registry has 3,553 repositories" statement is wrong: 3,067 are active. The app separates the two everywhere.
2. **Country counting.** 3,038 `institutionCountry` mentions say USA, but only 1,030 records have a US first institution. Counting every institution would have overstated the United States threefold. The app counts each record once, by its first institution, and says so.
3. **Two codes are not countries.** `EEC` (171 records) and `AAA` (124) are re3data's codes for European bodies and international organisations. Counting them as countries gives 79 instead of 77.
4. **21 records carry both a `closed` and an `offline` date** inside `endDate`, in that order. Taking the first date gives 73 closures in 2026; taking `offline` gives 83. The app uses `offline` and states the rule. This is the discrepancy the verification script found first (73 vs 83), and fixing it is why the check exists.
5. **Expired certificates.** 257 records name a certificate, but 3 name only certificates that ended before 2026 (one CoreTrustSeal ended 2 November 2025). The app reports both 257 and the ceiling of 254.
6. **191 records say "no longer available" in their description**, and all 191 carry an end date: the field and the text agree, so the field is what was counted.
7. **One record has no institution at all**, so it has no country; it is excluded from country counts and included in the total.
8. **Four repository names appear twice** verbatim (EarthChem Library, Brainlife, DIAS, REDATA). They may be different repositories sharing a name; nothing was deleted, the count is reported.
9. **Founding years** run back to 1773 (a Göttingen collection) and 1899 (Phonogrammarchiv); 1,413 records have no usable founding year.

## 4. Build
- Single self-contained HTML (~841 KB): shell + CSS + engine + 104 analyses + the snapshot embedded as JSON.
- Reused the visual language of the WHO pilot (same CSS system, card / analysis / explanation patterns), with additions: a scenario panel for the simulation, a country-gap table, and a repository-level table.
- Bilingual AR/EN with a configurable default language (localStorage), full RTL.
- 37 plain explanations on screens, charts, tables and controls, plus 104 on the analyses: every one has all four parts in both languages.
- Six screens: overview, series, comparison, simulation, 104 analyses, sources and method.
- Missing years are true zeros or named gaps; projections print their formula and are labelled as projections.
- CSV export on the series, comparison and sources screens.
- Built-in self-test (`?selftest=1`) and a figures mode (`?figures=1`) used by `verify.py`.

## 5. Checks performed
1. **Self-test in headless Chrome:** 0 JS errors; 6 screens × 2 languages; 104 analyses rendered in each language; 104 explanation blocks per language; 27 charts; 37 tables; 264 control steps; no empty screen.
2. **Independent figure check:** `verify.py` parses the raw XML with regex only, recomputes 48 figures, renders the page in headless Chrome and compares: **48/48 match** (`data/verification.json`).
3. **Visual check:** 12 screenshots (6 screens × AR/EN) inspected. Fixed after inspection: missing Arabic/English names for 13 regional countries that showed as ISO codes; the metric heading printing "records" instead of "Record count"; the licence-read date reordering under RTL bidi; prose em dashes replaced with commas; the founding-year count aligned to one definition (1,413).
4. **Text check:** every figure in every analysis is computed at render time from the snapshot, so no conclusion can drift from the data. No causal claim is made anywhere; analyses 27 and 28 state explicitly that they are descriptive.

## 6. Known limits (stated in the app too)
- No data volume, user or download figures per repository: the registry does not publish them.
- No time series of a repository's attributes: only the current state is stored, so you cannot tell when a DOI or certificate was added.
- `entryDate` is the registry entry date, not the repository's founding date.
- `lastUpdate` keeps only the latest date, and 1,477 records were updated in 2026 alone, the shape of a review campaign rather than routine maintenance.
- 40% of records have no founding year; the founding series is incomplete by nature.
- Closure reasons are not recorded, so closure rates measure review activity as much as repositories disappearing.

## 7. Files
`re3data-Repositories.html`, `README.md`, `LOG.md`, `CODE-GUIDE.md`, `shots/` (12 PNG), `build/` (shell, css, app1–5, ana1–5, build_snapshot.py, checks.py, build.py), `data/snapshot.json`, `data/re3data-repositories.zip` (the official export as downloaded), `data/verification.json`, `verify.py`, and the source zip.

## 8. Next
- Mohamed to open the file and say whether this shape holds for the remaining sources.
- If the export grows, re-running `build/build_snapshot.py` and `verify.py` regenerates the app and the check in one step.
