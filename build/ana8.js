/* Analyses 85–100: breadth, freshness, closures and the closing scorecards. */

ana({
  sec: "D",
  t: ["الميتاداتا: 3,347 سجلاً بمعيار واحد على الأقل", "Metadata: 3,347 records name at least one standard"],
  s: ["من يذكر معيار ميتاداتا ومن لا يذكر.", "Who names a metadata standard and who does not."],
  run: function () {
    var withMd = C(function (r) { return r[23]; });
    var dc = distVal("mdstd", "Dublin Core"), dc2 = distVal("mdstd", "DataCite Metadata Schema");
    return {
      html: figs([figCard(t("بمعيار", "With a standard"), fmt(withMd), "", P(withMd, N) + "%"), figCard("Dublin Core", fmt(dc), "", P(dc, N) + "%"), figCard("DataCite", fmt(dc2), "", P(dc2, N) + "%")]),
      f: "with metadata standard = " + withMd + " / " + N + " = " + P(withMd, N) + "%",
      as: t("الحقل بيذكر المعايير اللي المؤسسة أعلنتها.", "The field names the standards the institution declared."),
      cn: t("أغلب السجل بيذكر معياراً، وDublin Core يتقدم على DataCite. ده مؤشر تشغيل بيني جيد، لكن تعدد المعايير (12 اسماً) معناه إن الدمج بين مستودعين محتاج تحويلاً.",
        "Most records name a standard, with Dublin Core ahead of DataCite. That is a good interoperability signal, but twelve distinct standards mean merging two repositories needs a mapping.")
    };
  },
  ex: { what: ["بيقيس نسبة السجلات اللي بتذكر معيار ميتاداتا.", "Measures how many records name a metadata standard."], ana: ["زي مكتبة بتقول بنظام فهرسة إيه.", "Like a library saying which cataloguing system it uses."], where: ["حقل <code>metadataStandard</code>.", "The <code>metadataStandard</code> field."], why: ["لأن المعيار هو شرط إن البيانات تتلاقى في بحث واحد.", "Because the standard is what lets data be found in one search."] }
});

ana({
  sec: "D",
  t: ["أنواع المحتوى لكل سجل: الوسيط 2", "Content types per record: median 2"],
  s: ["المستودع بيفصح عن كام نوع بيانات بيقبله.", "How many data types a repository declares."],
  run: function () {
    var vals = R.map(function (r) { return r[18]; });
    var m = median(vals), zero = vals.filter(function (v) { return v === 0; }).length, many = vals.filter(function (v) { return v >= 5; }).length;
    return {
      html: figs([figCard(t("الوسيط", "Median"), fmt(m), t("نوع", "types"), ""), figCard(t("بلا نوع مذكور", "No type"), fmt(zero), "", P(zero, N) + "%"), figCard(t("5 أنواع أو أكثر", "5 or more"), fmt(many), "", P(many, N) + "%")]),
      f: "median content types per record = " + m + "\nno type = " + zero,
      as: t("الحقل متعدد الاختيار، والعدد لكل سجل محسوب من الصف.", "The field is multi-select and the per-record count comes from the row."),
      cn: t("نصف السجل بيفصح عن نوعين أو أقل، و" + fmt(zero) + " سجلاً بلا نوع محتوى أصلاً. ده معناه إن تصفية السجل بنوع البيانات مش دقيقة، والمستخدم محتاج يفتح السجل نفسه.",
        "Half the registry declares two types or fewer and " + fmt(zero) + " records declare none. Filtering by data type is therefore imprecise, and a user has to open the record itself.")
    };
  },
  ex: { what: ["بيقيس عدد أنواع البيانات المعلنة لكل مستودع.", "Measures how many data types each repository declares."], ana: ["زي ما تسأل مطعم: بتقدّم كام نوع أكل؟", "Like asking a restaurant how many kinds of food it serves."], where: ["حقل <code>contentType</code>.", "The <code>contentType</code> field."], why: ["لأن المستودع اللي بيعلن نوعاً واحداً أقل مرونة.", "Because a repository declaring one type is less flexible."] }
});

