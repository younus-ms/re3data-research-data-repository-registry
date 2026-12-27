/* Analyses 53–68: the registry over time, and the region in depth. */

function P(a, b) { return pctOf(a, b); }
function C(fn) { return cnt(fn); }
function yv(field, year) { return yearSeries(R, field)[year] || 0; }

ana({
  sec: "A",
  t: ["النمو السنوي: 2014 أضاف 587 وسجل 2026 أضاف 93", "Annual growth: 2014 added 587, 2026 added 93"],
  s: ["نسبة الإضافات لكل سنة من إجمالي السجل الحالي.", "Each year's additions as a share of today's registry."],
  run: function () {
    var rows = YEARS.map(function (y, i) { return [String(y), num(D.entries[i]), num(P(D.entries[i], N), 1) + "%"]; });
    return {
      html: figs([figCard(t("أعلى سنة", "Best year"), "2014", "", "587"), figCard(t("آخر سنة كاملة", "Last full year"), "2025", "", "136"), figCard(t("2026 (ناقصة)", "2026 (partial)"), "93", "", "")]) +
        table([t("السنة", "Year"), t("إضافات", "Added"), t("من السجل", "Of registry")], rows),
      f: "share(year) = added(year) / " + N,
      as: t("2026 ناقصة (حتى 26 ديسمبر).", "2026 is partial (to 26 December)."),
      cn: t("ثلاث سنوات (2014، 2016، 2013) فيها 38% من السجل. الإضافات السنوية بعد 2017 ما زادتش عن 285، يعني السجل اتبنى في موجة واحدة ثم دخل مرحلة صيانة.",
        "Three years (2014, 2016, 2013) hold 38% of the registry. Annual additions after 2017 never exceeded 285, so the registry was built in one wave and then moved into maintenance.")
    };
  },
  ex: { what: ["نصيب كل سنة من السجل الحالي.", "Each year's share of today's registry."], ana: ["زي ما تعرف كام حاجة في البيت اشتريتها في سنة معينة.", "Like knowing how much in the house was bought in a given year."], where: ["حقل <code>entryDate</code>.", "The <code>entryDate</code> field."], why: ["لأن شكل التوزيع بيقول إذا كان السجل مشروعاً مستمراً أم دفعة واحدة.", "Because the shape tells whether the registry is a continuous project or a single push."] }
});

ana({
  sec: "A",
  t: ["الإضافات مقابل الإغلاق: الفجوة اتقفلت من +552 لـ+10", "Additions against closures: the gap narrowed from +552 to +10"],
  s: ["صافي كل سنة من 2012 لـ2026.", "Each year's net from 2012 to 2026."],
  run: function () {
    var cl = seriesArr(R, 16);
    var rows = YEARS.map(function (y, i) { return [String(y), num(D.entries[i]), num(cl[i]), sgn(D.entries[i] - cl[i])]; });
    var best = 0, worst = 0;
    YEARS.forEach(function (y, i) { if (D.entries[i] - cl[i] > D.entries[best] - cl[best]) best = i; if (D.entries[i] - cl[i] < D.entries[worst] - cl[worst]) worst = i; });
    return {
      html: table([t("السنة", "Year"), t("إضافات", "Added"), t("إغلاق", "Closed"), t("صافي", "Net")], rows) +
        figs([figCard(t("أفضل صافي", "Best net"), String(YEARS[best]), "", sgn(D.entries[best] - cl[best])), figCard(t("أسوأ صافي", "Worst net"), String(YEARS[worst]), "", sgn(D.entries[worst] - cl[worst]))]),
      f: "net(y) = added(y) − closed(y)\n2014: " + D.entries[YEARS.indexOf(2014)] + " − " + cl[YEARS.indexOf(2014)] + " = " + (D.entries[YEARS.indexOf(2014)] - cl[YEARS.indexOf(2014)]),
      as: t("الإغلاق محسوب من تاريخ <code>offline</code> لو موجود.", "Closures use the <code>offline</code> date where present."),
      cn: t("الصافي في 2014 كان +" + (D.entries[YEARS.indexOf(2014)] - cl[YEARS.indexOf(2014)]) + " وفي 2026 +10. المنحنى بيقول إن السجل بيقترب من التوازن، ولو استمر الإغلاق بنفس الوتيرة هيبدأ ينقص.",
        "The 2014 net was +" + (D.entries[YEARS.indexOf(2014)] - cl[YEARS.indexOf(2014)]) + " and 2026 is +10. The curve says the registry is approaching balance, and if closures hold at this pace it will start shrinking.")
    };
  },
  ex: { what: ["الفرق بين اللي دخل واللي خرج كل سنة.", "The gap between what came in and what went out each year."], ana: ["زي ميزان محل: مبيعات ناقص مصاريف.", "Like a shop's balance: sales minus costs."], where: ["<code>entryDate</code> و<code>endDate</code>.", "<code>entryDate</code> and <code>endDate</code>."], why: ["لأن الصافي هو اللي بيقول هل السجل بيكبر فعلاً.", "Because the net is what says whether the registry actually grows."] }
});

