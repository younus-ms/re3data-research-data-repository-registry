/* Analyses 41–52: subjects, time, quality and the Egypt scorecard. */

ana({
  sec: "E",
  t: ["مستودعات الكود البرمجي: 102 سجلاً فقط", "Software-hosting repositories: only 102 records"],
  s: ["الكود البرمجي أقل أنواع المحتوى شيوعاً في سجل بيانات بحثية.", "Source code is the rarest content type in a research-data registry."],
  run: function () {
    var sw = cnt(function (r) { return r[20]; });
    var swOpen = R.filter(function (r) { return r[20] && r[5]; }).length;
    return {
      html: figs([
        figCard(t("تقبل كوداً برمجياً", "Accept software"), fmt(sw), "", pctOf(sw, N) + "%"),
        figCard(t("منها بوصول مفتوح", "of them open"), fmt(swOpen), "", pctOf(swOpen, sw) + "%"),
        figCard(t("العالم بوصول مفتوح", "World open rate"), pctOf(cnt(function (r) { return r[5]; }), N) + "%", "", "")
      ]),
      f: "software content = " + sw + " / " + N + " = " + pctOf(sw, N) + "%\nopen among them = " + swOpen + " / " + sw + " = " + pctOf(swOpen, sw) + "%",
      as: t("«يقبل كوداً» = نوع المحتوى فيه software؛ مش معناه إن المستودع مخصص للكود.", "“Accepts software” means the content type includes software, not that the repository specialises in code."),
      cn: t("مستودعات الكود " + fmt(sw) + " فقط، ونسبة الانفتاح فيها (" + pctOf(swOpen, sw) + "%) أعلى قليلاً من العالم. لأي فريق بيكتب كوداً بحثياً، السجل ده مش المكان الأول.",
        "Only " + fmt(sw) + " records accept software, and their open rate (" + pctOf(swOpen, sw) + "%) is slightly above the world's. For a team writing research code, this registry is not the first place to look.")
    };
  },
  ex: {
    what: ["بيعد المستودعات اللي بتقبل كوداً برمجياً كمحتوى.", "Counts repositories that accept software as content."],
    ana: ["زي ما تسأل مكتبة: بتقبل أفلام ولا كتب بس؟", "Like asking a library whether it takes films or only books."],
    where: ["حقل <code>contentType</code> وقيمة <code>software</code>.", "The <code>contentType</code> field and its <code>software</code> value."],
    why: ["لأن الكود البحثي محتاج مستودعاً بيفهمه، والسجل بيقول إنه نادر.", "Because research code needs a repository that understands it, and the registry shows that is rare."]
  }
});

ana({
  sec: "E",
  t: ["متعدد التخصصات: 55 سجلاً، 87% منها مفتوح", "Multidisciplinary: 55 records, 87% open"],
  s: ["فئة صغيرة لكن سياساتها أفضل من المتوسط.", "A small category with better-than-average policies."],
  run: function () {
    var m = EXTRA.typeStats.multidisciplinary;
    return {
      html: figs([
        figCard(t("سجلات", "Records"), fmt(m.n), "", pctOf(m.n, N) + "%"),
        figCard(t("وصول مفتوح", "Open access"), pctOf(m.open, m.n) + "%", "", m.open + " / " + m.n),
        figCard(t("DOI", "DOI"), pctOf(m.doi, m.n) + "%", "", m.doi + " / " + m.n),
        figCard(t("شهادة", "Certificate"), pctOf(m.cert, m.n) + "%", "", m.cert + " / " + m.n)
      ]),
      f: "open = " + m.open + " / " + m.n + " = " + pctOf(m.open, m.n) + "%\nDOI = " + m.doi + " / " + m.n + " = " + pctOf(m.doi, m.n) + "%",
      as: t("الفئة صغيرة (55 سجلاً)، فالنِسب حساسة لتغير سجل أو سجلين.", "The category is small (55 records), so the shares are sensitive to one or two records."),
      cn: t("المتعدد التخصصات أعلى من المتوسط في كل المقاييس تقريباً: DOI " + pctOf(m.doi, m.n) + "% مقابل " + pctOf(FL.doi, N) + "% عالمياً. الفئة صغيرة، لكنها مؤشر على أن المستودعات العامة أقوى تنظيمياً.",
        "Multidisciplinary repositories beat the average on nearly every measure: DOI " + pctOf(m.doi, m.n) + "% against " + pctOf(FL.doi, N) + "% worldwide. The group is small but suggests general repositories are better organised.")
    };
  },
  ex: {
    what: ["بيوصف المستودعات اللي بتغطي أكثر من تخصص.", "Describes repositories covering more than one discipline."],
    ana: ["زي مكتبة عامة وسط المدينة مقابل مكتبة كلية.", "Like a city library against a faculty library."],
    where: ["حقل <code>type</code> وقيمة <code>multidisciplinary</code>.", "The <code>type</code> field and its <code>multidisciplinary</code> value."],
    why: ["لأنها الفئة اللي بيستخدمها باحث من أي تخصص، فجودتها بتفرق مع الجميع.", "Because it is the category any researcher can use, so its quality matters to everyone."]
  }
});

