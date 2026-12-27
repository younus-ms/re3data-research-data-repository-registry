/* Analyses 21–30: openness and access, and the first infrastructure analysis. */

function distVal(key, name) {
  var src = DIST[key] || (EXTRA && EXTRA[key]) || [];
  var a = src.filter(function (x) { return x[0] === name; })[0];
  return a ? a[1] : 0;
}

ana({
  sec: "C",
  t: ["أنواع الوصول: 87% مفتوح، و47% مقيّد في نفس الوقت", "Access types: 87% open, 47% restricted at the same time"],
  s: ["السجل بيسمح بأكتر من نوع وصول للمستودع الواحد، فالمجموع أكبر من 100%.", "A record may list several access types, so the shares exceed 100%."],
  run: function () {
    var acc = DIST.access;
    var items = acc.map(function (x) { return { label: x[0], v: x[1], color: x[0] === "open" ? "#0d6b62" : x[0] === "restricted" ? "#1f4e79" : "#8695a0" }; });
    return {
      html: svgBarsH(items, { aria: t("أنواع الوصول", "Access types") }) +
        table([t("النوع", "Type"), t("سجلات", "Records"), t("النسبة", "Share")],
          acc.map(function (x) { return [esc(x[0]), num(x[1]), num(pctOf(x[1], N), 1)]; })),
      f: "open = " + distVal("access", "open") + " / " + N + " = " + pctOf(distVal("access", "open"), N) + "%\nrestricted = " + distVal("access", "restricted") + " / " + N + " = " + pctOf(distVal("access", "restricted"), N) + "%",
      as: t("النِسب محسوبة على إجمالي السجلات، والأنواع متعددة الاختيار.", "Shares are on all records, and types are multi-select."),
      cn: t("نوع واحد بس من الوصول نادر: " + distVal("access", "open") + " سجلاً يذكر وصولاً مفتوحاً، و" + distVal("access", "restricted") + " يذكر وصولاً مقيّداً، وكثير منها يذكر الاتنين مع بعض. «مفتوح» هنا مش صفة مطلقة.",
        "A single access type is rare: " + distVal("access", "open") + " records list open access and " + distVal("access", "restricted") + " list restricted, many listing both. “Open” here is not an absolute property.")
    };
  },
  ex: {
    what: ["بيوزّع السجلات على أنواع الوصول اللي بيذكرها السجل.", "Distributes records across the access types the registry records."],
    ana: ["زي باب محل بيفتح للكل، وفيه دور تاني بالعضوية.", "Like a shop open to all with a members-only upper floor."],
    where: ["حقل <code>dataAccess</code>، وممكن يحمل أكتر من قيمة.", "The <code>dataAccess</code> field, which can hold several values."],
    why: ["لأن «الوصول المفتوح» في السجل ممكن يعني بعض البيانات مش كلها.", "Because “open access” in the registry can mean some of the data, not all of it."]
  }
});