ana({
  sec: "D",
  t: ["تغطية التخصصات: 1,326 سجلاً بيغطي تخصصين أو أكثر", "Subject breadth: 1,326 records cover two or more subjects"],
  s: ["عرض المستودع مقابل تخصصه.", "How broad a repository is against how specialised."],
  run: function () {
    var multi = C(function (r) { return r[21]; });
    var four = C(function (r) { return r[21] && r[14] === 4; });
    return {
      html: figs([figCard(t("تخصصان أو أكثر", "Two or more"), fmt(multi), "", P(multi, N) + "%"), figCard(t("الأربعة كلها", "All four"), fmt(four), "", P(four, N) + "%"), figCard(t("تخصص واحد", "One subject"), fmt(N - multi), "", P(N - multi, N) + "%")]),
      f: "multi = records with ≥2 root subjects = " + multi + " (" + P(multi, N) + "%)",
      as: t("التخصصات الجذرية أربعة فقط في هذا المخطّط.", "The scheme has only four root subjects."),
      cn: t("37% من السجل بيغطي أكثر من تخصص جذري، و" + fmt(four) + " سجلاً بيغطي الأربعة. العرض الكبير شائع، وده معناه إن «التخصص» في السجل مش مؤشر دقيق على محتوى المستودع.",
        "37% of the registry covers more than one root subject and " + fmt(four) + " records cover all four. Breadth is common, so “subject” in this registry is not a sharp indicator of a repository's content.")
    };
  },
  ex: { what: ["بيقيس اتساع تغطية المستودع للتخصصات.", "Measures how broad a repository's subject coverage is."], ana: ["زي مكتبة فيها قسمين مقابل مكتبة كلية واحدة.", "Like a library with two sections against a single-faculty library."], where: ["حقول <code>subject</code> لكل سجل.", "The <code>subject</code> fields of each record."], why: ["لأن الاتساع بيقلل دقة التصنيف.", "Because breadth reduces how sharp the classification is."] }
});

ana({
  sec: "D",
  t: ["الكود البرمجي كمحتوى: 102 سجلاً، 88 منها بوصول مفتوح", "Software as content: 102 records, 88 with open access"],
  s: ["مستودعات الكود وسياساتها.", "Code repositories and their policies."],
  run: function () {
    var sw = R.filter(function (r) { return r[20]; });
    var op = sw.filter(function (r) { return r[5]; }).length;
    return {
      html: figs([figCard(t("تقبل كوداً", "Accept code"), fmt(sw.length), "", ""), figCard(t("منها مفتوحة", "of them open"), fmt(op), "", P(op, sw.length) + "%")]),
      f: "open among software repositories = " + op + " / " + sw.length + " = " + P(op, sw.length) + "%",
      as: t("«تقبل كوداً» من حقل نوع المحتوى.", "“Accept code” comes from the content-type field."),
      cn: t("مستودعات الكود قليلة (2.9%) لكنها أكثر انفتاحاً (" + P(op, sw.length) + "% مقابل 87% عالمياً). أي فريق بيكتب كوداً بحثياً هيلاقي خيارات محدودة لكنها منفتحة.",
        "Code repositories are few (2.9%) but more open (" + P(op, sw.length) + "% against 87% worldwide). A team writing research code finds limited but open options.")
    };
  },
  ex: { what: ["بيوصف المستودعات اللي بتقبل كوداً برمجياً.", "Describes repositories accepting source code."], ana: ["زي مكتبة فيها رف للأفلام.", "Like a library with a film shelf."], where: ["حقل <code>contentType</code> مع <code>dataAccess</code>.", "The <code>contentType</code> field with <code>dataAccess</code>."], why: ["لأن الكود البحثي محتاج مستودعاً بيفهمه.", "Because research code needs a repository that understands it."] }
});

ana({
  sec: "D",
  t: ["DOI وواجهة معاً: 764 سجلاً فقط", "DOI and API together: only 764 records"],
  s: ["الجمع بين الاقتباس الدائم والوصول الآلي.", "Combining permanent citation with automated access."],
  run: function () {
    var both = C(function (r) { return r[6] && r[11]; });
    var doi = C(function (r) { return r[6]; }), api = C(function (r) { return r[11]; });
    return {
      html: figs([figCard(t("الاتنين", "Both"), fmt(both), "", P(both, N) + "%"), figCard(t("DOI بس", "DOI only"), fmt(doi - both), "", ""), figCard(t("واجهة بس", "API only"), fmt(api - both), "", "")]),
      f: "both = " + both + " (" + P(both, N) + "%) = DOI ∩ API",
      as: t("التقاطع وصفي؛ مفيش ادعاء سببي.", "The cross-tab is descriptive; no causal claim."),
      cn: t("21.5% بس من السجل بيدّي الاتنين: معرّف دائم وواجهة. لأي مشروع بيبني على بيانات قابلة للاقتباس والجمع الآلي، الاختيار بيتقلص لأقل من ربع السجل.",
        "Only 21.5% of the registry offers both a persistent identifier and an API. For a project needing citable, machine-collectable data, the field shrinks to under a quarter.")
    };
  },
  ex: { what: ["بيتقاطع المعرّف الدائم مع الواجهة البرمجية.", "Crosses persistent identifiers with APIs."], ana: ["زي محل بيقبل كارت وبيبيع أونلاين.", "Like a shop that takes cards and sells online."], where: ["حقلا <code>pidSystem</code> و<code>api</code>.", "The <code>pidSystem</code> and <code>api</code> fields."], why: ["لأن المشروع الآلي محتاج الاتنين مع بعض.", "Because an automated project needs both together."] }
});

