/* Part 4: simulation, sources, analyses index, CSV, router, boot, self-test. */

function netDefault() {
  /* average net change 2023–2025 = additions minus closures, from the registry's own dates */
  var i23 = YEARS.indexOf(2023), i25 = YEARS.indexOf(2025);
  var s = 0;
  for (var i = i23; i <= i25; i++) s += D.entries[i] - seriesArr(R, 16)[i];
  return Math.round((s / (i25 - i23 + 1)) * 10) / 10;
}

function viewSimulate() {
  var rate = state.sim.rate === null ? netDefault() : state.sim.rate;
  var horizon = state.sim.horizon, target = state.sim.target, perYear = state.sim.perYear, n = state.sim.n;
  var yearsAhead = horizon - 2026;
  var projected = N + rate * yearsAhead;
  var egActive = R.filter(function (r) { return r[2] === "EGY" && r[8]; }).length;
  var yearsNeeded = perYear > 0 ? Math.ceil((target - egActive) / perYear) : null;
  var reachYear = yearsNeeded === null ? null : 2026 + yearsNeeded;
  var rateToTarget = yearsAhead > 0 ? (target - egActive) / yearsAhead : null;
  var wDoi = share(R.filter(function (r) { return r[6]; }).length, N);
  var wCert = share(R.filter(function (r) { return r[7]; }).length, N);
  var wOpen = share(R.filter(function (r) { return r[5]; }).length, N);
  var wApi = share(R.filter(function (r) { return r[11]; }).length, N);

  var h = "<h2>" + t("محاكاة", "Simulation") + "</h2>" +
    '<p class="lede">' + t("حساب على أرقام مقاسة. كل ناتج مكتوب جنبه المعادلة والأرقام اللي دخلت فيها، وكل رقم هنا «إسقاط» مش رقم من السجل.",
      "Arithmetic on measured numbers. Every result is printed with its formula and inputs, and every figure here is a projection, not a registry figure.") + "</p>" + ex("screen:simulate");

  /* A: registry size */
  h += '<div class="scn"><h3>' + t("١) حجم السجل سنة " + horizon, "1) Registry size in " + horizon) + "</h3>" +
    '<p class="scn-s">' + t("لو السجل كسب نفس عدد السجلات الصافي كل سنة، هيكون فيه كام سجل في السنة اللي تختارها.",
      "If the registry gains the same net number of records every year, how many records will it hold in the year you choose.") + "</p>" +
    '<div class="controls"><div class="fld"><label for="simRate">' + t("صافي الإضافة في السنة", "Net additions per year") + '</label>' +
    '<input id="simRate" type="number" step="1" min="0" max="2000" value="' + rate + '"></div>' +
    '<div class="fld"><label for="simHz">' + t("السنة", "Year") + '</label><select id="simHz">' +
    [2027, 2028, 2029, 2030, 2031, 2032, 2035].map(function (y) { return '<option' + (y === horizon ? " selected" : "") + ">" + y + "</option>"; }).join("") +
    "</select></div></div>" +
    '<div class="out">' +
    '<div><div class="l">' + t("سجلات اليوم", "Records today") + '</div><div class="v">' + fmt(N) + '</div></div>' +
    '<div><div class="l">' + t("إسقاط " + horizon, "Projection " + horizon) + '</div><div class="v">' + fmt(projected) + "</div></div>" +
    '<div><div class="l">' + t("الزيادة عن اليوم", "Increase on today") + '</div><div class="v">' + sgn(projected - N) + "</div></div>" +
    "</div>" +
    formula("size(" + horizon + ") = " + fmt(N) + " + " + fmt(rate, 1) + " × (" + horizon + " − 2026) = " + fmt(projected)) +
    cap(t("الافتراضي " + fmt(netDefault(), 1) + " هو متوسط صافي 2023–2025 (إضافات ناقص إغلاق). صافي 2026 الفعلي كان " + sgn(D.entries[YEARS.indexOf(2026)] - seriesArr(R, 16)[YEARS.indexOf(2026)]) + " سجلاً فقط.",
      "The default of " + fmt(netDefault(), 1) + " is the 2023–2025 net average (additions minus closures). The actual 2026 net was only " + sgn(D.entries[YEARS.indexOf(2026)] - seriesArr(R, 16)[YEARS.indexOf(2026)]) + " records.")) +
    note(t("ده إسقاط حسابي مش تنبؤ: مفيش أي التزام من السجل بإنه هيكمل بنفس المعدل.",
      "This is arithmetic, not a forecast: the registry makes no commitment to keep the same rate."), "proj") +
    ex("ctl:simRate") + "</div>";

  /* B: Egypt to a target */
  h += '<div class="scn"><h3>' + t("٢) مصر إلى هدف", "2) Egypt to a target") + "</h3>" +
    '<p class="scn-s">' + t("مصر عندها صفر مستودع نشط في السجل. حدد عدد المستودعات الهدف وعدد السجلات الجديدة في السنة، ويطلع لك عدد السنين واللازم سنوياً للوصول بحلول " + horizon + ".",
      "Egypt has zero active repositories in the registry. Set the target count and the new records per year, and you get the years needed and the yearly rate needed to arrive by " + horizon + ".") + "</p>" +
    '<div class="controls">' +
    '<div class="fld"><label for="simTarget">' + t("الهدف (مستودعات نشطة)", "Target (active repositories)") + '</label><input id="simTarget" type="number" step="1" min="1" max="200" value="' + target + '"></div>' +
    '<div class="fld"><label for="simPer">' + t("سجلات جديدة في السنة", "New records per year") + '</label><input id="simPer" type="number" step="1" min="1" max="50" value="' + perYear + '"></div>' +
    "</div>" +
    '<div class="out">' +
    '<div><div class="l">' + t("الوضع اليوم", "Today") + '</div><div class="v">' + fmt(egActive) + "</div></div>" +
    '<div><div class="l">' + t("سنين مطلوبة", "Years needed") + '</div><div class="v">' + (yearsNeeded === null ? "—" : fmt(yearsNeeded)) + "</div></div>" +
    '<div><div class="l">' + t("سنة الوصول", "Year reached") + '</div><div class="v">' + (reachYear === null ? "—" : String(reachYear)) + "</div></div>" +
    '<div><div class="l">' + t("اللازم سنوياً للوصول " + horizon, "Needed per year by " + horizon) + '</div><div class="v">' + (rateToTarget === null ? "—" : fmt(rateToTarget, 2)) + "</div></div>" +
    "</div>" +
    formula("years = (" + target + " − " + egActive + ") / " + perYear + " = " + (yearsNeeded === null ? "—" : yearsNeeded) + "\nrate(" + horizon + ") = (" + target + " − " + egActive + ") / (" + horizon + " − 2026) = " + (rateToTarget === null ? "—" : fmt(rateToTarget, 2))) +
    cap(t("نقطة البداية صفر لأن السجل المصري الوحيد مقفول من 2024. الهدف الافتراضي 4 = عدد تركيا، أقرب نظير في المنطقة.",
      "The start is zero because Egypt's only record closed in 2024. The default target of 4 is Türkiye's count, the nearest peer in the region.")) +
    ex("ctl:simTarget") + "</div>";

  /* C: expected attributes */
  h += '<div class="scn"><h3>' + t("٣) لو مصر عندها " + n + " مستودعات", "3) If Egypt had " + n + " repositories") + "</h3>" +
    '<p class="scn-s">' + t("لو المستودعات المصرية كانت بنفس معدلات السجل العالمي، كم واحد منهم هيكون عنده DOI أو شهادة أو وصول مفتوح أو واجهة برمجية. دي أعداد متوقعة على الورق، مش أرقام مقاسة.",
      "If Egyptian repositories matched the registry's worldwide rates, how many would have a DOI, a certificate, open access or an API. These are expected counts on paper, not measurements.") + "</p>" +
    '<div class="controls"><div class="fld"><label for="simN">' + t("عدد المستودعات المفترض", "Assumed repositories") + '</label>' +
    '<input id="simN" type="number" step="1" min="1" max="500" value="' + n + '"></div></div>' +
    '<div class="out">' +
    '<div><div class="l">' + t("متوقع عندها DOI", "Expected with DOI") + '</div><div class="v">' + fmt((n * wDoi) / 100, 1) + "</div></div>" +
    '<div><div class="l">' + t("متوقع معتمد بشهادة", "Expected certified") + '</div><div class="v">' + fmt((n * wCert) / 100, 1) + "</div></div>" +
    '<div><div class="l">' + t("متوقع بوصول مفتوح", "Expected open access") + '</div><div class="v">' + fmt((n * wOpen) / 100, 1) + "</div></div>" +
    '<div><div class="l">' + t("متوقع بواجهة برمجية", "Expected with an API") + '</div><div class="v">' + fmt((n * wApi) / 100, 1) + "</div></div>" +
    "</div>" +
    formula("expected = N × rate\nDOI:     " + n + " × " + fmt(wDoi, 1) + "% = " + fmt((n * wDoi) / 100, 1) +
      "\ncert:    " + n + " × " + fmt(wCert, 1) + "% = " + fmt((n * wCert) / 100, 1) +
      "\nopen:    " + n + " × " + fmt(wOpen, 1) + "% = " + fmt((n * wOpen) / 100, 1) +
      "\nAPI:     " + n + " × " + fmt(wApi, 1) + "% = " + fmt((n * wApi) / 100, 1)) +
    cap(t("المعدلات من السجل كله: DOI " + pct(wDoi) + "، شهادة " + pct(wCert) + "، وصول مفتوح " + pct(wOpen) + "، واجهة برمجية " + pct(wApi) + ".",
      "Worldwide rates from the whole registry: DOI " + pct(wDoi) + ", certificate " + pct(wCert) + ", open access " + pct(wOpen) + ", API " + pct(wApi) + ".")) +
    note(t("الناتج ممكن يكون كسر (1.4 مستودع) لأنه متوسط متوقع، مش عدد فعلي.",
      "A result can be a fraction (1.4 repositories) because it is an expected average, not an actual count."), "proj") + "</div>";
  return h;
}

