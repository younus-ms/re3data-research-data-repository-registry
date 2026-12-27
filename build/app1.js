/* ============================================================================
   re3data research data repository registry — single-file offline app
   Part 1: data, language, formatting, derived statistics, charts.
   ========================================================================== */
"use strict";

var D = JSON.parse(document.getElementById("re3-data").textContent);
var META = D.meta, YEARS = D.years, R = D.repoIndex, DIST = D.dist, FL = D.flags, EXTRA = D.extra;
var N = R.length;

/* row schema of R: 0 id, 1 name, 2 country, 3 entryYear, 4 type, 5 open, 6 doi, 7 cert,
   8 online, 9 restricted, 10 uploadOpen, 11 api, 12 qm, 13 ccLicence, 14 nSubjects,
   15 startYear, 16 endYear, 17 updateYear, 18 nContent, 19 fees, 20 softwareContent,
   21 multiSubject, 22 certExpired */

var CNAME = {
  USA: ["United States", "الولايات المتحدة"], DEU: ["Germany", "ألمانيا"], CAN: ["Canada", "كندا"],
  GBR: ["United Kingdom", "المملكة المتحدة"], FRA: ["France", "فرنسا"], AUS: ["Australia", "أستراليا"],
  CHN: ["China", "الصين"], IND: ["India", "الهند"], NLD: ["Netherlands", "هولندا"], ESP: ["Spain", "إسبانيا"],
  JPN: ["Japan", "اليابان"], ITA: ["Italy", "إيطاليا"], POL: ["Poland", "بولندا"], AUT: ["Austria", "النمسا"],
  SWE: ["Sweden", "السويد"], NOR: ["Norway", "النرويج"], BEL: ["Belgium", "بلجيكا"], DNK: ["Denmark", "الدنمارك"],
  GRC: ["Greece", "اليونان"], ZAF: ["South Africa", "جنوب أفريقيا"], RUS: ["Russia", "روسيا"],
  BRA: ["Brazil", "البرازيل"], SRB: ["Serbia", "صربيا"], MEX: ["Mexico", "المكسيك"], ARG: ["Argentina", "الأرجنتين"],
  CZE: ["Czechia", "التشيك"], PRT: ["Portugal", "البرتغال"], EST: ["Estonia", "إستونيا"], COL: ["Colombia", "كولومبيا"],
  NZL: ["New Zealand", "نيوزيلندا"], IRL: ["Ireland", "أيرلندا"], TWN: ["Taiwan", "تايوان"], FIN: ["Finland", "فنلندا"],
  KOR: ["South Korea", "كوريا الجنوبية"], HUN: ["Hungary", "المجر"], ISR: ["Israel", "إسرائيل"],
  SVN: ["Slovenia", "سلوفينيا"], LTU: ["Lithuania", "ليتوانيا"], CHL: ["Chile", "تشيلي"], SGP: ["Singapore", "سنغافورة"],
  SVK: ["Slovakia", "سلوفاكيا"], LVA: ["Latvia", "لاتفيا"], KEN: ["Kenya", "كينيا"], HKG: ["Hong Kong", "هونغ كونغ"],
  TUR: ["Türkiye", "تركيا"], HRV: ["Croatia", "كرواتيا"], ROU: ["Romania", "رومانيا"], PER: ["Peru", "بيرو"],
  MYS: ["Malaysia", "ماليزيا"], LUX: ["Luxembourg", "لوكسمبورغ"], UKR: ["Ukraine", "أوكرانيا"],
  THA: ["Thailand", "تايلاند"], IDN: ["Indonesia", "إندونيسيا"], ISL: ["Iceland", "آيسلندا"],
  GRL: ["Greenland", "غرينلاند"], SAU: ["Saudi Arabia", "السعودية"], PAN: ["Panama", "بنما"], PAK: ["Pakistan", "باكستان"],
  MKD: ["North Macedonia", "مقدونيا الشمالية"], ETH: ["Ethiopia", "إثيوبيا"], CYP: ["Cyprus", "قبرص"],
  BFA: ["Burkina Faso", "بوركينا فاسو"], VNM: ["Vietnam", "فيتنام"], SDN: ["Sudan", "السودان"], LBN: ["Lebanon", "لبنان"],
  KAZ: ["Kazakhstan", "كازاخستان"], GHA: ["Ghana", "غانا"], CMR: ["Cameroon", "الكاميرون"], BEN: ["Benin", "بنين"],
  URY: ["Uruguay", "أوروغواي"], TUN: ["Tunisia", "تونس"], SLV: ["El Salvador", "السلفادور"], SEN: ["Senegal", "السنغال"],
  PYF: ["French Polynesia", "بولينيزيا الفرنسية"], PHL: ["Philippines", "الفلبين"], NGA: ["Nigeria", "نيجيريا"],
  NER: ["Niger", "النيجر"], NCL: ["New Caledonia", "كاليدونيا الجديدة"], NAM: ["Namibia", "ناميبيا"],
  MWI: ["Malawi", "مالاوي"], LAO: ["Laos", "لاوس"], IRN: ["Iran", "إيران"], FJI: ["Fiji", "فيجي"],
  EGY: ["Egypt", "مصر"], ECU: ["Ecuador", "الإكوادور"], CRI: ["Costa Rica", "كوستاريكا"],
  CIV: ["Côte d'Ivoire", "ساحل العاج"], BIH: ["Bosnia and Herzegovina", "البوسنة والهرسك"],
  AZE: ["Azerbaijan", "أذربيجان"], ARM: ["Armenia", "أرمينيا"], ABW: ["Aruba", "أروبا"],
  MAR: ["Morocco", "المغرب"], JOR: ["Jordan", "الأردن"], ARE: ["United Arab Emirates", "الإمارات"],
  QAT: ["Qatar", "قطر"], KWT: ["Kuwait", "الكويت"], BHR: ["Bahrain", "البحرين"], OMN: ["Oman", "عُمان"],
  DZA: ["Algeria", "الجزائر"], LBY: ["Libya", "ليبيا"], SYR: ["Syria", "سوريا"], IRQ: ["Iraq", "العراق"],
  PSE: ["Palestine", "فلسطين"], YEM: ["Yemen", "اليمن"],
  EEC: ["European bodies (re3data code)", "جهات أوروبية (رمز re3data)"],
  AAA: ["International organisations (re3data code)", "منظمات دولية (رمز re3data)"]
};