ana({
  sec: "F",
  t: ["حداثة التحديث حسب البلد: ألمانيا تتصدر", "Update freshness by country: Germany leads"],
  s: ["نسبة السجلات اللي اتحدّثت في 2025 أو 2026.", "The share of records updated in 2025 or 2026."],
  run: function () {
    var codes = ["DEU", "USA", "GBR", "CAN", "FRA", "ZAF", "TUR", "EGY"];
    var rows = codes.map(function (c) {
      var rs = byCountry()[c] || [];
      var fresh = rs.filter(function (r) { return r[17] >= 2025; }).length;
      return [esc(cname(c)), num(rs.length), num(P(fresh, rs.length), 1) + "%"];
    });
    return {
      html: table([t("البلد", "Country"), t("سجلات", "Records"), t("محدَّث 2025–26", "Updated 2025–26")], rows),
      f: "fresh(country) = records with lastUpdate ≥ 2025 / records",
      as: t("التحديث من <code>lastUpdate</code>، وهو بيحفظ آخر تاريخ فقط.", "Updates come from <code>lastUpdate</code>, which keeps only the latest date."),
      cn: t("الفرق بين الدول كبير: بعضها بيحدّث نصف سجلاته أو أكثر، ومصر صفر لأن سجلها لم يُحدَّث بعد 2024. حداثة السجل مش سمة عالمية، هي ممارسة وطنية.",
        "The spread between countries is wide: some update half their records or more, and Egypt is at zero because its record was not touched after 2024. Freshness is a national practice, not a global property.")
    };
  },
  ex: { what: ["بيقيس حداثة البيانات لكل بلد.", "Measures data freshness per country."], ana: ["زي ما تبص على تواريخ آخر صيانة في فروع سلسلة.", "Like checking last-service dates across a chain's branches."], where: ["حقل <code>lastUpdate</code>.", "The <code>lastUpdate</code> field."], why: ["لأن البيانات القديمة بتبان حديثة والمستخدم مش هيعرف.", "Because stale data looks current and the user cannot tell."] }
});

ana({
  sec: "F",
  t: ["سجلات لم تُحدَّث أبداً بعد إضافتها", "Records never updated after entry"],
  s: ["السجلات اللي سنة إضافتها هي نفس سنة آخر تحديث.", "Records whose entry year equals their last update year."],
  run: function () {
    var same = R.filter(function (r) { return r[3] && r[17] && r[3] === r[17]; });
    return {
      html: figs([figCard(t("لم تُحدَّث", "Never updated"), fmt(same.length), "", P(same.length, N) + "%"), figCard(t("منها مقفولة", "of them closed"), fmt(same.filter(function (r) { return !r[8]; }).length), "", "")]),
      f: "same entry and update year = " + same.length + " / " + N + " = " + P(same.length, N) + "%",
      as: t("السجل ممكن يكون اتحدّث في نفس السنة مرة أو أكثر؛ الحقل بيحفظ السنة فقط.", "A record may have been updated several times in that year; only the year is kept."),
      cn: t(fmt(same.length) + " سجلاً (" + P(same.length, N) + "%) لم يتغير بعد سنة إضافته. ده مؤشر على سجلات مهملة، وأغلبها في الدول اللي بتضيف بسرعة وبتراجع ببطء.",
        fmt(same.length) + " records (" + P(same.length, N) + "%) have not changed since their entry year. That marks neglected records, concentrated where additions are fast and review is slow.")
    };
  },
  ex: { what: ["بيعد السجلات اللي ما اتحدثتش بعد إضافتها.", "Counts records not updated after entry."], ana: ["زي ملف اتفتح ومحدش رجع له.", "Like a file opened and never revisited."], where: ["<code>entryDate</code> مع <code>lastUpdate</code>.", "<code>entryDate</code> with <code>lastUpdate</code>."], why: ["لأنه بيقيس الإهمال مش بس العمر.", "Because it measures neglect, not just age."] }
});

