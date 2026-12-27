/* Part 5: analysis registry, card rendering, CSV, router, boot, self-test, figure set. */

var ANA = [];
var SECS = [
  { id: "A", ar: "السجل نفسه", en: "The registry itself" },
  { id: "B", ar: "مصر والمنطقة", en: "Egypt and the region" },
  { id: "C", ar: "الانفتاح والوصول", en: "Openness and access" },
  { id: "D", ar: "البنية التحتية", en: "Infrastructure" },
  { id: "E", ar: "التخصص والجغرافيا", en: "Subjects and geography" },
  { id: "F", ar: "الزمن والجودة", en: "Time and quality" }
];
function ana(o) { o.n = ANA.length + 1; ANA.push(o); return o; }

function anaBody(a) {
  var r = a.run();
  var h = r.html || "";
  if (r.f) h += formula(r.f);
  if (r.as) h += cap("<b>" + t("الافتراض", "Assumption") + ":</b> " + r.as);
  if (r.cn) h += concl(r.cn);
  return h;
}
function anaExplain(a) {
  var e = a.ex;
  return '<details class="explain"><summary>' + t("شرح مبسط", "Plain explanation") + '</summary><div class="ex-body">' +
    '<p><span class="ex-l">' + t("ما الذي يقيسه", "What it measures") + "</span>" + t(e.what[0], e.what[1]) + "</p>" +
    '<p><span class="ex-l">' + t("مثال من الحياة", "An everyday analogy") + "</span>" + t(e.ana[0], e.ana[1]) + "</p>" +
    '<p><span class="ex-l">' + t("من أين تأتي الأرقام", "Where the numbers come from") + "</span>" + t(e.where[0], e.where[1]) + "</p>" +
    '<p><span class="ex-l">' + t("لماذا يهم", "Why it matters") + "</span>" + t(e.why[0], e.why[1]) + "</p>" +
    "</div></details>";
}
function anaCard(a) {
  return '<section class="ana" id="a' + a.n + '" data-n="' + a.n + '" data-sec="' + a.sec + '">' +
    '<div class="ana-h"><span class="ana-n" aria-hidden="true">' + a.n + "</span>" +
    '<div class="ana-ht"><div class="ana-t">' + esc(t(a.t[0], a.t[1])) + "</div>" +
    '<div class="ana-s">' + esc(t(a.s[0], a.s[1])) + "</div></div></div>" +
    '<div class="ana-b">' + anaBody(a) + "</div>" + anaExplain(a) + "</section>";
}
function normQ(s) {
  return String(s || "").toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه")
    .replace(/\s+/g, " ").trim();
}
function applyAnaFilter() {
  var q = normQ(state.anaQ);
  ANA.forEach(function (a) {
    var card = el("a" + a.n); if (!card) return;
    var hay = normQ([a.n, a.t[0], a.t[1], a.s[0], a.s[1]].join(" "));
    card.style.display = !q || hay.indexOf(q) >= 0 ? "" : "none";
  });
  document.querySelectorAll(".sec-h").forEach(function (sh) {
    var nx = sh.nextElementSibling, any = false;
    while (nx && nx.classList && nx.classList.contains("ana")) {
      if (nx.style.display !== "none") any = true;
      nx = nx.nextElementSibling;
    }
    sh.style.display = any ? "" : "none";
  });
}

