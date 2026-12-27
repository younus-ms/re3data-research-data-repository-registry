/* Analyses 31–40: infrastructure, types and subject geography. */

ana({
  sec: "D",
  t: ["البرمجيات: Dataverse أولاً بـ246 سجلاً، و33% «غير معروف»", "Software: Dataverse first with 246 records, 33% “unknown”"],
  s: ["البرمجيات المذكورة بتقول إيه نوع البنية التحتية اللي بيستخدمها السجل.", "The software named tells you what kind of infrastructure the registry runs on."],
  run: function () {
    var sw = DIST.software;
    var unk = distVal("software", "unknown");
    return {
      html: svgBarsH(sw.map(function (x) { return { label: x[0], v: x[1], color: x[0] === "unknown" ? "#8c2f39" : x[0] === "other" ? "#8695a0" : "#0d6b62" }; }), { aria: t("البرمجيات", "Software") }) +
        figs([
          figCard(t("Dataverse", "Dataverse"), fmt(distVal("software", "Dataverse")), "", pctOf(distVal("software", "Dataverse"), N) + "%"),
          figCard(t("DSpace", "DSpace"), fmt(distVal("software", "DSpace")), "", pctOf(distVal("software", "DSpace"), N) + "%"),
          figCard(t("CKAN", "CKAN"), fmt(distVal("software", "CKAN")), "", pctOf(distVal("software", "CKAN"), N) + "%"),
          figCard(t("«غير معروف»", "“unknown”"), fmt(unk), "", pctOf(unk, N) + "%")
        ]),
      f: "Dataverse = " + distVal("software", "Dataverse") + " / " + N + " = " + pctOf(distVal("software", "Dataverse"), N) + "%\nunknown = " + unk + " / " + N + " = " + pctOf(unk, N) + "%",
      as: t("البرمجية المذكورة هي اللي المؤسسة كتبتها، ومش بالضرورة اللي شغالة فعلاً.", "The software named is what the institution wrote, not necessarily what runs today."),
      cn: t("أكبر فئة هي «غير معروف» (" + pctOf(unk, N) + "%)، وبعدها «other». بين المعروفين، Dataverse وDSpace وCKAN هم الثلاثة الكبار، وده نفس ترتيب مستودعات البحث عالمياً.",
        "The largest group is “unknown” (" + pctOf(unk, N) + "%), then “other”. Among the known ones, Dataverse, DSpace and CKAN are the big three, matching the global pattern for research repositories.")
    };
  },
  ex: {
    what: ["بيوزّع السجلات على برمجيات المستودعات المذكورة.", "Distributes records across the repository software they name."],
    ana: ["زي ما تعرف ماركة الأجهزة في مطعم: بتقول لك إيه نوع العمل.", "Like knowing a restaurant's kitchen equipment: it says something about the operation."],
    where: ["حقل <code>software</code> في كل سجل.", "The <code>software</code> field of every record."],
    why: ["البرمجية بتحدد القدرات: واجهات، معرّفات، نسخ، ومن يستطيع الإيداع.", "The software sets the capabilities: APIs, identifiers, versioning and who can deposit."]
  }
});

