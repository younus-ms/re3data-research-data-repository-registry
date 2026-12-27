/* Analyses 1–10: the registry itself. */

function pctOf(a, b) { return b ? Math.round((1000 * a) / b) / 10 : null; }
function cnt(fn) { return R.filter(fn).length; }

ana({
  sec: "A",
  t: ["حجم السجل وحالته: 3,553 سجلاً منها 3,067 نشطاً", "Registry size and status: 3,553 records, 3,067 active"],
  s: ["أول رقم لازم يتقرا صح: السجل بيحتفظ بالمقفول، فالعدد الكلي مش عدد المستودعات الشغالة.",
    "The first figure that has to be read correctly: the registry keeps closed records, so the total is not the number of running repositories."],
  run: function () {
    var on = cnt(function (r) { return r[8]; }), off = N - on;
    return {
      html: figs([
        figCard(t("إجمالي السجلات", "Total records"), fmt(N), "", "entryDate"),
        figCard(t("نشطة", "Active"), fmt(on), "", pctOf(on, N) + "%"),
        figCard(t("مقفولة", "Closed"), fmt(off), "", pctOf(off, N) + "%")
      ]),
      f: "active = records without endDate = " + fmt(N) + " − " + fmt(off) + " = " + fmt(on) + "\nshare closed = " + fmt(off) + " / " + fmt(N) + " = " + pctOf(off, N) + "%",
      as: t("السجل اللي فيه <code>endDate</code> بيتحسب مقفول، سواء الحقل ده offline أو closed.", "A record with <code>endDate</code> counts as closed, whether the field says offline or closed."),
      cn: t("أي جملة تقول «السجل فيه 3,553 مستودعاً» غلط: فيه <b>" + fmt(on) + "</b> مستودعاً نشطاً و<b>" + fmt(off) + "</b> سجلاً لمستودعات اتقفلت أو بقت مش متاحة.",
        "Any sentence saying “the registry holds 3,553 repositories” is wrong: it holds <b>" + fmt(on) + "</b> running repositories and <b>" + fmt(off) + "</b> records of repositories that closed or became unavailable.")
    };
  },
  ex: {
    what: ["بيفصل بين السجل الكلي والمستودعات اللي لسه شغالة.", "Separates the whole file from the repositories still running."],
    ana: ["زي دليل تليفونات فيه أرقام لناس سافرت: الاسم موجود، والخط مش موجود.", "Like a phone book with numbers of people who moved away: the name stays, the line is gone."],
    where: ["حقل <code>endDate</code> في كل سجل من التصدير الرسمي.", "The <code>endDate</code> field of every record in the official export."],
    why: ["لأن الفرق 486 سجلاً، وده 14% من السجل، وبيفرق في أي حساب تغطية أو نمو.", "Because the gap is 486 records, 14% of the registry, and it changes any coverage or growth figure."]
  }
});