/* ---------------- CSV ---------------- */
function csvDownload(name, rows) {
  var txt = rows.map(function (r) {
    return r.map(function (c) {
      var s = String(c === null || c === undefined ? "" : c);
      return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
    }).join(",");
  }).join("\r\n");
  var blob = new Blob(["\ufeff" + txt], { type: "text/csv;charset=utf-8" });
  var a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a); a.click(); document.body.removeChild(a);
  toast(t("تم تنزيل الملف", "File downloaded"));
}
function csvRows(which) {
  var rows = [];
  if (which === "series") {
    var def = seriesDef()[state.ser], rows0 = countryRowsForScope();
    var labels = def.minYear ? null : YEARS.map(String);
    var vals, labs;
    if (def.minYear) {
      labs = []; for (var y = def.minYear; y <= 2026; y++) labs.push(String(y));
      var m = yearSeries(rows0, def.field); vals = labs.map(function (l) { return m[Number(l)] || 0; });
    } else { labs = labels; vals = seriesArr(rows0, def.field); }
    var cum = cumulative(vals);
    rows.push(["year", "count_in_year", "cumulative", "series", "scope"]);
    labs.forEach(function (l, i) { rows.push([l, vals[i], cum[i], state.ser, state.scope]); });
    return rows;
  }
  if (which === "compare") {
    rows.push(["country", "records", "active", "open_pct", "doi_pct", "cert_pct", "first_year", "last_year"]);
    D.region.forEach(function (x) {
      var s = cstat(x.code);
      rows.push([x.en, s.n, s.online, s.n ? (100 * s.open / s.n).toFixed(1) : "", s.n ? (100 * s.doi / s.n).toFixed(1) : "",
        s.n ? (100 * s.cert / s.n).toFixed(1) : "", s.first || "", s.last || ""]);
    });
    return rows;
  }
  if (which === "region") {
    rows.push(["re3data_id", "name", "country", "entry_year", "type", "status", "open", "doi", "certificate", "founded"]);
    D.regionRepos.forEach(function (x) {
      rows.push([x.id, x.name, x.country, x.year || "", (x.types || []).join("|"), x.online ? "running" : "closed",
        x.open ? "yes" : "no", x.doi ? "yes" : "no", (x.certs || []).join("|"), x.startDate || ""]);
    });
    return rows;
  }
  if (which === "countries") {
    rows.push(["country", "records", "active", "open", "doi", "certified", "first_year", "last_year"]);
    countryList().forEach(function (c) {
      var s = cstat(c);
      rows.push([c, s.n, s.online, s.open, s.doi, s.cert, s.first || "", s.last || ""]);
    });
    return rows;
  }
  if (which === "years") {
    rows.push(["year", "added", "closed", "updated", "cumulative"]);
    YEARS.forEach(function (y, i) {
      rows.push([y, D.entries[i], seriesArr(R, 16)[i], D.updates[i], D.cumulative[i]]);
    });
    return rows;
  }
  rows.push(["re3data_id", "name", "country", "entry_year", "type", "open_access", "doi", "certified",
    "running", "restricted", "open_upload", "api", "quality_management", "cc_licence", "subjects",
    "start_year", "end_year", "last_update_year", "content_types", "fee_required", "software_content"]);
  R.forEach(function (r) { rows.push(r.slice(0, 21)); });
  return rows;
}

/* ---------------- head, tabs, footer ---------------- */
function renderHead() {
  document.documentElement.lang = LANG;
  document.documentElement.dir = isAr() ? "rtl" : "ltr";
  el("appTitle").textContent = t("سجل مستودعات البحث", "Research data repositories");
  el("appSub").textContent = t(fmt(N) + " سجلاً من re3data · لقطة 26 ديسمبر 2026", fmt(N) + " re3data records · snapshot 26 December 2026");
  el("lblDefault").textContent = t("اللغة الافتراضية", "Default language");
  document.querySelectorAll("[data-lang]").forEach(function (b) {
    b.setAttribute("aria-pressed", b.getAttribute("data-lang") === LANG ? "true" : "false");
  });
}
function renderTabs() {
  el("tabs").innerHTML = TABS.map(function (x) {
    return '<button type="button" role="tab" data-tab="' + x.id + '" aria-selected="' + (state.screen === x.id) + '">' + esc(t(x.ar, x.en)) + "</button>";
  }).join("");
}
function renderFoot() {
  el("foot").innerHTML = '<div class="foot-in"><div>' +
    t("المصدر: re3data.org، سجل مستودعات بيانات البحث · الترخيص: CC0 1.0 للسجلات · سُحبت البيانات 26 ديسمبر 2026",
      "Source: re3data.org, Registry of Research Data Repositories · Licence: CC0 1.0 for the entries · Data pulled 26 December 2026") +
    '</div><div class="foot-set"><label>' + t("اللغة الافتراضية عند الفتح", "Default language on open") + ' <select data-deflang>' +
    '<option value="ar"' + (DEFLANG === "ar" ? " selected" : "") + ">العربية</option>" +
    '<option value="en"' + (DEFLANG === "en" ? " selected" : "") + ">English</option></select></label>" +
    '<span class="mini">' + t("الملف يعمل بدون إنترنت · مفيش أي طلب شبكة", "Works offline · no network calls") + "</span></div></div>";
}
function setLang(l) {
  LANG = l === "en" ? "en" : "ar";
  lsSet("re3.lang", LANG);
  render();
}
function setDefLang(l) {
  DEFLANG = l === "en" ? "en" : "ar";
  lsSet("re3.deflang", DEFLANG);
  setLang(DEFLANG);
}
function toast(msg) {
  var x = el("toast");
  x.textContent = msg;
  x.classList.add("on");
  setTimeout(function () { x.classList.remove("on"); }, 1800);
}

