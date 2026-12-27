/* Analyses 11–20: Egypt and the region. */

var ARAB = ["EGY", "SAU", "MAR", "JOR", "ARE", "QAT", "KWT", "BHR", "OMN", "TUN", "DZA", "LBY", "SDN", "LBN", "SYR", "IRQ", "PSE", "YEM"];
function regionOf(codes) { return rowsWhere(function (r) { return codes.indexOf(r[2]) >= 0; }); }
function arabRows() { return regionOf(ARAB); }

ana({
  sec: "B",
  t: ["سجل مصر الوحيد: بوابة معلومات مصر، مقفولة من 2024", "Egypt's only record: Egypt's Information Portal, closed since 2024"],
  s: ["كل ما يقوله السجل عن مصر، حقلاً بحقل.", "Everything the registry says about Egypt, field by field."],
  run: function () {
    var e = D.egypt[0];
    var rows = [
      [t("الاسم", "Name"), esc(e.name)],
      [t("المعرّف", "Identifier"), e.id + " · " + esc(e.doi)],
      [t("الرابط", "URL"), '<span class="mono">' + esc(e.url) + "</span>"],
      [t("المؤسسة", "Institution"), esc(e.insts[0].name) + " (EGY)"],
      [t("النوع", "Type"), tname(e.types[0]) + " · " + esc(e.providerTypes.join(", "))],
      [t("أُضيف للسجل", "Added to the registry"), e.entryDate],
      [t("آخر تحديث", "Last update"), e.lastUpdate],
      [t("بدأ", "Started"), e.startDate],
      [t("الحالة", "Status"), '<span class="tag off">' + t("مقفول " + e.endDate, "closed " + e.endDate) + "</span>"],
      [t("الوصول", "Access"), esc(e.dataAccess.join(", ")) + " · " + t("قيد: ", "restriction: ") + esc(e.dataAccessRestrictions.join(", "))],
      [t("الإيداع", "Deposit"), esc(e.dataUpload.join(", "))],
      [t("الترخيص", "Licence"), esc(e.dataLicenses.join(", "))],
      [t("المعرّف الدائم", "Persistent ID"), esc(e.pidSystems.join(", "))],
      [t("شهادة", "Certificate"), t("لا يوجد", "none")],
      [t("واجهة برمجية", "API"), t("لا يوجد", "none")],
      [t("البرمجية", "Software"), esc(e.software.join(", "))],
      [t("التخصصات", "Subjects"), e.subjectsTop.map(sname).join("، ")],
      [t("كلمات مفتاحية", "Keywords"), fmt(e.keywords.length) + t(" كلمة", " keywords")],
      [t("وصف السجل", "Record description"), esc(e.desc)]
    ];
    return {
      html: table([t("الحقل", "Field"), t("القيمة", "Value")], rows, "kv"),
      f: "endDate = " + e.endDate + " → online = 0\nDOI = none · certificate = none · API = none",
      as: t("القيم مأخوذة كما هي من السجل، ومفيش أي استكمال من مصدر تاني.", "Values are taken exactly as recorded, with nothing filled from another source."),
      cn: t("السجل الوحيد لمصر هو بوابة إحصائية حكومية اتقفلت في 2024، ووصف السجل نفسه بيقول إنها لم تعد متاحة. النتيجة: مصر عندها <b>صفر</b> مستودع نشط في re3data.",
        "Egypt's only record is a government statistics portal that closed in 2024, and the record's own description says it is no longer available. The result: Egypt has <b>zero</b> active repositories in re3data.")
    };
  },
  ex: {
    what: ["بيعرض السجل المصري الوحيد بالتفصيل، من غير أي إضافة.", "Shows Egypt's single record in full, with nothing added."],
    ana: ["زي ما تفتح ملف عميل وتلاقي فيه ورقة واحدة، مكتوب عليها «الحساب مقفول».", "Like opening a client file and finding one sheet marked “account closed”."],
    where: ["الملف <code>100011021.xml</code> من التصدير الرسمي.", "File <code>100011021.xml</code> from the official export."],
    why: ["لأن ده كل ما يمكن قوله عن مصر من هذا المصدر، وأي رقم تاني عن مستودعات مصر لازم يجي من مكان تاني.", "Because this is all this source can say about Egypt, and any other figure on Egypt's repositories must come from elsewhere."]
  }
});

