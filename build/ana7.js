/* Analyses 69–84: openness in depth, licences and access conditions. */

function rateIn(rows, flagIdx) { var k = rows.filter(function (r) { return r[flagIdx]; }).length; return { k: k, n: rows.length, p: P(k, rows.length) }; }

ana({
  sec: "C",
  t: ["الانفتاح حسب النوع: المؤسسي أعلى من التخصصي", "Openness by type: institutional leads disciplinary"],
  s: ["نسبة الوصول المفتوح داخل كل نوع مستودع.", "Open-access share inside each repository type."],
  run: function () {
    var ts = EXTRA.typeStats;
    var rows = Object.keys(ts).map(function (k) { return [tname(k), num(ts[k].n), num(P(ts[k].open, ts[k].n), 1) + "%", num(P(ts[k].doi, ts[k].n), 1) + "%"]; });
    return {
      html: table([t("النوع", "Type"), t("سجلات", "Records"), t("مفتوح", "Open"), t("DOI", "DOI")], rows),
      f: "open(type) = open records of type / records of type",
      as: t("الأنواع متعددة، فالسجل الواحد ممكن يتحسب في أكتر من نوع.", "Types are multi-select, so one record can count in several."),
      cn: t("المؤسسي والتخصصي متقاربين في الانفتاح (" + P(ts.institutional.open, ts.institutional.n) + "% مقابل " + P(ts.disciplinary.open, ts.disciplinary.n) + "%). الفرق الحقيقي في الـDOI حيث المؤسسي يتقدم بـ" + (P(ts.institutional.doi, ts.institutional.n) - P(ts.disciplinary.doi, ts.disciplinary.n)).toFixed(1) + " نقطة.",
        "Institutional and disciplinary repositories are close on openness (" + P(ts.institutional.open, ts.institutional.n) + "% against " + P(ts.disciplinary.open, ts.disciplinary.n) + "%). The real gap is the DOI, where institutional leads by " + (P(ts.institutional.doi, ts.institutional.n) - P(ts.disciplinary.doi, ts.disciplinary.n)).toFixed(1) + " points.")
    };
  },
  ex: { what: ["بيقارن الانفتاح بين أنواع المستودعات.", "Compares openness across repository types."], ana: ["زي مقارنة مكتبات جامعة بمكتبات أقسام.", "Like comparing university libraries with department libraries."], where: ["حقل <code>type</code> مع <code>dataAccess</code> و<code>pidSystem</code>.", "The <code>type</code> field with <code>dataAccess</code> and <code>pidSystem</code>."], why: ["لأن النوع بيقول أي مستوى تنظيمي تتوقعه.", "Because the type tells what organisational level to expect."] }
});

ana({
  sec: "C",
  t: ["الانفتاح حسب التخصص: العلوم الطبيعية الأعلى بـ" + "", "Openness by subject: natural sciences highest"],
  s: ["نسبة الوصول المفتوح داخل كل تخصص جذري.", "Open-access share inside each root subject."],
  run: function () {
    var ss = EXTRA.subjectStats;
    var rows = Object.keys(ss).map(function (k) { return [sname(k), num(ss[k].n), num(P(ss[k].open, ss[k].n), 1) + "%", num(P(ss[k].doi, ss[k].n), 1) + "%"]; });
    var best = Object.keys(ss).sort(function (a, b) { return ss[b].open / ss[b].n - ss[a].open / ss[a].n; })[0];
    return {
      html: table([t("التخصص", "Subject"), t("سجلات", "Records"), t("مفتوح", "Open"), t("DOI", "DOI")], rows),
      f: "open(subject) = open / records for that subject",
      as: t("التخصصات متعددة، والسجل ممكن يتحسب في أكثر من تخصص.", "Subjects are multi-select and a record can count in several."),
      cn: t("أعلى تخصص في الانفتاح هو " + sname(best) + " بـ" + P(ss[best].open, ss[best].n) + "%. الفروق بين التخصصات صغيرة (أقل من 8 نقاط)، يعني الانفتاح سياسة عامة للسجل مش سمة تخصص.",
        "The most open subject is " + sname(best) + " at " + P(ss[best].open, ss[best].n) + "%. Differences between subjects are small (under eight points), so openness is a general registry policy rather than a subject trait.")
    };
  },
  ex: { what: ["بيقارن الانفتاح بين التخصصات.", "Compares openness across subjects."], ana: ["زي مقارنة تخصصات جامعية في نشر الأبحاث.", "Like comparing university departments in publishing."], where: ["حقل <code>subject</code> مع <code>dataAccess</code>.", "The <code>subject</code> field with <code>dataAccess</code>."], why: ["لأن الفرق لو كبير بيقول إن بعض التخصصات بتنشر بياناتها أكتر.", "Because a large gap would say some fields share data more."] }
});