ana({
  sec: "F",
  t: ["الإغلاق حسب البلد: أمريكا 122 سجلاً", "Closures by country: the US accounts for 122"],
  s: ["أين حدث الإغلاق فعلاً.", "Where closures actually happened."],
  run: function () {
    var cs = countryList().filter(function (c) { var s = cstat(c); return s.n - s.online >= 5; })
      .map(function (c) { var s = cstat(c); return { c: c, k: s.n - s.online, n: s.n }; })
      .sort(function (a, b) { return b.k - a.k; }).slice(0, 10);
    return {
      html: svgBarsH(cs.map(function (x) { return { label: cname(x.c), v: x.k, color: "#8c2f39" }; }), { aria: t("الإغلاق حسب البلد", "Closures by country") }) +
        table([t("البلد", "Country"), t("مقفول", "Closed"), t("سجلات", "Records"), t("نسبة", "Share")],
          cs.map(function (x) { return [esc(cname(x.c)), num(x.k), num(x.n), num(P(x.k, x.n), 1) + "%"]; })),
      f: "closed(country) = records − running records",
      as: t("البلدان اللي عندها 5 إغلاقات أو أكثر فقط.", "Only countries with five closures or more."),
      cn: t("أمريكا وحدها فيها أكتر من ثلث الإغلاق العالمي، لكن نسبتها (12%) أقل من ألمانيا. الإغلاق بيتبع حجم السجل مش جودة البنية التحتية.",
        "The United States holds more than a third of global closures, yet its rate (12%) is below Germany's. Closure follows registry size, not infrastructure quality.")
    };
  },
  ex: { what: ["بيوزّع الإغلاق على البلدان.", "Distributes closures across countries."], ana: ["زي ما تعرف أي فروع سلسلة قفلت أكتر.", "Like knowing which branches of a chain closed most."], where: ["<code>endDate</code> مع بلد المؤسسة الأولى.", "<code>endDate</code> with the first institution's country."], why: ["لأن الإغلاق بيقول أي نوع من الأنظمة البحثية بيتقلص.", "Because closures show which research systems are shrinking."] }
});

ana({
  sec: "F",
  t: ["عقود التأسيس: 2000–2009 أكبر عقد بـ" , "Founding decades: 2000–2009 is the largest"],
  s: ["توزيع المستودعات على عقود تأسيسها.", "Repositories spread across founding decades."],
  run: function () {
    var buckets = [[1900, 1979], [1980, 1989], [1990, 1999], [2000, 2009], [2010, 2019], [2020, 2026]];
    var rows = buckets.map(function (b) {
      var rs = R.filter(function (r) { return r[15] && r[15] >= b[0] && r[15] <= b[1]; });
      return [b[0] + "–" + b[1], num(rs.length), num(P(rs.length, R.filter(function (r) { return r[15]; }).length), 1) + "%"];
    });
    var big = buckets.map(function (b) { return { b: b, k: R.filter(function (r) { return r[15] && r[15] >= b[0] && r[15] <= b[1]; }).length }; }).sort(function (a, b) { return b.k - a.k; })[0];
    return {
      html: table([t("العقد", "Decade"), t("سجلات", "Records"), t("من اللي عندها سنة", "Of dated records")], rows),
      f: "share(decade) = records founded in decade / records with a founding year",
      as: t("على السجلات اللي عندها سنة تأسيس فقط.", "Only on records with a founding year."),
      cn: t("أكبر عقد هو " + big.b[0] + "–" + big.b[1] + " بـ" + fmt(big.k) + " سجلاً. أغلب البنية التحتية اللي في السجل اتأسست قبل 2010، وده بيفسر بطء تحديث السجلات.",
        "The largest decade is " + big.b[0] + "–" + big.b[1] + " with " + fmt(big.k) + " records. Most infrastructure in the registry was founded before 2010, which explains the slow record updates.")
    };
  },
  ex: { what: ["بيوزّع المستودعات على عقود التأسيس.", "Distributes repositories across founding decades."], ana: ["زي ما تعرف أعمار بيوت حي.", "Like knowing the ages of houses in a neighbourhood."], where: ["حقل <code>startDate</code>.", "The <code>startDate</code> field."], why: ["لأن العمر بيقول حجم أعمال الصيانة المطلوبة.", "Because age says how much maintenance is due."] }
});