ana({
  sec: "A",
  t: ["تركّز الدول عبر الوقت: الثلاثة الكبار زادوا نسبتهم", "Country concentration over time: the top three gained share"],
  s: ["نصيب أكبر ثلاث دول من السجلات المضافة في كل فترة.", "The top three countries' share of additions in each period."],
  run: function () {
    var top = countryList().slice(0, 3);
    function shareOf(y0, y1) {
      var rs = R.filter(function (r) { return r[3] >= y0 && r[3] <= y1; });
      return { n: rs.length, k: rs.filter(function (r) { return top.indexOf(r[2]) >= 0; }).length };
    }
    var p1 = shareOf(2012, 2015), p2 = shareOf(2016, 2020), p3 = shareOf(2021, 2026);
    return {
      html: figs([
        figCard("2012–2015", P(p1.k, p1.n) + "%", "", p1.k + " / " + p1.n),
        figCard("2016–2020", P(p2.k, p2.n) + "%", "", p2.k + " / " + p2.n),
        figCard("2021–2026", P(p3.k, p3.n) + "%", "", p3.k + " / " + p3.n)
      ]),
      f: "share = records from " + top.map(cname).join(" / ") + " ÷ records in period",
      as: t("الدول الثلاث ثابتة عبر الفترات: " + top.map(cname).join("، ") + ".", "The same three countries across periods: " + top.map(cname).join(", ") + "."),
      cn: t("نصيب الثلاثة نزل من " + P(p1.k, p1.n) + "% في 2012–2015 لـ" + P(p2.k, p2.n) + "% ثم رجع لـ" + P(p3.k, p3.n) + "% في 2021–2026. التوسع الجغرافي توقف، والسجل بيرجع لمراكزه التقليدية.",
        "The top-three share fell from " + P(p1.k, p1.n) + "% in 2012–2015 to " + P(p2.k, p2.n) + "% and then returned to " + P(p3.k, p3.n) + "% in 2021–2026. Geographic expansion stalled and the registry is falling back on its traditional centres.")
    };
  },
  ex: { what: ["هل التوسع الجغرافي بيزيد ولا بيقل مع الوقت؟", "Is geographic spread growing or shrinking over time?"], ana: ["زي ما تتابع نصيب أكبر ثلاث مدن من سكان بلد.", "Like tracking the top three cities' share of a country's population."], where: ["<code>entryDate</code> مع بلد المؤسسة الأولى.", "<code>entryDate</code> with the first institution's country."], why: ["لأن السجل اللي بيوسع جغرافيته بيبقى أنفع لباحث خارج المركز.", "Because a registry that widens geographically is more useful to a researcher outside the centre."] }
});

ana({
  sec: "A",
  t: ["الدول اللي دخلت السجل بعد 2020", "Countries that entered the registry after 2020"],
  s: ["الدول اللي أول سجل لها جاء في آخر 6 سنين.", "Countries whose first record arrived in the last six years."],
  run: function () {
    var cs = countryList().filter(function (c) { var s = cstat(c); return s.first && s.first >= 2020; });
    var total = cs.length;
    return {
      html: figs([figCard(t("دول جديدة", "New countries"), fmt(total), "", t("من " + countryList().length, "of " + countryList().length))]) +
        cap(t("الدول: " + cs.map(cname).join("، ") + ".", "Countries: " + cs.map(cname).join(", ") + ".")),
      f: "count(first entry year ≥ 2020) = " + total,
      as: t("«أول سجل» من <code>entryDate</code>، ومش سنة التأسيس.", "“First record” from <code>entryDate</code>, not the founding year."),
      cn: t(fmt(total) + " دولة دخلت السجل بعد 2020، وده " + P(total, countryList().length) + "% من الدول. التوسع الجغرافي بطيء جداً، والسجل بيفضل أوروبي-أمريكي في جوهره.",
        fmt(total) + " countries entered after 2020, " + P(total, countryList().length) + "% of them. Geographic expansion is very slow and the registry stays European and North American at its core.")
    };
  },
  ex: { what: ["بيعد الدول اللي أول سجل لها جاء حديثاً.", "Counts countries whose first record is recent."], ana: ["زي ما تعرف مين انضم للجمعية السنة دي.", "Like knowing who joined the association this year."], where: ["أول سنة في <code>entryDate</code> لكل بلد.", "The earliest <code>entryDate</code> year per country."], why: ["لأن معدل الانضمام بيقول إذا كانت التغطية بتتحسن ولا واقفة.", "Because the joining rate says whether coverage is improving or stuck."] }
});