ana({
  sec: "E",
  t: ["أكبر عشر دول في السجل", "The ten largest countries in the registry"],
  s: ["الترتيب بيقول إن السجل أوروبي-أمريكي في جوهره.", "The order shows the registry is European and North American at its core."],
  run: function () {
    var top = countryList().slice(0, 10);
    var items = top.map(function (c) { return { label: cname(c), v: cstat(c).n, color: c === "EGY" ? "#a9551a" : "#0d6b62" }; });
    var shareTop = pctOf(sum(top.map(function (c) { return cstat(c).n; })), N);
    return {
      html: svgBarsH(items, { aria: t("أكبر عشر دول", "Ten largest countries") }) +
        figs([figCard(t("نصيب العشرة", "Top-ten share"), shareTop + "%", "", t("من السجل", "of the registry"))]),
      f: "top10 = " + top.map(function (c) { return cstat(c).n; }).join(" + ") + " = " + sum(top.map(function (c) { return cstat(c).n; })) + " (" + shareTop + "%)",
      as: t("بلد السجل = بلد المؤسسة الأولى.", "A record's country is its first institution's country."),
      cn: t("العشرة الأوائل فيهم " + shareTop + "% من السجل، ومفيش دولة عربية بينهم. مصر رقم " + (countryList().indexOf("EGY") + 1) + " في الترتيب بسجل واحد.",
        "The top ten hold " + shareTop + "% of the registry and no Arab country is among them. Egypt ranks " + (countryList().indexOf("EGY") + 1) + " with a single record.")
    };
  },
  ex: {
    what: ["بيرتب أكبر عشر دول بعدد السجلات.", "Ranks the ten largest countries by record count."],
    ana: ["زي قائمة أكبر عشر مدن بعدد الفنادق.", "Like a list of the ten cities with the most hotels."],
    where: ["عدّ السجلات ببلد المؤسسة الأولى.", "Records counted by the first institution's country."],
    why: ["عشان تعرف شكل السجل قبل ما تعتمد عليه كمصدر «عالمي».", "So you know the registry's shape before treating it as a “global” source."]
  }
});