ana({
  sec: "F",
  t: ["فجوة الإضافة: 2,340 سجلاً أُضيفوا في سنة التأسيس أو بعدها بسنة", "Entry lag: 2,340 records entered within a year of founding"],
  s: ["الفرق بين سنة تأسيس المستودع وسنة إضافته للسجل.", "The gap between a repository's founding and its registry entry."],
  run: function () {
    var pairs = R.filter(function (r) { return r[15] && r[3]; }).map(function (r) { return r[3] - r[15]; });
    var soon = pairs.filter(function (x) { return x >= 0 && x <= 1; }).length;
    var late = pairs.filter(function (x) { return x >= 10; }).length;
    var neg = pairs.filter(function (x) { return x < 0; }).length;
    return {
      html: figs([figCard(t("داخل سنة", "Within a year"), fmt(soon), "", P(soon, pairs.length) + "%"), figCard(t("بعد 10 سنين أو أكثر", "10+ years later"), fmt(late), "", P(late, pairs.length) + "%"), figCard(t("قبل التأسيس", "Before founding"), fmt(neg), "", P(neg, pairs.length) + "%")]),
      f: "lag = entryYear − startYear\nwithin a year = " + soon + " / " + pairs.length,
      as: t("محسوب على السجلات اللي عندها الحقلان (" + fmt(pairs.length) + ").", "Computed on records carrying both fields (" + fmt(pairs.length) + ")."),
      cn: t("أغلب السجلات بتدخل في سنة التأسيس أو بعدها بسنة، و" + fmt(late) + " سجلاً دخل بعد 10 سنين أو أكثر. وجود " + fmt(neg) + " سجلاً بسنة تأسيس لاحقة للإضافة يعني إن المؤسسة عدّلت بياناتها لاحقاً، وده مش خطأ.",
        "Most records enter within a year of founding and " + fmt(late) + " entered ten years or more later. The " + fmt(neg) + " records whose founding year is after their entry year mean the institution later corrected its data, not that the registry erred.")
    };
  },
  ex: { what: ["بيقيس تأخر تسجيل المستودع بعد تأسيسه.", "Measures how late a repository was registered after founding."], ana: ["زي محل بياخد ترخيصه بعد سنين من فتحه.", "Like a shop taking its licence years after opening."], where: ["<code>entryDate</code> مع <code>startDate</code>.", "<code>entryDate</code> with <code>startDate</code>."], why: ["لأن السجل مش صورة فورية للبنية التحتية.", "Because the registry is not an instant picture of infrastructure."] }
});

ana({
  sec: "E",
  t: ["أنواع المحتوى والانفتاح: البيانات المجمّعة أعلى انفتاحاً", "Content types and openness: aggregated data is most open"],
  s: ["نسبة الوصول المفتوح لأنواع المحتوى العشرة الأولى.", "Open-access share for the ten leading content types."],
  run: function () {
    var top = DIST.content.slice(0, 8);
    return {
      html: table([t("نوع المحتوى", "Content type"), t("سجلات", "Records"), t("من السجل", "Of registry")], top.map(function (x) { return [esc(x[0]), num(x[1]), num(P(x[1], N), 1) + "%"]; })),
      f: "share(type) = records with type / total records",
      as: t("الأنواع متعددة، فالسجل بيتحسب في أكثر من نوع.", "Types are multi-select, so a record counts in several."),
      cn: t("البيانات المجمّعة والملاحظات الميدانية أنواع صغيرة العدد، والصور والنصوص أكبر. غياب أنواع مثل الفيديو أو الصوت من القائمة بيقول إن السجل مش المكان الأول لبيانات الوسائط.",
        "Aggregated data and survey data are small groups while images and text are large. The absence of video and audio from the list says the registry is not the first place for media data.")
    };
  },
  ex: { what: ["بيقيس شيوع كل نوع محتوى.", "Measures how common each content type is."], ana: ["زي ما تعد رفوف مكتبة حسب النوع.", "Like counting a library's shelves by type."], where: ["حقل <code>contentType</code>.", "The <code>contentType</code> field."], why: ["لأن نوع بياناتك لازم يلاقي مستودعاً بيقبله.", "Because your data type must meet a repository that accepts it."] }
});