ana({
  sec: "B",
  t: ["حصة مصر: 0.03% من السجل، وصفر مستودع نشط", "Egypt's share: 0.03% of the registry, zero active"],
  s: ["الرقم صغير جداً، ومهم إنه يتقال صريح.", "The figure is tiny, and it matters that it is said plainly."],
  run: function () {
    var s = cstat("EGY");
    var ones = countryList().filter(function (c) { return cstat(c).n === 1; });
    var rank = countryList().filter(function (c) { return cstat(c).n > 1; }).length + 1;
    return {
      html: figs([
        figCard(t("سجلات مصر", "Egypt's records"), fmt(s.n), "", "EGY"),
        figCard(t("نشطة", "Active"), fmt(s.online), "", t("مقفول 2024", "closed 2024")),
        figCard(t("حصة من السجل", "Share of registry"), fmt((100 * s.n) / N, 3) + "%", "", s.n + " / " + fmt(N)),
        figCard(t("المرتبة", "Rank"), fmt(rank) + "–" + fmt(rank + ones.length - 1), "", t("متساوية مع " + (ones.length - 1) + " دولة", "tied with " + (ones.length - 1) + " countries"))
      ]),
      f: "share = " + s.n + " / " + fmt(N) + " = " + fmt((100 * s.n) / N, 3) + "%\nactive = 1 − 1 = 0",
      as: t("المرتبة محسوبة بعدد السجلات، والدول المتساوية بتتقري مع بعض.", "The rank is by record count, with tied countries grouped."),
      cn: t("مصر في آخر المجموعة: سجل واحد، حصته 0.03%، ونشط = صفر. أي جدول يقارن مصر بدول المنطقة لازم يبدأ من هنا.",
        "Egypt sits at the bottom: one record, a 0.03% share, and zero active. Any table comparing Egypt with the region has to start here.")
    };
  },
  ex: {
    what: ["بيحسب نصيب مصر من السجل وموقعها بين الدول.", "Computes Egypt's share of the registry and its place among countries."],
    ana: ["زي ما تقيس نصيب بلد من قائمة عالمية: رقم واحد ومرتبة.", "Like measuring a country's place on a world list: one number and one rank."],
    where: ["سجلات مصر من التصدير، مقسومة على الإجمالي.", "Egypt's records from the export, divided by the total."],
    why: ["الحصة والمرتبة بيقولوا حجم التغطية، مش جودة المستودعات.", "Share and rank state the size of coverage, not the quality of repositories."]
  }
});