ana({
  sec: "E",
  t: ["تخصصات المنطقة: علوم الحياة أولاً بـ31 سجلاً", "Regional subjects: life sciences first with 31 records"],
  s: ["المنطقة تتبع النمط العالمي لكن بأرقام صغيرة.", "The region follows the world pattern at small numbers."],
  run: function () {
    var rr = regionRows();
    var subs = ["Life Sciences", "Natural Sciences", "Humanities and Social Sciences", "Engineering Sciences"];
    var cs = { "Life Sciences": 0, "Natural Sciences": 0, "Humanities and Social Sciences": 0, "Engineering Sciences": 0 };
    D.region.forEach(function (x) {
      var a = EXTRA.countrySubjects[x.code] || [0, 0, 0, 0];
      cs["Life Sciences"] += a[0]; cs["Natural Sciences"] += a[1];
      cs["Humanities and Social Sciences"] += a[2]; cs["Engineering Sciences"] += a[3];
    });
    var items = subs.map(function (s) { return { label: sname(s), v: cs[s], color: "#0d6b62" }; });
    return {
      html: svgBarsH(items, { aria: t("تخصصات المنطقة", "Regional subjects") }) +
        table([t("التخصص", "Subject"), t("سجلات", "Records"), t("من 39", "of 39")],
          subs.map(function (s) { return [sname(s), num(cs[s]), num(pctOf(cs[s], rr.length), 1) + "%"]; })),
      f: "life = " + cs["Life Sciences"] + " / " + rr.length + " = " + pctOf(cs["Life Sciences"], rr.length) + "%",
      as: t("السجل ممكن يغطي أكثر من تخصص، فالمجموع أكبر من 39.", "A record can cover several subjects, so the total exceeds 39."),
      cn: t("المنطقة عندها " + fmt(cs["Life Sciences"]) + " سجلاً في علوم الحياة، و" + fmt(cs["Engineering Sciences"]) + " في الهندسة. النمط قريب من العالم، لكن الأحجام صغيرة جداً للتقسيم.",
        "The region has " + fmt(cs["Life Sciences"]) + " records in life sciences and " + fmt(cs["Engineering Sciences"]) + " in engineering. The pattern resembles the world's, but the counts are too small to split further.")
    };
  },
  ex: {
    what: ["بيوزّع سجلات المنطقة على التخصصات.", "Distributes the region's records across subjects."],
    ana: ["زي ما تعد رفوف مكتبة إقليمية.", "Like counting the shelves of a regional library."],
    where: ["حقول <code>subject</code> لسجلات المنطقة الـ39.", "The <code>subject</code> fields of the region's 39 records."],
    why: ["لأن نوع البيانات المتاحة إقليمياً بيحدد نوع البحث اللي ممكن يتعمل.", "Because the data available regionally decides what research can be done."]
  }
});

ana({
  sec: "E",
  t: ["الكلمات المفتاحية: «multidisciplinary» في 486 سجلاً", "Keywords: “multidisciplinary” in 486 records"],
  s: ["الكلمات بتكشف الفئات التي لا يظهرها حقل التخصص.", "Keywords reveal groups the subject field does not."],
  run: function () {
    var kw = EXTRA.keywords.slice(0, 12);
    return {
      html: svgBarsH(kw.map(function (x) { return { label: x[0], v: x[1], color: "#0d6b62" }; }), { aria: t("الكلمات المفتاحية", "Keywords") }) +
        figs([
          figCard(t("multidisciplinary", "multidisciplinary"), fmt(distVal("keywords", "multidisciplinary")), "", ""),
          figCard(t("FAIR", "FAIR"), fmt(distVal("keywords", "FAIR")), "", ""),
          figCard(t("genomics", "genomics"), fmt(distVal("keywords", "genomics")), "", "")
        ]),
      f: "multidisciplinary = " + distVal("keywords", "multidisciplinary") + " records\nFAIR = " + distVal("keywords", "FAIR") + " records",
      as: t("الكلمات يكتبها المسؤول عن السجل بحرية، فالمفردات غير موحّدة (مثال: DNA وgenomics وgenetics).", "Keywords are free text written by the record's maintainer, so vocabulary is not controlled (DNA, genomics and genetics all appear)."),
      cn: t("أكثر كلمة هي «multidisciplinary» (" + fmt(distVal("keywords", "multidisciplinary")) + ")، وبعدها «FAIR» (" + fmt(distVal("keywords", "FAIR")) + "). الكلمات مكتوبة بحرية، فمينفعش تُستخدم كتصنيف دقيق من غير توحيد.",
        "The top keyword is “multidisciplinary” (" + fmt(distVal("keywords", "multidisciplinary")) + "), then “FAIR” (" + fmt(distVal("keywords", "FAIR")) + "). They are free text, so they cannot serve as a precise classification without normalisation.")
    };
  },
  ex: {
    what: ["بيعد أكثر الكلمات المفتاحية تكراراً في السجل.", "Counts the most frequent keywords in the registry."],
    ana: ["زي ما تعد الهاشتاجات في منشورات: بتقول المواضيع الشائعة، مش الرسمية.", "Like counting hashtags in posts: they show popular topics, not official ones."],
    where: ["حقل <code>keyword</code>، نص حر.", "The <code>keyword</code> field, free text."],
    why: ["لأنها الوسيلة الوحيدة للبحث الموضوعي الدقيق جوه السجل.", "Because they are the only way to search the registry by topic in detail."]
  }
});

