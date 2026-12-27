/* Part 3: shell state and the overview, series and comparison screens. */

var TABS = [
  { id: "overview", ar: "نظرة عامة", en: "Overview" },
  { id: "series", ar: "السلاسل الزمنية", en: "Series" },
  { id: "compare", ar: "مقارنة الدول", en: "Comparison" },
  { id: "simulate", ar: "محاكاة", en: "Simulation" },
  { id: "analyses", ar: "التحليلات", en: "Analyses" },
  { id: "sources", ar: "المصادر والمنهج", en: "Sources & method" }
];

var state = {
  screen: "overview",
  ser: "entries",
  scope: "world",
  metric: "records",
  anaQ: "",
  jump: null,
  sim: { rate: null, target: 4, horizon: 2030, n: 4, perYear: 1 }
};

var ERRORS = [];
window.addEventListener("error", function (e) { ERRORS.push(String(e.message || e.error)); });

function kpi(label, value, unit, prov, exKey, cls) {
  return '<div class="card kpi ' + (cls || "") + '"><div class="n">' + label + "</div>" +
    '<div class="v">' + value + (unit ? '<span class="u">' + unit + "</span>" : "") + "</div>" +
    '<div class="prov">' + prov + "</div>" + (exKey ? ex(exKey) : "") + "</div>";
}

function countryRowsForScope() {
  if (state.scope === "world") return R;
  if (state.scope === "region") return regionRows();
  return rowsWhere(function (r) { return r[2] === state.scope; });
}

function seriesDef() {
  return {
    entries: { ar: "سجلات مضافة", en: "Records added", field: 3, cum: false, type: "bars", src: "entryDate" },
    cum: { ar: "السجلات التراكمية", en: "Cumulative records", field: 3, cum: true, type: "line", src: "entryDate" },
    closed: { ar: "سجلات مقفولة", en: "Records closed", field: 16, cum: false, type: "bars", src: "endDate" },
    updated: { ar: "سجلات محدَّثة", en: "Records updated", field: 17, cum: false, type: "line", src: "lastUpdate" },
    founded: { ar: "سنوات تأسيس المستودعات", en: "Repository founding years", field: 15, cum: false, type: "bars", src: "startDate", minYear: 1990 }
  };
}