ana({
  sec: "D",
  t: ["الواجهات البرمجية: 47% فقط عندها واجهة", "APIs: only 47% have one"],
  s: ["REST وOAI-PMH هما الأكثر، وSPARQL نادر جداً.", "REST and OAI-PMH dominate; SPARQL is rare."],
  run: function () {
    var ap = DIST.apis;
    var any = cnt(function (r) { return r[11]; });
    return {
      html: svgBarsH(ap.map(function (x) { return { label: x[0], v: x[1], color: "#0d6b62" }; }), { aria: t("أنواع الواجهات", "API types") }) +
        figs([
          figCard(t("عندها واجهة", "Has an API"), pctOf(any, N) + "%", "", fmt(any) + " / " + fmt(N)),
          figCard(t("REST", "REST"), fmt(distVal("apis", "REST")), "", pctOf(distVal("apis", "REST"), N) + "%"),
          figCard(t("OAI-PMH", "OAI-PMH"), fmt(distVal("apis", "OAI-PMH")), "", pctOf(distVal("apis", "OAI-PMH"), N) + "%"),
          figCard(t("SPARQL", "SPARQL"), fmt(distVal("apis", "SPARQL")), "", pctOf(distVal("apis", "SPARQL"), N) + "%")
        ]),
      f: "with API = " + any + " / " + N + " = " + pctOf(any, N) + "%\nREST = " + distVal("apis", "REST") + " (" + pctOf(distVal("apis", "REST"), N) + "%)",
      as: t("وجود واجهة مذكورة مش دليل إنها شغالة؛ التطبيق مش بيعمل أي طلب شبكة.", "A listed API is not proof it works; the app makes no network calls."),
      cn: t("أقل من نصف السجل عنده واجهة برمجية، وSPARQL (" + fmt(distVal("apis", "SPARQL")) + ") نادر. لأي مشروع بيجمع بيانات آلياً، ده معناه إن نص المستودعات مش متاحة إلا يدوياً.",
        "Fewer than half of the records have an API and SPARQL (" + fmt(distVal("apis", "SPARQL")) + ") is rare. For any project collecting data automatically, half these repositories are reachable only by hand.")
    };
  },
  ex: {
    what: ["بيوزّع السجلات على أنواع الواجهات البرمجية المذكورة.", "Distributes records across the API types they name."],
    ana: ["زي باب خدمة للعملاء وآخر للعموم: الواجهة بتحدد مين يقدر يدخل.", "Like a staff door and a public door: the interface decides who gets in."],
    where: ["حقل <code>api</code> ونوعه.", "The <code>api</code> field and its type."],
    why: ["الواجهة بتحدد لو البيانات تتجمع آلياً ولا لأ، وده شرط لأي تحليل واسع.", "An API decides whether data can be collected automatically, which any broad analysis needs."]
  }
});

ana({
  sec: "D",
  t: ["معايير الميتاداتا: Dublin Core أولاً بـ758 سجلاً", "Metadata standards: Dublin Core first with 758 records"],
  s: ["المعيار الأكثر شيوعاً هو الأقدم، وده بيوضح بطء التحديث.", "The most common standard is the oldest, which shows how slowly practice changes."],
  run: function () {
    var md = DIST.mdstd;
    return {
      html: svgBarsH(md.map(function (x) { return { label: x[0].length > 42 ? x[0].slice(0, 40) + "…" : x[0], v: x[1], color: "#0d6b62" }; }), { aria: t("معايير الميتاداتا", "Metadata standards") }) +
        figs([
          figCard(t("Dublin Core", "Dublin Core"), fmt(distVal("mdstd", "Dublin Core")), "", pctOf(distVal("mdstd", "Dublin Core"), N) + "%"),
          figCard(t("DataCite", "DataCite"), fmt(distVal("mdstd", "DataCite Metadata Schema")), "", pctOf(distVal("mdstd", "DataCite Metadata Schema"), N) + "%"),
          figCard(t("DDI", "DDI"), fmt(distVal("mdstd", "DDI (Data Documentation Initiative)")), "", "")
        ]),
      f: "Dublin Core = " + distVal("mdstd", "Dublin Core") + " / " + N + " = " + pctOf(distVal("mdstd", "Dublin Core"), N) + "%",
      as: t("السجل بيذكر المعايير اللي المؤسسة أعلنتها، مش اللي مطبقة فعلياً على كل سجل بيانات.", "The registry names the standards the institution declared, not those actually applied to every dataset."),
      cn: t("Dublin Core (" + pctOf(distVal("mdstd", "Dublin Core"), N) + "%) أسبق من DataCite (" + pctOf(distVal("mdstd", "DataCite Metadata Schema"), N) + "%) وDDI. الترتيب ده بيقول إن الممارسة بتتحرك ببطء، وده مهم لأي مشروع بيعتمد على قابلية التشغيل البيني.",
        "Dublin Core (" + pctOf(distVal("mdstd", "Dublin Core"), N) + "%) leads DataCite (" + pctOf(distVal("mdstd", "DataCite Metadata Schema"), N) + "%) and DDI. The order shows practice moving slowly, which matters for any interoperability project.")
    };
  },
  ex: {
    what: ["بيوزّع السجلات على معايير الميتاداتا المعلنة.", "Distributes records across declared metadata standards."],
    ana: ["زي لغات التواصل بين المكتبات: كل واحدة بتتكلم لغة، والترجمة بتكلف.", "Like languages between libraries: each speaks one, and translation costs."],
    where: ["حقل <code>metadataStandard</code>.", "The <code>metadataStandard</code> field."],
    why: ["المعيار المشترك هو شرط إن البيانات تتلاقى في بحث واحد.", "A shared standard is what lets data be found in one search."]
  }
});