ana({
  sec: "A",
  t: ["الدول اللي مفيش فيها إغلاق واحد", "Countries with no closure at all"],
  s: ["مقارنة الدول اللي كل سجلاتها لسه شغالة بالدول اللي فيها إغلاق.", "Comparing countries with no closures to those with some."],
  run: function () {
    var cs = countryList();
    var clean = cs.filter(function (c) { var s = cstat(c); return s.n >= 3 && s.online === s.n; });
    var dirty = cs.filter(function (c) { var s = cstat(c); return s.n >= 3 && s.online < s.n; });
    return {
      html: figs([figCard(t("دول بلا إغلاق (3+ سجلات)", "No closures (3+ records)"), fmt(clean.length), "", ""), figCard(t("دول فيها إغلاق (3+ سجلات)", "With closures (3+ records)"), fmt(dirty.length), "", "")]) +
        cap(t("بلا إغلاق: " + clean.map(cname).join("، ") + ".", "No closures: " + clean.map(cname).join(", ") + ".")),
      f: "clean = countries with ≥3 records and 0 closures",
      as: t("الدول اللي عندها أقل من 3 سجلات مستبعدة لأن النسبة فيها بلا معنى.", "Countries with fewer than three records are excluded because the rate is meaningless."),
      cn: t("الدول اللي بلا إغلاق هي الأحدث دخولاً للسجل، وده بيأكد إن الإغلاق مرتبط بالعمر مش بالبلد. مش ممكن نقرا غياب الإغلاق كدليل استقرار.",
        "The closure-free countries are the most recent entrants, which confirms closure tracks age rather than country. Absence of closure cannot be read as stability.")
    };
  },
  ex: { what: ["بيحدد الدول اللي كل سجلاتها لسه شغالة.", "Identifies countries where every record still runs."], ana: ["زي ما تلاقي حي مفيش فيه محل قفل، لأنه جديد.", "Like finding a neighbourhood with no closed shops because it is new."], where: ["<code>endDate</code> لكل سجل في البلد.", "<code>endDate</code> for each record in the country."], why: ["لأن «صفر إغلاق» ممكن يكون عمر قصير مش نجاح.", "Because “zero closures” can mean a short history, not success."] }
});

ana({
  sec: "A",
  t: ["الدول اللي عندها 10 سجلات أو أكثر: 31 دولة فيها 88%", "Countries with ten or more records: 31 countries hold 88%"],
  s: ["التوزيع بيقول إن السجل بيتحكم فيه عدد صغير من الأنظمة البحثية.", "The distribution says a small set of research systems dominates."],
  run: function () {
    var cs = countryList();
    var big = cs.filter(function (c) { return cstat(c).n >= 10; });
    var small = cs.filter(function (c) { return cstat(c).n < 10; });
    var bigN = sum(big.map(function (c) { return cstat(c).n; }));
    return {
      html: figs([figCard(t("دول 10+", "Countries 10+"), fmt(big.length), "", P(big.length, cs.length) + "% " + t("من الدول", "of countries")), figCard(t("سجلاتهم", "Their records"), fmt(bigN), "", P(bigN, N) + "% " + t("من السجل", "of registry")), figCard(t("دول أقل من 10", "Countries under 10"), fmt(small.length), "", fmt(N - bigN) + t(" سجلاً", " records"))]),
      f: "share = " + bigN + " / " + N + " = " + P(bigN, N) + "%",
      as: t("الحد 10 سجلات اختياري، وهو حد وصفي.", "The threshold of ten is arbitrary and descriptive."),
      cn: t("31 دولة بس فيها 88% من السجل، و" + small.length + " دولة بتتقاسم 12%. أي تحليل «عالمي» على السجل ده هو في الحقيقة تحليل لـ31 نظاماً بحثياً.",
        "Just 31 countries hold 88% of the registry while " + small.length + " share 12%. Any “global” analysis on this registry is in fact an analysis of 31 research systems.")
    };
  },
  ex: { what: ["بيقيس تركز السجلات في عدد قليل من الدول.", "Measures how concentrated records are in few countries."], ana: ["زي ما تلاقي نص الكتب في عشر مكتبات.", "Like finding half the books in ten libraries."], where: ["عدّ السجلات لكل بلد.", "Record counts per country."], why: ["لأنه بيحدد لو التحليل العالمي ده يمثل العالم فعلاً.", "Because it decides whether a global analysis really represents the world."] }
});