ana({
  sec: "C",
  t: ["المفتوح الخالص: 1,868 سجلاً بلا أي قيد", "Strictly open: 1,868 records with no restriction at all"],
  s: ["الفارق بين «مفتوح» و«مفتوح فقط» هو 1,213 سجلاً.", "The difference between “open” and “open only” is 1,213 records."],
  run: function () {
    var op = cnt(function (r) { return r[5]; });
    var pure = cnt(function (r) { return r[5] && !r[9]; });
    return {
      html: figs([
        figCard(t("يذكر وصولاً مفتوحاً", "Lists open access"), fmt(op), "", pctOf(op, N) + "%"),
        figCard(t("مفتوح بلا قيد", "Open with no restriction"), fmt(pure), "", pctOf(pure, N) + "%"),
        figCard(t("مفتوح ومقيّد معاً", "Open and restricted"), fmt(op - pure), "", pctOf(op - pure, N) + "%")
      ]),
      f: "pure = open AND NOT restricted = " + op + " − " + (op - pure) + " = " + pure + " (" + pctOf(pure, N) + "%)",
      as: t("«مقيّد» = الحقل فيه restricted؛ السجلات اللي فيها closed بس مش داخلة في الطرح ده.", "“Restricted” means the field contains restricted; records listing only closed are not in this subtraction."),
      cn: t("لو الرقم المسوَّق هو «87% وصول مفتوح»، فالرقم الأدق للوصول بلا قيد هو " + pctOf(pure, N) + "%. الفرق 34% من السجل.",
        "If the marketed figure is “87% open access”, the accurate figure for unrestricted access is " + pctOf(pure, N) + "%. The difference is 34% of the registry.")
    };
  },
  ex: {
    what: ["بيفصل بين المستودعات المفتوحة تماماً والمفتوحة جزئياً.", "Separates fully open repositories from partly open ones."],
    ana: ["زي ما تفرّق بين متحف مجاني ومتحف فيه قاعات بتذكرة.", "Like telling a free museum from one with ticketed halls."],
    where: ["حقل <code>dataAccess</code> ونوع <code>restricted</code> جواه.", "The <code>dataAccess</code> field and its <code>restricted</code> value."],
    why: ["لأن الرقم الأعلى أسهل في التسويق، والرقم الأدق هو اللي ينفع قرار.", "Because the higher number is easier to market and the tighter one is what a decision needs."]
  }
});

ana({
  sec: "C",
  t: ["الإيداع: 2.7% فقط بيقبلوا إيداعاً مفتوحاً", "Deposit: only 2.7% accept open deposit"],
  s: ["الوصول المفتوح للقراءة شيء، والسماح لك ترفع بياناتك شيء تاني خالص.", "Open reading is one thing; letting you deposit your data is something else."],
  run: function () {
    var up = DIST.upload;
    return {
      html: svgBarsH(up.map(function (x) { return { label: x[0], v: x[1], color: x[0] === "open" ? "#0d6b62" : "#1f4e79" }; }), { aria: t("سياسة الإيداع", "Deposit policy") }) +
        figs([
          figCard(t("إيداع مفتوح", "Open deposit"), fmt(distVal("upload", "open")), "", pctOf(distVal("upload", "open"), N) + "%"),
          figCard(t("إيداع مقيّد", "Restricted deposit"), fmt(distVal("upload", "restricted")), "", pctOf(distVal("upload", "restricted"), N) + "%"),
          figCard(t("إيداع مغلق", "Closed deposit"), fmt(distVal("upload", "closed")), "", pctOf(distVal("upload", "closed"), N) + "%")
        ]),
      f: "open deposit = " + distVal("upload", "open") + " / " + N + " = " + pctOf(distVal("upload", "open"), N) + "%",
      as: t("الحقل <code>dataUpload</code> بيوصف سياسة الإيداع كما تعلنها المؤسسة.", "The <code>dataUpload</code> field describes the deposit policy as the institution declares it."),
      cn: t("96 سجلاً فقط بتقبل إيداعاً مفتوحاً، و" + fmt(distVal("upload", "closed")) + " إيداعها مغلق. لو بتدوّر على مكان ترفع فيه بياناتك، السجل ده بيضيّق الاختيار بسرعة.",
        "Only 96 records accept open deposit and " + fmt(distVal("upload", "closed")) + " are closed to deposit. If you are looking for somewhere to deposit data, this narrows the field fast.")
    };
  },
  ex: {
    what: ["بيوزّع السجلات حسب سياسة استقبال البيانات الجديدة.", "Distributes records by their policy on accepting new data."],
    ana: ["زي مكتبة بتسمح لك تودّع كتب، ومكتبة بتسمح لك تقرا بس.", "Like a library that lets you donate books and one that only lets you read."],
    where: ["حقل <code>dataUpload</code>.", "The <code>dataUpload</code> field."],
    why: ["لأن ده السؤال الحقيقي لأي باحث: فين أودّع بياناتي؟", "Because it is the real question for any researcher: where do I deposit my data?"]
  }
});