ana({
  sec: "D",
  t: ["إدارة الجودة: 196 سجلاً فقط تقول «نعم»", "Quality management: only 196 records say “yes”"],
  s: ["5.5% من السجل بيعلن وجود إدارة جودة.", "5.5% of the registry declares quality management."],
  run: function () {
    var qm = FL.qm;
    return {
      html: figs([
        figCard(t("إدارة جودة معلنة", "Quality management"), fmt(qm), "", pctOf(qm, N) + "%"),
        figCard(t("معتمد بشهادة", "Certified"), fmt(FL.cert), "", pctOf(FL.cert, N) + "%"),
        figCard(t("الاتنين معاً", "Both"), fmt(cnt(function (r) { return r[12] && r[7]; })), "", "")
      ]),
      f: "qm = " + qm + " / " + N + " = " + pctOf(qm, N) + "%\nqm and certified = " + cnt(function (r) { return r[12] && r[7]; }),
      as: t("الحقل بيقول إن فيه إدارة جودة، ومش بيوصف مستوى الجودة.", "The field says quality management exists; it does not describe the level of quality."),
      cn: t("إدارة الجودة أندر من الاعتماد نفسه، والاتنين مع بعض في " + fmt(cnt(function (r) { return r[12] && r[7]; })) + " سجلاً فقط. أي كلام عن «مستودعات موثوقة» لازم يبدأ من الأرقام دي.",
        "Quality management is rarer than certification itself, and both appear together in only " + fmt(cnt(function (r) { return r[12] && r[7]; })) + " records. Any claim about “trusted repositories” starts from these numbers.")
    };
  },
  ex: {
    what: ["بيعد السجلات اللي بتعلن وجود إدارة جودة.", "Counts records that declare quality management."],
    ana: ["زي ما تسأل مطعم: عندك نظام مراجعة؟ مش: أكلك حلو؟", "Like asking a restaurant whether it has a review process, not whether the food is good."],
    where: ["حقل <code>qualityManagement</code>.", "The <code>qualityManagement</code> field."],
    why: ["لأنه بيقيس وجود عملية، وده اللي بيتكرر ويتوثق، مش نتيجة واحدة.", "Because it measures the existence of a process, which repeats and can be checked."]
  }
});

ana({
  sec: "D",
  t: ["نوع المؤسسة: 98% غير ربحية، و4.7% تجارية", "Institution type: 98% non-profit, 4.7% commercial"],
  s: ["السجل شبه خالٍ من المستودعات التجارية.", "The registry is almost free of commercial repositories."],
  run: function () {
    var np = distVal("instTypes", "non-profit"), cm = distVal("instTypes", "commercial");
    return {
      html: figs([
        figCard(t("غير ربحية", "Non-profit"), fmt(np), "", pctOf(np, N) + "%"),
        figCard(t("تجارية", "Commercial"), fmt(cm), "", pctOf(cm, N) + "%")
      ]) + cap(t("السجل ممكن يذكر أكثر من نوع مؤسسة لنفس المستودع، فالمجموع أكبر من " + fmt(N) + ".", "A record can name more than one institution type, so the total exceeds " + fmt(N) + ".")),
      f: "commercial = " + cm + " / " + N + " = " + pctOf(cm, N) + "%",
      as: t("النوع مأخوذ من المؤسسات المذكورة في السجل.", "Types come from the institutions named in the record."),
      cn: t("المستودعات التجارية " + fmt(cm) + " سجلاً فقط. ده بيفسّر ليه سياسات مثل الرسوم والتسجيل نادرة، وليه السجل مش مرآة لسوق البيانات الخاص.",
        "Commercial repositories are only " + fmt(cm) + " records. That explains why fee and registration policies are rare, and why the registry is not a mirror of the private data market.")
    };
  },
  ex: {
    what: ["بيوزّع السجلات على أنواع المؤسسات المسؤولة.", "Distributes records across the types of responsible institution."],
    ana: ["زي ما تعرف مين بيملك المكتبة: جامعة ولا شركة.", "Like knowing who owns the library: a university or a company."],
    where: ["حقل <code>institutionType</code>.", "The <code>institutionType</code> field."],
    why: ["نوع المالك بيحدد الاستمرارية والسياسات والسعر.", "The owner's type decides continuity, policies and price."]
  }
});