ana({
  sec: "B",
  t: ["المنطقة العربية: 6 سجلات في 18 دولة", "The Arab region: 6 records across 18 countries"],
  s: ["18 دولة عربية في مجموعة المنطقة؛ 4 منها عندها سجل واحد على الأقل.", "18 Arab countries in the regional set; 4 of them have at least one record."],
  run: function () {
    var rows = ARAB.map(function (c) { var s = cstat(c); return { c: c, s: s }; });
    var withAny = rows.filter(function (x) { return x.s.n > 0; });
    var total = sum(rows.map(function (x) { return x.s.n; }));
    var online = sum(rows.map(function (x) { return x.s.online; }));
    return {
      html: figs([
        figCard(t("سجلات عربية", "Arab records"), fmt(total), "", "18 " + t("دولة", "countries")),
        figCard(t("نشطة", "Active"), fmt(online), "", pctOf(online, total) + "%"),
        figCard(t("دول لها سجل", "Countries with a record"), fmt(withAny.length), "", t("من 18", "of 18")),
        figCard(t("دول بصفر", "Countries at zero"), fmt(18 - withAny.length), "", "")
      ]) + table([t("البلد", "Country"), t("سجلات", "Records"), t("نشط", "Active")],
        withAny.map(function (x) { return [esc(cname(x.c)), num(x.s.n), num(x.s.online)]; })),
      f: "arab total = " + rows.map(function (x) { return x.s.n; }).join(" + ") + " = " + total,
      as: t("«عربي» هنا تعريف بالدولة العضو في جامعة الدول العربية داخل مجموعة المنطقة، مش تعريف لغوي.", "“Arab” here means Arab League member states inside the regional set, not a linguistic definition."),
      cn: t("18 دولة عربية فيها " + fmt(total) + " سجلاً، " + fmt(online) + " منها نشط. أربع دول بس عندها أي شيء: مصر والسعودية ولبنان، وكلها بسجل أو سجلين.",
        "The 18 Arab countries hold " + fmt(total) + " records, " + fmt(online) + " of them active. Only four countries have anything at all: Egypt, Saudi Arabia and Lebanon, each with one or two records.")
    };
  },
  ex: {
    what: ["بيجمع سجلات الدول العربية في مجموعة المنطقة.", "Adds up the records of the Arab countries in the regional set."],
    ana: ["زي ما تحسب نصيب حي كامل من مدينة: عدد قليل من البيوت.", "Like counting one neighbourhood's share of a city: a handful of houses."],
    where: ["مجموعة الدول العربية المحددة في التطبيق، وعدّ سجلاتها.", "The Arab country list defined in the app, counting its records."],
    why: ["عشان الصورة الإقليمية تبان بالأرقام، مش بالانطباع.", "So the regional picture is visible in numbers, not impressions."]
  }
});

ana({
  sec: "B",
  t: ["ترتيب المنطقة: جنوب أفريقيا 22، تركيا 4، كينيا 3، ثم الباقي", "Regional ranking: South Africa 22, Türkiye 4, Kenya 3, then the rest"],
  s: ["كل دول المنطقة الـ26 اللي عندها سجل واحد على الأقل، مرتبة.", "Every one of the 26 regional countries with at least one record, ranked."],
  run: function () {
    var rows = D.region.map(function (x) { var s = cstat(x.code); return { x: x, s: s }; })
      .filter(function (d) { return d.s.n > 0; }).sort(function (a, b) { return b.s.n - a.s.n; });
    var items = rows.map(function (d) { return { label: isAr() ? d.x.ar : d.x.en, v: d.s.n, color: d.x.code === "EGY" ? "#a9551a" : "#0d6b62" }; });
    return {
      html: svgBarsH(items, { aria: t("ترتيب المنطقة", "Regional ranking") }) +
        table([t("البلد", "Country"), t("سجلات", "Records"), t("نشط", "Active"), t("أول سنة", "First"), t("آخر سنة", "Last")],
          rows.map(function (d) { return [esc(cname(d.x.code)), num(d.s.n), num(d.s.online), String(d.s.first || "—"), String(d.s.last || "—")]; })),
      f: "top = " + rows[0].s.n + " (" + cname(rows[0].x.code) + ")\nsecond = " + rows[1].s.n + " (" + cname(rows[1].x.code) + ")",
      as: t("الترتيب بعدد السجلات، والنشط عمود منفصل.", "Ranked by record count; active is a separate column."),
      cn: t("جنوب أفريقيا وحدها فيها " + rows[0].s.n + " سجلاً، أكتر من كل باقي المنطقة مجتمعة (" + (sum(rows.map(function (d) { return d.s.n; })) - rows[0].s.n) + "). الفجوة مش فجوة ترتيب، هي فجوة بنية تحتية.",
        "South Africa alone holds " + rows[0].s.n + " records, more than the rest of the region combined (" + (sum(rows.map(function (d) { return d.s.n; })) - rows[0].s.n) + "). The gap is not a ranking gap; it is an infrastructure gap.")
    };
  },
  ex: {
    what: ["بيرتب دول المنطقة بعدد المستودعات المسجلة.", "Ranks the region's countries by registered repositories."],
    ana: ["زي جدول دوري: الترتيب بيبان بسرعة، والفرق بين الأول والتاني هو الحكاية.", "Like a league table: the order shows at once, and the gap between first and second is the story."],
    where: ["عدّ السجلات ببلد المؤسسة الأولى لكل دولة في القائمة.", "Records counted by the first institution's country for each country in the list."],
    why: ["لأن المقارنة الإقليمية بتبدأ من مين عنده بنية تحتية فعلاً.", "Because a regional comparison starts with who actually has infrastructure."]
  }
});