ana({
  sec: "C",
  t: ["التراخيص: 48% CC، و42% «حقوق محفوظة»", "Licences: 48% CC, 42% “copyright”"],
  s: ["الترخيص هو اللي بيحدد لو البيانات تتعاد استخدامها، مش الوصول.", "The licence decides reuse, not access."],
  run: function () {
    var lic = DIST.licences.slice(0, 8);
    return {
      html: svgBarsH(lic.map(function (x) { return { label: x[0], v: x[1], color: x[0] === "CC" || x[0] === "CC0" || x[0] === "Public Domain" ? "#0d6b62" : "#8695a0" }; }), { aria: t("التراخيص", "Licences") }) +
        table([t("الترخيص", "Licence"), t("سجلات", "Records"), t("النسبة", "Share")],
          DIST.licences.map(function (x) { return [esc(x[0]), num(x[1]), num(pctOf(x[1], N), 1)]; })) +
        figs([figCard(t("بلا ترخيص مذكور", "No licence named"), fmt(FL.noLicence), "", pctOf(FL.noLicence, N) + "%")]),
      f: "CC = " + distVal("licences", "CC") + " / " + N + " = " + pctOf(distVal("licences", "CC"), N) + "%\nCopyrights = " + distVal("licences", "Copyrights") + " / " + N + " = " + pctOf(distVal("licences", "Copyrights"), N) + "%",
      as: t("أسماء التراخيص كما يكتبها السجل، مش كأكواد قانونية؛ «CC» بتشمل كل أنواع المشاع الإبداعي بدون تفصيل.", "Licence names as the registry writes them, not as legal codes; “CC” covers all Creative Commons variants without detail."),
      cn: t("أكبر فئتين هما CC (48%) وحقوق محفوظة (42%). يعني نص السجل تقريباً بيسمح بإعادة الاستخدام بشرط، والنص التاني بيحتفظ بالحقوق. 18 سجلاً بس بلا ترخيص.",
        "The two largest groups are CC (48%) and copyright (42%): about half the registry allows conditional reuse and half keeps rights reserved. Only 18 records name no licence.")
    };
  },
  ex: {
    what: ["بيوزّع السجلات على أسماء تراخيص البيانات اللي بيكتبها السجل.", "Distributes records across the data-licence names the registry records."],
    ana: ["زي لافتة على باب مزرعة: «اقطف اللي إنت عايزه» أو «ممنوع الاقتراب».", "Like a sign on a farm gate: “pick what you want” or “keep out”."],
    where: ["حقل <code>dataLicense</code>، وممكن يحمل أكثر من ترخيص.", "The <code>dataLicense</code> field, which can hold more than one licence."],
    why: ["لأن الوصول بدون ترخيص واضح مش إعادة استخدام.", "Because access without a clear licence is not reuse."]
  }
});