ana({
  sec: "D",
  t: ["اللغات: 96% إنجليزي، و12 سجلاً فقط بالعربية", "Languages: 96% English, only 12 records in Arabic"],
  s: ["اللغة العربية مذكورة في 12 سجلاً، أغلبها من المنطقة.", "Arabic appears in 12 records, mostly from the region."],
  run: function () {
    var lg = DIST.langs;
    return {
      html: svgBarsH(lg.map(function (x) { return { label: x[0], v: x[1], color: x[0] === "ara" ? "#a9551a" : "#0d6b62" }; }), { aria: t("لغات المستودعات", "Repository languages") }) +
        figs([
          figCard(t("إنجليزي", "English"), pctOf(distVal("langs", "eng"), N) + "%", "", fmt(distVal("langs", "eng"))),
          figCard(t("عربي", "Arabic"), fmt(distVal("langs", "ara")), "", pctOf(distVal("langs", "ara"), N) + "%"),
          figCard(t("ألماني", "German"), fmt(distVal("langs", "deu")), "", pctOf(distVal("langs", "deu"), N) + "%")
        ]),
      f: "ara = " + distVal("langs", "ara") + " / " + N + " = " + pctOf(distVal("langs", "ara"), N) + "%",
      as: t("اللغة المذكورة هي لغة واجهة المستودع ومحتواه، مش لغة البيانات نفسها.", "The language listed is the repository's interface and content, not the language of the data itself."),
      cn: t("العربية في 12 سجلاً فقط من 3,553، وده أقل من الألمانية (" + fmt(distVal("langs", "deu")) + ") بعشرات المرات. لأي باحث عربي، السجل ده مش بوابته.",
        "Arabic appears in only 12 of 3,553 records, dozens of times below German (" + fmt(distVal("langs", "deu")) + "). For an Arabic-speaking researcher, this registry is not the front door.")
    };
  },
  ex: {
    what: ["بيوزّع السجلات على لغات الواجهة المذكورة.", "Distributes records across the interface languages they list."],
    ana: ["زي لافتات في مطار دولي: كلها بالإنجليزي وبعضها بلغات تانية.", "Like signs in an international airport: mostly English, some in other languages."],
    where: ["حقل <code>repositoryLanguage</code>.", "The <code>repositoryLanguage</code> field."],
    why: ["اللغة بتحدد مين يقدر يستخدم المستودع فعلاً، مش مين مسموح له نظرياً.", "Language decides who can actually use the repository, not who is allowed in theory."]
  }
});

ana({
  sec: "D",
  t: ["أنواع المحتوى: 56% بيانات مجموعة، و2.9% كود برمجي", "Content types: 56% datasets, 2.9% software"],
  s: ["نوع المحتوى بيقول إيه اللي ممكن تلاقيه جوه المستودع.", "Content type says what you can find inside the repository."],
  run: function () {
    var ct = DIST.content.slice(0, 10);
    return {
      html: svgBarsH(ct.map(function (x) { return { label: x[0], v: x[1], color: x[0] === "software" ? "#a9551a" : "#0d6b62" }; }), { aria: t("أنواع المحتوى", "Content types") }) +
        figs([
          figCard(t("بيانات مجموعة", "datasets"), fmt(distVal("content", "dataset")), "", pctOf(distVal("content", "dataset"), N) + "%"),
          figCard(t("صور", "images"), fmt(distVal("content", "image")), "", pctOf(distVal("content", "image"), N) + "%"),
          figCard(t("نصوص", "text"), fmt(distVal("content", "text")), "", pctOf(distVal("content", "text"), N) + "%"),
          figCard(t("كود برمجي", "software"), fmt(distVal("content", "software")), "", pctOf(distVal("content", "software"), N) + "%")
        ]),
      f: "dataset = " + distVal("content", "dataset") + " / " + N + " = " + pctOf(distVal("content", "dataset"), N) + "%",
      as: t("المحتوى متعدد الاختيار، والمستودع ممكن يقبل أنواعاً كثيرة.", "Content is multi-select and a repository can accept many types."),
      cn: t("السجل غالبه بيانات مجموعات وصور، والكود البرمجي " + fmt(distVal("content", "software")) + " سجلاً فقط. لو بتدوّر على مكان تستضيف فيه كوداً بحثياً، الاختيار ضيق.",
        "The registry is mostly datasets and images, with software in only " + fmt(distVal("content", "software")) + " records. If you need somewhere to host research code, the choice is narrow.")
    };
  },
  ex: {
    what: ["بيوزّع السجلات على أنواع المحتوى اللي بتقبله.", "Distributes records across the content types they accept."],
    ana: ["زي ما تعرف نوع الرفوف في مخزن: أوراق ولا أجهزة.", "Like knowing a warehouse's shelves: paper or equipment."],
    where: ["حقل <code>contentType</code>.", "The <code>contentType</code> field."],
    why: ["لأن نوع بياناتك لازم يلاقي مستودعاً بيقبله.", "Because your data type has to meet a repository that accepts it."]
  }
});