/* ---------------- router ---------------- */
function view() {
  if (state.screen === "series") return viewSeries();
  if (state.screen === "compare") return viewCompare();
  if (state.screen === "simulate") return viewSimulate();
  if (state.screen === "analyses") return viewAnalyses();
  if (state.screen === "sources") return viewSources();
  return viewOverview();
}
function render() {
  renderHead();
  renderTabs();
  el("view").innerHTML = view();
  renderFoot();
  if (state.screen === "analyses") {
    applyAnaFilter();
    var q = el("anaQ");
    if (q) q.addEventListener("input", function () { state.anaQ = q.value; applyAnaFilter(); });
    if (state.jump) {
      var card = el("a" + state.jump);
      if (card) setTimeout(function () { card.scrollIntoView({ block: "start" }); }, 30);
      state.jump = null;
    }
  }
  if (state.screen === "analyses" || state.screen === "overview") {
    el("posbar").classList.remove("on");
  } else {
    el("posbar").classList.remove("on");
  }
  setHash();
}
function setHash() {
  var h = "#" + state.screen;
  if (location.hash !== h) { try { history.replaceState(null, "", h); } catch (e) { location.hash = h; } }
}
function readHash() {
  var m = /^#a(\d+)$/.exec(location.hash || "");
  if (m) { state.screen = "analyses"; state.jump = Number(m[1]); return; }
  var s = (location.hash || "").replace("#", "");
  if (TABS.some(function (x) { return x.id === s; })) state.screen = s;
}

document.addEventListener("click", function (ev) {
  var b = ev.target.closest ? ev.target.closest("[data-tab],[data-lang],[data-csv],[data-goto]") : null;
  if (!b) return;
  if (b.hasAttribute("data-tab")) { state.screen = b.getAttribute("data-tab"); render(); window.scrollTo(0, 0); return; }
  if (b.hasAttribute("data-lang")) { setLang(b.getAttribute("data-lang")); return; }
  if (b.hasAttribute("data-csv")) {
    csvDownload("re3data-" + b.getAttribute("data-csv") + "-" + new Date().toISOString().slice(0, 10) + ".csv", csvRows(b.getAttribute("data-csv")));
    return;
  }
  if (b.hasAttribute("data-goto")) {
    var n = b.getAttribute("data-goto"), card = el("a" + n);
    if (card) card.scrollIntoView({ block: "start" });
    return;
  }
});
document.addEventListener("change", function (ev) {
  var x = ev.target;
  if (x.id === "serSel") { state.ser = x.value; render(); return; }
  if (x.id === "scopeSel") { state.scope = x.value; render(); return; }
  if (x.id === "metSel") { state.metric = x.value; render(); return; }
  if (x.id === "simRate") { state.sim.rate = Number(x.value); render(); return; }
  if (x.id === "simHz") { state.sim.horizon = Number(x.value); render(); return; }
  if (x.id === "simTarget") { state.sim.target = Number(x.value); render(); return; }
  if (x.id === "simPer") { state.sim.perYear = Number(x.value); render(); return; }
  if (x.id === "simN") { state.sim.n = Number(x.value); render(); return; }
  if (x.hasAttribute && x.hasAttribute("data-deflang")) { setDefLang(x.value); return; }
});