/* ---------------- overview ---------------- */
function viewOverview() {
  var open = R.filter(function (r) { return r[5]; }).length;
  var doi = R.filter(function (r) { return r[6]; }).length;
  var cert = R.filter(function (r) { return r[7]; }).length;
  var online = R.filter(function (r) { return r[8]; }).length;
  var added26 = D.entries[YEARS.indexOf(2026)];
  var closed26 = seriesArr(R, 16)[YEARS.indexOf(2026)];
  var net26 = added26 - closed26;
  var eg = D.egypt[0];
  var h = "<h2>" + t("نظرة عامة", "Overview") + "</h2>" +
    '<p class="lede">' + t("سجل مستودعات بيانات البحث: كام مستودع، فين، إمتى اتضاف، وكام واحد منهم اتقفل. البيانات كلها جوّه الملف، والتطبيق بيفتح بالدبل كليك من غير إنترنت.",
      "The registry of research-data repositories: how many, where, when added, and how many have closed. All the data is inside the file and the app opens offline with a double click.") + "</p>" + ex("screen:overview");

  h += '<div class="grid g4">';
  h += kpi(t("سجلات في السجل", "Records in the registry"), fmt(N), t("سجل", "records"),
    t("ملف التصدير الرسمي، 26 ديسمبر 2026", "Official export, 26 December 2026"), "kpi:records");
  h += kpi(t("سجلات نشطة", "Active records"), fmt(online), t("سجل", "records"),
    t("بدون تاريخ إغلاق · " + pct(share(online, N)) + " من الإجمالي", "No closure date · " + pct(share(online, N)) + " of the total"), "kpi:online");
  h += kpi(t("دول لها سجل واحد على الأقل", "Countries with at least one record"), fmt(countryList().length), t("دولة", "countries"),
    t("بجانب رمزين مش دول: EEC و AAA", "Plus two codes that are not countries: EEC and AAA"), "kpi:countries");
  h += kpi(t("اتضاف في 2026", "Added in 2026"), fmt(added26), t("سجل", "records"),
    t("حتى 26 ديسمبر · سنة ناقصة", "To 26 December · partial year"), "kpi:added");
  h += kpi(t("اتقفل في 2026", "Closed in 2026"), fmt(closed26), t("سجل", "records"),
    t("تاريخ إغلاق داخل 2026", "Closure date inside 2026"), "kpi:closed");
  h += kpi(t("صافي 2026", "2026 net change"), sgn(net26), t("سجل", "records"),
    t("إضافات ناقص إغلاق", "Additions minus closures"), "kpi:net", net26 <= 20 ? "alert" : "ok");
  h += kpi(t("نسبة اللي عندها DOI", "Share with a DOI"), pct(share(doi, N)), "",
    t(fmt(doi) + " سجلاً من " + fmt(N), fmt(doi) + " of " + fmt(N) + " records"), "kpi:doi");
  h += kpi(t("نسبة المعتمد بشهادة", "Share certified"), pct(share(cert, N)), "",
    t(fmt(cert) + " سجلاً · منها " + EXTRA.certExpired + " شهاداتها منتهية", fmt(cert) + " records · " + EXTRA.certExpired + " with expired certificates only"), "kpi:cert");
  h += kpi(t("نسبة الوصول المفتوح", "Share with open access"), pct(share(open, N)), "",
    t(fmt(open) + " سجلاً يذكر وصولاً مفتوحاً", fmt(open) + " records list open access"), "kpi:open");
  h += kpi(t("مستودعات مصر النشطة", "Active Egyptian repositories"), "0", t("سجل", "records"),
    t("سجل واحد لمصر، مقفول من 2024", "One Egyptian record, closed since 2024"), "kpi:egypt", "alert");
  h += "</div>";

  /* Egypt box */
  h += '<div class="eg-box"><h3>' + t("مصر في هذا السجل", "Egypt in this registry") + "</h3>" +
    "<p>" + t("مصر عندها <b>سجل واحد</b> فقط في re3data، وهو معلَّم في السجل نفسه بأنه غير متاح. يعني عملياً: <b>صفر مستودع مصري نشط</b> في هذا السجل.",
      "Egypt has <b>one record only</b> in re3data, and the registry itself marks it unavailable. In practice: <b>zero active Egyptian repositories</b> in this registry.") + "</p>" +
    '<div class="eg-k">' +
    '<div><div class="l">' + t("اسم المستودع", "Repository") + '</div><div class="v" style="font-size:var(--t-3)">' + esc(eg.name) + "</div></div>" +
    '<div><div class="l">' + t("المؤسسة", "Institution") + '</div><div class="v" style="font-size:var(--t-2)">' + esc(eg.insts[0].name) + "</div></div>" +
    '<div><div class="l">' + t("معرّف re3data", "re3data ID") + '</div><div class="v" style="font-size:var(--t-3)">' + eg.id + "</div></div>" +
    '<div><div class="l">' + t("أُضيف", "Added") + '</div><div class="v" style="font-size:var(--t-3)">' + eg.entryDate + "</div></div>" +
    '<div><div class="l">' + t("آخر تحديث", "Last update") + '</div><div class="v" style="font-size:var(--t-3)">' + eg.lastUpdate + "</div></div>" +
    '<div><div class="l">' + t("الحالة", "Status") + '</div><div class="v" style="font-size:var(--t-3)">' + t("مقفول " + eg.endDate, "closed " + eg.endDate) + "</div></div>" +
    "</div>" +
    "<p>" + t("السجل ده <b>مش مصدر لمستودعات البيانات في مصر</b>، ولا لأي إحصاء مصري. لمؤشرات مصر استخدم المشاريع التانية في نفس فولدر «Open Data»:",
      "This registry is <b>not a source for Egypt's data repositories</b>, nor for any Egyptian statistic. For Egypt's own indicators use the other projects in the same «Open Data» folder:") + "</p>" +
    '<ul><li>' + t("صحة مصر (HDX): Egypt health indicators", "Egypt health indicators (HDX)") + "</li>" +
    "<li>" + t("تعليم مصر (البنك الدولي عبر HDX)", "Egypt education indicators (World Bank via HDX)") + "</li>" +
    "<li>" + t("تعداد مصر ٢٠١٧: Egypt 2017 Population and Housing Census", "Egypt 2017 Population and Housing Census") + "</li>" +
    "<li>" + t("البنك المركزي المصري: CBE Statistics", "Central Bank of Egypt statistics") + "</li>" +
    "<li>" + t("محاصيل وثروة حيوانية مصر (FAO عبر HDX)", "Egypt FAOSTAT crops and livestock (FAO via HDX)") + "</li>" +
    "<li>" + t("البنك الدولي: مؤشرات التنمية", "World Bank: development indicators") + "</li>" +
    "<li>" + t("منظمة الصحة العالمية: WHO Health (GHO)", "WHO health (GHO)") + "</li></ul>" +
    ex("box:egypt") + "</div>";

  /* charts */
  h += '<div class="card"><h3>' + t("السجلات المضافة في كل سنة", "Records added each year") + "</h3>" +
    svgBarsV(YEARS.map(String), D.entries, { aria: t("سجلات مضافة كل سنة", "Records added per year") }) +
    cap(t("المحور الأفقي: السنة. المحور الرأسي: عدد السجلات المضافة. 2026 ناقصة (حتى 26 ديسمبر).",
      "Horizontal axis: year. Vertical axis: records added. 2026 is partial (to 26 December).")) +
    ex("chart:growth") + "</div>";

  h += '<div class="card"><h3>' + t("إجمالي السجلات التراكمي", "Cumulative records") + "</h3>" +
    svgLine(YEARS.map(function (y, i) { return [String(y), D.cumulative[i]]; }), { aria: t("إجمالي تراكمي", "Cumulative total") }) +
    cap(t("آخر قيمة: " + fmt(N) + " سجلاً. الخط ما بينزلش لأن السجلات ما بتتشالش من السجل.",
      "Final value: " + fmt(N) + " records. The line never falls because records are not removed from the registry.")) +
    ex("chart:cumulative") + "</div>";

  /* region coverage table */
  var rows = D.region.map(function (x) {
    var s = cstat(x.code);
    return [esc(isAr() ? x.ar : x.en), num(s.n), num(s.online), s.first ? String(s.first) : '<span class="muted">—</span>', s.last ? String(s.last) : '<span class="muted">—</span>'];
  });
  h += '<div class="card"><h3>' + t("تغطية المنطقة", "Regional coverage") + "</h3>" +
    table([t("البلد", "Country"), t("سجلات", "Records"), t("نشط", "Active"), t("أول سنة", "First year"), t("آخر سنة", "Last year")], rows) +
    cap(t("26 بلداً ومنطقة في الجوار. 16 منهم بصفر سجل. الترتيب أبجدي.",
      "26 countries and territories in the neighbourhood. 16 of them have zero records. Listed alphabetically.")) +
    ex("table:coverage") + "</div>";
  return h;
}