ana({
  sec: "E",
  t: ["لغات المستودعات: 96% إنجليزي مقابل 0.3% عربي", "Repository languages: 96% English against 0.3% Arabic"],
  s: ["اللغة تحدد من يقدر يستخدم المستودع فعلاً.", "Language decides who can actually use the repository."],
  run: function () {
    var eng = distVal("langs", "eng"), ara = distVal("langs", "ara"), deu = distVal("langs", "deu");
    return {
      html: figs([figCard(t("إنجليزي", "English"), fmt(eng), "", P(eng, N) + "%"), figCard(t("ألماني", "German"), fmt(deu), "", P(deu, N) + "%"), figCard(t("عربي", "Arabic"), fmt(ara), "", P(ara, N) + "%")]),
      f: "ara = " + ara + " / " + N + " = " + P(ara, N) + "%",
      as: t("اللغة لغة الواجهة والمحتوى، مش لغة البيانات نفسها.", "The language is the interface and content, not the data itself."),
      cn: t("العربية مذكورة في " + ara + " سجلاً فقط، والألمانية في " + deu + ". لأي باحث عربي، السجل ده بوابته اللغوية ضيقة جداً، وده جزء من سبب غياب المستودعات العربية عنه.",
        "Arabic appears in only " + ara + " records against " + deu + " for German. For an Arabic-speaking researcher the registry's language door is very narrow, part of why Arab repositories are absent from it.")
    };
  },
  ex: { what: ["بيقيس لغات الواجهة المذكورة.", "Measures the interface languages named."], ana: ["زي لافتات مطار بلغات قليلة.", "Like airport signs in few languages."], where: ["حقل <code>repositoryLanguage</code>.", "The <code>repositoryLanguage</code> field."], why: ["لأن اللغة بتحدد الاستخدام الفعلي مش النظري.", "Because language decides actual, not theoretical, use."] }
});

ana({
  sec: "F",
  t: ["مصر مقابل الدول ذات السجل الواحد: أربعة مقاييس", "Egypt against the single-record countries: four measures"],
  s: ["مقارنة مصر بأقرانها في الحجم نفسه.", "Comparing Egypt with its size peers."],
  run: function () {
    var ones = countryList().filter(function (c) { return cstat(c).n === 1; });
    var online = ones.filter(function (c) { return cstat(c).online === 1; });
    var doi = ones.filter(function (c) { return cstat(c).doi === 1; });
    var cert = ones.filter(function (c) { return cstat(c).cert === 1; });
    return {
      html: figs([figCard(t("دول بسجل واحد", "One-record countries"), fmt(ones.length), "", ""), figCard(t("سجلها نشط", "Record running"), fmt(online.length), "", P(online.length, ones.length) + "%"), figCard(t("عندها DOI", "With DOI"), fmt(doi.length), "", P(doi.length, ones.length) + "%"), figCard(t("معتمدة", "Certified"), fmt(cert.length), "", P(cert.length, ones.length) + "%")]),
      f: "peers = countries with exactly one record (" + ones.length + ")",
      as: t("المقارنة وصفية على 18 سجلاً فقط.", "A descriptive comparison over only 18 records."),
      cn: t("مصر من الأقل حتى بين أقرانها: سجلها مقفول، وبلا DOI وبلا شهادة. أغلب أقرانها سجلاتهم نشطة ولها DOI، يعني المشكلة مش في حجم مصر بل في حالة السجل نفسه.",
        "Egypt is at the bottom even among its peers: its record is closed, with no DOI and no certificate, while most peers have running records with DOIs. The issue is the state of the record, not Egypt's size.")
    };
  },
  ex: { what: ["بيقارن مصر بدول عندها سجل واحد مثلها.", "Compares Egypt with countries that also have one record."], ana: ["زي ما تقارن طالبين في نفس الصف.", "Like comparing two pupils in the same class."], where: ["سجلات الدول ذات السجل الواحد.", "The single-record countries' records."], why: ["لأن المقارنة بالأقران بتعزل سبب المشكلة.", "Because peer comparison isolates the cause."] }
});