ana({
  sec: "B",
  t: ["حصة المنطقة من العالم: 39 سجلاً = 1.1%", "The region's share of the world: 39 records = 1.1%"],
  s: ["المنطقة كلها (26 دولة) أقل من ولاية أمريكية واحدة في بعض الأحيان.", "The whole 26-country region is smaller than some single US states' holdings."],
  run: function () {
    var rr = regionRows();
    var us = cstat("USA").n;
    return {
      html: figs([
        figCard(t("سجلات المنطقة", "Region records"), fmt(rr.length), "", "26 " + t("دولة", "countries")),
        figCard(t("حصة من العالم", "Share of world"), fmt((100 * rr.length) / N, 1) + "%", "", rr.length + " / " + fmt(N)),
        figCard(t("أمريكا وحدها", "United States alone"), fmt(us), "", pctOf(us, N) + "%"),
        figCard(t("نسبة المنطقة إلى أمريكا", "Region to US ratio"), fmt(us / rr.length, 1) + "×", "", "")
      ]),
      f: "share = " + rr.length + " / " + fmt(N) + " = " + fmt((100 * rr.length) / N, 2) + "%\nUS / region = " + us + " / " + rr.length + " = " + fmt(us / rr.length, 1),
      as: t("المنطقة = 26 دولة ومنطقة محددة في التطبيق.", "The region is the 26 countries and territories defined in the app."),
      cn: t("الولايات المتحدة وحدها فيها " + fmt(us) + " سجلاً، أي " + fmt(us / rr.length, 1) + " ضعف المنطقة كلها. ده مش تفصيل صغير، ده وصف لخريطة البنية التحتية العالمية.",
        "The United States alone holds " + fmt(us) + " records, " + fmt(us / rr.length, 1) + " times the whole region. That is not a small detail; it describes the world's infrastructure map.")
    };
  },
  ex: {
    what: ["بيقارن حجم المنطقة بحجم السجل كله وبأكبر دولة فيه.", "Compares the region's size with the whole registry and with its largest country."],
    ana: ["زي ما تقارن مبيعات فرع واحد بمبيعات الشركة.", "Like comparing one branch's sales with the company's."],
    where: ["سجلات المنطقة من التصدير، مقسومة على الإجمالي.", "The region's records from the export, divided by the total."],
    why: ["بيحط الرقم الإقليمي في مقامه الصحيح قبل أي كلام عن «نمو».", "It puts the regional figure in proportion before any talk of “growth”."]
  }
});