ana({
  sec: "C",
  t: ["الوصول المفتوح مع ترخيص مفتوح: 1,887 سجلاً فقط", "Open access with an open licence: only 1,887 records"],
  s: ["61% من السجلات بتسمح بالوصول والاستخدام مع بعض.", "61% of records allow both access and reuse."],
  run: function () {
    var both = cnt(function (r) { return r[5] && r[13]; });
    var opNoLic = cnt(function (r) { return r[5] && !r[13]; });
    return {
      html: figs([
        figCard(t("مفتوح + ترخيص مفتوح", "Open + open licence"), fmt(both), "", pctOf(both, N) + "%"),
        figCard(t("مفتوح بلا ترخيص مفتوح", "Open, no open licence"), fmt(opNoLic), "", pctOf(opNoLic, N) + "%"),
        figCard(t("من المفتوح", "Of the open"), pctOf(both, cnt(function (r) { return r[5]; })) + "%", "", "")
      ]),
      f: "both = " + both + " / " + N + " = " + pctOf(both, N) + "%\nof open records: " + both + " / " + cnt(function (r) { return r[5]; }) + " = " + pctOf(both, cnt(function (r) { return r[5]; })) + "%",
      as: t("«ترخيص مفتوح» = CC أو CC0 أو Public Domain كما يسميها السجل.", "“Open licence” means CC, CC0 or Public Domain as the registry names them."),
      cn: t("من كل سجل مفتوح، " + pctOf(both, cnt(function (r) { return r[5]; })) + "% بس بيرشّح ترخيصاً مفتوحاً. الباقي مفتوح للقراءة ومحمي للحقوق، وده فرق مهم لأي مشروع بيعيد استخدام البيانات.",
        "Of every open record, only " + pctOf(both, cnt(function (r) { return r[5]; })) + "% names an open licence. The rest are open to read and rights-reserved, an important difference for anyone reusing data.")
    };
  },
  ex: {
    what: ["بيتقاطع الوصول المفتوح مع الترخيص المفتوح في نفس السجل.", "Crosses open access with an open licence in the same record."],
    ana: ["زي متحف مجاني الدخول وممنوع تصوير المعروضات.", "Like a free museum where photographing the exhibits is forbidden."],
    where: ["حقل <code>dataAccess</code> مع <code>dataLicense</code>.", "The <code>dataAccess</code> field together with <code>dataLicense</code>."],
    why: ["لأن مشروعاً بيعيد استخدام البيانات محتاج الترخيص، مش الوصول.", "Because a project reusing data needs the licence, not the access."]
  }
});

ana({
  sec: "C",
  t: ["الشهادات: 257 سجلاً، منها 172 بـCoreTrustSeal", "Certificates: 257 records, 172 of them CoreTrustSeal"],
  s: ["الشهادة الأكثر انتشاراً هي CoreTrustSeal، وبعدها RatSWD الألمانية.", "The most common certificate is CoreTrustSeal, followed by Germany's RatSWD."],
  run: function () {
    var cs = DIST.certs;
    return {
      html: svgBarsH(cs.map(function (x) { return { label: x[0], v: x[1], color: "#0d6b62" }; }), { aria: t("الشهادات", "Certificates") }) +
        figs([
          figCard(t("سجلات معتمدة", "Certified records"), fmt(FL.cert), "", pctOf(FL.cert, N) + "%"),
          figCard(t("شهادات منتهية فقط", "Expired only"), fmt(EXTRA.certExpired), "", t("تُستبعد من الحد الأعلى", "excluded from the ceiling")),
          figCard(t("الحد الأعلى الحقيقي", "True ceiling"), fmt(FL.cert - EXTRA.certExpired), "", pctOf(FL.cert - EXTRA.certExpired, N) + "%")
        ]),
      f: "certified = " + FL.cert + " (" + pctOf(FL.cert, N) + "%)\nminus expired-only = " + FL.cert + " − " + EXTRA.certExpired + " = " + (FL.cert - EXTRA.certExpired),
      as: t("السجل ممكن يذكر أكثر من شهادة لنفس المستودع، فالعدد هنا سجلات مش شهادات.", "A record can name several certificates, so the count is of records, not certificates."),
      cn: t("الاعتماد نادر جداً (7.2%)، وأكثره CoreTrustSeal. " + EXTRA.certExpired + " سجلات شهاداتها كلها منتهية، فالعدد الفعلي لا يزيد على " + fmt(FL.cert - EXTRA.certExpired) + ".",
        "Certification is rare (7.2%), mostly CoreTrustSeal. " + EXTRA.certExpired + " records list only expired certificates, so the effective count is at most " + fmt(FL.cert - EXTRA.certExpired) + ".")
    };
  },
  ex: {
    what: ["بيوزّع المستودعات المعتمدة على أنواع الشهادات.", "Distributes certified repositories across certificate types."],
    ana: ["زي شهادات الأيزو في مصنع: نوع واحد مشهور والباقي محلي.", "Like ISO certificates in a factory: one famous kind, the rest local."],
    where: ["حقل <code>certificate</code> واسم الشهادة جواه.", "The <code>certificate</code> field and the certificate name inside it."],
    why: ["لأن الشهادة هي أقرب دليل على إن حد مستقل راجع المستودع.", "Because a certificate is the closest evidence that someone independent reviewed the repository."]
  }
});