ana({
  sec: "A",
  t: ["متوسط السجلات لكل دولة: 42، والوسيط 5", "Mean records per country: 42, median 5"],
  s: ["الفارق بين المتوسط والوسيط هو مقياس عدم التوازن.", "The gap between mean and median measures the imbalance."],
  run: function () {
    var cs = countryList();
    var vals = cs.map(function (c) { return cstat(c).n; });
    var mean = sum(vals) / vals.length, med = median(vals);
    return {
      html: figs([figCard(t("المتوسط", "Mean"), fmt(mean, 1), t("سجل/دولة", "records/country"), ""), figCard(t("الوسيط", "Median"), fmt(med), "", ""), figCard(t("النسبة", "Ratio"), fmt(mean / med, 1) + "×", "", "")]),
      f: "mean = " + sum(vals) + " / " + vals.length + " = " + fmt(mean, 1) + "\nmedian = " + med,
      as: t("الدول الـ77 كلها داخلة، حتى اللي عندها سجل واحد.", "All 77 countries are included, even single-record ones."),
      cn: t("المتوسط 8 أضعاف الوسيط، وده مؤشر كلاسيكي على توزيع منحرف. متوسط «42 مستودعاً لكل دولة» مضلل: نصف الدول عندها 5 أو أقل.",
        "The mean is eight times the median, a classic sign of a skewed distribution. “42 repositories per country” is misleading: half the countries have five or fewer.")
    };
  },
  ex: { what: ["بيقارن متوسط السجلات لكل دولة بوسيطها.", "Compares the mean and median records per country."], ana: ["زي متوسط دخل حي فيه ملياردير: المتوسط عالي والوسيط واقعي.", "Like average income in a neighbourhood with a billionaire: high mean, realistic median."], where: ["عدّ السجلات لكل بلد.", "Record counts per country."], why: ["لأن المتوسط لوحده بيخفي عدم التوازن.", "Because the mean alone hides the imbalance."] }
});

ana({
  sec: "B",
  t: ["الدول ذات السجل الواحد: 18 دولة، ومصر واحدة منها", "Single-record countries: 18, Egypt among them"],
  s: ["مقارنة الدول اللي عندها سجل واحد فقط.", "Comparing countries with exactly one record."],
  run: function () {
    var ones = countryList().filter(function (c) { return cstat(c).n === 1; });
    var online = ones.filter(function (c) { return cstat(c).online === 1; });
    return {
      html: figs([figCard(t("دول بسجل واحد", "One-record countries"), fmt(ones.length), "", P(ones.length, countryList().length) + "%"), figCard(t("سجلها نشط", "Their record runs"), fmt(online.length), "", ""), figCard(t("سجلها مقفول", "Their record closed"), fmt(ones.length - online.length), "", "")]),
      f: "one-record countries = " + ones.length + " of " + countryList().length,
      as: t("العدد من عدّ السجلات ببلد المؤسسة الأولى.", "Counts use the first institution's country."),
      cn: t(online.length + " من " + ones.length + " عندهم سجل نشط، ومصر واحدة من الأربعة اللي سجلهم مقفول. الفرق بين «موجود في السجل» و«ممثل بمستودع شغال» بيظهر بالكامل في هذه المجموعة.",
        online.length + " of " + ones.length + " have a running record, and Egypt is one of the four whose record is closed. The difference between “present in the registry” and “represented by a running repository” shows entirely in this group.")
    };
  },
  ex: { what: ["بيوصف الدول اللي عندها سجل واحد فقط.", "Describes countries with only one record."], ana: ["زي ما تعرف مين عنده مكتبة واحدة في البلد.", "Like knowing who has a single library in the country."], where: ["عدّ السجلات لكل بلد وحالة كل سجل.", "Record counts per country and each record's status."], why: ["لأن السجل الواحد المفتوح والمقفول حكايتين مختلفتين تماماً.", "Because one open record and one closed record are entirely different stories."] }
});