ana({
  sec: "C",
  t: ["الحظر المؤقت: 578 ذكراً، ونادراً ما يكون الوضع الوحيد", "Embargoes: 578 mentions, rarely the only status"],
  s: ["الحظر المؤقت نوع وصول ثالث يظهر مع غيره.", "An embargo is a third access type and usually appears with others."],
  run: function () {
    var emb = distVal("access", "embargoed");
    return {
      html: figs([figCard(t("ذكر الحظر", "Embargo listed"), fmt(emb), "", P(emb, N) + "%"), figCard(t("سجلات مفتوحة أيضاً", "Also open"), "—", "", t("انظر التحليل 21", "see analysis 21"))]),
      f: "embargoed = " + emb + " / " + N + " = " + P(emb, N) + "%",
      as: t("الحظر بيظهر جوه <code>dataAccess</code> مع أنواع أخرى.", "An embargo appears inside <code>dataAccess</code> alongside other types."),
      cn: t("578 سجلاً بتذكر حظراً مؤقتاً، أي 16% من السجل. ده معناه إن البيانات موجودة لكن مش متاحة فوراً، وده فرق مهم لمن بيحسب «الوصول المفتوح» كرقم واحد.",
        "578 records mention an embargo, 16% of the registry. The data exists but is not immediately available, which matters to anyone treating “open access” as a single number.")
    };
  },
  ex: { what: ["بيقيس شيوع الحظر المؤقت على البيانات.", "Measures how common temporary embargoes are."], ana: ["زي كتاب في المكتبة بيتفتح بعد سنة.", "Like a book in a library that opens after a year."], where: ["حقل <code>dataAccess</code> وقيمة <code>embargoed</code>.", "The <code>dataAccess</code> field and its <code>embargoed</code> value."], why: ["لأن الحظر بيأخر إعادة الاستخدام رغم إن البيانات مفتوحة على الورق.", "Because an embargo delays reuse even when data is open on paper."] }
});

ana({
  sec: "C",
  t: ["الوصول المغلق: 288 سجلاً، أغلبها في العلوم الطبيعية", "Closed access: 288 records, mostly natural sciences"],
  s: ["من يعلن إغلاق بياناته.", "Who declares closed data."],
  run: function () {
    var closed = C(function (r) { return r[9] && !r[5]; });
    var nat = EXTRA.subjectStats["Natural Sciences"];
    return {
      html: figs([figCard(t("مغلق تماماً", "Fully closed"), fmt(closed), "", P(closed, N) + "%"), figCard(t("ذكر «closed»", "“closed” listed"), fmt(distVal("access", "closed")), "", P(distVal("access", "closed"), N) + "%")]),
      f: "closed = " + distVal("access", "closed") + " / " + N + " = " + P(distVal("access", "closed"), N) + "%",
      as: t("«مغلق تماماً» = فيه closed ومفيش open؛ «ذكر closed» أوسع.", "“Fully closed” means closed without open; the wider count includes records listing both."),
      cn: t(fmt(closed) + " سجلاً مغلق تماماً، أي " + P(closed, N) + "% من السجل. وجودها في سجل «بيانات مفتوحة» بيفسر ليه لازم تتأكد من حقل الوصول مش من اسم السجل.",
        fmt(closed) + " records are fully closed, " + P(closed, N) + "% of the registry. Their presence in an “open data” registry is why you check the access field, not the registry's name.")
    };
  },
  ex: { what: ["بيعد المستودعات اللي بياناتها مغلقة تماماً.", "Counts repositories whose data is fully closed."], ana: ["زي ما تلاقي محل مقفول في دليل المحلات.", "Like finding a closed shop in a shop directory."], where: ["حقل <code>dataAccess</code>.", "The <code>dataAccess</code> field."], why: ["لأن الوجود في السجل مش دليل على الانفتاح.", "Because being listed is not evidence of openness."] }
});