ana({
  sec: "D",
  t: ["نوع المزوّد: 92% مزوّد بيانات و34% مزوّد خدمة", "Provider type: 92% data providers and 34% service providers"],
  s: ["معظم السجلات بتقول إنها بتستضيف بيانات، وثلثها بيقدّم خدمة إضافية.", "Most records say they host data; a third also provide a service."],
  run: function () {
    var dp = distVal("providers", "dataProvider"), sp = distVal("providers", "serviceProvider");
    return {
      html: figs([
        figCard(t("مزوّد بيانات", "Data provider"), fmt(dp), "", pctOf(dp, N) + "%"),
        figCard(t("مزوّد خدمة", "Service provider"), fmt(sp), "", pctOf(sp, N) + "%"),
        figCard(t("بلا نوع مزوّد", "No provider type"), fmt(N - Math.max(dp, sp)), "", pctOf(N - Math.max(dp, sp), N) + "%")
      ]),
      f: "dataProvider = " + dp + " / " + N + " = " + pctOf(dp, N) + "%\nserviceProvider = " + sp + " / " + N + " = " + pctOf(sp, N) + "%",
      as: t("النوع متعدد الاختيار، فمجموع النِسب أكبر من 100%.", "The type is multi-select, so the shares exceed 100%."),
      cn: t("السجل في أغلبه مستودعات بتستضيف بيانات (" + pctOf(dp, N) + "%)، والخدمات (" + pctOf(sp, N) + "%) أقل. الفرق مهم لمن بيدوّر على مكان يودّع فيه، مش على منصة تحليل.",
        "The registry is mostly data-hosting repositories (" + pctOf(dp, N) + "%), with services (" + pctOf(sp, N) + "%) fewer. The difference matters if you need a place to deposit, not an analysis platform.")
    };
  },
  ex: {
    what: ["بيوزّع السجلات حسب دور المزوّد: استضافة بيانات أم خدمة.", "Distributes records by the provider's role: hosting data or providing a service."],
    ana: ["زي مخزن ومكتب شحن: الاتنين بيخدموا، لكن واحد بيحفظ والتاني بينقل.", "Like a warehouse and a shipping office: both serve, one stores and one moves."],
    where: ["حقل <code>providerType</code>.", "The <code>providerType</code> field."],
    why: ["الدور بيحدد لو المكان مناسب لإيداع بياناتك ولا لاستخدام خدمة.", "The role decides whether the place suits depositing data or using a service."]
  }
});