ana({
  sec: "C",
  t: ["المعتمدون أكثر انفتاحاً: 84% مقابل 87% — لا فرق يُذكر", "Certified repositories are not more open: 84% against 87%"],
  s: ["التوقع إن الاعتماد يرتبط بسياسات أوضح، والبيانات مش بتقول كده.", "One expects certification to track clearer policies; the data does not say so."],
  run: function () {
    var c = R.filter(function (r) { return r[7]; }), u = R.filter(function (r) { return !r[7]; });
    var co = c.filter(function (r) { return r[5]; }).length, uo = u.filter(function (r) { return r[5]; }).length;
    return {
      html: figs([
        figCard(t("معتمد: وصول مفتوح", "Certified: open access"), pctOf(co, c.length) + "%", "", co + " / " + c.length),
        figCard(t("غير معتمد: وصول مفتوح", "Uncertified: open access"), pctOf(uo, u.length) + "%", "", uo + " / " + u.length),
        figCard(t("الفرق", "Difference"), sgn(pctOf(co, c.length) - pctOf(uo, u.length), 1) + " " + t("نقطة", "points"), "", "")
      ]),
      f: "certified open = " + co + " / " + c.length + " = " + pctOf(co, c.length) + "%\nuncertified open = " + uo + " / " + u.length + " = " + pctOf(uo, u.length) + "%",
      as: t("ارتباط وصفي، مش سببية: مش معروف هل الاعتماد بييجي بعد الانفتاح ولا العكس.", "A descriptive association, not causation: the data does not say whether certification follows openness or the reverse."),
      cn: t("الفرق " + sgn(pctOf(co, c.length) - pctOf(uo, u.length), 1) + " نقطة فقط، في اتجاه غير متوقع. الاعتماد في السجل ده مش علامة على انفتاح أكبر.",
        "The difference is only " + sgn(pctOf(co, c.length) - pctOf(uo, u.length), 1) + " points, in the unexpected direction. Certification in this registry is not a marker of greater openness.")
    };
  },
  ex: {
    what: ["بيقارن نسبة الوصول المفتوح بين المستودعات المعتمدة وغير المعتمدة.", "Compares the open-access rate between certified and uncertified repositories."],
    ana: ["زي ما تسأل: هل المطاعم اللي عندها شهادة أنضف فعلاً؟", "Like asking whether certified restaurants are actually cleaner."],
    where: ["حقل <code>certificate</code> مع <code>dataAccess</code>.", "The <code>certificate</code> field together with <code>dataAccess</code>."],
    why: ["لأن الافتراض الشائع مش دايماً صح، والسجل بيدي فرصة لاختباره.", "Because a common assumption is not always right, and the registry lets us test it."]
  }
});