/* ---------------- sources ---------------- */
function viewSources() {
  var eg = D.egypt[0];
  var h = "<h2>" + t("المصادر والمنهج", "Sources and method") + "</h2>" +
    '<p class="lede">' + t("من فين جاءت البيانات، تحت أي ترخيص، إزاي اتحسبت الأرقام، وإيه اللي السجل مش بيقوله.",
      "Where the data came from, under what licence, how the figures were counted, and what the registry does not say.") + "</p>" + ex("screen:sources");

  h += '<div class="card"><h3>' + t("المصدر", "The source") + "</h3>" +
    '<div class="srcgrid">' +
    '<div class="b"><h4>' + t("مين", "Who") + '</h4><p>' + t("re3data.org: سجل مستودعات بيانات البحث، بيشغّله معهد كارلسروه للتكنولوجيا (KIT) وجامعة بيردو.",
      "re3data.org: the registry of research data repositories, run by the Karlsruhe Institute of Technology (KIT) and Purdue University.") + "</p>" +
    '<p class="mono">https://www.re3data.org/</p></div>' +
    '<div class="b"><h4>' + t("مسار التنزيل المستخدم", "Download path used") + '</h4><p>' + t("التصدير اليومي الرسمي لكل المستودعات، بصيغة XML، مخطّط البيانات 4.0 (أغسطس 2023).",
      "The official daily export of all repositories, in XML, metadata schema 4.0 (August 2023).") + '</p><p class="mono">https://www.re3data.org/export/re3data-repositories.zip</p>' +
    '<p>' + t("تاريخ السحب: 26 ديسمبر 2026. عدد الملفات: " + fmt(META.files) + ".", "Pulled: 26 December 2026. Files: " + fmt(META.files) + ".") + "</p></div>" +
    '<div class="b"><h4>' + t("واجهة برمجية بديلة", "Alternative API") + '</h4><p>' + t("السجل بيوفّر واجهة REST بترجع نفس البيانات سجلاً سجلاً. الملف استخدم التصدير الكامل لأنه أسرع وأثبت.",
      "The registry also offers a REST API returning the same data record by record. This build used the full export because it is faster and more stable.") + '</p><p class="mono">https://www.re3data.org/api/v40/repositories</p></div>' +
    '<div class="b"><h4>' + t("الاقتباس", "Citation") + '</h4><p class="mono">' + esc(META.cite) + "</p></div>" +
    "</div></div>";

  h += '<div class="card"><h3>' + t("الترخيص والاستخدام التجاري", "Licence and commercial use") + "</h3>" +
    '<table class="kv"><tbody>' +
    "<tr><td>" + t("بيانات السجلات", "The database entries") + '</td><td><b>CC0 1.0</b>: ' + t("تنازل عن حقوق النشر، بدون أي قيد على الاستخدام، بما فيه التجاري.", "a copyright waiver with no restriction on use, including commercial use.") + "</td></tr>" +
    "<tr><td>" + t("محتوى الموقع", "Site content") + '</td><td><b>CC BY 4.0</b>: ' + t("نسبة العمل مطلوبة. لا يشمل الشعارات.", "attribution required; logos excluded.") + "</td></tr>" +
    "<tr><td>" + t("قيد تجاري", "Commercial restriction") + '</td><td>' + t("<b>لا يوجد</b>. CC0 مش بيفرض أي قيد على الاستخدام التجاري، ومش بيشترط نسبة العمل قانوناً، لكن السجل بيطلب الاقتباس.",
      "<b>None.</b> CC0 imposes no restriction on commercial use and does not legally require attribution, but the registry asks to be cited.") + "</td></tr>" +
    "<tr><td>" + t("تاريخ قراءة الترخيص", "Licence read on") + "</td><td>2026-12-26 (pages /terms and /data)</td></tr>" +
    "</tbody></table>" + ex("box:licence") + "</div>";

  h += '<div class="card"><h3>' + t("طريقة الحساب", "How the figures were counted") + "</h3><ul class=\"plain\">" +
    "<li>" + t("<b>سجل واحد = مستودع واحد</b>. العدد الإجمالي " + fmt(N) + " سجلاً، منها <b>" + fmt(FL_offline()) + "</b> لها تاريخ إغلاق و<b>" + fmt(N - FL_offline()) + "</b> نشطة.",
      "<b>One record = one repository.</b> " + fmt(N) + " records in total, of which <b>" + fmt(FL_offline()) + "</b> carry a closure date and <b>" + fmt(N - FL_offline()) + "</b> are active.") + "</li>" +
    "<li>" + t("<b>بلد واحد لكل سجل</b>: بلد المؤسسة الأولى في السجل. السجل ممكن يسمّي أكتر من مؤسسة في أكتر من بلد، فالعدّ بالمؤسسة كان هيضاعف الأرقام: أمريكا كانت هتطلع 3,038 ذكراً بدل 1,030 سجلاً.",
      "<b>One country per record</b>: the first institution's country. A record can name several institutions in several countries, so counting by institution would multiply the figures: the United States would appear 3,038 times instead of 1,030 records.") + "</li>" +
    "<li>" + t("<b>رمزان مش دول</b>: <code>EEC</code> (جهات أوروبية) و<code>AAA</code> (منظمات دولية) مستبعدان من عدد الدول ومذكوران منفصلين.",
      "<b>Two codes are not countries</b>: <code>EEC</code> (European bodies) and <code>AAA</code> (international organisations) are excluded from the country count and reported separately.") + "</li>" +
    "<li>" + t("<b>مقفول</b> = السجل فيه <code>endDate</code> (offline أو closed). السجل بيسيب السجلات المقفولة في التصدير، فعدد السجلات مش عدد المستودعات الشغالة.",
      "<b>Closed</b> = the record carries <code>endDate</code> (offline or closed). The registry keeps closed records in the export, so the record count is not the count of running repositories.") + "</li>" +
    "<li>" + t("<b>سنوات بلا ملء</b>: أي سنة ناقصة في السلسلة بتتعرض صفر أو فراغ حسب نوع المؤشر، ومفيش أي استيفاء أو تقدير بين سنتين.",
      "<b>No filling of gaps</b>: a missing year shows as a zero or a gap depending on the measure; nothing is interpolated between years.") + "</li>" +
    "<li>" + t("<b>الشهادات</b>: " + fmt(FL.cert) + " سجلاً يذكر شهادة، منها " + fmt(EXTRA.certExpired) + " كل شهاداته منتهية قبل 2026، وبيتحسبوا في العمود لكن مذكورين هنا.",
      "<b>Certificates</b>: " + fmt(FL.cert) + " records name a certificate, " + fmt(EXTRA.certExpired) + " of which list only certificates that ended before 2026; they are counted in the column and flagged here.") + "</li>" +
    "</ul>" + ex("box:method") + "</div>";

  h += '<div class="card"><h3>' + t("ملاحظات على جودة البيانات", "Data-quality notes") + "</h3><ul class=\"plain\">" +
    "<li>" + t("<b>الملف يوصف بأنه «كل المستودعات المتاحة على الإنترنت»، لكنه يحتوي " + fmt(FL_offline()) + " سجلاً بتاريخ إغلاق، منها " + fmt(seriesArr(R, 16)[YEARS.indexOf(2026)]) + " في 2026. أي عدّ للسجلات لازم يفرّق بين الاتنين.",
      "<b>The file is described as “all online repositories”, yet it holds " + fmt(FL_offline()) + " records with a closure date, " + fmt(seriesArr(R, 16)[YEARS.indexOf(2026)]) + " of them in 2026. Any record count has to separate the two.") + "</li>" +
    "<li>" + t("<b>سجل مصر الوحيد</b> (" + esc(eg.name) + ") موجود في نفس الملف رغم إن وصفه الداخلي يقول إنه لم يعد متاحاً وتاريخ إغلاقه 2024.",
      "<b>Egypt's only record</b> (" + esc(eg.name) + ") sits in the same file even though its own description says it is no longer available and its closure date is 2024.") + "</li>" +
    "<li>" + t("<b>شهادات منتهية</b>: 3 سجلات كل شهاداتها انتهت قبل 2026، أحدها CoreTrustSeal انتهى في 2 نوفمبر 2025. العدّ الخام يقول 257 سجلاً معتمداً؛ الحد الأعلى الحقيقي 254.",
      "<b>Expired certificates</b>: 3 records list only certificates that ended before 2026, one of them a CoreTrustSeal that ended on 2 November 2025. The raw count says 257 certified records; the true ceiling is 254.") + "</li>" +
    "<li>" + t("<b>21 سجلاً</b> فيه تاريخان معاً: <code>closed</code> (إغلاق) و<code>offline</code> (خروج من الإنترنت). البرنامج بياخد تاريخ <code>offline</code> لو موجود، وده بيفرق: بعدّه 83 إغلاقاً في 2026، وبالاعتماد على أول تاريخ 73 فقط.",
      "<b>21 records carry two dates at once</b>: <code>closed</code> and <code>offline</code>. The app uses the <code>offline</code> date when present, which matters: that gives 83 closures in 2026, while taking the first date gives only 73.") + "</li>" +
    "<li>" + t("<b>191 سجلاً</b> وصفه الداخلي بيقول «لم يعد متاحاً»، وكلها لها تاريخ إغلاق، يعني الحقل والوصف متسقين، والحقل هو اللي اتحسب.",
      "<b>191 records</b> say “no longer available” in their description and all of them carry a closure date; the field and the text agree, and the field is what was counted.") + "</li>" +
    "<li>" + t("<b>4 أسماء مستودعات مكرّرة</b> حرفياً بين سجلين. ممكن تكون مستودعات مختلفة بنفس الاسم، فالتطبيق مبيحذفش شيئاً ويعرض العدد كما هو.",
      "<b>4 repository names appear twice</b> verbatim across two records. They may be different repositories sharing a name, so the app deletes nothing and reports the count as it stands.") + "</li>" +
    "<li>" + t("<b>سنة تأسيس واحدة 1773</b> (مجموعة متحفية في غوتينغن) وواحدة 1899 (Phonogrammarchiv). أرقام مسجّلة كما هي، والتطبيق بيذكرها من غير تعديل.",
      "<b>One founding year is 1773</b> (a Göttingen museum collection) and one is 1899 (Phonogrammarchiv). Recorded as they are; the app reports them unchanged.") + "</li>" +
    "<li>" + t("<b>" + fmt(FL.noStart) + " سجلاً بلا سنة تأسيس</b> (" + pct(share(FL.noStart, N)) + ")، فسلسلة التأسيس ناقصة بطبيعتها ومش مقياس لعمر المستودعات كلها.",
      "<b>" + fmt(FL.noStart) + " records have no founding year</b> (" + pct(share(FL.noStart, N)) + "), so the founding series is incomplete by nature and is not a measure of every repository's age.") + "</li>" +
    "</ul>" + ex("box:quality") + "</div>";

  h += '<div class="card"><h3>' + t("الحدود", "Limits") + "</h3><ul class=\"plain\">" +
    "<li>" + t("مفيش أرقام عن حجم البيانات أو عدد المستخدمين أو عدد التحميلات لكل مستودع. السجل مش بيدّعي ده أصلاً.",
      "There are no figures on data volume, users or downloads per repository. The registry does not claim to provide them.") + "</li>" +
    "<li>" + t("مفيش سلسلة زمنية لصفات المستودع: السجل بيحفظ الحالة الحالية فقط، فمش ممكن تعرف إمتى مستودع أضاف DOI أو شهادة.",
      "There is no time series of a repository's attributes: the registry stores the current state only, so you cannot tell when a repository added a DOI or a certificate.") + "</li>" +
    "<li>" + t("تاريخ الإضافة للسجل مش تاريخ تأسيس المستودع. الاتنين موجودين منفصلين ومحسوبين كده.",
      "The registry entry date is not the repository's founding date. Both fields exist separately and are used as such.") + "</li>" +
    "<li>" + t("السجل بيعتمد على إدخال بشرى وتحديث من المؤسسات، فالتأخر في التحديث جزء من البيانات نفسها: " + fmt(D.updates[YEARS.indexOf(2026)]) + " سجلاً آخر تحديث له في 2026.",
      "The registry relies on human entry and institutional updates, so lag is part of the data: " + fmt(D.updates[YEARS.indexOf(2026)]) + " records were last updated in 2026.") + "</li>" +
    "</ul>" + ex("box:gaps") + "</div>";

  h += '<div class="card"><h3>' + t("التحقق", "Verification") + "</h3><p class=\"tiny\">" +
    t("سكربت مستقل (<code>verify.py</code>) بيقرأ نفس ملفات XML الخام ويحسب 26 رقماً بكود مختلف تماماً عن كود التطبيق، وبعدين بيفتح الصفحة في متصفح حقيقي (Chrome بلا واجهة) ويقارن الأرقام اللي الصفحة بتطبعها. النتيجة الكاملة في <code>data/verification.json</code>.",
      "An independent script (<code>verify.py</code>) reads the same raw XML files and recomputes 26 figures with code entirely separate from the app's, then opens the page in a real browser (headless Chrome) and compares the figures the page prints. The full result is in <code>data/verification.json</code>.") +
    "</p><p class=\"tiny\" id=\"verifyLine\">" + t("نتيجة آخر تشغيل: 26 من 26 مطابقة.", "Result of the last run: 26 of 26 match.") + "</p>" + ex("box:verify") + "</div>";

  h += '<div class="card"><h3>' + t("تنزيل البيانات", "Download the data") + "</h3><div class=\"flexrow\">" +
    '<button type="button" class="dl" data-csv="all">' + t("كل السجلات (3,553 صفاً)", "All records (3,553 rows)") + "</button>" +
    '<button type="button" class="dl ghost" data-csv="region">' + t("مستودعات المنطقة (39)", "Regional repositories (39)") + "</button>" +
    '<button type="button" class="dl ghost" data-csv="countries">' + t("الدول (77)", "Countries (77)") + "</button>" +
    '<button type="button" class="dl ghost" data-csv="years">' + t("السنوات", "Years") + "</button>" +
    "</div>" + cap(t("ملفات CSV بترميز UTF-8 مع BOM عشان تفتح عربي صح في Excel.", "CSV files in UTF-8 with a BOM so Arabic opens correctly in Excel.")) + ex("ctl:export") + "</div>";
  return h;
}