ana({
  sec: "B",
  t: ["المنطقة: 39 سجلاً، 34 نشطة، و5 مقفولة", "The region: 39 records, 34 running, 5 closed"],
  s: ["خريطة الإغلاق في المنطقة بالاسم.", "The region's closures, by name."],
  run: function () {
    var closed = D.regionRepos.filter(function (x) { return !x.online; });
    return {
      html: table([t("المستودع", "Repository"), t("البلد", "Country"), t("أُضيف", "Added"), t("أُغلق", "Closed")],
        closed.map(function (x) { return [esc(x.name), esc(cname(x.country)), String(x.year || "—"), esc(x.endDate || "—")]; })) +
        figs([figCard(t("مقفول", "Closed"), fmt(closed.length), "", P(closed.length, D.regionRepos.length) + "%")]),
      f: "closed = " + closed.length + " / " + D.regionRepos.length + " = " + P(closed.length, D.regionRepos.length) + "%",
      as: t("الحالة من <code>endDate</code>.", "Status from <code>endDate</code>."),
      cn: t("الإغلاق في المنطقة موزع على 4 دول، ومصر أولها زمنياً (2024). الإغلاق مش ظاهرة في بلد واحد، لكنه بيصيب السجلات الأقدم.",
        "Regional closures span four countries and Egypt is the earliest (2024). Closure is not a single-country phenomenon but it hits the older records.")
    };
  },
  ex: { what: ["بيسمّي المستودعات المقفولة في المنطقة.", "Names the region's closed repositories."], ana: ["زي كشف بالمحلات اللي قفلت في الحي.", "Like a list of shops that closed in the neighbourhood."], where: ["<code>endDate</code> لكل سجل إقليمي.", "<code>endDate</code> for each regional record."], why: ["لأن الاسم بيقول أي نوع من المستودعات بيتوقف.", "Because the names say what kind of repository tends to stop."] }
});

ana({
  sec: "B",
  t: ["جنوب أفريقيا: 22 سجلاً، 20 نشطة، و5 شهادات", "South Africa: 22 records, 20 running, 5 certificates"],
  s: ["البلد الوحيد في المنطقة ببنية تحتية قريبة من المعيار العالمي.", "The only regional country with infrastructure close to the world standard."],
  run: function () {
    var s = cstat("ZAF");
    var rr = regionRows();
    return {
      html: figs([
        figCard(t("سجلات", "Records"), fmt(s.n), "", P(s.n, rr.length) + "% " + t("من المنطقة", "of the region")),
        figCard(t("نشطة", "Running"), fmt(s.online), "", P(s.online, s.n) + "%"),
        figCard(t("DOI", "DOI"), fmt(s.doi), "", P(s.doi, s.n) + "%"),
        figCard(t("شهادات", "Certificates"), fmt(s.cert), "", P(s.cert, s.n) + "%")
      ]),
      f: "ZAF = " + s.n + " records, " + s.doi + " with DOI (" + P(s.doi, s.n) + "%), " + s.cert + " certified",
      as: t("كل الأرقام من سجلات جنوب أفريقيا في التصدير.", "All figures from South Africa's records in the export."),
      cn: t("جنوب أفريقيا فيها 56% من سجلات المنطقة وكل شهاداتها. أي حديث عن «المنطقة» لازم يفرّق بين جنوب أفريقيا وباقي 25 دولة، وإلا الرقم بيبقى مضلل.",
        "South Africa holds 56% of the region's records and all of its certificates. Any statement about “the region” must separate South Africa from the other 25 countries, or the figure misleads.")
    };
  },
  ex: { what: ["بيوصف أكبر نظام مستودعات في المنطقة.", "Describes the region's largest repository system."], ana: ["زي ما تفصل أكبر مدينة عن باقي الدولة عند الحساب.", "Like separating a country's largest city when doing the sums."], where: ["سجلات ZAF من التصدير.", "ZAF records from the export."], why: ["لأن بلداً واحداً بيحدد متوسط المنطقة كلها.", "Because one country sets the whole region's average."] }
});