var SUBJ = {
  "Life Sciences": ["Life Sciences", "علوم الحياة"],
  "Natural Sciences": ["Natural Sciences", "العلوم الطبيعية"],
  "Humanities and Social Sciences": ["Humanities and Social Sciences", "العلوم الإنسانية والاجتماعية"],
  "Engineering Sciences": ["Engineering Sciences", "العلوم الهندسية"]
};

var TYPES = {
  disciplinary: ["Disciplinary", "تخصصي"],
  institutional: ["Institutional", "مؤسسي"],
  other: ["Other", "أخرى"],
  multidisciplinary: ["Multidisciplinary", "متعدد التخصصات"],
  governmental: ["Governmental", "حكومي"],
  "project-related": ["Project-related", "مرتبط بمشروع"]
};

/* ---------- language ---------- */
var LS = window.localStorage;
function lsGet(k, d) { try { var v = LS.getItem(k); return v === null ? d : v; } catch (e) { return d; } }
function lsSet(k, v) { try { LS.setItem(k, v); } catch (e) {} }
var DEFLANG = lsGet("re3.deflang", "ar") === "en" ? "en" : "ar";
var LANG = lsGet("re3.lang", DEFLANG) === "en" ? "en" : "ar";
function isAr() { return LANG === "ar"; }
function t(a, b) { return LANG === "ar" ? a : b; }
function cname(c) { var x = CNAME[c]; return x ? (isAr() ? x[1] : x[0]) : c; }
function sname(s) { var x = SUBJ[s]; return x ? (isAr() ? x[1] : x[0]) : s; }
function tname(x) { var y = TYPES[x]; return y ? (isAr() ? y[1] : y[0]) : x; }