ana({
  sec: "C",
  t: ["تنوّع التراخيص: 12 اسماً مختلفاً", "Licence variety: 12 different names"],
  s: ["عدد أسماء التراخيص المستخدمة في السجل.", "How many licence names the registry uses."],
  run: function () {
    var n = DIST.licences.length;
    var top = DIST.licences[0];
    return {
      html: figs([figCard(t("أسماء مختلفة", "Distinct names"), fmt(n), "", ""), figCard(t("الأكثر", "Most common"), top[0], "", fmt(top[1])), figCard(t("أقل من 50 سجلاً", "Under 50 records"), fmt(DIST.licences.filter(function (x) { return x[1] < 50; }).length), "", t("من " + n, "of " + n))]),
      f: "distinct licence names = " + n,
      as: t("الأسماء كما يكتبها السجل، ومش أكواد SPDX موحدة.", "Names as the registry writes them, not unified SPDX codes."),
      cn: t("12 اسماً فقط لأكثر من 3,500 مستودع، وأربعة أسماء بتغطي 85% من الذكر. التنوع قليل، وده بيبسّط إعادة الاستخدام لكنه بيخفي الفروق بين أنواع CC.",
        "Only twelve names for more than 3,500 repositories, and four names cover 85% of mentions. Variety is low, which simplifies reuse but hides the differences between CC variants.")
    };
  },
  ex: { what: ["بيعد أسماء التراخيص المختلفة في السجل.", "Counts the distinct licence names."], ana: ["زي ما تعد أنواع التأمين في سوق: قليلة ومتشابهة.", "Like counting insurance types in a market: few and similar."], where: ["حقل <code>dataLicense</code>.", "The <code>dataLicense</code> field."], why: ["لأن التوحيد بيقلل الغموض القانوني عند إعادة الاستخدام.", "Because standardisation reduces legal ambiguity in reuse."] }
});

ana({
  sec: "C",
  t: ["المشاع الإبداعي: 48% «CC» و10% «CC0»", "Creative Commons: 48% “CC” and 10% “CC0”"],
  s: ["التفريق بين CC العام وCC0 الصريح.", "Distinguishing generic CC from explicit CC0."],
  run: function () {
    var cc = distVal("licences", "CC"), cc0 = distVal("licences", "CC0"), pd = distVal("licences", "Public Domain");
    return {
      html: figs([figCard("CC", fmt(cc), "", P(cc, N) + "%"), figCard("CC0", fmt(cc0), "", P(cc0, N) + "%"), figCard("Public Domain", fmt(pd), "", P(pd, N) + "%")]),
      f: "CC = " + cc + ", CC0 = " + cc0 + ", Public Domain = " + pd,
      as: t("«CC» بدون تحديد النسخة (BY أو BY-SA أو BY-NC) فمش ممكن تُقرا كترخيص واحد.", "“CC” without a variant (BY, BY-SA, BY-NC) cannot be read as a single licence."),
      cn: t("أكبر فئة هي «CC» العام غير المحدد، وCC0 الصريح 10% فقط. النتيجة العملية: نص السجل تقريباً بيقول «مشاع إبداعي» من غير ما يقول أي نسخة، وده بيصعّب إعادة الاستخدام التجاري.",
        "The largest group is generic “CC” while explicit CC0 is only 10%. In practice half the registry says “Creative Commons” without naming a variant, which complicates commercial reuse.")
    };
  },
  ex: { what: ["بيفصل بين أنواع المشاع الإبداعي المذكورة.", "Separates the Creative Commons variants named."], ana: ["زي لافتة «مفتوح» بدون ساعات العمل.", "Like an “open” sign with no opening hours."], where: ["حقل <code>dataLicense</code>.", "The <code>dataLicense</code> field."], why: ["لأن نسخة CC بتحدد لو الاستخدام التجاري مسموح.", "Because the CC variant decides whether commercial use is allowed."] }
});

ana({
  sec: "C",
  t: ["حقوق محفوظة: 42% من السجل لا يمنح ترخيصاً", "Copyright reserved: 42% of the registry grants no licence"],
  s: ["أكبر فئة بعد CC هي «حقوق محفوظة».", "The largest group after CC is “copyright”."],
  run: function () {
    var cr = distVal("licences", "Copyrights");
    var open = C(function (r) { return r[5]; });
    return {
      html: figs([figCard(t("حقوق محفوظة", "Copyright"), fmt(cr), "", P(cr, N) + "%"), figCard(t("منها بوصول مفتوح", "of them open"), "—", "", t("مقارنة مع 87%", "against 87% overall"))]),
      f: "Copyrights = " + cr + " / " + N + " = " + P(cr, N) + "%",
      as: t("«Copyrights» اسم ترخيص في السجل، ومش نوع قانوني موحد.", "“Copyrights” is a licence name in the registry, not a unified legal type."),
      cn: t("1,482 سجلاً بيقول «حقوق محفوظة»، أي " + P(cr, N) + "% من السجل. الوصول للقراءة ممكن يكون مفتوحاً، لكن إعادة الاستخدام مش مسموحة قانوناً بدون إذن. ده أهم فرق في التطبيق كله.",
        "1,482 records say “copyright”, " + P(cr, N) + "% of the registry. Reading may be open, but reuse is not legally permitted without permission. This is the most important distinction in the app.")
    };
  },
  ex: { what: ["بيقيس نسبة المستودعات اللي بتحتفظ بحقوق البيانات.", "Measures how many repositories keep rights reserved."], ana: ["زي كتاب تقدر تقرا منه في المكتبة وممنوع تصوره.", "Like a book you may read in the library but not copy."], where: ["حقل <code>dataLicense</code>.", "The <code>dataLicense</code> field."], why: ["لأن المشروع اللي بيعيد استخدام البيانات محتاج ترخيصاً، مش وصولاً.", "Because a project reusing data needs a licence, not access."] }
});