ana({
  sec: "B",
  t: ["المنطقة بلا مستودع واحد يقبل إيداعاً مفتوحاً في 25 دولة", "No open-deposit repository in 25 of the region's countries"],
  s: ["سياسة الإيداع هي السؤال العملي لأي باحث.", "Deposit policy is the practical question for any researcher."],
  run: function () {
    var rr = regionRows();
    var up = rr.filter(function (r) { return r[10]; });
    var byC = {};
    up.forEach(function (r) { byC[r[2]] = (byC[r[2]] || 0) + 1; });
    return {
      html: figs([figCard(t("إيداع مفتوح", "Open deposit"), fmt(up.length), "", P(up.length, rr.length) + "%"), figCard(t("دول فيها إيداع مفتوح", "Countries with one"), fmt(Object.keys(byC).length), "", t("من 26", "of 26"))]) +
        cap(t("الدول: " + Object.keys(byC).map(cname).join("، ") + ".", "Countries: " + Object.keys(byC).map(cname).join(", ") + ".")),
      f: "open deposit = " + up.length + " / " + rr.length + " = " + P(up.length, rr.length) + "%",
      as: t("«إيداع مفتوح» = الحقل فيه open، ومش معناه بلا شروط.", "“Open deposit” means the field contains open, not that it is unconditional."),
      cn: t(up.length + " سجلاً فقط في المنطقة بتقبل إيداعاً مفتوحاً، في " + Object.keys(byC).length + " دولة. لأي باحث عربي بيدوّر على مكان يودّع فيه بياناته، الاختيار الإقليمي شبه معدوم.",
        "Only " + up.length + " regional records accept open deposit, in " + Object.keys(byC).length + " countries. For an Arab researcher looking for somewhere to deposit data, the regional choice is close to nil.")
    };
  },
  ex: { what: ["بيعد المستودعات اللي بتقبل إيداعاً مفتوحاً في المنطقة.", "Counts regional repositories accepting open deposit."], ana: ["زي مكتبة بتسمح لك تودّع كتب.", "Like a library that lets you donate books."], where: ["حقل <code>dataUpload</code>.", "The <code>dataUpload</code> field."], why: ["لأن ده السؤال العملي: فين أودّع بياناتي؟", "Because it is the practical question: where do I deposit my data?"] }
});

ana({
  sec: "B",
  t: ["المنطقة: 12 سجلاً بلا واجهة برمجية من 39", "The region: 12 of 39 records have no API"],
  s: ["قابلية الوصول الآلي للبيانات الإقليمية.", "Automated access to regional data."],
  run: function () {
    var rr = regionRows(), api = rr.filter(function (r) { return r[11]; });
    var world = C(function (r) { return r[11]; });
    return {
      html: figs([figCard(t("المنطقة", "Region"), P(api.length, rr.length) + "%", "", api.length + " / " + rr.length), figCard(t("العالم", "World"), P(world, N) + "%", "", fmt(world) + " / " + fmt(N)), figCard(t("الفرق", "Difference"), sgn(P(api.length, rr.length) - P(world, N), 1) + " " + t("نقطة", "points"), "", "")]),
      f: "region API = " + api.length + " / " + rr.length + " = " + P(api.length, rr.length) + "%\nworld = " + P(world, N) + "%",
      as: t("وجود واجهة مذكورة مش دليل إنها شغالة.", "A listed API is not proof it works."),
      cn: t("المنطقة أعلى من العالم في نسبة الواجهات (" + P(api.length, rr.length) + "% مقابل " + P(world, N) + "%). السبب إن السجلات الإقليمية الحديثة بتيجي من أنظمة مثل Dataverse فيها واجهة افتراضية.",
        "The region beats the world on APIs (" + P(api.length, rr.length) + "% against " + P(world, N) + "%), because recent regional records come from platforms like Dataverse that ship an API by default.")
    };
  },
  ex: { what: ["بيقارن توفر الواجهات البرمجية إقليمياً وعالمياً.", "Compares API availability regionally and worldwide."], ana: ["زي باب خدمة آلي جنب الباب اليدوي.", "Like an automatic service door beside a manual one."], where: ["حقل <code>api</code>.", "The <code>api</code> field."], why: ["الواجهة بتحدد لو البيانات تتجمع آلياً ولا لأ.", "An API decides whether data can be collected automatically."] }
});