ana({
  sec: "A",
  t: ["سنة الذروة: 2014 وحدها فيها 587 سجلاً", "Peak year: 2014 alone added 587 records"],
  s: ["توزيع الإضافات على السنين بيوضح إن السجل اتبني في دفعة واحدة تقريباً.", "The spread of additions shows the registry was built in one push."],
  run: function () {
    var max = Math.max.apply(null, D.entries), i = D.entries.indexOf(max);
    var full = YEARS.map(function (y, k) { return [y, D.entries[k]]; }).filter(function (p) { return p[0] >= 2013 && p[0] <= 2025; });
    var mean = sum(full.map(function (p) { return p[1]; })) / full.length;
    return {
      html: figs([
        figCard(t("أعلى سنة", "Peak year"), String(YEARS[i]), "", fmt(max) + t(" سجلاً", " records")),
        figCard(t("متوسط 2013–2025", "Mean 2013–2025"), fmt(mean, 0), "", t("سجل/سنة", "records/yr")),
        figCard(t("نصيب 2014", "2014 share"), pctOf(max, N) + "%", "", fmt(max) + " / " + fmt(N))
      ]),
      f: "mean(2013..2025) = " + fmt(sum(full.map(function (p) { return p[1]; }))) + " / " + full.length + " = " + fmt(mean, 1) + "\n2014 = " + fmt(max) + " = " + pctOf(max, N) + "% of all records",
      as: t("2026 مستبعدة من المتوسط لأنها سنة ناقصة.", "2026 is excluded from the mean because it is a partial year."),
      cn: t("2014 لوحدها فيها " + pctOf(max, N) + "% من السجل الحالي، وأعلى سنة بعدها (2016 بـ415) أقل بـ29%. الإضافات بعد 2020 نزلت تحت 300 كل سنة.",
        "2014 alone holds " + pctOf(max, N) + "% of today's registry, and the next highest year (2016 with 415) is 29% lower. Additions after 2020 fell below 300 every year.")
    };
  },
  ex: {
    what: ["بيحدد السنة اللي اتضاف فيها أكبر عدد سجلات، ومتوسط الإضافات في السنين الكاملة.", "Finds the year with the most additions and the average across complete years."],
    ana: ["زي ما تشوف سنة افتتاح أكبر عدد فروع لمحل: بتبان في الرسم على طول.", "Like spotting the year a chain opened most branches: it shows immediately."],
    where: ["حقل <code>entryDate</code> لكل سجل، مجمّعاً على السنة.", "The <code>entryDate</code> field of every record, grouped by year."],
    why: ["لو السجل اتبني في دفعة، فجودة السجلات القديمة وتحديثها مسألة مختلفة عن سجل بينمو باستمرار.", "If the registry was built in one push, the quality and freshness of old records is a different question from steady growth."]
  }
});

ana({
  sec: "A",
  t: ["صافي 2026: 93 إضافة مقابل 83 إغلاقاً = +10 سجلات", "2026 net: 93 additions against 83 closures = +10 records"],
  s: ["ده أهم رقم في التطبيق: السجل شبه واقف في 2026.", "The most important figure here: the registry is nearly flat in 2026."],
  run: function () {
    var cl = seriesArr(R, 16), a26 = D.entries[YEARS.indexOf(2026)], c26 = cl[YEARS.indexOf(2026)];
    var a25 = D.entries[YEARS.indexOf(2025)], c25 = cl[YEARS.indexOf(2025)];
    var a24 = D.entries[YEARS.indexOf(2024)], c24 = cl[YEARS.indexOf(2024)];
    return {
      html: figs([
        figCard(t("2026: إضافات", "2026 additions"), fmt(a26), "", t("حتى 26 ديسمبر", "to 26 December")),
        figCard(t("2026: إغلاق", "2026 closures"), fmt(c26), "", t("endDate في 2026", "endDate in 2026")),
        figCard(t("2026: صافي", "2026 net"), sgn(a26 - c26), "", t("سجل", "records")),
        figCard(t("2025: صافي", "2025 net"), sgn(a25 - c25), "", fmt(a25) + " − " + fmt(c25)),
        figCard(t("2024: صافي", "2024 net"), sgn(a24 - c24), "", fmt(a24) + " − " + fmt(c24))
      ]),
      f: "net(2026) = additions − closures = " + a26 + " − " + c26 + " = " + (a26 - c26) + "\nnet(2025) = " + a25 + " − " + c25 + " = " + (a25 - c25) + "\nnet(2024) = " + a24 + " − " + c24 + " = " + (a24 - c24),
      as: t("إغلاق 2026 محسوب من <code>endDate</code>، والإضافات من <code>entryDate</code>؛ الاتنين نفس الفترة (1 يناير – 26 ديسمبر 2026).", "2026 closures come from <code>endDate</code> and additions from <code>entryDate</code>, both over the same window (1 January – 26 December 2026)."),
      cn: t("الصافي نزل من +91 في 2025 لـ+10 في 2026. لو كمّل بنفس المعدل، السجل مش هيكبر عملياً. الإغلاق نفسه زاد من 45 لـ83.",
        "The net fell from +91 in 2025 to +10 in 2026. At that rate the registry effectively stops growing, and closures themselves rose from 45 to 83.")
    };
  },
  ex: {
    what: ["بيحسب الفرق بين اللي دخل واللي خرج في السنة.", "Computes what came in minus what went out in the year."],
    ana: ["زي صافي عدد العمال في شركة: تعيينات ناقص استقالات.", "Like net headcount at a company: hires minus leavers."],
    where: ["<code>entryDate</code> للإضافات و<code>endDate</code> للإغلاق، من التصدير الرسمي.", "<code>entryDate</code> for additions and <code>endDate</code> for closures, from the official export."],
    why: ["لأن الإضافات لوحدها بتوهم: 93 إضافة تبدو نمواً، لكن 83 مستودعاً قفلوا في نفس السنة.", "Because additions alone mislead: 93 looks like growth, but 83 repositories closed in the same year."]
  }
});