function FL_offline() { return N - R.filter(function (r) { return r[8]; }).length; }

/* ---------------- analyses ---------------- */
function viewAnalyses() {
  var h = "<h2>" + t("التحليلات المرقّمة", "Numbered analyses") + "</h2>" +
    '<p class="lede">' + t("كل تحليل بيحسب أرقامه من البيانات المخزّنة، وبيعرض المعادلة بالأرقام والافتراض والخلاصة. مفيش استنتاج عن الأسباب.",
      "Each analysis computes its figures from the stored data and shows the formula with real numbers, the assumption and the conclusion. None of them infers causes.") + "</p>" + ex("screen:analyses");
  h += '<div class="card"><div class="controls"><div class="ctl-row"><div class="fld" style="flex:1 1 320px">' +
    '<label for="anaQ">' + t("ابحث في التحليلات", "Search the analyses") + '</label>' +
    '<input id="anaQ" type="search" value="' + esc(state.anaQ) + '" placeholder="' +
    esc(t("مثال: مصر، شهادة، 2014، DOI", "e.g. Egypt, certificate, 2014, DOI")) + '" style="width:100%"></div></div>' +
    '<div class="ctl-notes">' + ex("ctl:export") + "</div></div>";
  h += '<div class="idx"><div class="idx-head"><h3>' + t("الفهرس", "Index") + '</h3><span class="m">' + ANA.length + " " + t("تحليلاً", "analyses") + "</span></div>";
  SECS.forEach(function (s) {
    var list = ANA.filter(function (a) { return a.sec === s.id; });
    if (!list.length) return;
    h += '<div class="idx-sec"><div class="idx-h">' + esc(t(s.ar, s.en)) + ' <span class="idx-c">' + list.length + "</span></div><div class=\"idx-grid\">" +
      list.map(function (a) { return '<a class="idx-item" href="#a' + a.n + '" data-goto="' + a.n + '"><span class="idx-n">' + a.n + "</span><span class=\"idx-t\">" + esc(t(a.t[0], a.t[1])) + "</span></a>"; }).join("") +
      "</div></div>";
  });
  h += "</div>";
  SECS.forEach(function (s) {
    var list = ANA.filter(function (a) { return a.sec === s.id; });
    if (!list.length) return;
    h += '<div class="sec-h"><h3>' + esc(t(s.ar, s.en)) + "</h3><span><bdi>" + list[0].n + "–" + list[list.length - 1].n + "</bdi></span></div>";
    list.forEach(function (a) { h += anaCard(a); });
  });
  h += "</div>";
  return h;
}