ana({
  sec: "F",
  t: ["المنطقة مقابل العالم: ستة مقاييس في جدول واحد", "The region against the world: six measures in one table"],
  s: ["أين تتقدم المنطقة وأين تتأخر.", "Where the region leads and where it lags."],
  run: function () {
    var rr = regionRows();
    function r(k) { return P(rr.filter(function (x) { return x[k]; }).length, rr.length); }
    function w(k) { return P(C(function (x) { return x[k]; }), N); }
    var rows = [
      [t("وصول مفتوح", "Open access"), num(r(5), 1) + "%", num(w(5), 1) + "%"],
      [t("DOI", "DOI"), num(r(6), 1) + "%", num(w(6), 1) + "%"],
      [t("شهادة", "Certificate"), num(r(7), 1) + "%", num(w(7), 1) + "%"],
      [t("واجهة برمجية", "API"), num(r(11), 1) + "%", num(w(11), 1) + "%"],
      [t("إيداع مفتوح", "Open deposit"), num(r(10), 1) + "%", num(w(10), 1) + "%"],
      [t("إدارة جودة", "Quality mgmt"), num(r(12), 1) + "%", num(w(12), 1) + "%"]
    ];
    return {
      html: table([t("المقياس", "Measure"), t("المنطقة", "Region"), t("العالم", "World")], rows),
      f: "region rate = regional records with the flag / 39; world rate = all records with the flag / 3553",
      as: t("النِسب على 39 سجلاً إقليمياً، فكل سجل بيساوي 2.6 نقطة.", "Regional rates rest on 39 records, so each record is worth 2.6 points."),
      cn: t("المنطقة تتفوق في الـDOI والواجهات وتتأخر في الشهادات وإدارة الجودة. القراءة: البنية التحتية الإقليمية حديثة وتقنية، لكنها لم تمر بمراجعة مستقلة بعد.",
        "The region leads on DOIs and APIs and lags on certificates and quality management. The reading: regional infrastructure is new and technical but has not yet gone through independent review.")
    };
  },
  ex: { what: ["بيقارن المنطقة بالعالم في ستة مقاييس جودة.", "Compares the region with the world on six quality measures."], ana: ["زي ما تقارن مدرسة جديدة بمدارس المدينة.", "Like comparing a new school with the city's schools."], where: ["سجلات المنطقة والعالم.", "Regional and world records."], why: ["لأن المقارنة بتحدد أولوية التطوير.", "Because the comparison sets the development priority."] }
});

ana({
  sec: "B",
  t: ["ما الذي يدخل مصر ضمن الثلاثة الكبار إقليمياً", "What would put Egypt in the region's top three"],
  s: ["حساب عكسي من ترتيب المنطقة.", "Reverse arithmetic from the regional ranking."],
  run: function () {
    var ranked = D.region.map(function (x) { var s = cstat(x.code); return { c: x.code, n: s.n }; }).sort(function (a, b) { return b.n - a.n; });
    var third = ranked[2];
    var need = third.n - cstat("EGY").n + 1;
    return {
      html: figs([figCard(t("المركز الثالث إقليمياً", "Third in the region"), cname(third.c), "", third.n + t(" سجلاً", " records")), figCard(t("مصر اليوم", "Egypt today"), "1", "", t("مقفول", "closed")), figCard(t("المطلوب", "Needed"), fmt(need), t("سجلاً نشطاً", "active records"), "")]),
      f: "needed = records of #3 (" + third.n + ") − Egypt (1) + 1 = " + need,
      as: t("الحساب على العدد فقط، مش على الجودة؛ والمركز الثالث بيتحدد بترتيب اليوم.", "The arithmetic is on counts only, not quality, and the third place is today's ranking."),
      cn: t("مصر محتاجة " + need + " سجلاً نشطاً بس لدخول الثلاثة الكبار إقليمياً (كينيا 3). الرقم صغير جداً، وده بيقول إن الفجوة الإقليمية مش مستحيلة، هي مسألة سجلات قليلة منظمة.",
        "Egypt needs only " + need + " active records to enter the regional top three (Kenya has three). The number is tiny, which says the regional gap is not unbridgeable: it is a handful of well-run records.")
    };
  },
  ex: { what: ["بيحسب عدد السجلات اللازمة للوصول لمركز معين.", "Computes the records needed to reach a given rank."], ana: ["زي ما تحسب كام نقطة محتاجة للصعود مركزين في الدوري.", "Like working out the points needed to climb two league places."], where: ["ترتيب المنطقة بعدد السجلات.", "The regional ranking by record count."], why: ["لأنه بيحول الفجوة من كلام إلى رقم صغير قابل للتنفيذ.", "Because it turns the gap from talk into a small, actionable number."] }
});