ana({
  sec: "A",
  t: ["التراكم: 910 سجلات (25.6%) اتضافت من 2020", "Cumulative: 910 records (25.6%) added since 2020"],
  s: ["السجل عمره أربعتاشر سنة تقريباً، وربعه اتضاف في آخر 6 سنين.", "The registry is about fourteen years old, and a quarter of it was added in the last six years."],
  run: function () {
    var i20 = YEARS.indexOf(2020), cum20 = D.cumulative[i20], since = N - cum20;
    var i15 = YEARS.indexOf(2015), cum15 = D.cumulative[i15];
    return {
      html: figs([
        figCard(t("إجمالي اليوم", "Total today"), fmt(N), "", ""),
        figCard(t("حتى نهاية 2020", "To end of 2020"), fmt(cum20), "", pctOf(cum20, N) + "%"),
        figCard(t("مضاف 2021–2026", "Added 2021–2026"), fmt(since), "", pctOf(since, N) + "%"),
        figCard(t("حتى نهاية 2015", "To end of 2015"), fmt(cum15), "", pctOf(cum15, N) + "%")
      ]),
      f: "added since 2020 = " + fmt(N) + " − " + fmt(cum20) + " = " + fmt(since) + " (" + pctOf(since, N) + "%)",
      as: t("التجميع بالسنة الميلادية من <code>entryDate</code>.", "Grouped by calendar year from <code>entryDate</code>."),
      cn: t("لو اعتبرنا السجل دليلاً على البنية التحتية للبيانات، فهو دليل بيتبني ببطء: ربع محتواه عمره أقل من 6 سنين، والباقي أقدم.",
        "Read as a directory of data infrastructure, it is being built slowly: a quarter of its content is younger than six years, the rest is older.")
    };
  },
  ex: {
    what: ["بيقيس كام سجلاً من الحالي اتضاف بعد سنة معينة.", "Measures how much of today's registry was added after a given year."],
    ana: ["زي ما تسأل: كام حاجة في البيت اشتريتها في آخر 6 سنين؟", "Like asking how much of what is in the house was bought in the last six years."],
    where: ["المجموع التراكمي من <code>entryDate</code>.", "The cumulative total from <code>entryDate</code>."],
    why: ["بيقول إن السجل مش قديم ولا جديد: نصفه تقريباً من 2012–2017 ونصفه من بعدها.", "It shows the registry is neither old nor new: roughly half from 2012–2017 and half after."]
  }
});