ana({
  sec: "F",
  t: ["سنوات التأسيس: الوسيط 2009، وأقدم سجل 1773", "Founding years: median 2009, oldest 1773"],
  s: ["60% من السجلات بتذكر سنة تأسيس، والباقي لأ.", "60% of records give a founding year; the rest do not."],
  run: function () {
    var sy = R.filter(function (r) { return r[15]; }).map(function (r) { return r[15]; });
    var m = median(sy);
    var min = Math.min.apply(null, sy);
    var before2000 = sy.filter(function (y) { return y < 2000; }).length;
    var series = [];
    for (var y = 1990; y <= 2026; y++) series.push([String(y), sy.filter(function (x) { return x === y; }).length]);
    return {
      html: svgBarsV(series.map(function (p) { return p[0]; }), series.map(function (p) { return p[1]; }), { aria: t("سنوات التأسيس", "Founding years") }) +
        figs([
          figCard(t("سجلات بسنة تأسيس", "Records with a founding year"), fmt(sy.length), "", pctOf(sy.length, N) + "%"),
          figCard(t("الوسيط", "Median"), String(m), "", ""),
          figCard(t("قبل 2000", "Before 2000"), fmt(before2000), "", ""),
          figCard(t("الأقدم", "Oldest"), String(min), "", "")
        ]),
      f: "median founding year = " + m + " (n = " + sy.length + ")\nmissing = " + FL.noStart + " records",
      as: t("السلسلة بتبدأ 1990؛ السجلات الأقدم من كده (منها 1773 و1899) موجودة في الوسيط لكن مش في الرسم.", "The chart starts at 1990; older records (1773 and 1899 among them) are in the median but not the chart."),
      cn: t("المستودعات في السجل عمرها في المتوسط حوالي 17 سنة (وسيط التأسيس " + m + ")، و" + pctOf(FL.noStart, N) + "% من السجلات مش بتقول سنة تأسيس أصلاً. أي حساب لعمر البنية التحتية ناقص بطبيعته.",
        "Repositories here average about 17 years old (median founding year " + m + "), and " + pctOf(FL.noStart, N) + "% of records give no founding year at all. Any calculation of infrastructure age is incomplete by nature.")
    };
  },
  ex: {
    what: ["بيوزّع المستودعات على سنوات التأسيس المذكورة في سجلاتها.", "Distributes repositories across the founding years their records state."],
    ana: ["زي ما تسأل كل محل: إمتى فتحت؟", "Like asking every shop when it opened."],
    where: ["حقل <code>startDate</code>، وناقص في " + fmt(FL.noStart) + " سجلاً.", "The <code>startDate</code> field, missing in " + fmt(FL.noStart) + " records."],
    why: ["العمر بيقول إن البنية التحتية قديمة نسبياً، وإن الجديد قليل.", "Age shows the infrastructure is relatively old and new entrants are few."]
  }
});

