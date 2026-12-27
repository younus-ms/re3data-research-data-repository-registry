# CODE-GUIDE — how `re3data-Repositories.html` is built

Every part of the app, in the order the file runs. Read it top to bottom and you have the whole program.

## 1. The shell — `build/shell.html`
Plain HTML with five placeholders: `/*CSS*/`, `/*DATA*/`, `/*APP*/`, `/*ANA*/`, `/*BOOT*/`.

- `<header class="top">` holds the title, the language switch (`data-lang="ar|en"`) and the default-language select (`data-deflang`).
- `<nav class="tabs" id="tabs">` is filled by `renderTabs()`.
- `<main><div class="wrap" id="view">` is the only region that changes when you switch screens.
- `<script id="re3-data" type="application/json">` holds the whole snapshot. It is a data block, not code, so nothing in it can execute.
- `<div class="toast" id="toast">` shows the "downloaded" message.

## 2. The style — `build/who.css` + `build/app.css`
`who.css` is the visual system already approved in the WHO pilot: colour tokens (`--accent`, `--surface`, `--line`), a type scale (`--t-1`…`--t-7`), spacing scale, and the components — `.card`, `.kpi`, `.fig`, `.ana`, `.concl`, `.formula`, `.explain`, `.scroll` tables, `.idx` index chips, `.posbar`.

`app.css` adds what this source needs: `.eg-box` (the Egypt panel), `.scn` (a simulation scenario), `.tag` (running/closed/true-zero labels), `.srcgrid` (the sources blocks), `.kv` (key/value tables), `.mono` (URLs and identifiers).

## 3. The data — `build/build_snapshot.py` → `data/snapshot.json`
1. Unzips `data/re3data-repositories.zip` into `data/raw/` (3,553 files, one per repository).
2. `parse(path)` reads one XML file with lxml and returns a flat record: identifier, name, URL, description, type, provider type, content types, languages, keywords, subjects (root and full), institutions (name, country, type, responsibility), `startDate`, `endDate` (offline or closed), `entryDate`, `lastUpdate`, access and upload types, restrictions, licences, software, API types, PID systems, certificates and their end dates, metadata standards, quality-management status, policy count, funders.
3. Derived flags per record: `online` (no end date), `openData`, `restricted`, `hasDOI`, `anyPID`, `cert`, `certExpired`, `api`, `qm`, `licCC`, `fees`, `softwareContent`, `multiSubject`.
4. Aggregates: entries per year, cumulative, closures, updates, founding years, per-country series for the 26 regional countries, country table, distributions (types, subjects, content, PIDs, software, certificates, licences, metadata standards, APIs, institution types, languages, access, upload), cross-tabs by type and by subject, cohort survival, and the region's 39 full records.
5. `repoIndex` is one array per record with 23 fixed positions — the app's single source for every count:

| # | field | # | field |
|---|---|---|---|
| 0 | id | 12 | quality management |
| 1 | name | 13 | CC/PD licence |
| 2 | country (first institution) | 14 | number of subjects |
| 3 | entry year | 15 | start year |
| 4 | first type | 16 | end year |
| 5 | open access | 17 | last update year |
| 6 | DOI | 18 | number of content types |
| 7 | certificate | 19 | fee required |
| 8 | running | 20 | accepts software |
| 9 | restricted | 21 | two or more root subjects |
| 10 | open deposit | 22 | only expired certificates |
| 11 | API | | |

## 4. The engine — `build/app1.js`
- `D`, `META`, `YEARS`, `R`, `DIST`, `FL`, `EXTRA` are bound from the embedded JSON. `N` is the record count.
- `CNAME` maps the 77 country codes plus `EEC`/`AAA` to English and Arabic names; `SUBJ` and `TYPES` do the same for subjects and repository types.
- Language: `LANG`, `t(ar,en)`, `cname`, `sname`, `tname`, persisted in `localStorage` under `re3.lang` and `re3.deflang`.
- Numbers: `fmt`, `pct`, `share`, `sgn`, `median`, `sum`. Numbers are Western digits in both languages.
- Derived: `rowsWhere`, `byCountry`, `cstat(code)`, `yearSeries`, `seriesArr`, `cumulative`, `countryList` (excludes `EEC`, `AAA` and the empty code), `regionRows`, `regCode`.
- Charts, hand-written SVG, no library: `svgLine` (null leaves a real gap), `svgBarsV` (vertical bars, zero baseline), `svgBarsH` (horizontal bars, zero baseline), `legend`.
- Small builders: `cap`, `formula`, `concl`, `note`, `figCard`, `figs`, `table`, `num`.
- The last line sets one definition of "no usable founding year" so every screen prints the same number.