/* ---------------- series ---------------- */
function viewSeries() {
  var defs = seriesDef(), def = defs[state.ser];
  var rows = countryRowsForScope();
  var minY = def.minYear || YEARS[0];
  var labels = [], values = [];
  if (def.minYear) {
    for (var y = def.minYear; y <= 2026; y++) labels.push(String(y));
    var m = yearSeries(rows, def.field);
    values = labels.map(function (l) { return m[Number(l)] || 0; });
  } else {
    labels = YEARS.map(String);
    values = seriesArr(rows, def.field);
  }
  var shown = def.cum ? cumulative(values) : values;

  var scopeName = state.scope === "world" ? t("العالم كله", "the whole world")
    : state.scope === "region" ? t("المنطقة", "the region") : cname(state.scope);

  var h = "<h2>" + t("السلاسل الزمنية", "Series") + "</h2>" +
    '<p class="lede">' + t("تغيّر السجل مع الوقت: إضافات، إجمالي تراكمي، إغلاق، تحديث، وسنوات تأسيس المستودعات، للعالم أو للمنطقة أو لبلد واحدة.",
      "How the registry changed over time: additions, running total, closures, updates, and founding years, for the world, the region, or one country.") + "</p>" + ex("screen:series");

  h += '<div class="card"><div class="controls">' +
    '<div class="fld"><label for="serSel">' + t("السلسلة", "Series") + "</label><select id=\"serSel\">" +
    Object.keys(defs).map(function (k) { return '<option value="' + k + '"' + (k === state.ser ? " selected" : "") + ">" + esc(t(defs[k].ar, defs[k].en)) + "</option>"; }).join("") +
    "</select></div>" +
    '<div class="fld"><label for="scopeSel">' + t("المجموعة", "Group") + "</label><select id=\"scopeSel\">" +
    '<option value="world"' + (state.scope === "world" ? " selected" : "") + ">" + t("العالم كله", "Whole world") + "</option>" +
    '<option value="region"' + (state.scope === "region" ? " selected" : "") + ">" + t("المنطقة (26 بلداً)", "Region (26 countries)") + "</option>" +
    D.region.map(function (x) { return '<option value="' + x.code + '"' + (state.scope === x.code ? " selected" : "") + ">" + esc(isAr() ? x.ar : x.en) + "</option>"; }).join("") +
    "</select></div>" +
    '<div class="fld"><button type="button" class="btn-sm" data-csv="series">' + t("تنزيل CSV", "Download CSV") + "</button></div>" +
    '<div class="ctl-notes">' + ex("ctl:series") + ex("ctl:scope") + ex("ctl:export") + "</div></div>";

  h += "<h3>" + esc(t(def.ar, def.en)) + " · " + esc(scopeName) + "</h3>";
  h += def.type === "line"
    ? svgLine(labels.map(function (l, i) { return [l, shown[i]]; }), { aria: esc(t(def.ar, def.en)) })
    : svgBarsV(labels, shown, { aria: esc(t(def.ar, def.en)) });
  h += cap(t("الحقل المستخدم: <code>" + def.src + "</code>. " + (def.cum ? "القيم تراكمية." : "القيم سنوية.") +
    (state.ser === "founded" ? " السنوات قبل 1990 مستبعدة، و" + fmt(FL.noStart) + " سجلاً بلا سنة تأسيس لا يظهر في السلسلة." : ""),
    "Field used: <code>" + def.src + "</code>. " + (def.cum ? "Values are cumulative." : "Values are yearly.") +
    (state.ser === "founded" ? " Years before 1990 are excluded, and " + fmt(FL.noStart) + " records without a founding year do not appear in this series." : ""))) +
    ex("chart:seriesLine");
  var trows = labels.map(function (l, i) {
    var status = l === "2026" ? '<span class="tag warn">' + t("سنة ناقصة", "partial year") + "</span>"
      : (shown[i] === 0 ? '<span class="tag">' + t("صفر حقيقي", "true zero") + "</span>" : '<span class="tag on">' + t("كاملة", "complete") + "</span>");
    return [String(l), num(values[i]), num(shown[i]), status];
  });
  h += "<h4>" + t("السنة بالسنة", "Year by year") + "</h4>" +
    table([t("السنة", "Year"), t("العدد في السنة", "Count in year"), t("تراكمي", "Cumulative"), t("حالة السنة", "Year status")], trows) +
    cap(t("«صفر حقيقي» معناها إن مفيش سجل بالتاريخ ده، مش إن البيانات ناقصة. السنة الوحيدة الصفرية في الإضافات هي 2011.",
      "“True zero” means no record carries that date, not that data is missing. The only zero year in additions is 2011.")) +
    ex("table:series") + "</div>";

  return h;
}