ana({
  sec: "B",
  t: ["نشاط المنطقة: 34 من 39 سجلاً لسه شغالة", "Regional activity: 34 of 39 records still running"],
  s: ["نسبة النشاط في المنطقة أعلى قليلاً من العالم.", "The region's active share is slightly above the world's."],
  run: function () {
    var rr = regionRows(), on = rr.filter(function (r) { return r[8]; }).length;
    var wOn = cnt(function (r) { return r[8]; });
    return {
      html: figs([
        figCard(t("سجلات المنطقة", "Region records"), fmt(rr.length), "", ""),
        figCard(t("نشطة", "Active"), fmt(on), "", pctOf(on, rr.length) + "%"),
        figCard(t("نسبة العالم", "World share"), pctOf(wOn, N) + "%", "", fmt(wOn) + " / " + fmt(N)),
        figCard(t("الفرق", "Difference"), sgn(pctOf(on, rr.length) - pctOf(wOn, N), 1) + " " + t("نقطة", "points"), "", "")
      ]),
      f: "region active = " + on + " / " + rr.length + " = " + pctOf(on, rr.length) + "%\nworld active = " + wOn + " / " + N + " = " + pctOf(wOn, N) + "%",
      as: t("النشاط = غياب <code>endDate</code>، مش دليل على إن المستودع بيشتغل فعلاً الآن.", "Active means no <code>endDate</code>, which is not proof the repository works right now."),
      cn: t("المنطقة عندها " + (rr.length - on) + " سجلاً مقفولاً من " + rr.length + ". السجل المصري هو واحد منهم، وده بيفرق: بدون مصر النسبة كانت هتتحسن.",
        "The region has " + (rr.length - on) + " closed records out of " + rr.length + ". Egypt's record is one of them, which matters: without it the rate would look better.")
    };
  },
  ex: {
    what: ["بيحسب نسبة المستودعات النشطة في المنطقة مقابل العالم.", "Computes the region's active share against the world's."],
    ana: ["زي ما تقارن نسبة المتاجر المفتوحة في حي بنسبة المدينة.", "Like comparing open shops in one neighbourhood with the whole city."],
    where: ["حقل <code>endDate</code> لكل سجل في المنطقة.", "The <code>endDate</code> field for every regional record."],
    why: ["لأن «السجل موجود» و«المستودع شغال» حاجتين مختلفتين.", "Because “the record exists” and “the repository runs” are different things."]
  }
});

ana({
  sec: "B",
  t: ["انفتاح المنطقة: 33 من 39 يذكر وصولاً مفتوحاً", "Regional openness: 33 of 39 records list open access"],
  s: ["النسبة أقل من العالم بـ3 نقاط تقريباً.", "The rate sits about three points below the world's."],
  run: function () {
    var rr = regionRows(), op = rr.filter(function (r) { return r[5]; }).length;
    var wOp = cnt(function (r) { return r[5]; });
    return {
      html: figs([
        figCard(t("المنطقة", "Region"), pctOf(op, rr.length) + "%", "", op + " / " + rr.length),
        figCard(t("العالم", "World"), pctOf(wOp, N) + "%", "", fmt(wOp) + " / " + fmt(N)),
        figCard(t("الفرق", "Difference"), sgn(pctOf(op, rr.length) - pctOf(wOp, N), 1) + " " + t("نقطة", "points"), "", "")
      ]),
      f: "region = " + op + " / " + rr.length + " = " + pctOf(op, rr.length) + "%\nworld = " + wOp + " / " + N + " = " + pctOf(wOp, N) + "%",
      as: t("«يذكر وصولاً مفتوحاً» = الحقل فيه open، وممكن يكون فيه restricted كمان.", "“Lists open access” means the field contains open, possibly alongside restricted."),
      cn: t("المنطقة قريبة من العالم في الوصول المفتوح (" + pctOf(op, rr.length) + "% مقابل " + pctOf(wOp, N) + "%)، والفرق الحقيقي في العدد مش في النسبة.",
        "The region is close to the world on open access (" + pctOf(op, rr.length) + "% against " + pctOf(wOp, N) + "%); the real gap is in counts, not rates.")
    };
  },
  ex: {
    what: ["بيقارن نسبة الوصول المفتوح في المنطقة بالعالم.", "Compares the region's open-access share with the world's."],
    ana: ["زي ما تقارن نسبة المحلات اللي بتفتح أبوابها في حي والمدينة.", "Like comparing how many shops keep their doors open in a neighbourhood and a city."],
    where: ["حقل <code>dataAccess</code> في كل سجل.", "The <code>dataAccess</code> field of every record."],
    why: ["عشان تعرف إن المشكلة في الكمية ولا في السياسة.", "To tell whether the problem is quantity or policy."]
  }
});