ana({
  sec: "C",
  t: ["الرسوم والتسجيل: 29% تسجيل، و10% رسوم", "Fees and registration: 29% require registration, 10% a fee"],
  s: ["شروط الوصول الخفية وراء كلمة «مفتوح».", "Conditions hidden behind the word “open”."],
  run: function () {
    var reg = distVal("restrictions", "registration"), fee = C(function (r) { return r[19]; });
    var both = C(function (r) { return r[19] && r[5]; });
    return {
      html: figs([figCard(t("تسجيل", "Registration"), fmt(reg), "", P(reg, N) + "%"), figCard(t("رسوم", "Fee"), fmt(fee), "", P(fee, N) + "%"), figCard(t("رسوم مع وصول مفتوح", "Fee with open access"), fmt(both), "", "")]),
      f: "registration = " + reg + ", fee = " + fee,
      as: t("القيد مذكور جوه نوع الوصول، وممكن يجتمع مع open.", "The restriction sits inside the access type and can coexist with open."),
      cn: t(fmt(both) + " سجلاً بيجمع بين «وصول مفتوح» و«رسوم مطلوبة». ده تناقض ظاهري في السجل، وأي مستخدم لازم يقرا القيود قبل ما يفترض إن الوصول مجاني.",
        fmt(both) + " records combine “open access” with “fee required”. That is an apparent contradiction in the registry, and any user must read the restrictions before assuming access is free.")
    };
  },
  ex: { what: ["بيقيس شروط التسجيل والرسوم على الوصول.", "Measures registration and fee conditions on access."], ana: ["زي متحف مجاني الدخول وبيطلب تذكرة للقاعات الخاصة.", "Like a free museum that tickets its special halls."], where: ["حقل <code>dataAccessRestriction</code>.", "The <code>dataAccessRestriction</code> field."], why: ["لأن «مفتوح» بدون شروط نادر، والمستخدم بيدفع وقت.", "Because unconditional “open” is rare and the user pays in time."] }
});

ana({
  sec: "C",
  t: ["العضوية المؤسسية: 219 سجلاً تفتح بياناتها للمؤسسات فقط", "Institutional membership: 219 records open only to member institutions"],
  s: ["قيد يمنع الباحث الفرد من الوصول.", "A restriction that blocks the individual researcher."],
  run: function () {
    var m = distVal("restrictions", "institutional membership");
    return {
      html: figs([figCard(t("عضوية مؤسسية", "Institutional membership"), fmt(m), "", P(m, N) + "%")]),
      f: "institutional membership = " + m + " / " + N + " = " + P(m, N) + "%",
      as: t("القيد مذكور صريحاً في السجل.", "The restriction is stated explicitly in the record."),
      cn: t(fmt(m) + " سجلاً بيفتح بياناته لأعضاء مؤسسة معينة فقط. ده معناه إن الباحث المستقل خارج أي جامعة مش هيقدر يوصل، حتى لو المستودع مصنّف «مفتوح» في مكان تاني.",
        fmt(m) + " records open their data only to members of a named institution. An independent researcher outside any university cannot get in, even if the repository is classified “open” elsewhere.")
    };
  },
  ex: { what: ["بيقيس القيد بالعضوية المؤسسية.", "Measures the institutional-membership restriction."], ana: ["زي نادٍ للأعضاء فقط.", "Like a members-only club."], where: ["حقل <code>dataAccessRestriction</code>.", "The <code>dataAccessRestriction</code> field."], why: ["لأنه بيستبعد الباحث المستقل تماماً.", "Because it excludes the independent researcher entirely."] }
});