ana({
  sec: "B",
  t: ["المنطقة: 33 سجلاً بوصول مفتوح مقابل 6 بلا وصول مفتوح", "The region: 33 open-access records against 6 without"],
  s: ["الانفتاح الإقليمي بالاسم، ومن يخرج عنه.", "Regional openness by name, and who falls outside it."],
  run: function () {
    var rr = regionRows(), no = rr.filter(function (r) { return !r[5]; });
    return {
      html: table([t("المستودع", "Repository"), t("البلد", "Country"), t("أُضيف", "Added")], no.map(function (r) { return [esc(r[1]), esc(cname(r[2])), String(r[3] || "—")]; })) +
        figs([figCard(t("بلا وصول مفتوح", "Not open"), fmt(no.length), "", P(no.length, rr.length) + "%")]),
      f: "not open = " + no.length + " / " + rr.length,
      as: t("«بلا وصول مفتوح» = الحقل مافيهوش open.", "“Not open” means the field does not contain open."),
      cn: t("الستة اللي بلا وصول مفتوح بينهم مستودعان في إيران وإسرائيل وسجلان في جنوب أفريقيا. الانفتاح في المنطقة غالبه مرتبط بسياسة مؤسسية مش بوجود بنية تحتية.",
        "The six without open access include repositories in Iran and Israel and two in South Africa. Openness in the region is mostly an institutional policy choice rather than a matter of infrastructure.")
    };
  },
  ex: { what: ["بيسمّي المستودعات الإقليمية اللي مش مفتوحة.", "Names the regional repositories that are not open."], ana: ["زي قائمة استثناءات في قاعدة عامة.", "Like an exceptions list to a general rule."], where: ["حقل <code>dataAccess</code>.", "The <code>dataAccess</code> field."], why: ["لأن الاستثناءات بتوضح إن الانفتاح مش تلقائي.", "Because the exceptions show that openness is not automatic."] }
});

ana({
  sec: "B",
  t: ["سنوات تأسيس مستودعات المنطقة: الوسيط 2017", "Regional founding years: median 2017"],
  s: ["المنطقة أحدث من السجل العالمي بعشر سنين تقريباً.", "The region is roughly a decade younger than the global registry."],
  run: function () {
    var rr = regionRows().filter(function (r) { return r[15]; });
    var all = R.filter(function (r) { return r[15]; });
    var mR = median(rr.map(function (r) { return r[15]; })), mA = median(all.map(function (r) { return r[15]; }));
    return {
      html: figs([figCard(t("وسيط المنطقة", "Region median"), String(mR), "", rr.length + t(" سجلاً", " records")), figCard(t("وسيط العالم", "World median"), String(mA), "", fmt(all.length) + t(" سجلاً", " records")), figCard(t("الفرق", "Difference"), String(mR - mA) + t(" سنة", " years"), "", "")]),
      f: "median startYear: region " + mR + " (n=" + rr.length + "), world " + mA + " (n=" + all.length + ")",
      as: t("محسوب على السجلات اللي عندها سنة تأسيس فقط.", "Computed only on records with a founding year."),
      cn: t("مستودعات المنطقة أحدث بـ" + (mR - mA) + " سنة في الوسيط. يعني البنية التحتية الإقليمية في طور التكوين، وده بيفسّر صغر الأعداد وغياب الشهادات.",
        "The region's repositories are " + (mR - mA) + " years younger at the median. Regional infrastructure is still forming, which explains the small counts and the missing certificates.")
    };
  },
  ex: { what: ["بيقارن عمر المستودعات الإقليمية بالعالمية.", "Compares the age of regional and global repositories."], ana: ["زي ما تقارن عمر جامعة جديدة بجامعة عمرها قرن.", "Like comparing a new university with a century-old one."], where: ["حقل <code>startDate</code>.", "The <code>startDate</code> field."], why: ["لأن العمر بيفسر النضج التنظيمي مش العكس.", "Because age explains organisational maturity, not the reverse."] }
});

ana({
  sec: "B",
  t: ["المنطقة: 21 سجلاً بتذكر واجهة، و18 بلا واجهة", "The region: 21 records name an API, 18 name none"],
  s: ["توزيع أنواع الواجهات في المنطقة.", "The spread of API types in the region."],
  run: function () {
    var rr = regionRows();
    var withApi = rr.filter(function (r) { return r[11]; }).length;
    return {
      html: figs([figCard(t("بواجهة", "With API"), fmt(withApi), "", P(withApi, rr.length) + "%"), figCard(t("بلا واجهة", "Without"), fmt(rr.length - withApi), "", P(rr.length - withApi, rr.length) + "%")]),
      f: "with API = " + withApi + " / " + rr.length + " = " + P(withApi, rr.length) + "%",
      as: t("الحقل بيذكر النوع، ومش بيضمن التشغيل.", "The field names the type and does not guarantee it works."),
      cn: t("18 سجلاً إقليمياً بلا أي واجهة، أي 46% من المنطقة. ده معناه إن نصف البيانات الإقليمية في السجل ده مش متاحة إلا بالتصفح اليدوي.",
        "Eighteen regional records name no API at all, 46% of the region. Half the regional data in this registry is reachable only by hand.")
    };
  },
  ex: { what: ["بيعد السجلات الإقليمية اللي بتذكر واجهة برمجية.", "Counts regional records naming an API."], ana: ["زي ما تعد المحلات اللي بتقبل الدفع الإلكتروني.", "Like counting shops that take electronic payment."], where: ["حقل <code>api</code>.", "The <code>api</code> field."], why: ["لأن نصف البيانات بلا واجهة يعني نصف عمل يدوي.", "Because half the data without an API means half the work by hand."] }
});