## 5. The explanations — `build/app2.js`, `app2b.js`, `app2c.js`
- `EX` holds 37 entries keyed `screen:*`, `chart:*`, `table:*`, `ctl:*`, `box:*`, `kpi:*`. Each has `what`, `ana`, `where`, `why`, and each part is `[Arabic, English]`.
- `explainHtml(e)` renders them as a collapsed `<details class="explain">` with the four labelled parts.
- `ex(key)` looks one up. Analyses carry their own `ex` object and are rendered by `anaExplain` in `app5.js`.

## 6. The screens — `build/app3.js`, `app4.js`
- `TABS` defines the six screens; `state` holds the current screen, the chosen series, group, metric and the simulation inputs.
- `viewOverview()` — ten `kpi()` cards (each with its own explanation), the Egypt panel, records-added bars, the cumulative line, and the regional coverage table.
- `viewSeries()` — `seriesDef()` defines the five series (field, cumulative or not, chart type, source field); the group selector switches between the world, the region and one country; the table prints the year, the count, the running total and the year's status (complete / partial / true zero).
- `viewCompare()` — the metric selector drives the horizontal bars; the full table adds the gap to the top country; the third table lists all 39 regional repositories with their status flags.
- `viewSimulate()` — three scenarios, each with inputs, outputs, the printed formula and a projection note: registry size at a horizon, Egypt to a target (with the reverse rate), and expected attributes at an assumed count.
- `viewSources()` — source and citation, download path with the pull date, licence table (CC0 / CC BY 4.0, no commercial restriction), counting rules, data-quality notes, limits, the verification summary, and CSV buttons.

## 7. The analyses — `build/ana1.js` … `ana5.js`
`ana({sec, t, s, run, ex})` appends one analysis. `run()` returns `{html, f, as, cn}`: the body, the formula with real numbers, the assumption, the conclusion. Because every figure is computed inside `run()` from `R` at render time, a conclusion cannot drift from the data.

- `ana1` — 1–10, the registry itself.
- `ana2` — 11–20, Egypt and the region (including the single Egyptian record, field by field).
- `ana3` — 21–30, openness and access, plus PID systems.
- `ana4` — 31–40, infrastructure, types and subject geography.
- `ana5` — 41–52, subjects, time, quality and the Egypt scorecard.
- `ana6` — 53–68, growth over time and the region in depth.
- `ana7` — 69–83, openness by type and subject, licences, fees and conditions.
- `ana8` — 84–104, metadata, breadth, freshness, closures and the closing scorecards.
- `ana6` — 53–68, annual growth, concentration over time and the region in depth.
- `ana7` — 69–83, openness by type and subject, licences, fees and conditions.
- `ana8` — 84–104, metadata, breadth, freshness, closures and the closing scorecards.

## 8. The wiring — `build/app5.js`
- `viewAnalyses()` renders the index (six sections, numbered chips), the search box and the cards; `applyAnaFilter()` filters on a normalised Arabic/Latin query.
- `csvRows(which)` builds the CSV for `series`, `compare`, `region`, `countries`, `years` and `all`; `csvDownload` writes UTF-8 with a BOM.
- `renderHead`, `renderTabs`, `renderFoot`, `setLang`, `setDefLang`, `toast`.
- `view()` picks the screen, `render()` writes it into `#view`, `setHash`/`readHash` keep `#screen` and `#a12` links working.
- One delegated `click` handler (tabs, language, CSV, index links) and one `change` handler (every select and number input).
- `figureSet()` returns the 48 named figures used by `verify.py`.
- `boot()` reads `?lang`, renders, and runs `selfTest()` on `?selftest=1` or prints the figures block on `?figures=1`.
- `selfTest()` walks the six screens in both languages, opens every explanation, exercises every control, and writes a JSON report into `<pre id="selftest">`.

## 9. Build and verify
```
python3 build/build_snapshot.py   # raw XML -> data/snapshot.json
python3 build/checks.py           # data-quality probes quoted in LOG.md
python3 build/build.py            # shell + css + data + scripts -> re3data-Repositories.html
python3 verify.py                 # independent recomputation + headless browser compare
bash build/shots.sh               # 12 screenshots
```
`verify.py` shares no code with the app or with `build_snapshot.py`: it reads the XML with regular expressions and compares its own numbers with the block the page prints.