ana({
  sec: "B",
  t: ["DOI في المنطقة: 24 من 39 = 61.5% مقابل 35.7% عالمياً", "DOI in the region: 24 of 39 = 61.5% against 35.7% worldwide"],
  s: ["المنطقة أعلى من العالم في المعرّف الدائم، والفضل لجنوب أفريقيا.", "The region beats the world on persistent identifiers, thanks to South Africa."],
  run: function () {
    var rr = regionRows(), d = rr.filter(function (r) { return r[6]; }).length;
    var wD = cnt(function (r) { return r[6]; });
    var zaf = cstat("ZAF");
    return {
      html: figs([
        figCard(t("المنطقة", "Region"), pctOf(d, rr.length) + "%", "", d + " / " + rr.length),
        figCard(t("العالم", "World"), pctOf(wD, N) + "%", "", fmt(wD) + " / " + fmt(N)),
        figCard(t("جنوب أفريقيا", "South Africa"), pctOf(zaf.doi, zaf.n) + "%", "", zaf.doi + " / " + zaf.n),
        figCard(t("بدون جنوب أفريقيا", "Without South Africa"), pctOf(d - zaf.doi, rr.length - zaf.n) + "%", "", (d - zaf.doi) + " / " + (rr.length - zaf.n))
      ]),
      f: "region = " + d + " / " + rr.length + " = " + pctOf(d, rr.length) + "%\nworld = " + wD + " / " + N + " = " + pctOf(wD, N) + "%\nexcl. ZAF = " + (d - zaf.doi) + " / " + (rr.length - zaf.n) + " = " + pctOf(d - zaf.doi, rr.length - zaf.n) + "%",
      as: t("الـDOI = وجود DOI بين أنظمة المعرّفات المذكورة، وده مش قياس لعدد البيانات اللي عندها DOI.", "A DOI here means DOI appears among the record's identifier systems, not a count of datasets that have one."),
      cn: t("بدون جنوب أفريقيا تنزل النسبة إلى " + pctOf(d - zaf.doi, rr.length - zaf.n) + "%، أي قريبة من نصف المعدل العالمي. الرقم الإقليمي بيتحكم فيه بلد واحد.",
        "Without South Africa the rate falls to " + pctOf(d - zaf.doi, rr.length - zaf.n) + "%, about half the world level. One country drives the regional figure.")
    };
  },
  ex: {
    what: ["بيقارن استخدام المعرّف الدائم في المنطقة بالعالم، وبين المنطقة بدون جنوب أفريقيا.", "Compares persistent identifiers in the region with the world, and the region without South Africa."],
    ana: ["زي ما تحسب متوسط درجات فصل، وتلاقي طالب واحد رافع المتوسط.", "Like averaging a class's marks and finding one pupil lifting the average."],
    where: ["حقل <code>pidSystem</code> لكل سجل.", "The <code>pidSystem</code> field of every record."],
    why: ["لأن المتوسط الإقليمي ممكن يخفي إن بلداً واحداً فقط عنده البنية التحتية.", "Because a regional average can hide that only one country has the infrastructure."]
  }
});