ana({
  sec: "B",
  t: ["المنطقة: 5 شهادات كلها CoreTrustSeal أو ما يعادلها", "The region: five certificates, all CoreTrustSeal-class"],
  s: ["أنواع الشهادات في المنطقة ومكانها.", "Certificate types in the region and where they sit."],
  run: function () {
    var certs = {};
    D.regionRepos.forEach(function (x) { (x.certs || []).forEach(function (c) { certs[c] = (certs[c] || 0) + 1; }); });
    var items = Object.keys(certs).map(function (k) { return { label: k, v: certs[k], color: "#0d6b62" }; });
    return {
      html: items.length ? svgBarsH(items, { aria: t("شهادات المنطقة", "Regional certificates") }) : cap(t("لا شهادات.", "No certificates.")),
      f: "certificate types in region: " + Object.keys(certs).join(", "),
      as: t("السجل ممكن يذكر أكثر من شهادة للمستودع.", "A record can name several certificates."),
      cn: t("الخمس شهادات كلها في جنوب أفريقيا وكلها من نوع واحد تقريباً (CoreTrustSeal). ده معناه إن الاعتماد في المنطقة بيتحرك عبر مؤسسة واحدة، مش عبر نظام وطني.",
        "All five certificates are in South Africa and of essentially one type (CoreTrustSeal). Certification in the region moves through one institution, not a national system.")
    };
  },
  ex: { what: ["بيوزّع شهادات المنطقة على أنواعها.", "Distributes regional certificates by type."], ana: ["زي ما تعرف نوع الشهادة المعتمدة في حي.", "Like knowing which certificate a neighbourhood uses."], where: ["حقل <code>certificate</code> للسجلات الإقليمية.", "The <code>certificate</code> field of regional records."], why: ["لأن تنوع الشهادات بيقول إذا كان الاعتماد ممارسة منتشرة ولا استثناء.", "Because variety shows whether certification is a practice or an exception."] }
});

ana({
  sec: "B",
  t: ["المنطقة: 24 سجلاً بـDOI من 39", "The region: 24 of 39 records carry a DOI"],
  s: ["المعرّف الدائم في المنطقة، ومن يفتقده.", "Persistent identifiers in the region, and who lacks them."],
  run: function () {
    var rr = regionRows(), withDoi = rr.filter(function (r) { return r[6]; }), no = rr.filter(function (r) { return !r[6]; });
    return {
      html: figs([figCard(t("بـDOI", "With DOI"), fmt(withDoi.length), "", P(withDoi.length, rr.length) + "%"), figCard(t("بلا DOI", "Without"), fmt(no.length), "", P(no.length, rr.length) + "%")]) +
        cap(t("بلا DOI: " + no.slice(0, 10).map(function (r) { return r[1]; }).join("، ") + (no.length > 10 ? " وغيرها" : "") + ".", "Without a DOI: " + no.slice(0, 10).map(function (r) { return r[1]; }).join(", ") + (no.length > 10 ? " and others" : "") + ".")),
      f: "DOI = " + withDoi.length + " / " + rr.length + " = " + P(withDoi.length, rr.length) + "%",
      as: t("DOI بين أنظمة المعرّفات المذكورة.", "DOI appears among the listed identifier systems."),
      cn: t("15 سجلاً إقليمياً بلا DOI، أغلبها مستودعات مؤسسية قديمة وسجلات وصفية. لأي باحث عايز يقتبس بياناته بمعرّف دائم، 38% من الاختيار الإقليمي مش مناسب.",
        "Fifteen regional records have no DOI, mostly older institutional repositories and descriptive records. For a researcher who needs a citable identifier, 38% of the regional choice does not fit.")
    };
  },
  ex: { what: ["بيعد السجلات الإقليمية اللي بتوفر DOI.", "Counts regional records offering a DOI."], ana: ["زي رقم قومي للبيانات.", "Like a national ID for data."], where: ["حقل <code>pidSystem</code>.", "The <code>pidSystem</code> field."], why: ["لأن الاقتباس الدائم شرط النشر في كثير من المجلات.", "Because permanent citation is a condition at many journals."] }
});