ana({
  sec: "A",
  t: ["التركّز: 3 دول فيها 54% من السجلات", "Concentration: 3 countries hold 54% of records"],
  s: ["التغطية الجغرافية واسعة بالاسم، وضيقة بالأرقام.", "Geographic coverage is wide in name and narrow in numbers."],
  run: function () {
    var top = countryList().slice(0, 3).map(function (c) { return { c: c, n: cstat(c).n }; });
    var t3 = sum(top.map(function (x) { return x.n; }));
    var rest = countryList().slice(3);
    return {
      html: figs([
        figCard(cname(top[0].c), fmt(top[0].n), "", pctOf(top[0].n, N) + "%"),
        figCard(cname(top[1].c), fmt(top[1].n), "", pctOf(top[1].n, N) + "%"),
        figCard(cname(top[2].c), fmt(top[2].n), "", pctOf(top[2].n, N) + "%"),
        figCard(t("مجموع الثلاثة", "Top three"), fmt(t3), "", pctOf(t3, N) + "%"),
        figCard(t("باقي " + rest.length + " دولة", "The other " + rest.length), fmt(N - t3), "", pctOf(N - t3, N) + "%")
      ]),
      f: "top3 = " + top.map(function (x) { return x.n; }).join(" + ") + " = " + fmt(t3) + "\nshare = " + fmt(t3) + " / " + fmt(N) + " = " + pctOf(t3, N) + "%",
      as: t("بلد السجل = بلد المؤسسة الأولى، ورمزا EEC وAAA مستبعدان من هذه القائمة.", "A record's country is its first institution's country; the EEC and AAA codes are excluded from this list."),
      cn: t("ثلاث دول فيها أكتر من نصف السجل. أي مقارنة «عالمية» مبنية على هذا السجل هي في الحقيقة مقارنة بين أمريكا وأوروبا الغربية وكندا.",
        "Three countries hold more than half the registry. Any “global” comparison built on it is really a comparison of the United States, western Europe and Canada.")
    };
  },
  ex: {
    what: ["بيحدد أكبر ثلاث دول ومساهمتها في إجمالي السجل.", "Finds the three largest countries and their share of the total."],
    ana: ["زي ما تلاقي في مكتبة 3 رفوف فيهم نص الكتب.", "Like finding that three shelves hold half a library's books."],
    where: ["عدّ السجلات ببلد المؤسسة الأولى.", "Counting records by the first institution's country."],
    why: ["لأن «السجل العالمي» مش متوازن، والقرار المبني عليه لازم يعرف ده.", "Because a “global registry” is not balanced, and any decision based on it has to know that."]
  }
});

ana({
  sec: "A",
  t: ["خريطة الدول: 77 دولة، 18 منها بسجل واحد", "Country map: 77 countries, 18 with a single record"],
  s: ["نص الدول اللي في السجل عندها أقل من 10 سجلات.", "Half the countries in the registry have fewer than 10 records."],
  run: function () {
    var cs = countryList(), ones = cs.filter(function (c) { return cstat(c).n === 1; });
    var tens = cs.filter(function (c) { return cstat(c).n >= 10; });
    var med = median(cs.map(function (c) { return cstat(c).n; }));
    return {
      html: figs([
        figCard(t("دول", "Countries"), fmt(cs.length), "", ""),
        figCard(t("بسجل واحد", "With one record"), fmt(ones.length), "", pctOf(ones.length, cs.length) + "%"),
        figCard(t("بعشرة أو أكثر", "With ten or more"), fmt(tens.length), "", ""),
        figCard(t("الوسيط", "Median"), fmt(med), t("سجل/دولة", "records/country"), "")
      ]) + cap(t("الدول اللي عندها سجل واحد: " + ones.map(cname).join("، ") + ".", "Countries with a single record: " + ones.map(cname).join(", ") + ".")),
      f: "median records per country = " + fmt(med) + "\ncountries with 1 record = " + ones.length + " of " + cs.length,
      as: t("الوسيط مش المتوسط: نصف الدول عندها 5 سجلات أو أقل.", "Median, not mean: half the countries have five records or fewer."),
      cn: t("التغطية واسعة اسمياً وضيقة فعلياً: " + ones.length + " دولة بسجل واحد، والوسيط " + fmt(med) + " سجلات. مصر واحدة من دول السجل الواحد.",
        "Coverage is wide in name and narrow in fact: " + ones.length + " countries have a single record and the median is " + fmt(med) + ". Egypt is one of the single-record countries.")
    };
  },
  ex: {
    what: ["بيوصف توزيع السجلات على الدول، مش حجمه.", "Describes how records are spread across countries, not how many there are."],
    ana: ["زي ما تقول: في كل شارع فرع، بس فرع واحد في كل شارع.", "Like saying every street has a branch, but only one branch per street."],
    where: ["عدّ السجلات لكل بلد من المؤسسة الأولى.", "Records per country from the first institution."],
    why: ["عشان تعرف إن وجود اسم بلد في السجل مش دليل على بنية تحتية.", "So you know that a country appearing in the registry is not evidence of infrastructure."]
  }
});