ana({
  sec: "F",
  t: ["المقفول أقدم من النشط: 2007 مقابل 2010", "Closed repositories are older than running ones: 2007 against 2010"],
  s: ["مقارنة وسيط سنة التأسيس بين المقفول والنشط.", "Comparing median founding year between closed and running records."],
  run: function () {
    var off = R.filter(function (r) { return r[15] && !r[8]; }).map(function (r) { return r[15]; });
    var on = R.filter(function (r) { return r[15] && r[8]; }).map(function (r) { return r[15]; });
    return {
      html: figs([
        figCard(t("وسيط تأسيس المقفول", "Closed median"), String(median(off)), "", fmt(off.length) + t(" سجلاً", " records")),
        figCard(t("وسيط تأسيس النشط", "Running median"), String(median(on)), "", fmt(on.length) + t(" سجلاً", " records")),
        figCard(t("الفرق", "Difference"), String(median(on) - median(off)) + t(" سنة", " years"), "", "")
      ]),
      f: "median(startYear | closed) = " + median(off) + " (n=" + off.length + ")\nmedian(startYear | running) = " + median(on) + " (n=" + on.length + ")",
      as: t("الاتنين محسوبين على السجلات اللي عندها سنة تأسيس فقط.", "Both computed only on records that have a founding year."),
      cn: t("المقفول أقدم بثلاث سنين في الوسيط، وده منطقي: الأقدم أكثر عرضة للإغلاق. لكن الفرق صغير، فمش كل الإغلاق سببه العمر.",
        "Closed records are three years older at the median, which makes sense: older repositories are more exposed to closure. The gap is small, though, so age is not the whole story.")
    };
  },
  ex: {
    what: ["بيقارن عمر المستودعات المقفولة بالنشطة.", "Compares the age of closed repositories with running ones."],
    ana: ["زي ما تقارن عمر المتاجر اللي قفلت باللي لسه فاتحة.", "Like comparing the age of shops that closed with those still open."],
    where: ["حقل <code>startDate</code> مع <code>endDate</code>.", "The <code>startDate</code> field together with <code>endDate</code>."],
    why: ["عشان تعرف إذا كان الإغلاق مسألة عمر ولا مسألة تمويل وسياسة.", "To tell whether closure is about age or about funding and policy."]
  }
});

ana({
  sec: "F",
  t: ["فجوة التحديث: 7 سنين بين الإضافة وآخر تحديث", "Update lag: seven years between entry and last update"],
  s: ["الوسيط 7 سنين، وده يفسّر ليه 1,477 سجلاً اتحدّث في 2026 وحده.", "The median is seven years, which explains why 1,477 records were updated in 2026 alone."],
  run: function () {
    var lags = R.filter(function (r) { return r[3] && r[17]; }).map(function (r) { return r[17] - r[3]; });
    var m = median(lags);
    var zero = lags.filter(function (x) { return x <= 0; }).length;
    var big = lags.filter(function (x) { return x >= 10; }).length;
    return {
      html: figs([
        figCard(t("وسيط الفجوة", "Median lag"), String(m) + t(" سنة", " years"), "", fmt(lags.length) + t(" سجلاً", " records")),
        figCard(t("فجوة 10 سنين أو أكثر", "10 years or more"), fmt(big), "", pctOf(big, lags.length) + "%"),
        figCard(t("تحديث في نفس سنة الإضافة", "Updated in the entry year"), fmt(zero), "", pctOf(zero, lags.length) + "%")
      ]),
      f: "lag = lastUpdate − entryDate (in years)\nmedian = " + m,
      as: t("الفرق بالسنين الميلادية، مش بالأيام، فسجل اتضاف في ديسمبر 2015 واتحدّث في يناير 2016 فجوته سنة كاملة.", "The difference is in calendar years, not days, so a record added in December 2015 and updated in January 2016 shows a one-year lag."),
      cn: t("نصف السجلات مرّ عليها 7 سنين أو أكثر من غير تحديث. " + fmt(big) + " سجلاً (" + pctOf(big, lags.length) + "%) فجوته 10 سنين أو أكثر. السجل بيقدم صورة قديمة عن المستودعات.",
        "Half the records went seven years or more without an update, and " + fmt(big) + " (" + pctOf(big, lags.length) + "%) have a lag of ten years or more. The registry shows an old picture of the repositories.")
    };
  },
  ex: {
    what: ["بيحسب الفرق بين سنة إضافة السجل وسنة آخر تحديث له.", "Computes the gap between a record's entry year and its last update."],
    ana: ["زي ما تسأل: آخر مرة راجعنا فيها ملف العميل إمتى؟", "Like asking when a client file was last reviewed."],
    where: ["حقل <code>entryDate</code> مع <code>lastUpdate</code>.", "The <code>entryDate</code> field together with <code>lastUpdate</code>."],
    why: ["لأن البيانات القديمة بتبان حديثة، والمستخدم مش هيعرف من غير ما يقيس.", "Because stale data looks current, and a user will not know without measuring."]
  }
});