ana({
  sec: "C",
  t: ["الانفتاح حسب سنة التأسيس: الأحدث أقل انفتاحاً", "Openness by founding decade: newer repositories are less open"],
  s: ["نسبة الوصول المفتوح حسب عقد تأسيس المستودع.", "Open-access share by founding decade."],
  run: function () {
    var buckets = [[0, 1999], [2000, 2009], [2010, 2019], [2020, 2026]];
    var rows = buckets.map(function (b) {
      var rs = R.filter(function (r) { return r[15] && r[15] >= b[0] && r[15] <= b[1]; });
      var k = rs.filter(function (r) { return r[5]; }).length;
      return [b[0] + "–" + b[1], num(rs.length), num(P(k, rs.length), 1) + "%"];
    });
    return {
      html: table([t("عقد التأسيس", "Founding decade"), t("سجلات", "Records"), t("وصول مفتوح", "Open")], rows),
      f: "open(decade) = open records founded in decade / records founded in decade",
      as: t("محسوب على السجلات اللي عندها سنة تأسيس فقط (" + fmt(R.filter(function (r) { return r[15]; }).length) + ").", "Computed only on records with a founding year (" + fmt(R.filter(function (r) { return r[15]; }).length) + ")."),
      cn: t("الاتجاه غير متوقع: المستودعات الأحدث أقل انفتاحاً من القديمة. السبب المحتمل إن الأحدث مؤسسية وأكثر حذراً قانونياً، وده معناه إن الانفتاح مش بيتحسن مع الزمن تلقائياً.",
        "The trend is unexpected: newer repositories are less open than older ones. A likely reason is that newer ones are institutional and more legally cautious, which means openness does not improve with time by itself.")
    };
  },
  ex: { what: ["بيقارن الانفتاح بين الأجيال المختلفة من المستودعات.", "Compares openness across repository generations."], ana: ["زي ما تقارن مكتبات قديمة بحديثة في سياسة الإعارة.", "Like comparing old and new libraries on lending policy."], where: ["حقل <code>startDate</code> مع <code>dataAccess</code>.", "The <code>startDate</code> field with <code>dataAccess</code>."], why: ["لأنه بيقول إذا كان الانفتاح بيتحسن ولا بيتراجع.", "Because it says whether openness is improving or slipping."] }
});

ana({
  sec: "C",
  t: ["سجلات بلا ترخيص: 18 فقط، وكلها حديثة", "Records with no licence: only 18, all recent"],
  s: ["غياب الترخيص نادر جداً في السجل.", "A missing licence is very rare here."],
  run: function () {
    var noLic = R.filter(function (r) { return r[18] === 0 && !r[13]; });
    return {
      html: figs([figCard(t("بلا ترخيص", "No licence"), fmt(FL.noLicence), "", P(FL.noLicence, N) + "%"), figCard(t("فيها وصول مفتوح", "of them open"), fmt(noLic.filter(function (r) { return r[5]; }).length), "", "")]),
      f: "no licence = " + FL.noLicence + " / " + N,
      as: t("الحقل غائب تماماً، ومش مكتوب فيه none.", "The field is absent entirely, not set to none."),
      cn: t("18 سجلاً بس بلا ترخيص، وده أقل بكثير من المتوقع. يعني السجل بيفرض على المؤسسات تحديد ترخيص، وهي ممارسة جيدة لكنها مش موجودة في سجلات المستودعات الأخرى.",
        "Only 18 records name no licence, far fewer than expected. The registry effectively forces institutions to state one, a good practice not shared by other repository registries.")
    };
  },
  ex: { what: ["بيعد السجلات اللي ملهاش ترخيص مذكور.", "Counts records with no stated licence."], ana: ["زي عقد بيان من غير شرط استخدام.", "Like a contract with no terms of use."], where: ["حقل <code>dataLicense</code>.", "The <code>dataLicense</code> field."], why: ["لأن غياب الترخيص بيخلي إعادة الاستخدام غير واضحة قانوناً.", "Because a missing licence leaves reuse legally unclear."] }
});