ana({
  sec: "A",
  t: ["مزيج الأنواع: 72% تخصصي و30% مؤسسي", "Type mix: 72% disciplinary, 30% institutional"],
  s: ["السجل ممكن يذكر أكتر من نوع للمستودع، فالمجموع أكبر من 100%.", "A record can carry several types, so the shares add to more than 100%."],
  run: function () {
    var ts = EXTRA.typeStats;
    var items = Object.keys(ts).map(function (k) { return { label: tname(k), v: ts[k].n, color: k === "disciplinary" ? "#0d6b62" : k === "institutional" ? "#1f4e79" : "#8695a0" }; });
    items.sort(function (a, b) { return b.v - a.v; });
    return {
      html: svgBarsH(items, { aria: t("أنواع المستودعات", "Repository types") }) +
        table([t("النوع", "Type"), t("سجلات", "Records"), t("النسبة", "Share"), t("نشط", "Active")],
          Object.keys(ts).map(function (k) {
            return [tname(k), num(ts[k].n), num(pctOf(ts[k].n, N), 1), num(ts[k].online)];
          })),
      f: "share(disciplinary) = " + ts.disciplinary.n + " / " + N + " = " + pctOf(ts.disciplinary.n, N) + "%\nshare(institutional) = " + ts.institutional.n + " / " + N + " = " + pctOf(ts.institutional.n, N) + "%",
      as: t("الأنواع متعددة الاختيار، فمجموع النِسب أكبر من 100%.", "Types are multi-select, so the shares exceed 100%."),
      cn: t("أغلب السجل مستودعات تخصصية (" + fmt(ts.disciplinary.n) + ")، والمؤسسية (" + fmt(ts.institutional.n) + ") أقل من نصفها. ده بيفسّر ليه 57% من السجل علوم حياة وطبيعية.",
        "Most of the registry is disciplinary (" + fmt(ts.disciplinary.n) + "), with institutional repositories (" + fmt(ts.institutional.n) + ") under half that. That explains why 57% of records sit in life and natural sciences.")
    };
  },
  ex: {
    what: ["بيوزّع السجلات على أنواع المستودعات كما يعرّفها السجل.", "Distributes records across the repository types the registry defines."],
    ana: ["زي ما تصنّف مكتبات: مكتبة قسم واحد ولا مكتبة جامعة.", "Like sorting libraries: a single-department library or a university library."],
    where: ["حقل <code>type</code>، وممكن يحمل أكثر من قيمة.", "The <code>type</code> field, which can hold several values."],
    why: ["النوع بيقول مين بيدير المستودع ولمين البيانات، وده بيفرق في قرار الإيداع.", "The type says who runs the repository and whose data it holds, which matters when choosing where to deposit."]
  }
});