ana({
  sec: "F",
  t: ["تحديثات 2026: 1,477 سجلاً في سنة واحدة", "2026 updates: 1,477 records in one year"],
  s: ["أكثر من 40% من السجل اتحدّث في 2026، وده مش تطبيع.", "Over 40% of the registry was updated in 2026, which is not a normal year."],
  run: function () {
    var u = D.updates, i26 = YEARS.indexOf(2026), i25 = YEARS.indexOf(2025);
    var items = YEARS.map(function (y, i) { return { label: String(y), v: u[i] }; });
    return {
      html: svgBarsH(items.filter(function (x) { return x.v > 0; }), { aria: t("تحديثات كل سنة", "Updates per year") }) +
        figs([
          figCard(t("2026", "2026"), fmt(u[i26]), "", pctOf(u[i26], N) + "%"),
          figCard(t("2025", "2025"), fmt(u[i25]), "", pctOf(u[i25], N) + "%"),
          figCard(t("2019–2022", "2019–2022"), fmt(sum([u[YEARS.indexOf(2019)], u[YEARS.indexOf(2020)], u[YEARS.indexOf(2021)], u[YEARS.indexOf(2022)]])), "", "")
        ]),
      f: "updated in 2026 = " + u[i26] + " / " + N + " = " + pctOf(u[i26], N) + "%",
      as: t("حقل <code>lastUpdate</code> بيحفظ آخر تاريخ فقط، فالسجل اللي اتحدّث 5 مرات بيتحسب مرة واحدة في آخر سنة.", "The <code>lastUpdate</code> field keeps only the latest date, so a record updated five times counts once, in the last year."),
      cn: t("التحديثات متركزة في 2024–2026 (" + fmt(u[YEARS.indexOf(2024)] + u[i25] + u[i26]) + " سجلاً)، وده شكل حملة مراجعة كبيرة مش تحديث دوري. قبل 2021 كان الرقم صفراً تقريباً.",
        "Updates cluster in 2024–2026 (" + fmt(u[YEARS.indexOf(2024)] + u[i25] + u[i26]) + " records), the shape of a large review campaign rather than routine maintenance. Before 2021 the figure is close to zero.")
    };
  },
  ex: {
    what: ["بيوزّع آخر تحديث لكل سجل على السنوات.", "Distributes each record's last update across years."],
    ana: ["زي ما تبص على تواريخ آخر صيانة في مصنع: كلها في شهر واحد؟ يبقى حملة.", "Like looking at last-maintenance dates in a factory: all in one month means a campaign."],
    where: ["حقل <code>lastUpdate</code>.", "The <code>lastUpdate</code> field."],
    why: ["لأن التحديث الجماعي بيقول إن البيانات اتراجعت مرة واحدة، مش إنها حية.", "Because a mass update says the data was reviewed once, not that it is live."]
  }
});

ana({
  sec: "F",
  t: ["الإغلاق عبر السنين: 83 سجلاً في 2026 وحده", "Closures over time: 83 records in 2026 alone"],
  s: ["الإغلاق بيتسارع: 2026 أعلى سنة إغلاق في تاريخ السجل.", "Closures are accelerating: 2026 is the highest closure year in the registry's history."],
  run: function () {
    var cl = seriesArr(R, 16);
    var items = YEARS.map(function (y, i) { return { label: String(y), v: cl[i] }; }).filter(function (x) { return x.v > 0; });
    var i26 = YEARS.indexOf(2026), i24 = YEARS.indexOf(2024);
    return {
      html: svgBarsH(items, { aria: t("إغلاق كل سنة", "Closures per year") }) +
        figs([
          figCard(t("2026", "2026"), fmt(cl[i26]), "", t("أعلى سنة", "highest year")),
          figCard(t("2024", "2024"), fmt(cl[i24]), "", ""),
          figCard(t("2015–2020", "2015–2020"), fmt(sum([2015, 2016, 2017, 2018, 2019, 2020].map(function (y) { return cl[YEARS.indexOf(y)]; }))), "", "")
        ]),
      f: "closed 2026 = " + cl[i26] + "\nclosed 2024 = " + cl[i24],
      as: t("الإغلاق من <code>endDate</code>؛ السجل ممكن يعلن الإغلاق متأخراً عن التاريخ الفعلي.", "Closures come from <code>endDate</code>; the registry may record a closure later than it happened."),
      cn: t("83 إغلاقاً في 2026 مقابل 45 في 2025، بزيادة 84%. لو الاتجاه كمّل، السجل هيفضل يدور في مكانه حتى لو الإضافات استمرت.",
        "83 closures in 2026 against 45 in 2025 is an 84% rise. If the trend holds, the registry runs in place even if additions continue.")
    };
  },
  ex: {
    what: ["بيعد السجلات اللي اتقفلت في كل سنة.", "Counts records closed in each year."],
    ana: ["زي ما تتابع عدد المحلات اللي بتقفل في شارع كل سنة.", "Like tracking how many shops close on a street each year."],
    where: ["حقل <code>endDate</code> لكل سجل.", "The <code>endDate</code> field of every record."],
    why: ["لأن الإغلاق هو النصف المخفي من معادلة النمو.", "Because closures are the hidden half of the growth equation."]
  }
});