/* ---------------- figures for independent verification ---------------- */
function figureSet() {
  var f = {};
  function cnt(fn) { return R.filter(fn).length; }
  f.records = N;
  f.online = cnt(function (r) { return r[8]; });
  f.offline = N - f.online;
  f.countries = countryList().length;
  f.eec = cstat("EEC").n;
  f.aaa = cstat("AAA").n;
  f.entries2011 = D.entries[YEARS.indexOf(2011)];
  f.entries2014 = D.entries[YEARS.indexOf(2014)];
  f.entries2026 = D.entries[YEARS.indexOf(2026)];
  f.closed2026 = seriesArr(R, 16)[YEARS.indexOf(2026)];
  f.net2026 = f.entries2026 - f.closed2026;
  f.cum2020 = D.cumulative[YEARS.indexOf(2020)];
  f.open = cnt(function (r) { return r[5]; });
  f.doi = cnt(function (r) { return r[6]; });
  f.cert = cnt(function (r) { return r[7]; });
  f.certExpired = cnt(function (r) { return r[22]; });
  f.uploadOpen = cnt(function (r) { return r[10]; });
  f.api = cnt(function (r) { return r[11]; });
  f.qm = cnt(function (r) { return r[12]; });
  f.cc = cnt(function (r) { return r[13]; });
  f.fees = cnt(function (r) { return r[19]; });
  f.egypt_records = cstat("EGY").n;
  f.egypt_online = cstat("EGY").online;
  f.region_records = regionRows().length;
  f.region_online = regionRows().filter(function (r) { return r[8]; }).length;
  f.region_open = regionRows().filter(function (r) { return r[5]; }).length;
  f.region_doi = regionRows().filter(function (r) { return r[6]; }).length;
  f.region_cert = regionRows().filter(function (r) { return r[7]; }).length;
  ["USA", "DEU", "CAN", "GBR", "ZAF", "TUR", "SAU", "KEN", "ETH", "LBN", "IRN", "ISR", "NGA"].forEach(function (c) {
    f["country_" + c] = cstat(c).n;
  });
  f.type_disc = EXTRA.typeStats.disciplinary.n;
  f.type_inst = EXTRA.typeStats.institutional.n;
  f.subj_life = EXTRA.subjectStats["Life Sciences"].n;
  f.subj_nat = EXTRA.subjectStats["Natural Sciences"].n;
  f.subj_hss = EXTRA.subjectStats["Humanities and Social Sciences"].n;
  f.subj_eng = EXTRA.subjectStats["Engineering Sciences"].n;
  f.lic_cc = (DIST.licences.filter(function (x) { return x[0] === "CC"; })[0] || [0, 0])[1];
  f.md_dc = (DIST.mdstd.filter(function (x) { return x[0] === "Dublin Core"; })[0] || [0, 0])[1];
  f.soft_dataverse = (DIST.software.filter(function (x) { return x[0] === "Dataverse"; })[0] || [0, 0])[1];
  f.api_rest = (DIST.apis.filter(function (x) { return x[0] === "REST"; })[0] || [0, 0])[1];
  f.start_missing = cnt(function (r) { return !r[15]; });
  f.dup_names = dupNameCount();
  f.cohort2014 = EXTRA.cohort.filter(function (c) { return c[0] === 2014; })[0];
  return f;
}
function dupNameCount() {
  var m = {}, dup = 0;
  R.forEach(function (r) { var k = String(r[1]).trim().toLowerCase(); m[k] = (m[k] || 0) + 1; });
  Object.keys(m).forEach(function (k) { if (m[k] > 1) dup += m[k] - 1; });
  return dup;
}