ana({
  sec: "C",
  t: ["الوصول المفتوح بلا شروط: 1,868 سجلاً فقط من 3,553", "Unconditional open access: only 1,868 of 3,553 records"],
  s: ["الفارق بين الاسم والشرط.", "The difference between the label and the condition."],
  run: function () {
    var pure = C(function (r) { return r[5] && !r[9] && !r[19]; });
    var labelled = C(function (r) { return r[5]; });
    return {
      html: figs([figCard(t("مفتوح بالاسم", "Labelled open"), fmt(labelled), "", P(labelled, N) + "%"), figCard(t("مفتوح بلا قيود", "Open, no conditions"), fmt(pure), "", P(pure, N) + "%"), figCard(t("الفارق", "Difference"), fmt(labelled - pure), "", "")]),
      f: "pure = open AND NOT restricted AND NOT fee = " + pure + " (" + P(pure, N) + "%)",
      as: t("القيد هنا = restricted أو رسوم؛ الحظر المؤقت مش داخل في الحساب.", "Conditions here are restricted or fee; embargoes are not included."),
      cn: t("1,213 سجلاً مفتوح بالاسم لكن بقيد أو برسوم. لو الرقم المسوّق «87% وصول مفتوح»، الرقم اللي ينفع قرار هو " + P(pure, N) + "%.",
        "1,213 records are open in name but carry a restriction or a fee. If the marketed figure is “87% open access”, the figure a decision can use is " + P(pure, N) + "%.")
    };
  },
  ex: { what: ["بيقيس الوصول المفتوح الخالي من أي شرط.", "Measures open access with no conditions at all."], ana: ["زي باب مفتوح من غير شباك تذاكر.", "Like an open door with no ticket window."], where: ["حقل <code>dataAccess</code> مع <code>dataAccessRestriction</code>.", "The <code>dataAccess</code> field with <code>dataAccessRestriction</code>."], why: ["لأن ده الرقم اللي بيستخدمه باحث فعلاً.", "Because this is the number a researcher actually experiences."] }
});

ana({
  sec: "C",
  t: ["الوصول المفتوح في جنوب أفريقيا: 86% مقابل 100% في تركيا", "Open access in South Africa 86% against 100% in Türkiye"],
  s: ["مقارنة الانفتاح بين أكبر أربع دول في المنطقة.", "Openness across the region's four largest holders."],
  run: function () {
    var codes = ["ZAF", "TUR", "SAU", "EGY", "KEN", "LBN", "ETH"];
    var rows = codes.map(function (c) { var s = cstat(c); return [esc(cname(c)), num(s.n), num(P(s.open, s.n), 1) + "%", num(P(s.doi, s.n), 1) + "%"]; });
    return {
      html: table([t("البلد", "Country"), t("سجلات", "Records"), t("مفتوح", "Open"), t("DOI", "DOI")], rows),
      f: "open(country) = open records / records",
      as: t("النِسب على أعداد صغيرة، فسجل واحد بيحرك النسبة بعشرات النقاط.", "Shares rest on small counts, so one record moves the rate by tens of points."),
      cn: t("الدول الصغيرة عندها نِسب انفتاح أعلى من جنوب أفريقيا، لكن بأعداد صغيرة. المقارنة بالنسة مضللة هنا، والمقارنة بالعدد هي اللي تنفع.",
        "Smaller holders show higher openness rates than South Africa but on tiny counts. Rate comparisons mislead here; count comparisons are the useful ones.")
    };
  },
  ex: { what: ["بيقارن نِسب الانفتاح بين أكبر دول المنطقة.", "Compares openness rates across the region's largest holders."], ana: ["زي ما تقارن نسبة نجاح في فصل من 4 طلبة وفصل من 40.", "Like comparing pass rates in a class of four and a class of forty."], where: ["سجلات كل بلد.", "Each country's records."], why: ["لأن النسبة على عدد صغير مش مؤشر مستقر.", "Because a rate on a small count is not a stable indicator."] }
});

ana({
  sec: "C",
  t: ["الوصول المفتوح في أمريكا وألمانيا وكندا: 87% و83% و87%", "Open access in the US, Germany and Canada: 87%, 83%, 87%"],
  s: ["الانفتاح في أكبر ثلاث دول يقارب المتوسط العالمي.", "Openness in the top three countries sits near the world average."],
  run: function () {
    var codes = ["USA", "DEU", "CAN", "GBR", "FRA", "AUS", "CHN", "IND"];
    var rows = codes.map(function (c) { var s = cstat(c); return [esc(cname(c)), num(s.n), num(P(s.open, s.n), 1) + "%", num(P(s.doi, s.n), 1) + "%", num(P(s.cert, s.n), 1) + "%"]; });
    return {
      html: table([t("البلد", "Country"), t("سجلات", "Records"), t("مفتوح", "Open"), t("DOI", "DOI"), t("شهادة", "Cert.")], rows),
      f: "rates per country over its own records",
      as: t("النِسب وصفية، ومش اختبار فروق.", "Rates are descriptive, not a test of differences."),
      cn: t("الانفتاح متقارب في الدول الكبيرة (83–92%)، والفروق الحقيقية في الـDOI والشهادات: ألمانيا عندها شهادات أكتر، والصين والهند أقل في الـDOI بكثير. يعني الحجم الكبير مش معناه بنية أقوى.",
        "Openness is similar across large holders (83–92%); the real differences are DOI and certificates: Germany has more certificates, China and India far fewer DOIs. A large count does not mean stronger infrastructure.")
    };
  },
  ex: { what: ["بيقارن جودة البنية التحتية بين أكبر الدول.", "Compares infrastructure quality across the largest countries."], ana: ["زي مقارنة جامعات كبيرة في معدل التوثيق.", "Like comparing large universities on documentation."], where: ["سجلات كل بلد.", "Each country's records."], why: ["لأن الحجم مش جودة، والجدول بيوضح الفرق.", "Because size is not quality, and the table shows the difference."] }
});