ana({
  sec: "F",
  t: ["أسماء مكررة: 4 أسماء تظهر مرتين", "Duplicate names: 4 names appear twice"],
  s: ["فحص بسيط للسجل، مطلوب قبل أي عدّ نهائي.", "A simple check the registry should run before any final count."],
  run: function () {
    var m = {}, dup = [];
    R.forEach(function (r) { var k = String(r[1]).trim().toLowerCase(); (m[k] = m[k] || []).push(r); });
    Object.keys(m).forEach(function (k) { if (m[k].length > 1) dup.push(m[k]); });
    return {
      html: figs([
        figCard(t("أسماء مكررة", "Duplicate names"), fmt(dup.length), "", t("مجموعة", "groups")),
        figCard(t("سجلات زائدة", "Extra records"), fmt(dupNameCount()), "", t("من " + fmt(N), "of " + fmt(N))),
        figCard(t("نسبة", "Share"), pctOf(dupNameCount(), N) + "%", "", "")
      ]) + table([t("الاسم", "Name"), t("المعرّفات", "Identifiers"), t("البلد", "Country")],
        dup.map(function (g) { return [esc(g[0][1]), esc(g.map(function (r) { return r[0]; }).join(", ")), esc(g.map(function (r) { return r[2]; }).join(", "))]; })),
      f: "duplicates = names appearing more than once (case-insensitive)\nextra records = " + dupNameCount(),
      as: t("تشابه الاسم مش دليل تكرار: ممكن يكونان مستودعين مختلفين بنفس الاسم. التطبيق بيعرضهم ومبيحذفش.", "A shared name is not proof of duplication: they may be different repositories with the same name. The app shows them and deletes nothing."),
      cn: t("4 أسماء فقط تظهر مرتين، بنسبة 0.11% من السجل. التكرار مش مشكلة كبيرة هنا، لكنه بيحتاج مراجعة بشرية قبل أي عدّ رسمي.",
        "Only four names appear twice, 0.11% of the registry. Duplication is not a major problem here, but it needs a human check before any official count.")
    };
  },
  ex: {
    what: ["بيدوّر على أسماء مستودعات متكررة حرفياً في السجل.", "Looks for repository names repeated verbatim in the registry."],
    ana: ["زي ما تلاقي اسمين لنفس الشخص في دفتر العناوين.", "Like finding the same person twice in an address book."],
    where: ["حقل <code>repositoryName</code> مقارنةً بعد تجاهل حالة الأحرف.", "The <code>repositoryName</code> field, compared case-insensitively."],
    why: ["لأن أي عدّ للسجلات بيتأثر بالتكرار، ولازم يتقال لو موجود.", "Because any record count is affected by duplication, and it has to be reported if found."]
  }
});