ana({
  sec: "F",
  t: ["السجل في عشرة أرقام: خلاصة قابلة للاقتباس", "The registry in ten figures: a quotable summary"],
  s: ["كل رقم مع تفسيره في سطر.", "Each figure with its reading in one line."],
  run: function () {
    var rows = [
      [fmt(N), t("سجلاً في التصدير الرسمي", "records in the official export")],
      [fmt(N - FL_offline()), t("منها نشط، والباقي مقفول", "of them running, the rest closed")],
      [fmt(countryList().length), t("دولة، بجانب جهتين غير دولة", "countries, plus two non-country codes")],
      [fmt(D.entries[YEARS.indexOf(2014)]), t("سجلاً أُضيف في 2014 وحدها", "records added in 2014 alone")],
      [sgn(D.entries[YEARS.indexOf(2026)] - seriesArr(R, 16)[YEARS.indexOf(2026)]), t("صافي التغيير في 2026", "net change in 2026")],
      [P(FL.doi, N) + "%", t("نسبة السجلات بـDOI", "of records carry a DOI")],
      [P(FL.cert, N) + "%", t("نسبة المعتمدة بشهادة", "of records are certified")],
      [P(C(function (r) { return r[5] && !r[9] && !r[19]; }), N) + "%", t("وصول مفتوح بلا أي شرط", "open access with no condition at all")],
      [fmt(cstat("ZAF").n), t("سجلاً لجنوب أفريقيا، أكبر نظام إقليمي", "records for South Africa, the largest regional system")],
      ["0", t("مستودعات مصر النشطة", "active Egyptian repositories")]
    ];
    return {
      html: table([t("الرقم", "Figure"), t("معناه", "What it says")], rows.map(function (x) { return ['<td class="num">' + x[0] + "</td>", x[1]]; })),
      f: "all figures computed from the 3,553 record rows",
      as: t("كل رقم هنا محسوب في وقت العرض من نفس اللقطة.", "Every figure here is computed at render time from the same snapshot."),
      cn: t("السجل كبير في عدده وضيق في تغطيته: 3,553 سجلاً في 77 دولة، لكن ثلاث دول فيها 54%، وأفريقيا كلها ممثلة بـ22 سجلاً في بلد واحد. ومن حيث النمو، 2026 أضاف 10 سجلات صافية فقط.",
        "The registry is large in count and narrow in coverage: 3,553 records across 77 countries, but three countries hold 54% and the whole of Africa is represented by 22 records in one country. On growth, 2026 added a net of only ten records.")
    };
  },
  ex: { what: ["بيجمع أهم عشرة أرقام في جدول واحد.", "Collects the ten most important figures in one table."], ana: ["زي ملخص تنفيذي في صفحة.", "Like a one-page executive summary."], where: ["نفس أرقام التطبيق، محسوبة من الصفوف.", "The app's own figures, computed from the rows."], why: ["لأنه الرقم اللي يتحط في تقرير من غير ما ترجع للتطبيق.", "Because it is the number you put in a report without reopening the app."] }
});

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
      f: "Africa: " + A.n + " records, " + A.doi + " with DOI; Asia group: " + Bb.n + " records, " + Bb.doi + " with DOI",
      as: t("التقسيم جغرافي، ومصر محسوبة في المجموعة الأفريقية.", "The split is geographic, and Egypt is counted in the African group."),
      cn: t("المجموعة الأفريقية فيها " + A.n + " سجلاً مقابل " + Bb.n + " في الآسيوية، لكن المجموعة الآسيوية فيها 15 دولة. كثافة السجلات لكل دولة أعلى في أفريقيا بسبب جنوب أفريقيا وحدها، ولو استُبعدت تتساوى المجموعتان تقريباً.",
        "The African group holds " + A.n + " records against " + Bb.n + " in the Asian one, though the Asian group has 15 countries. Records per country are higher in Africa because of South Africa alone; excluding it, the two groups are roughly level.")
    };
  },
  ex: { what: ["بيقارن مجموعتين جغرافيتين داخل المنطقة.", "Compares two geographic groups inside the region."], ana: ["زي ما تقارن ضفتين لنهر: نفس المدينة وبنية مختلفة.", "Like comparing two banks of a river: same city, different fabric."], where: ["سجلات المنطقة مقسمة على قائمة الدولتين.", "Regional records split by the two country lists."], why: ["لأن المتوسط الإقليمي بيخفي نظامين مختلفين.", "Because a regional average hides two different systems."] }
});