/* ---------------- comparison ---------------- */
function viewCompare() {
  var metric = state.metric;
  var codes = D.region.map(function (x) { return x.code; });
  var data = codes.map(function (c) { var s = cstat(c); return { code: c, s: s }; });
  var withAny = data.filter(function (d) { return d.s.n > 0; }).sort(function (a, b) { return b.s.n - a.s.n; });
  var zero = data.filter(function (d) { return d.s.n === 0; });

  function mv(d) {
    if (metric === "records") return d.s.n;
    if (metric === "online") return d.s.online;
    if (metric === "open") return share(d.s.open, d.s.n);
    if (metric === "doi") return share(d.s.doi, d.s.n);
    return share(d.s.cert, d.s.n);
  }
  var items = withAny.map(function (d) {
    return { label: cname(d.code), v: mv(d) || 0, color: d.code === "EGY" ? "#a9551a" : "#0d6b62" };
  }).sort(function (a, b) { return b.v - a.v; });

  var mName = { records: t("عدد السجلات", "Record count"), online: t("السجلات النشطة", "Active records"), open: t("نسبة الوصول المفتوح", "Open-access share"), doi: t("نسبة الـDOI", "DOI share"), cert: t("نسبة الشهادات", "Certificate share") }[metric];

  var h = "<h2>" + t("مقارنة الدول", "Country comparison") + "</h2>" +
    '<p class="lede">' + t("دول المنطقة الـ26: مين عنده مستودعات، ومين عنده مستودعات بمستوى معين. مصر معلّمة بلون مختلف.",
      "The 26 regional countries: who has repositories, and who has repositories of a certain standard. Egypt is marked in a different colour.") + "</p>" + ex("screen:compare");

  h += '<div class="card"><div class="controls">' +
    '<div class="fld"><label for="metSel">' + t("المقياس", "Metric") + "</label><select id=\"metSel\">" +
    [["records", t("عدد السجلات", "Record count")], ["online", t("السجلات النشطة", "Active records")],
     ["open", t("نسبة الوصول المفتوح", "Open-access share")], ["doi", t("نسبة الـDOI", "DOI share")],
     ["cert", t("نسبة الشهادات", "Certificate share")]].map(function (o) {
      return '<option value="' + o[0] + '"' + (o[0] === metric ? " selected" : "") + ">" + o[1] + "</option>";
    }).join("") + "</select></div>" +
    '<div class="fld"><button type="button" class="btn-sm" data-csv="compare">' + t("تنزيل CSV", "Download CSV") + "</button></div>" +
    '<div class="ctl-notes">' + ex("ctl:metric") + ex("ctl:export") + "</div></div>" +
    "<h3>" + esc(mName) + "</h3>" +
    svgBarsH(items, { dec: metric === "records" || metric === "online" ? 0 : 1, aria: esc(mName) }) +
    cap(t("16 بلداً في المنطقة بصفر سجل ولا يظهرون في الرسم: " + zero.map(function (d) { return cname(d.code); }).join("، ") + ".",
      "16 regional countries have zero records and do not appear in the chart: " + zero.map(function (d) { return cname(d.code); }).join(", ") + ".")) +
    ex("chart:compareBars") + "</div>";

  /* full table */
  var top = withAny.length ? withAny[0].s.n : 0;
  var trows = data.map(function (d) {
    var s = d.s;
    return [esc(cname(d.code)),
      num(s.n), num(s.online),
      s.n ? num(share(s.open, s.n), 1) : '<span class="muted">—</span>',
      s.n ? num(share(s.doi, s.n), 1) : '<span class="muted">—</span>',
      s.n ? num(share(s.cert, s.n), 1) : '<span class="muted">—</span>',
      s.first ? String(s.first) : '<span class="muted">—</span>',
      s.last ? String(s.last) : '<span class="muted">—</span>',
      s.n ? '<td class="num">' + (s.n - top === 0 ? "0" : "−" + fmt(top - s.n)) + "</td>" : '<td class="num muted">—</td>'];
  });
  h += '<div class="card"><h3>' + t("الجدول الكامل", "Full table") + "</h3>" +
    table([t("البلد", "Country"), t("سجلات", "Records"), t("نشط", "Active"), t("مفتوح %", "Open %"), t("DOI %", "DOI %"),
      t("شهادة %", "Certified %"), t("أول سنة", "First year"), t("آخر سنة", "Last year"), t("الفرق عن الأعلى", "Gap to top")], trows) +
    cap(t("النِسب محسوبة على سجلات كل بلد على حدة، مش على إجمالي المنطقة. «—» معناها إن البلد ملهاش سجلات، مش إن الرقم صفر.",
      "Shares are computed on each country's own records, not on the region's total. “—” means the country has no records, not that the figure is zero.")) +
    ex("table:compare") + "</div>";

  /* every regional repository */
  var rrows = D.regionRepos.slice().sort(function (a, b) {
    var d = b.year - a.year; return d || (a.country < b.country ? -1 : 1);
  }).map(function (x) {
    return [esc(x.name), esc(cname(x.country)), String(x.year || "—"),
      x.online ? '<span class="tag on">' + t("شغال", "running") + "</span>" : '<span class="tag off">' + t("مقفول", "closed") + "</span>",
      x.open ? "✓" : "—", x.doi ? "✓" : "—", x.cert ? "✓" : "—",
      esc(tname(x.types[0] || ""))];
  });
  h += '<div class="card"><h3>' + t("كل مستودعات المنطقة (39)", "Every repository in the region (39)") + "</h3>" +
    table([t("المستودع", "Repository"), t("البلد", "Country"), t("أُضيف", "Added"), t("الحالة", "Status"),
      t("مفتوح", "Open"), t("DOI", "DOI"), t("شهادة", "Cert."), t("النوع", "Type")], rrows) +
    cap(t("مرتبة من الأحدث إضافة. الخمس شهادات كلها في جنوب أفريقيا.",
      "Sorted by newest first. All five certificates are in South Africa.")) +
    ex("table:regionRepos") + "</div>";
  return h;
}