ana({
  sec: "F",
  t: ["بطاقة مصر: سجل واحد مقابل معدلات المنطقة والعالم", "Egypt scorecard: one record against regional and world rates"],
  s: ["ستة مقاييس، ثلاثة مستويات: مصر، المنطقة، العالم.", "Six measures at three levels: Egypt, the region, the world."],
  run: function () {
    var e = D.egypt[0], eg = cstat("EGY");
    var rr = regionRows();
    var rOpen = rr.filter(function (r) { return r[5]; }).length, rDoi = rr.filter(function (r) { return r[6]; }).length, rCert = rr.filter(function (r) { return r[7]; }).length;
    var wOpen = cnt(function (r) { return r[5]; }), wDoi = cnt(function (r) { return r[6]; }), wCert = cnt(function (r) { return r[7]; });
    var egOpen = e.dataAccess.indexOf("open") >= 0 ? 1 : 0;
    var egDoi = e.pidSystems.indexOf("DOI") >= 0 ? 1 : 0;
    var egCert = e.certificates.length ? 1 : 0;
    return {
      html: table([t("المقياس", "Measure"), t("مصر", "Egypt"), t("المنطقة", "Region"), t("العالم", "World")], [
        [t("سجلات", "Records"), num(eg.n), num(rr.length), num(N)],
        [t("نشطة", "Active"), num(eg.online), num(rr.filter(function (r) { return r[8]; }).length), num(N - FL_offline())],
        [t("وصول مفتوح", "Open access"), num(egOpen), num(pctOf(rOpen, rr.length), 1) + "%", num(pctOf(wOpen, N), 1) + "%"],
        [t("DOI", "DOI"), num(egDoi), num(pctOf(rDoi, rr.length), 1) + "%", num(pctOf(wDoi, N), 1) + "%"],
        [t("شهادة", "Certificate"), num(egCert), num(pctOf(rCert, rr.length), 1) + "%", num(pctOf(wCert, N), 1) + "%"],
        [t("إيداع مفتوح", "Open deposit"), num(e.dataUpload.indexOf("open") >= 0 ? 1 : 0), num(pctOf(rr.filter(function (r) { return r[10]; }).length, rr.length), 1) + "%", num(pctOf(FL.openUpload, N), 1) + "%"]
      ]) + figs([
        figCard(t("مستودعات مصر النشطة", "Egypt's active repositories"), "0", "", t("من سجل واحد", "of one record")),
        figCard(t("الوصول المفتوح", "Open access"), "1/1", "", t("مذكور لكن المستودع مقفول", "listed, but the repository is closed")),
        figCard(t("DOI", "DOI"), "0/1", "", t("«none» صريح", "explicit “none”"))
      ]),
      f: "Egypt: n=1, active=0, open=1, DOI=0, certificate=0\nregion: n=" + rr.length + ", DOI=" + pctOf(rDoi, rr.length) + "%\nworld: n=" + N + ", DOI=" + pctOf(wDoi, N) + "%",
      as: t("مقارنة سجل واحد بنِسب منطقة وعالم مقارنة وصفية، مش اختبار إحصائي؛ سجل واحد لا يمثل بلداً.", "Comparing one record with regional and world rates is descriptive, not a statistical test; one record does not represent a country."),
      cn: t("السجل المصري الوحيد يذكر وصولاً مفتوحاً لكنه مقفول، وبلا DOI وبلا شهادة وبإيداع مغلق. النتيجة العملية: مصر عندها صفر مستودع نشط في re3data، والفرق مع المنطقة ليس في النِسب بل في العدد.",
        "Egypt's only record lists open access but is closed, has no DOI, no certificate and closed deposit. The practical result: Egypt has zero active repositories in re3data, and the gap with the region is one of count, not rates.")
    };
  },
  ex: {
    what: ["بيحط مصر والمنطقة والعالم في جدول واحد على نفس المقاييس.", "Puts Egypt, the region and the world in one table on the same measures."],
    ana: ["زي ما تحط ثلاث بطاقات قياس جنب بعض: واحدة لبيت، واحدة لحي، واحدة لمدينة.", "Like putting three meters side by side: one for a house, one for a neighbourhood, one for a city."],
    where: ["سجل مصر من التصدير، ومعدلات المنطقة والعالم محسوبة من نفس الملف.", "Egypt's record from the export, with regional and world rates computed from the same file."],
    why: ["لأن الجدول بيخلي الفجوة واضحة من غير أي كلام إنشائي.", "Because the table makes the gap clear without any rhetoric."]
  }
});