ana({
  sec: "C",
  t: ["DOI والوصول: 1,142 سجلاً يجمعان فيه", "DOI and access: 1,142 records have both"],
  s: ["المعرّف الدائم والوصول المفتوح بيتحركوا مع بعض جزئياً.", "Persistent identifiers and open access move together only partly."],
  run: function () {
    var a = cnt(function (r) { return r[6] && r[5]; });
    var b = cnt(function (r) { return r[6] && !r[5]; });
    var c = cnt(function (r) { return !r[6] && r[5]; });
    var d = cnt(function (r) { return !r[6] && !r[5]; });
    return {
      html: table([t("", ""), t("وصول مفتوح", "Open access"), t("غير مفتوح", "Not open")], [
        [t("عنده DOI", "Has DOI"), num(a), num(b)],
        [t("بلا DOI", "No DOI"), num(c), num(d)]
      ]) + figs([
        figCard(t("DOI + مفتوح", "DOI + open"), fmt(a), "", pctOf(a, N) + "%"),
        figCard(t("DOI بلا انفتاح", "DOI, not open"), fmt(b), "", pctOf(b, N) + "%"),
        figCard(t("مفتوح بلا DOI", "Open, no DOI"), fmt(c), "", pctOf(c, N) + "%")
      ]),
      f: "P(open | DOI) = " + a + " / " + (a + b) + " = " + pctOf(a, a + b) + "%\nP(open | no DOI) = " + c + " / " + (c + d) + " = " + pctOf(c, c + d) + "%",
      as: t("التقاطع وصفي؛ مفيش أي ادعاء بأن أحدهما يسبب التاني.", "The cross-tab is descriptive; nothing here claims one causes the other."),
      cn: t("السجلات اللي عندها DOI نسبتُها في الوصول المفتوح " + pctOf(a, a + b) + "%، واللي بلا DOI " + pctOf(c, c + d) + "%. الفرق " + sgn(pctOf(a, a + b) - pctOf(c, c + d), 1) + " نقطة، أي أن الـDOI مش مؤشر على الانفتاح.",
        "Records with a DOI are open in " + pctOf(a, a + b) + "% of cases and those without in " + pctOf(c, c + d) + "%: a difference of " + sgn(pctOf(a, a + b) - pctOf(c, c + d), 1) + " points, so a DOI is not a proxy for openness.")
    };
  },
  ex: {
    what: ["بيتقاطع وجود المعرّف الدائم مع الوصول المفتوح.", "Crosses persistent identifiers with open access."],
    ana: ["زي ما تسأل: هل اللي عنده رقم قومي عنده حساب بنكي؟ حاجتين مختلفتين.", "Like asking whether having an ID means having a bank account: different things."],
    where: ["حقلا <code>pidSystem</code> و<code>dataAccess</code>.", "The <code>pidSystem</code> and <code>dataAccess</code> fields."],
    why: ["لأن الاتنين بيتحسبوا كمؤشرات جودة، والسجل بيوضح إنهم مش نفس الحاجة.", "Because both get counted as quality signals, and the registry shows they are not the same thing."]
  }
});

ana({
  sec: "C",
  t: ["الرسوم والتسجيل: 349 سجلاً برسوم، و1,052 بالتسجيل", "Fees and registration: 349 records with fees, 1,052 with registration"],
  s: ["قيد «التسجيل» هو الأكثر شيوعاً، والرسوم أقل لكنها موجودة.", "Registration is the most common restriction; fees are fewer but real."],
  run: function () {
    var rs = EXTRA.restrictions;
    return {
      html: svgBarsH(rs.map(function (x) { return { label: x[0], v: x[1], color: x[0] === "feeRequired" ? "#a9551a" : "#0d6b62" }; }), { aria: t("قيود الوصول", "Access restrictions") }) +
        figs([
          figCard(t("رسوم مطلوبة", "Fee required"), fmt(cnt(function (r) { return r[19]; })), "", pctOf(cnt(function (r) { return r[19]; }), N) + "%"),
          figCard(t("تسجيل مطلوب", "Registration"), fmt(distVal("restrictions", "registration")), "", pctOf(distVal("restrictions", "registration"), N) + "%"),
          figCard(t("عضوية مؤسسية", "Institutional membership"), fmt(distVal("restrictions", "institutional membership")), "", "")
        ]),
      f: "feeRequired = " + cnt(function (r) { return r[19]; }) + " / " + N + " = " + pctOf(cnt(function (r) { return r[19]; }), N) + "%",
      as: t("القيود مذكورة جوه أنواع الوصول، وسجل واحد ممكن يجمع أكثر من قيد.", "Restrictions sit inside the access types, and one record can carry several."),
      cn: t("«الوصول المفتوح» في السجل مش معناه دايماً بلا شروط: " + fmt(distVal("restrictions", "registration")) + " سجلاً بيطلب تسجيلاً و" + fmt(cnt(function (r) { return r[19]; })) + " بيطلب رسوماً. ده لازم يتقال لأي حد بيستخدم السجل للبحث عن بيانات.",
        "“Open access” in the registry does not always mean unconditional: " + fmt(distVal("restrictions", "registration")) + " records require registration and " + fmt(cnt(function (r) { return r[19]; })) + " require a fee. Anyone using the registry to find data needs to know that.")
    };
  },
  ex: {
    what: ["بيوزّع القيود المذكورة على الوصول للبيانات.", "Distributes the restrictions recorded on data access."],
    ana: ["زي بوابة مجانية بتطلب تسجيل اسمك، وبوابة تانية بتطلب تذكرة.", "Like a free gate that asks you to register and another that asks for a ticket."],
    where: ["حقل <code>dataAccessRestriction</code> جوه كل نوع وصول.", "The <code>dataAccessRestriction</code> field inside each access type."],
    why: ["لأن المستخدم بيتفاجئ بالرسوم أو التسجيل بعد ما يختار المستودع.", "Because a user discovers fees or registration only after choosing a repository."]
  }
});