ana({
  sec: "A",
  t: ["مزيج التخصصات: علوم الحياة أولاً بـ2,049 سجلاً", "Subject mix: life sciences first with 2,049 records"],
  s: ["التخصصات على مستوى الجذر (4 فئات) من مخطّط DFG.", "Subjects at root level (four categories) from the DFG scheme."],
  run: function () {
    var ss = EXTRA.subjectStats;
    var items = Object.keys(ss).map(function (k) { return { label: sname(k), v: ss[k].n, color: "#0d6b62" }; });
    items.sort(function (a, b) { return b.v - a.v; });
    var multi = cnt(function (r) { return r[21]; });
    return {
      html: svgBarsH(items, { aria: t("التخصصات", "Subjects") }) +
        figs([
          figCard(t("علوم الحياة", "Life sciences"), fmt(ss["Life Sciences"].n), "", pctOf(ss["Life Sciences"].n, N) + "%"),
          figCard(t("العلوم الطبيعية", "Natural sciences"), fmt(ss["Natural Sciences"].n), "", pctOf(ss["Natural Sciences"].n, N) + "%"),
          figCard(t("الإنسانية والاجتماعية", "Humanities & social"), fmt(ss["Humanities and Social Sciences"].n), "", pctOf(ss["Humanities and Social Sciences"].n, N) + "%"),
          figCard(t("الهندسية", "Engineering"), fmt(ss["Engineering Sciences"].n), "", pctOf(ss["Engineering Sciences"].n, N) + "%"),
          figCard(t("يغطي تخصصين أو أكثر", "Two or more subjects"), fmt(multi), "", pctOf(multi, N) + "%")
        ]),
      f: "share(life) = " + ss["Life Sciences"].n + " / " + N + " = " + pctOf(ss["Life Sciences"].n, N) + "%",
      as: t("التخصصات متعددة، فالمجموع أكبر من 100%؛ والتصنيف الجذري مش تصنيفاً دقيقاً للتخصص الفرعي.", "Subjects are multi-select so the total exceeds 100%; the root categories are not a fine subject classification."),
      cn: t("التخصصات الطبية والحيوية هي الأكبر، والهندسية الأصغر (" + fmt(ss["Engineering Sciences"].n) + "). " + pctOf(multi, N) + "% من السجلات بتغطي تخصصين أو أكثر، وده بيمنع تصنيفاً حاداً.",
        "Life and natural sciences dominate and engineering is the smallest (" + fmt(ss["Engineering Sciences"].n) + "). " + pctOf(multi, N) + "% of records cover two or more root subjects, which rules out a sharp classification.")
    };
  },
  ex: {
    what: ["بيوزّع السجلات على أربع فئات تخصصية عامة.", "Distributes records across four broad subject categories."],
    ana: ["زي ما تصنّف كتب مكتبة: علوم، آداب، هندسة.", "Like sorting a library's books: sciences, humanities, engineering."],
    where: ["حقل <code>subject</code> بمخطّط DFG، والفئات الجذرية هي اللي بأرقام من خانة واحدة.", "The <code>subject</code> field on the DFG scheme; root categories are the single-digit IDs."],
    why: ["بيقول إيه نوع البيانات اللي ممكن تلاقيه في السجل، وإيه اللي ناقص.", "It says what kind of data you can find in the registry, and what is missing."]
  }
});

ana({
  sec: "A",
  t: ["اكتمال السجلات: 40% بلا سنة تأسيس", "Record completeness: 40% have no founding year"],
  s: ["السجل مش بيفرض على المؤسسات إنها تكتب كل حقل.", "The registry does not force institutions to fill every field."],
  run: function () {
    var noStart = cnt(function (r) { return !r[15]; });
    var noSubj = cnt(function (r) { return r[14] === 0; });
    var noLic = FL.noLicence;
    var noInst = FL.noInst;
    return {
      html: table([t("الحقل", "Field"), t("سجلات ناقصة", "Records missing"), t("النسبة", "Share")], [
        [t("سنة التأسيس <code>startDate</code>", "Founding year <code>startDate</code>"), num(noStart), num(pctOf(noStart, N), 1)],
        [t("التخصصات <code>subject</code>", "Subjects <code>subject</code>"), num(noSubj), num(pctOf(noSubj, N), 1)],
        [t("ترخيص البيانات <code>dataLicense</code>", "Data licence <code>dataLicense</code>"), num(noLic), num(pctOf(noLic, N), 1)],
        [t("المؤسسة <code>institution</code>", "Institution <code>institution</code>"), num(noInst), num(pctOf(noInst, N), 1)],
        [t("تاريخ الإضافة <code>entryDate</code>", "Entry date <code>entryDate</code>"), num(0), "0.0"]
      ]) + figs([
        figCard(t("بلا سنة تأسيس", "No founding year"), pctOf(noStart, N) + "%", "", fmt(noStart) + " / " + fmt(N)),
        figCard(t("بلا ترخيص", "No licence"), fmt(noLic), "", t("سجلاً", "records")),
        figCard(t("بلا مؤسسة", "No institution"), fmt(noInst), "", t("سجلاً", "records"))
      ]),
      f: "missing(startDate) = " + noStart + " / " + N + " = " + pctOf(noStart, N) + "%",
      as: t("«ناقص» = الحقل غير موجود في السجل، وده مش خطأ في السجل، هو اختيار المؤسسة.", "“Missing” means the field is absent from the record; that is the institution's choice, not an error."),
      cn: t("سنة التأسيس أكبر فراغ (" + pctOf(noStart, N) + "%)، وده بيحد من أي تحليل لعمر المستودعات. باقي الحقول شبه مكتملة، وترخيص البيانات ناقص في " + fmt(noLic) + " سجلاً فقط.",
        "The founding year is the biggest gap (" + pctOf(noStart, N) + "%), which limits any analysis of repository age. The other fields are nearly complete, and the data licence is missing in only " + fmt(noLic) + " records.")
    };
  },
  ex: {
    what: ["بيعد السجلات اللي الحقل الفلاني مش موجود فيها.", "Counts records where a given field is absent."],
    ana: ["زي استمارة فيها خانات اختيارية: مش كل الناس بتملاها.", "Like a form with optional boxes: not everyone fills them."],
    where: ["حقول التصدير الرسمي، عدّ مباشر.", "The export's fields, counted directly."],
    why: ["لأن أي تحليل بيعتمد على حقل ناقص لازم يقول إنه ناقص، مش يفترض إنه صفر.", "Because any analysis resting on an incomplete field must say so, not assume zero."]
  }
});