/* ---------------- boot ---------------- */
function boot() {
  /* number the analyses in section order A–F, keeping their order inside each section */
  var order = { A: 0, B: 1, C: 2, D: 3, E: 4, F: 5 };
  ANA.sort(function (a, b) { return order[a.sec] - order[b.sec]; });
  ANA.forEach(function (a, i) { a.n = i + 1; });
  var m = /[?&]lang=(ar|en)/.exec(location.search);
  if (m) { LANG = m[1]; lsSet("re3.lang", LANG); }
  readHash();
  render();
  if (/[?&]figures=1/.test(location.search)) {
    var pre = document.createElement("pre");
    pre.id = "figures";
    pre.textContent = "FIGURES " + JSON.stringify(figureSet());
    document.body.appendChild(pre);
  }
  if (/[?&]selftest=1/.test(location.search)) selfTest();
}

function selfTest() {
  var rep = { errors: [], steps: 0, langs: {}, counts: {} };
  var tabIds = TABS.map(function (x) { return x.id; });
  ["ar", "en"].forEach(function (lg) {
    LANG = lg;
    var r = { screens: {}, analyses: 0, details: 0, charts: 0, tables: 0, empties: [] };
    tabIds.forEach(function (id) {
      state.screen = id; render();
      var v = el("view"), txt = v.textContent || "";
      var info = {
        chars: txt.length,
        charts: v.querySelectorAll("svg.chart").length,
        tables: v.querySelectorAll("table").length,
        expl: v.querySelectorAll("details.explain").length
      };
      if (info.chars < 400) r.empties.push(id);
      r.screens[id] = info;
      r.charts += info.charts; r.tables += info.tables;
      rep.steps++;
    });
    state.screen = "analyses"; render();
    ANA.forEach(function (a) {
      var card = el("a" + a.n);
      if (card && (card.textContent || "").length > 120) r.analyses++;
      if (card) r.details += card.querySelectorAll("details.explain").length;
    });
    document.querySelectorAll("details.explain").forEach(function (x) { x.open = true; rep.steps++; });
    var q = el("anaQ");
    if (q) { q.value = lg === "ar" ? "مصر" : "Egypt"; q.dispatchEvent(new Event("input", { bubbles: true })); rep.steps++; }
    state.screen = "series"; render();
    ["entries", "cum", "closed", "updated", "founded"].forEach(function (k) {
      var s = el("serSel"); if (!s) return;
      s.value = k; s.dispatchEvent(new Event("change", { bubbles: true })); rep.steps++;
    });
    ["world", "region", "EGY", "ZAF"].forEach(function (k) {
      var s = el("scopeSel"); if (!s) return;
      s.value = k; s.dispatchEvent(new Event("change", { bubbles: true })); rep.steps++;
    });
    state.screen = "compare"; render();
    ["records", "online", "open", "doi", "cert"].forEach(function (k) {
      var s = el("metSel"); if (!s) return;
      s.value = k; s.dispatchEvent(new Event("change", { bubbles: true })); rep.steps++;
    });
    state.screen = "simulate"; render();
    [["simRate", "40"], ["simTarget", "22"], ["simPer", "2"], ["simN", "22"]].forEach(function (p) {
      var x = el(p[0]); if (!x) return;
      x.value = p[1]; x.dispatchEvent(new Event("change", { bubbles: true })); rep.steps++;
    });
    var hz = el("simHz");
    if (hz) { hz.value = "2032"; hz.dispatchEvent(new Event("change", { bubbles: true })); rep.steps++; }
    state.screen = "sources"; render();
    rep.langs[lg] = r;
  });
  rep.errors = ERRORS.slice();
  rep.counts = { analyses: ANA.length, sections: SECS.length, records: N };
  var pre = document.createElement("pre");
  pre.id = "selftest";
  pre.textContent = "SELFTEST " + JSON.stringify(rep);
  document.body.appendChild(pre);
  window.__SELFTEST__ = rep;
}