ana({
  sec: "D",
  t: ["المعرّفات الدائمة: 36% DOI، و37% «لا يوجد» صريح", "Persistent identifiers: 36% DOI, 37% an explicit “none”"],
  s: ["السجل بيسجّل غياب المعرّف صراحةً، وده أنضف من تركه فراغاً.", "The registry records the absence of an identifier explicitly, which is cleaner than a blank."],
  run: function () {
    var p = DIST.pids;
    var none = distVal("pids", "none");
    return {
      html: svgBarsH(p.map(function (x) { return { label: x[0], v: x[1], color: x[0] === "DOI" ? "#0d6b62" : x[0] === "none" ? "#8c2f39" : "#8695a0" }; }), { aria: t("أنظمة المعرّفات", "Identifier systems") }) +
        figs([
          figCard(t("DOI", "DOI"), fmt(distVal("pids", "DOI")), "", pctOf(distVal("pids", "DOI"), N) + "%"),
          figCard(t("hdl", "hdl"), fmt(distVal("pids", "hdl")), "", pctOf(distVal("pids", "hdl"), N) + "%"),
          figCard(t("«none» صريح", "explicit “none”"), fmt(none), "", pctOf(none, N) + "%")
        ]),
      f: "DOI = " + distVal("pids", "DOI") + " / " + N + " = " + pctOf(distVal("pids", "DOI"), N) + "%\nnone = " + none + " / " + N + " = " + pctOf(none, N) + "%",
      as: t("«none» قيمة مكتوبة في السجل، مش غياب حقل؛ الحقل الغائب محسوب منفصل.", "“none” is a value written in the record, not a missing field; a missing field is counted separately."),
      cn: t("أكثر من ثلث السجل بلا معرّف دائم، و" + pctOf(distVal("pids", "DOI"), N) + "% بس بـDOI. المعرّف الدائم أقل شيوعاً مما يتوقع أي حد بيبني على «بيانات FAIR».",
        "More than a third of the registry has no persistent identifier and only " + pctOf(distVal("pids", "DOI"), N) + "% have a DOI — less common than anyone building on “FAIR data” would expect.")
    };
  },
  ex: {
    what: ["بيوزّع السجلات على أنظمة المعرّفات الدائمة اللي بتذكرها.", "Distributes records across the persistent-identifier systems they name."],
    ana: ["زي ما تسأل: هل للبيانات عنوان ثابت ولا لأ؟", "Like asking whether the data has a permanent address."],
    where: ["حقل <code>pidSystem</code>، وقيمة <code>none</code> صريحة.", "The <code>pidSystem</code> field, including the explicit <code>none</code>."],
    why: ["المعرّف هو اللي بيخلي البيانات قابلة للاقتباس بعد سنين.", "The identifier is what keeps data citable years later."]
  }
});