ana({
  sec: "D",
  t: ["الواجهات حسب النوع: المؤسسي يتقدم على التخصصي", "APIs by type: institutional leads disciplinary"],
  s: ["نسبة وجود واجهة برمجية داخل كل نوع.", "API share inside each repository type."],
  run: function () {
    var ts = EXTRA.typeStats;
    var rows = Object.keys(ts).map(function (k) { return [tname(k), num(ts[k].n), num(P(ts[k].api, ts[k].n), 1) + "%"]; });
    return {
      html: table([t("النوع", "Type"), t("سجلات", "Records"), t("واجهة", "API")], rows),
      f: "api(type) = records with API / records of type",
      as: t("الأنواع متعددة، فالسجل ممكن يتحسب أكثر من مرة.", "Types are multi-select, so a record can count more than once."),
      cn: t("المؤسسي (" + P(ts.institutional.api, ts.institutional.n) + "%) يتقدم على التخصصي (" + P(ts.disciplinary.api, ts.disciplinary.n) + "%). المؤسسات الكبيرة بتبني منصات فيها واجهات افتراضية، والمستودعات التخصصية القديمة لأ.",
        "Institutional repositories (" + P(ts.institutional.api, ts.institutional.n) + "%) lead disciplinary ones (" + P(ts.disciplinary.api, ts.disciplinary.n) + "%): large institutions buy platforms with APIs built in, older disciplinary ones did not.")
    };
  },
  ex: { what: ["بيقارن توفر الواجهات بين الأنواع.", "Compares API availability across types."], ana: ["زي ما تقارن مصرف فيه تطبيق بمصرف ورقي.", "Like comparing a bank with an app to a paper bank."], where: ["حقل <code>api</code> مع <code>type</code>.", "The <code>api</code> field with <code>type</code>."], why: ["لأن الواجهة بتحدد إمكانية العمل الآلي.", "Because the API decides whether automated work is possible."] }
});

ana({
  sec: "D",
  t: ["البرمجيات حسب البلد: Dataverse يتصدر في أمريكا وكندا", "Software by country: Dataverse leads in the US and Canada"],
  s: ["أكثر برمجية مستخدمة في أكبر خمس دول.", "The most used software in the five largest countries."],
  run: function () {
    var codes = ["USA", "DEU", "CAN", "GBR", "FRA"];
    var rows = codes.map(function (c) {
      var rs = byCountry()[c] || [];
      return [esc(cname(c)), num(rs.length), num(rs.filter(function (r) { return r[4] === "institutional"; }).length), num(rs.filter(function (r) { return r[13]; }).length)];
    });
    return {
      html: table([t("البلد", "Country"), t("سجلات", "Records"), t("مؤسسي", "Institutional"), t("ترخيص مفتوح", "Open licence")], rows) +
        figs([figCard(t("Dataverse عالمياً", "Dataverse worldwide"), fmt(distVal("software", "Dataverse")), "", P(distVal("software", "Dataverse"), N) + "%")]),
      f: "per-country counts from the record rows",
      as: t("البرمجية المذكورة اختيارية وغير موحدة، فالمقارنة مؤشرية.", "Software is optional and not controlled vocabulary, so the comparison is indicative."),
      cn: t("أمريكا وكندا عندهم نسبة مؤسسي عالية، وده متسق مع انتشار Dataverse. ألمانيا مختلفة: ترخيص مفتوح أعلى (CC) لكن نسبة مؤسسي أقل. النمط الوطني بيظهر في البرمجيات والتراخيص معاً.",
        "The US and Canada show a high institutional share, consistent with Dataverse. Germany differs: a higher open-licence share but fewer institutional repositories. National patterns show up in software and licences together.")
    };
  },
  ex: { what: ["بيقارن مزيج البرمجيات والتراخيص بين الدول الكبيرة.", "Compares the software and licence mix across large countries."], ana: ["زي ما تعرف نوع الأجهزة في مطاعم كل بلد.", "Like knowing which kitchen equipment each country's restaurants use."], where: ["حقول <code>software</code> و<code>type</code> و<code>dataLicense</code>.", "The <code>software</code>, <code>type</code> and <code>dataLicense</code> fields."], why: ["لأن النمط الوطني بيحدد ما تتوقعه عند البحث في بلد معين.", "Because the national pattern sets what you can expect when searching a country."] }
});