ana({
  sec: "E",
  t: ["تخصصي مقابل مؤسسي: المؤسسي أدق في المعرّفات", "Disciplinary vs institutional: institutional leads on identifiers"],
  s: ["نوع المستودع بيرتبط بجودة البنية التحتية، مش بحجمه.", "The repository type tracks infrastructure quality, not size."],
  run: function () {
    var d = EXTRA.typeStats.disciplinary, i = EXTRA.typeStats.institutional;
    return {
      html: table([t("المقياس", "Measure"), t("تخصصي", "Disciplinary"), t("مؤسسي", "Institutional")], [
        [t("سجلات", "Records"), num(d.n), num(i.n)],
        [t("وصول مفتوح", "Open access"), num(pctOf(d.open, d.n), 1) + "%", num(pctOf(i.open, i.n), 1) + "%"],
        [t("DOI", "DOI"), num(pctOf(d.doi, d.n), 1) + "%", num(pctOf(i.doi, i.n), 1) + "%"],
        [t("شهادة", "Certificate"), num(pctOf(d.cert, d.n), 1) + "%", num(pctOf(i.cert, i.n), 1) + "%"],
        [t("واجهة برمجية", "API"), num(pctOf(d.api, d.n), 1) + "%", num(pctOf(i.api, i.n), 1) + "%"]
      ]),
      f: "DOI(disciplinary) = " + d.doi + " / " + d.n + " = " + pctOf(d.doi, d.n) + "%\nDOI(institutional) = " + i.doi + " / " + i.n + " = " + pctOf(i.doi, i.n) + "%",
      as: t("النوعان مش متطابقين: سجل ممكن يكون تخصصياً ومؤسسياً في نفس الوقت.", "The two types are not exclusive: a record can be both disciplinary and institutional."),
      cn: t("المستودعات المؤسسية أعلى في DOI (" + pctOf(i.doi, i.n) + "% مقابل " + pctOf(d.doi, d.n) + "%) والواجهات (" + pctOf(i.api, i.n) + "% مقابل " + pctOf(d.api, d.n) + "%). الاتنين متقاربين في الوصول المفتوح. يعني الحجم الكبير للتخصصي مش دليل تفوق تقني.",
        "Institutional repositories lead on DOI (" + pctOf(i.doi, i.n) + "% against " + pctOf(d.doi, d.n) + "%) and APIs (" + pctOf(i.api, i.n) + "% against " + pctOf(d.api, d.n) + "%), while open access is close. The disciplinary majority is not evidence of technical superiority.")
    };
  },
  ex: {
    what: ["بيقارن جودة البنية التحتية بين نوعين من المستودعات.", "Compares infrastructure quality between two repository types."],
    ana: ["زي ما تقارن مكتبة قسم ومكتبة جامعة: العدد مش دايماً مع الجودة.", "Like comparing a department library with a university library: count is not quality."],
    where: ["حقل <code>type</code> مع حقول الوصول والمعرّفات والواجهات.", "The <code>type</code> field together with access, identifier and API fields."],
    why: ["لأن الاختيار بين الأنواع قرار عملي، والأرقام بتقول مين بيقدّم بنية أفضل.", "Because choosing a type is a practical decision, and the numbers say who offers better infrastructure."]
  }
});

ana({
  sec: "E",
  t: ["تركيز التخصصات في أكبر 8 دول", "Subject focus in the eight largest countries"],
  s: ["كل بلد بيميل لتخصص معين، والفرق بيقول حاجة عن نظام البحث عنده.", "Each country leans toward a subject, and the differences say something about its research system."],
  run: function () {
    var top = countryList().slice(0, 8);
    var rows = top.map(function (c) {
      var s = cstat(c), cs = EXTRA.countrySubjects[c] || [0, 0, 0, 0];
      return [esc(cname(c)), num(s.n), num(pctOf(cs[0], s.n), 0), num(pctOf(cs[1], s.n), 0), num(pctOf(cs[2], s.n), 0), num(pctOf(cs[3], s.n), 0)];
    });
    return {
      html: table([t("البلد", "Country"), t("سجلات", "Records"), t("حياة %", "Life %"), t("طبيعية %", "Natural %"), t("إنسانية %", "HSS %"), t("هندسة %", "Eng. %")], rows),
      f: "share(subject, country) = records with subject / records in country",
      as: t("السجل ممكن يغطي أكثر من تخصص، فمجموع الصف أكبر من 100%.", "A record can cover several subjects, so a row sums above 100%."),
      cn: t("الفرق بين الدول مش في الحجم بس، في التوزيع: أمريكا وألمانيا وكندا عندهم ميل للعلوم الطبيعية، وبريطانيا وفرنسا للعلوم الإنسانية والاجتماعية. الهندسة أعلى في الصين.",
        "Countries differ in mix, not only size: the United States, Germany and Canada lean natural sciences, the United Kingdom and France lean humanities and social sciences, and engineering is highest in China.")
    };
  },
  ex: {
    what: ["بيوزّع سجلات كل بلد على التخصصات الجذرية.", "Distributes each country's records across root subjects."],
    ana: ["زي ما تبص على رفوف مكتبة في كل بلد: الرف الغالب بيقول اهتمام البلد.", "Like looking at each country's library shelves: the dominant shelf says what the country studies."],
    where: ["حقل <code>subject</code> لكل سجل، مجمّعاً بالبلد.", "The <code>subject</code> field of every record, grouped by country."],
    why: ["لأن التخصص الغالب بيقول إيه نوع البيانات اللي ممكن تلاقيه في البلد ده.", "Because the dominant subject says what kind of data you can find in that country."]
  }
});