/* ---------- DOM ---------- */
function el(id) { return document.getElementById(id); }
function esc(s) {
  return String(s === null || s === undefined ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function nd(s) { return '<bdi class="nd">' + s + "</bdi>"; }

/* ---------- numbers ---------- */
function fmt(v, dec) {
  if (v === null || v === undefined || (typeof v === "number" && !isFinite(v))) return "—";
  var d = dec === undefined ? 0 : dec;
  var x = Number(v);
  if (Math.abs(x) >= 1000) d = 0;
  return x.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
}
function pct(v, dec) {
  if (v === null || v === undefined || !isFinite(v)) return "—";
  return fmt(v, dec === undefined ? 1 : dec) + "%";
}
function share(a, b) { return b ? (100 * a) / b : null; }
function sgn(v, dec) { return (v > 0 ? "+" : v < 0 ? "−" : "") + fmt(Math.abs(v), dec === undefined ? 0 : dec); }
function median(arr) {
  var a = arr.filter(function (x) { return x !== null && x !== undefined && isFinite(x); }).sort(function (p, q) { return p - q; });
  if (!a.length) return null;
  var m = Math.floor(a.length / 2);
  return a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2;
}
function sum(arr) { return arr.reduce(function (a, b) { return a + b; }, 0); }

/* ---------- derived statistics (all computed from the record rows) ---------- */
var CACHE = {};
function rowsWhere(fn) { var o = []; for (var i = 0; i < N; i++) { if (fn(R[i])) o.push(R[i]); } return o; }
function byCountry() {
  if (CACHE.byC) return CACHE.byC;
  var m = {};
  R.forEach(function (r) { (m[r[2]] = m[r[2]] || []).push(r); });
  CACHE.byC = m; return m;
}
function cstat(code) {
  var rs = byCountry()[code] || [];
  return {
    code: code, n: rs.length,
    online: rs.filter(function (r) { return r[8]; }).length,
    open: rs.filter(function (r) { return r[5]; }).length,
    doi: rs.filter(function (r) { return r[6]; }).length,
    cert: rs.filter(function (r) { return r[7]; }).length,
    inst: rs.filter(function (r) { return r[4] === "institutional"; }).length,
    disc: rs.filter(function (r) { return r[4] === "disciplinary"; }).length,
    first: rs.length ? Math.min.apply(null, rs.map(function (r) { return r[3] || 9999; })) : null,
    last: rs.length ? Math.max.apply(null, rs.map(function (r) { return r[3] || 0; })) : null
  };
}
function yearSeries(rows, field) {
  /* counts per entry year (field 3), closed year (16) or update year (17) */
  var m = {};
  rows.forEach(function (r) { var y = r[field]; if (y) m[y] = (m[y] || 0) + 1; });
  return m;
}
function seriesArr(rows, field) {
  var m = yearSeries(rows, field);
  return YEARS.map(function (y) { return m[y] || 0; });
}
function cumulative(arr) { var t = 0; return arr.map(function (v) { t += v; return t; }); }
function countryList() {
  var cs = Object.keys(byCountry()).filter(function (c) { return c && c !== "EEC" && c !== "AAA"; });
  cs.sort(function (a, b) { var d = cstat(b).n - cstat(a).n; return d || (a < b ? -1 : 1); });
  return cs;
}
function regionRows() {
  var codes = D.region.map(function (x) { return x.code; });
  return rowsWhere(function (r) { return codes.indexOf(r[2]) >= 0; });
}
function regCode(code) { for (var i = 0; i < D.region.length; i++) { if (D.region[i].code === code) return D.region[i]; } return null; }

/* ---------- charts (hand-written SVG, no libraries) ---------- */
function svgLine(pts, opts) {
  /* pts: [[label, value|null], ...]; null leaves a gap, it is never drawn as zero */
  opts = opts || {};
  var W = 940, H = opts.h || 300, ml = 58, mr = 20, mt = 16, mb = 34;
  var vals = pts.map(function (p) { return p[1]; }).filter(function (v) { return v !== null && isFinite(v); });
  var hi = vals.length ? Math.max.apply(null, vals) : 1;
  var lo = 0;
  var iw = W - ml - mr, ih = H - mt - mb;
  var X = function (i) { return ml + (pts.length <= 1 ? iw / 2 : (i * iw) / (pts.length - 1)); };
  var Y = function (v) { return mt + ih - ((v - lo) / (hi - lo || 1)) * ih; };
  var s = '<svg class="chart" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(opts.aria || "") + '">';
  for (var g = 0; g <= 4; g++) {
    var vy = lo + ((hi - lo) * g) / 4, yy = Y(vy);
    s += '<line x1="' + ml + '" x2="' + (W - mr) + '" y1="' + yy.toFixed(1) + '" y2="' + yy.toFixed(1) + '" stroke="#e4e9ec"/>';
    s += '<text x="' + (ml - 8) + '" y="' + (yy + 4).toFixed(1) + '" text-anchor="end" font-size="11" fill="#5a6a76">' + fmt(vy, hi < 10 ? 1 : 0) + "</text>";
  }
  var path = "", open = false;
  pts.forEach(function (p, i) {
    if (p[1] === null || !isFinite(p[1])) { open = false; return; }
    path += (open ? "L" : "M") + X(i).toFixed(1) + " " + Y(p[1]).toFixed(1) + " ";
    open = true;
  });
  s += '<path d="' + path + '" fill="none" stroke="' + (opts.color || "#0d6b62") + '" stroke-width="2.2" stroke-linejoin="round"/>';
  pts.forEach(function (p, i) {
    if (p[1] === null || !isFinite(p[1])) return;
    s += '<circle cx="' + X(i).toFixed(1) + '" cy="' + Y(p[1]).toFixed(1) + '" r="2.8" fill="' + (opts.color || "#0d6b62") + '"><title>' +
      esc(p[0] + ": " + fmt(p[1], opts.dec)) + "</title></circle>";
  });
  var step = Math.ceil(pts.length / 14);
  pts.forEach(function (p, i) {
    if (i % step && i !== pts.length - 1) return;
    s += '<text x="' + X(i).toFixed(1) + '" y="' + (H - mb + 16) + '" text-anchor="middle" font-size="11" fill="#5a6a76">' + esc(p[0]) + "</text>";
  });
  s += '<line x1="' + ml + '" x2="' + (W - mr) + '" y1="' + (H - mb) + '" y2="' + (H - mb) + '" stroke="#d5dde2"/>';
  return s + "</svg>";
}
function svgBarsV(labels, values, opts) {
  opts = opts || {};
  var W = 940, H = opts.h || 280, ml = 52, mr = 16, mt = 22, mb = 40;
  var hi = Math.max.apply(null, values.concat([1]));
  var iw = W - ml - mr, ih = H - mt - mb;
  var bw = iw / values.length;
  var s = '<svg class="chart" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(opts.aria || "") + '">';
  for (var g = 0; g <= 4; g++) {
    var vy = (hi * g) / 4, yy = mt + ih - (vy / hi) * ih;
    s += '<line x1="' + ml + '" x2="' + (W - mr) + '" y1="' + yy.toFixed(1) + '" y2="' + yy.toFixed(1) + '" stroke="#e4e9ec"/>';
    s += '<text x="' + (ml - 8) + '" y="' + (yy + 4).toFixed(1) + '" text-anchor="end" font-size="11" fill="#5a6a76">' + fmt(vy) + "</text>";
  }
  values.forEach(function (v, i) {
    var h = (v / hi) * ih, x = ml + i * bw + bw * 0.18, w = bw * 0.64;
    s += '<rect x="' + x.toFixed(1) + '" y="' + (mt + ih - h).toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + Math.max(0, h).toFixed(1) +
      '" rx="2" fill="' + (opts.color || "#0d6b62") + '"><title>' + esc(labels[i] + ": " + fmt(v)) + "</title></rect>";
    if (v > 0) s += '<text x="' + (x + w / 2).toFixed(1) + '" y="' + (mt + ih - h - 5).toFixed(1) + '" text-anchor="middle" font-size="10" fill="#2f404b">' + fmt(v) + "</text>";
    s += '<text x="' + (x + w / 2).toFixed(1) + '" y="' + (H - mb + 15) + '" text-anchor="middle" font-size="10" fill="#5a6a76">' + esc(labels[i]) + "</text>";
  });
  s += '<line x1="' + ml + '" x2="' + (W - mr) + '" y1="' + (H - mb) + '" y2="' + (H - mb) + '" stroke="#d5dde2"/>';
  return s + "</svg>";
}
function svgBarsH(items, opts) {
  opts = opts || {};
  var dec = opts.dec === undefined ? 0 : opts.dec;
  var W = 940, rowH = opts.rowH || 26, ml = opts.ml || 190, mr = 88, mt = 6, mb = 6;
  var H = mt + items.length * rowH + mb;
  var hi = Math.max.apply(null, items.map(function (x) { return x.v; }).concat([1]));
  var s = '<svg class="chart" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(opts.aria || "") + '">';
  items.forEach(function (it, i) {
    var y = mt + i * rowH + 3, w = Math.max(1, (it.v / hi) * (W - ml - mr));
    s += '<text x="' + (ml - 10) + '" y="' + (y + 14) + '" text-anchor="end" font-size="12" fill="#0f1d26">' + esc(it.label) + "</text>";
    s += '<rect x="' + ml + '" y="' + y + '" width="' + w.toFixed(1) + '" height="16" rx="3" fill="' + (it.color || "#0d6b62") + '"><title>' +
      esc(it.label + ": " + fmt(it.v, dec)) + "</title></rect>";
    s += '<text x="' + (ml + w + 7).toFixed(1) + '" y="' + (y + 13) + '" font-size="11.5" fill="#2f404b">' + fmt(it.v, dec) + "</text>";
  });
  s += '<line x1="' + ml + '" x2="' + ml + '" y1="' + mt + '" y2="' + (H - mb) + '" stroke="#d5dde2"/>';
  return s + "</svg>";
}
function legend(items) {
  return '<div class="legend">' + items.map(function (x) {
    return '<span><i style="background:' + x.color + '"></i>' + esc(x.label) + "</span>";
  }).join("") + "</div>";
}
function cap(html) { return '<p class="cap">' + html + "</p>"; }
function formula(txt) { return '<div class="formula">' + esc(txt) + "</div>"; }
function concl(txt) { return '<div class="concl"><span class="cl">' + t("الخلاصة", "Conclusion") + "</span>" + txt + "</div>"; }
function note(txt, cls) { return '<div class="note ' + (cls || "") + '">' + txt + "</div>"; }
function figCard(label, value, unit, prov) {
  return '<div class="fig"><div class="fl">' + label + '</div><div class="fv">' + value + (unit ? '<span class="fu">' + unit + "</span>" : "") +
    '</div><div class="fn">' + (prov || "") + "</div></div>";
}
function figs(list) { return '<div class="figs">' + list.join("") + "</div>"; }
function table(headers, rows, cls) {
  return '<div class="scroll"><table class="' + (cls || "") + '"><thead><tr>' +
    headers.map(function (h) { return "<th>" + h + "</th>"; }).join("") + "</tr></thead><tbody>" +
    rows.map(function (r) {
      return "<tr>" + r.map(function (c) {
        var x = String(c);
        return x.slice(0, 3) === "<td" ? x : "<td>" + x + "</td>";
      }).join("") + "</tr>";
    }).join("") +
    "</tbody></table></div>";
}
function tdNum(v) { return '<td class="num">' + v + "</td>"; }
function num(v, dec) { return '<td class="num">' + fmt(v, dec) + "</td>"; }

/* one definition of "no usable founding year": rows without a 4-digit start year */
FL.noStart = R.filter(function (r) { return !r[15]; }).length;