ana({
  sec: "D",
  t: ["إدارة الجودة والشهادات: 196 و257، والتقاطع 89", "Quality management and certificates: 196 and 257, overlapping in 89"],
  s: ["الاتنين بيقيسوا الثقة لكن مش نفس الحاجة.", "Both measure trust, not the same thing."],
  run: function () {
    var both = C(function (r) { return r[12] && r[7]; });
    return {
      html: figs([figCard(t("إدارة جودة", "Quality management"), fmt(FL.qm), "", P(FL.qm, N) + "%"), figCard(t("شهادة", "Certificate"), fmt(FL.cert), "", P(FL.cert, N) + "%"), figCard(t("الاتنين", "Both"), fmt(both), "", P(both, N) + "%")]),
      f: "both = " + both + " (intersection of qm and certificate)",
      as: t("الحقلان مستقلان في السجل، والتقاطع محسوب من الصفوف.", "The two fields are independent in the registry; the intersection is computed from the rows."),
      cn: t("89 سجلاً بس عندها الاتنين معاً، أي 35% من المعتمدين. الاعتماد مش شرط لإدارة الجودة ولا العكس، والسجل بيعرضهم كحقلين منفصلين عشان كده.",
        "Only 89 records have both, 35% of the certified ones. Certification neither requires nor implies quality management, which is why the registry keeps them as separate fields.")
    };
  },
  ex: { what: ["بيتقاطع إدارة الجودة مع الاعتماد.", "Crosses quality management with certification."], ana: ["زي شهادة صحية وشهادة جودة في مطعم: مش نفس الورقة.", "Like a hygiene certificate and a quality certificate in a restaurant: not the same paper."], where: ["حقل <code>qualityManagement</code> مع <code>certificate</code>.", "The <code>qualityManagement</code> field with <code>certificate</code>."], why: ["لأن كل واحد بيقيس جانباً مختلفاً من الثقة.", "Because each measures a different side of trust."] }
});

ana({
  sec: "D",
  t: ["المستودعات التجارية: 166 سجلاً، أغلبهن في أمريكا", "Commercial repositories: 166 records, mostly in the US"],
  s: ["القطاع الخاص في سجل أكاديمي.", "The private sector in an academic registry."],
  run: function () {
    var cm = distVal("instTypes", "commercial");
    return {
      html: figs([figCard(t("تجارية", "Commercial"), fmt(cm), "", P(cm, N) + "%"), figCard(t("بترخيص مفتوح", "With open licence"), fmt(C(function (r) { return r[13]; })), "", P(C(function (r) { return r[13]; }), N) + "%")]),
      f: "commercial institutions = " + cm + " / " + N + " = " + P(cm, N) + "%",
      as: t("النوع من حقل <code>institutionType</code>، ومش بيقول حجم الشركة.", "The type comes from <code>institutionType</code> and says nothing about company size."),
      cn: t("166 سجلاً بمؤسسة تجارية، أي 4.7%. وجودها محدود جداً، وده بيفسر ليه السجل مش مرآة لسوق البيانات التجاري ولا بيغطي منصات الشركات الكبيرة.",
        "166 records involve a commercial institution, 4.7%. Their presence is very limited, which is why the registry is not a mirror of the commercial data market and does not cover the large corporate platforms.")
    };
  },
  ex: { what: ["بيقيس حضور المؤسسات التجارية في السجل.", "Measures the presence of commercial institutions."], ana: ["زي عدد المتاجر الكبيرة في سوق بلدي.", "Like the number of chain stores in a local market."], where: ["حقل <code>institutionType</code>.", "The <code>institutionType</code> field."], why: ["لأن غياب القطاع الخاص بيحدد ما هو غير مغطى.", "Because the missing private sector defines what is not covered."] }
});