ana({
  sec: "B",
  t: ["شهادات المنطقة: 5 فقط، كلها في جنوب أفريقيا", "Regional certificates: only 5, all in South Africa"],
  s: ["لا يوجد مستودع معتمد في أي دولة عربية داخل السجل.", "No certified repository exists in any Arab country in this registry."],
  run: function () {
    var rr = regionRows(), cert = rr.filter(function (r) { return r[7]; });
    var byC = {};
    cert.forEach(function (r) { byC[r[2]] = (byC[r[2]] || 0) + 1; });
    var wC = cnt(function (r) { return r[7]; });
    return {
      html: figs([
        figCard(t("مستودعات معتمدة في المنطقة", "Certified in the region"), fmt(cert.length), "", pctOf(cert.length, rr.length) + "%"),
        figCard(t("جنوب أفريقيا", "South Africa"), fmt(byC.ZAF || 0), "", ""),
        figCard(t("دول عربية", "Arab countries"), "0", "", ""),
        figCard(t("العالم", "World"), pctOf(wC, N) + "%", "", fmt(wC) + " / " + fmt(N))
      ]),
      f: "region certified = " + cert.length + " / " + rr.length + " = " + pctOf(cert.length, rr.length) + "%\nall of them in: " + Object.keys(byC).join(", "),
      as: t("الاعتماد = ذكر شهادة في السجل، مع مراجعة تواريخ الانتهاء (3 سجلات عالمياً شهاداتها منتهية).", "Certified means a certificate is named, after checking end dates (3 records worldwide list only expired certificates)."),
      cn: t("الشهادات في المنطقة كلها محصورة في جنوب أفريقيا (5 سجلات). لا مستودع عربي معتمد في re3data، وده أقوى مؤشر على غياب المراجعة المستقلة.",
        "All regional certificates are in South Africa (5 records). No Arab repository is certified in re3data, the strongest signal of missing independent review.")
    };
  },
  ex: {
    what: ["بيعد المستودعات المعتمدة في المنطقة وبيوزّعها على الدول.", "Counts certified regional repositories and distributes them by country."],
    ana: ["زي شهادات جودة في مطاعم حي: العدد قليل، ومكانهم بيقول حاجة.", "Like quality certificates among a neighbourhood's restaurants: few, and where they are says something."],
    where: ["حقل <code>certificate</code> وتاريخ انتهاء كل شهادة.", "The <code>certificate</code> field and each certificate's end date."],
    why: ["الاعتماد هو الفرق بين مستودع بيقول إنه محترف ومستودع حد راجعه.", "Certification is the difference between a repository claiming to be professional and one someone reviewed."]
  }
});

ana({
  sec: "B",
  t: ["زمن المنطقة: 15 سجلاً من 39 أُضيفوا في آخر 5 سنين", "Regional timeline: 15 of 39 records were added in the last five years"],
  s: ["المنطقة بتتضاف ببطء، وأفضل سنة كانت 2021 بـ6 سجلات.", "The region is being added slowly; its best year was 2021 with six records."],
  run: function () {
    var rr = regionRows(), m = yearSeries(rr, 3);
    var labels = YEARS.map(String), vals = YEARS.map(function (y) { return m[y] || 0; });
    var last5 = sum([2022, 2023, 2024, 2025, 2026].map(function (y) { return m[y] || 0; }));
    var best = YEARS.slice().sort(function (a, b) { return (m[b] || 0) - (m[a] || 0); })[0];
    return {
      html: svgBarsV(labels, vals, { aria: t("إضافات المنطقة", "Regional additions") }) + figs([
        figCard(t("2022–2026", "2022–2026"), fmt(last5), "", pctOf(last5, rr.length) + "%"),
        figCard(t("أفضل سنة", "Best year"), String(best), "", fmt(m[best] || 0) + t(" سجلاً", " records")),
        figCard(t("آخر إضافة", "Latest addition"), String(Math.max.apply(null, Object.keys(m).map(Number))), "", "")
      ]),
      f: "added 2022–2026 = " + [2022, 2023, 2024, 2025, 2026].map(function (y) { return (m[y] || 0); }).join(" + ") + " = " + last5,
      as: t("سنوات الإضافة من <code>entryDate</code>، مش من سنة تأسيس المستودع.", "Entry years come from <code>entryDate</code>, not the repository's founding year."),
      cn: t("المنطقة بتضيف 3 سجلات في السنة في المتوسط منذ 2022. بمعدل زي ده، الوصول لمستوى جنوب أفريقيا (22) محتاج سنين طويلة أو قفزة مؤسسية.",
        "The region has added about three records a year since 2022. At that pace, reaching South Africa's 22 takes many years or an institutional step change.")
    };
  },
  ex: {
    what: ["بيوزّع إضافات المنطقة على السنين.", "Spreads the region's additions across years."],
    ana: ["زي ما تتابع افتتاح فروع جديدة في منطقة: قليل ومتقطع.", "Like tracking new branch openings in a region: few and irregular."],
    where: ["حقل <code>entryDate</code> لسجلات المنطقة الـ39.", "The <code>entryDate</code> field of the region's 39 records."],
    why: ["لأن معدل الإضافة هو اللي بيحدد إذا كانت الفجوة بتتقفل ولا بتكبر.", "Because the rate of addition decides whether the gap is closing or widening."]
  }
});
