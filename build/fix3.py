import os
B = "."

# 1) drop the last (duplicate) analysis from ana7
p = os.path.join(B, "ana7.js")
s = open(p, encoding="utf-8").read()
marker = 'ana({\n  sec: "D",\n  t: ["الميتاداتا: 3,347'
i = s.find(marker)
assert i > 0, "marker not found"
s = s[:i].rstrip() + "\n"
open(p, "w", encoding="utf-8").write(s)
print("ana7 trimmed; blocks:", s.count("ana({"))

# 2) fix the two defects inside ana7
s = open(p, encoding="utf-8").read()
s = s.replace('t: ["الانفتاح حسب التخصص: العلوم الطبيعية الأعلى بـ" , "Openness by subject: natural sciences highest"]',
              't: ["الانفتاح حسب التخصص: الفروق أقل من 8 نقاط", "Openness by subject: differences under eight points"]')
s = s.replace('    var us = C(function (r) { return r[13] && false; });\n', "")
s = s.replace('figCard(t("بترخيص مفتوح", "With open licence"), fmt(C(function (r) { return r[4] === "institutional" && false; }) || 0), "", "")',
              'figCard(t("بترخيص مفتوح", "With open licence"), fmt(C(function (r) { return r[13]; })), "", P(C(function (r) { return r[13]; }), N) + "%")')
open(p, "w", encoding="utf-8").write(s)
print("ana7 fixed")

# 3) add one more analysis at the end of ana8
extra = '''
ana({
  sec: "E",
  t: ["إفريقيا مقابل المشرق: نظامان مختلفان في نفس المنطقة", "Africa against the Levant: two different systems in one region"],
  s: ["تقسيم المنطقة إلى دول أفريقية وعربية-آسيوية.", "Splitting the region into African and Asian-Arab countries."],
  run: function () {
    var afr = ["EGY", "MAR", "DZA", "LBY", "SDN", "TUN", "ZAF", "NGA", "KEN", "GHA", "ETH"];
    var asi = ["SAU", "JOR", "ARE", "QAT", "KWT", "BHR", "OMN", "LBN", "SYR", "IRQ", "PSE", "YEM", "IRN", "ISR", "TUR"];
    var a = regionOf(afr), b = regionOf(asi);
    function st(rows) { return { n: rows.length, on: rows.filter(function (r) { return r[8]; }).length, doi: rows.filter(function (r) { return r[6]; }).length }; }
    var A = st(a), Bb = st(b);
    return {
      html: table([t("المجموعة", "Group"), t("دول", "Countries"), t("سجلات", "Records"), t("نشط", "Running"), t("DOI", "DOI")], [
        [t("أفريقيا (11 دولة)", "Africa (11 countries)"), num(afr.length), num(A.n), num(A.on), num(P(A.doi, A.n), 1) + "%"],
        [t("آسيا العربية وإيران وإسرائيل وتركيا (15)", "Arab Asia, Iran, Israel, Türkiye (15)"), num(asi.length), num(Bb.n), num(Bb.on), num(P(Bb.doi, Bb.n), 1) + "%"]
      ]),
      f: "Africa: " + A.n + " records, " + A.doi + " with DOI\nAsia group: " + Bb.n + " records, " + Bb.doi + " with DOI",
      as: t("التقسيم جغرافي، ومصر محسوبة في المجموعة الأفريقية.", "The split is geographic, and Egypt is counted in the African group."),
      cn: t("المجموعة الأفريقية فيها " + A.n + " سجلاً مقابل " + Bb.n + " في الآسيوية، لكن المجموعة الآسيوية فيها 15 دولة. كثافة السجلات لكل دولة أعلى في أفريقيا بسبب جنوب أفريقيا وحدها، ولو استُبعدت تتساوى المجموعتان تقريباً.",
        "The African group holds " + A.n + " records against " + Bb.n + " in the Asian one, though the Asian group has 15 countries. Records per country are higher in Africa because of South Africa alone; excluding it, the two groups are roughly level.")
    };
  },
  ex: { what: ["بيقارن مجموعتين جغرافيتين داخل المنطقة.", "Compares two geographic groups inside the region."], ana: ["زي ما تقارن ضفتين لنهر: نفس المدينة وبنية مختلفة.", "Like comparing two banks of a river: same city, different fabric."], where: ["سجلات المنطقة مقسمة على قائمة الدولتين.", "Regional records split by the two country lists."], why: ["لأن المتوسط الإقليمي بيخفي نظامين مختلفين.", "Because a regional average hides two different systems."] }
});
'''
p = os.path.join(B, "ana8.js")
s = open(p, encoding="utf-8").read()
open(p, "w", encoding="utf-8").write(s + extra)
print("ana8 blocks:", (s + extra).count("ana({"))