ana({
  sec: "A",
  t: ["بقاء الأفواج: 28% من سجلات 2014 مقفولة اليوم", "Cohort survival: 28% of the 2014 records are closed today"],
  s: ["لكل سنة إضافة، نسبة السجلات اللي اتقفلت بعدها.", "For each entry year, the share of those records closed since."],
  run: function () {
    var co = EXTRA.cohort.filter(function (c) { return c[1] > 0; });
    var rows = co.map(function (c) {
      return [String(c[0]), num(c[1]), num(c[2]), num(pctOf(c[2], c[1]), 1)];
    });
    var c14 = EXTRA.cohort.filter(function (c) { return c[0] === 2014; })[0];
    var c22 = EXTRA.cohort.filter(function (c) { return c[0] === 2022; })[0];
    return {
      html: figs([
        figCard(t("فوج 2014", "2014 cohort"), fmt(c14[1]), t("سجل", "records"), pctOf(c14[2], c14[1]) + "% " + t("مقفول", "closed")),
        figCard(t("فوج 2022", "2022 cohort"), fmt(c22[1]), t("سجل", "records"), pctOf(c22[2], c22[1]) + "% " + t("مقفول", "closed"))
      ]) + table([t("سنة الإضافة", "Entry year"), t("سجلات", "Records"), t("مقفولة", "Closed"), t("نسبة الإغلاق", "Closure rate")], rows),
      f: "closure rate(year) = closed(year) / records(year)\n2014: " + c14[2] + " / " + c14[1] + " = " + pctOf(c14[2], c14[1]) + "%",
      as: t("نسبة الإغلاق مش معدل بقاء حقيقي: السجلات الحديثة عندها وقت أقل للإغلاق، والسجل ممكن يفضل مفتوح حتى لو المستودع وقف.", "The closure rate is not a true survival rate: recent records have had less time to close, and a record can stay open even if the repository stopped."),
      cn: t("الإغلاق بيزيد مع العمر: 28% لفوج 2014 و0% لأفواج 2023–2026. من غير معرفة سبب الإغلاق، الرقم ده بيقيس نشاط المراجعة بقدر ما بيقيس اختفاء المستودعات.",
        "Closures rise with age: 28% for the 2014 cohort and 0% for 2023–2026. Without a closure reason, this measures review activity as much as repositories disappearing.")
    };
  },
  ex: {
    what: ["بيحسب نسبة السجلات المقفولة داخل كل سنة إضافة.", "Computes the share of closed records within each entry year."],
    ana: ["زي ما تتابع دفعة تخرج: كام واحد منهم لسه في نفس المجال بعد 10 سنين.", "Like following a graduating class: how many are still in the field ten years on."],
    where: ["<code>entryDate</code> مع <code>endDate</code> لكل سجل.", "<code>entryDate</code> together with <code>endDate</code> for each record."],
    why: ["بيوضح إن السجل بيموت فيه جزء مع الوقت، وإن الصفر في السنين الحديثة مش دليل استقرار.", "It shows part of the registry dies over time, and that zero closures in recent years is not evidence of stability."]
  }
});
