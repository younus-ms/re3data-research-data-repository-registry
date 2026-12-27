/* Part 2b: plain-language explanations, part B (boxes and key figures). */

EX["box:egypt"] = {
  what: ["كل حاجة السجل بيقولها عن مصر: سجل واحد، لبوابة تابعة لمركز المعلومات ودعم اتخاذ القرار بمجلس الوزراء، متعلّمة إنها مش متاحة من 2024.",
    "Everything the registry says about Egypt: one record, for a portal run by the Cabinet's Information and Decision Support Center, marked unavailable since 2024."],
  ana: ["زي ما تدوّر على بلدك في دليل وتلاقي رقم واحد مكتوب جنبه «الخط اتفصل».",
    "Like looking your country up in a directory and finding one number marked “disconnected”."],
  where: ["من السجل <code>r3d100011021</code>: أُضيف 15 سبتمبر 2014، آخر تحديث 11 ديسمبر 2024، مغلق 2024.",
    "From record <code>r3d100011021</code>: added 15 September 2014, last updated 11 December 2024, closed 2024."],
  why: ["لأن أي قرار عن مستودع بيانات في مصر مايتاخدش من السجل ده، ولازم يتقال ده صريح.",
    "Because no decision about a data repository in Egypt can rest on this registry, and that has to be said plainly."]
};

EX["box:licence"] = {
  what: ["ترخيص البيانات: السجلات تحت CC0 (تنازل عن حقوق النشر)، ومحتوى الموقع غير السجلات تحت CC BY 4.0.",
    "Data licence: the entries are CC0 (a copyright waiver); site content other than the entries is CC BY 4.0."],
  ana: ["زي ما حد يحط مكتبته على الرصيف ويكتب «خد اللي إنت عايزه».",
    "Like someone leaving a book box on the pavement marked “take what you want”."],
  where: ["من صفحة شروط الاستخدام وصفحة البيانات الرسمية، مقروءة 26 ديسمبر 2026.",
    "From the terms-of-use page and the official data page, read on 26 December 2026."],
  why: ["CC0 معناها مفيش قيد على الاستخدام التجاري، عكس ترخيص NC اللي كان هيمنع شغل مدفوع.",
    "CC0 means no restriction on commercial use, unlike an NC licence, which would block paid work."]
};

EX["box:method"] = {
  what: ["قواعد العد: كل سجل مرة واحدة ببلد المؤسسة الأولى، والسجل اللي له تاريخ إغلاق بيتحسب مقفول.",
    "Counting rules: each record once under its first institution's country, and a record with a closure date counts as closed."],
  ana: ["زي ما تعد الناس في صف: كل واحد مرة، حتى لو شايل شنطتين.",
    "Like counting people in a queue: each person once, even with two bags."],
  where: ["مكتوبة بالتفصيل في صفحة المصادر، وكل رقم في التطبيق بيمشي عليها.",
    "Written out on the sources page, and every figure in the app follows them."],
  why: ["لو حسبت كل مؤسسة لوحدها، أمريكا كانت هتطلع 3,038 بدل 1,030.",
    "Counting every institution separately would put the United States at 3,038 instead of 1,030."]
};

EX["box:quality"] = {
  what: ["ملاحظات على جودة البيانات نفسها، لقيتها وأنا بتحقق، ومكتوبة بالرقم والسجل.",
    "Notes on the data's own quality, found while verifying, written with figures and record IDs."],
  ana: ["زي ما تلاقي تاريخ غلط في عقد: مش بتصلحه بإيدك، بتعلّمه وبتقول مصدره.",
    "Like finding a wrong date in a contract: you do not fix it yourself, you flag it and cite the source."],
  where: ["من فحص ملفات XML الخام مباشرة، والتفاصيل في <code>LOG.md</code>.",
    "From reading the raw XML files directly; the detail is in <code>LOG.md</code>."],
  why: ["عشان اللي يستخدم التطبيق يعرف الحدود قبل ما يبني عليها قرار.",
    "So anyone using the app knows the limits before building a decision on it."]
};

EX["box:gaps"] = {
  what: ["اللي السجل مش بيقوله: مفيش أرقام عن حجم البيانات أو المستخدمين، ومفيش سلسلة زمنية لصفات المستودع، ونسبة كبيرة بلا سنة تأسيس.",
    "What the registry does not say: no data-volume or user figures, no time series of a repository's attributes, and a large share without a founding year."],
  ana: ["زي ما تعرف اسم المستشفى وعنوانه ومتعرفش عدد الأسرّة.",
    "Like knowing a hospital's name and address but not its bed count."],
  where: ["من فحص الحقول: 1,413 سجلاً بلا سنة تأسيس قابلة للاستخدام، ومفيش حقل لحجم البيانات لكل المستودعات.",
    "From the field audit: 1,413 records without a usable founding year, and no data-volume field for most repositories."],
  why: ["عشان متبنيش قرار على «حجم» مستودع من سجل مش بيقيس الحجم.",
    "So you do not base a decision on a repository's “size” using a registry that does not measure size."]
};

EX["box:verify"] = {
  what: ["التحقق: سكربت مستقل بيقرأ نفس ملفات XML الخام ويحسب الأرقام بكود مختلف، ويقارنها باللي الصفحة بتعرضه في متصفح حقيقي.",
    "Verification: an independent script reads the same raw XML and recomputes the figures with different code, then compares them with what the page prints in a real browser."],
  ana: ["زي ما واحد تاني يراجع حساباتك بقلمه، مش بالآلة بتاعتك.",
    "Like someone else checking your arithmetic with their own pen, not your calculator."],
  where: ["السكربت <code>verify.py</code> والنتيجة في <code>data/verification.json</code>، والملخص على الصفحة دي.",
    "The script is <code>verify.py</code>, the result is in <code>data/verification.json</code>, and the summary is on this page."],
  why: ["عشان الرقم اللي بتشوفه متأكد منه مرتين، مش مرة واحدة.",
    "So the figure you see is confirmed twice, not once."]
};

EX["kpi:records"] = {
  what: ["عدد السجلات في ملف التصدير الرسمي: كل سجل = مستودع بيانات واحد، وهو أساس كل نسبة في التطبيق.",
    "Records in the official export: each record is one data repository, and this is the base of every share in the app."],
  ana: ["زي عدد المدخلات في دليل تليفونات: مدخلات، مش سكان.",
    "Like entries in a phone book: entries, not people."],
  where: ["ملف التصدير اليومي، 26 ديسمبر 2026، ومعه 3,553 ملف XML.",
    "The daily export, 26 December 2026, with 3,553 XML files."],
  why: ["لازم يتقرا جنب رقم «نشط»: 486 سجلاً منها مقفول، فالإجمالي بيوهم بحجم أكبر من الشغال.",
    "It must be read beside the “active” figure: 486 of these records are closed, so the total overstates the working size."]
};

EX["kpi:online"] = {
  what: ["السجلات اللي ملهاش تاريخ إغلاق، يعني السجل لسه بيعتبرها شغالة.",
    "Records with no closure date, meaning the registry still treats them as running."],
  ana: ["زي ما تفرّق بين المتاجر المفتوحة واللي على اللوحة بس.",
    "Like telling open shops from shops that exist only on the sign."],
  where: ["حقل <code>endDate</code>: غيابه نشط، وجوده مقفول أو مش متاح.",
    "The <code>endDate</code> field: absent means active, present means closed or unavailable."],
  why: ["ده الرقم اللي يستحق المقارنة، لأن السجل بيحتفظ بالمقفول.",
    "This is the count worth comparing, because the registry keeps closed records."]
};

EX["kpi:countries"] = {
  what: ["عدد رموز الدول اللي عندها سجل واحد على الأقل، بعد استبعاد رمزين مش دول: EEC و AAA.",
    "Country codes with at least one record, after excluding two codes that are not countries: EEC and AAA."],
  ana: ["زي ما تعد الدول على خريطة وتستبعد مقر الأمم المتحدة.",
    "Like counting countries on a map and excluding the UN headquarters."],
  where: ["حقل <code>institutionCountry</code> للمؤسسة الأولى في كل سجل.",
    "The <code>institutionCountry</code> of the first institution in each record."],
  why: ["لو حسبت الرمزين كدول، العدد كان طلع 79 بدل 77.",
    "Counting those two codes as countries would give 79 instead of 77."]
};

EX["kpi:added"] = {
  what: ["السجلات اللي اتضافت في 2026 حتى 26 ديسمبر: سنة ناقصة، مش كاملة.",
    "Records added in 2026 up to 26 December: a partial year, not a full one."],
  ana: ["زي ما تعد مبيعات الشهر وإنت في يوم 26.",
    "Like counting a month's sales on the 26th."],
  where: ["حقل <code>entryDate</code>.",
    "The <code>entryDate</code> field."],
  why: ["عشان أي مقارنة مع 2025 تكون عادلة، لازم تعرف إن 2026 ناقصة 5 أيام.",
    "So a comparison with 2025 is fair, you need to know 2026 is five days short."]
};

EX["kpi:closed"] = {
  what: ["السجلات اللي اتقفلت في 2026: المستودع بقى مش متاح أو اتقفل نهائياً.",
    "Records closed in 2026: the repository became unavailable or shut down."],
  ana: ["زي ما تشطب اسم محل من الدليل بعد ما يقفل.",
    "Like striking a shop off the directory after it closes."],
  where: ["حقل <code>endDate</code>.",
    "The <code>endDate</code> field."],
  why: ["الإغلاق بياكل من النمو: 2026 فيها 83 إغلاق مقابل 93 إضافة.",
    "Closures eat into growth: 2026 has 83 closures against 93 additions."]
};

EX["kpi:net"] = {
  what: ["صافي التغيير في 2026: الإضافات ناقص الإغلاق.",
    "Net change in 2026: additions minus closures."],
  ana: ["زي ما تحسب صافي ربحك: الداخل ناقص الخارج.",
    "Like working out net profit: what came in minus what went out."],
  where: ["93 إضافة − 83 إغلاق = +10 سجلات.",
    "93 additions minus 83 closures = +10 records."],
  why: ["السجل بيكبر في 2026 بـ10 سجلات بس، مش 93، وده أهم رقم في الصفحة.",
    "The registry grows by only 10 records in 2026, not 93, and that is the most important figure on the page."]
};

EX["kpi:doi"] = {
  what: ["نسبة السجلات اللي بتقول إن المستودع بيدي معرّف دائم من نوع DOI لبياناته.",
    "The share of records saying the repository assigns a DOI persistent identifier to its data."],
  ana: ["زي الرقم القومي للبيانات: من غيره بتضيع عنوانها.",
    "Like a national ID for data: without it, data loses its address."],
  where: ["حقل <code>pidSystem</code>.",
    "The <code>pidSystem</code> field."],
  why: ["الـDOI أقل شرط للاقتباس والاكتشاف بعد سنين، فنسبته مقياس جاهزية.",
    "A DOI is the minimum for citation and discovery years later, so its share measures readiness."]
};

EX["kpi:cert"] = {
  what: ["نسبة السجلات اللي بتذكر شهادة اعتماد، بعد استبعاد اللي شهاداته كلها منتهية.",
    "The share of records naming a certification, after excluding those whose certificates have all expired."],
  ana: ["زي شهادة الجودة على منتج: مش شرط الجودة، لكن دليل إن حد مستقل راجع.",
    "Like a quality mark: not proof of quality, but evidence that someone independent looked."],
  where: ["حقل <code>certificate</code> وتواريخ انتهائه.",
    "The <code>certificate</code> field and its end dates."],
  why: ["7% بس من السجل معتمد، وده بيخلي الشهادة علامة تمييز حقيقية.",
    "Only 7% of the registry is certified, which makes a certificate a real distinction."]
};

EX["kpi:open"] = {
  what: ["نسبة السجلات اللي بتقول إن بياناتها متاحة بدون قيود. السجل ممكن يذكر أكتر من نوع وصول لنفس المستودع.",
    "The share of records saying their data is available without restriction. A record may list several access types."],
  ana: ["زي باب محل مفتوح: الوصول للمحل مش معناه إن كل حاجة فيه مجانية.",
    "Like an open shop door: access to the shop does not make everything free."],
  where: ["حقل <code>dataAccess</code>.",
    "The <code>dataAccess</code> field."],
  why: ["الوصول المفتوح مش نفس الترخيص المفتوح: 87% وصول مفتوح، لكن 57% بس بيرشّح ترخيص مفتوح.",
    "Open access is not an open licence: 87% open access, but only 57% name an open licence."]
};

EX["kpi:egypt"] = {
  what: ["عدد المستودعات المصرية النشطة في السجل. سجل واحد لمصر، ومقفول من 2024.",
    "The number of active Egyptian repositories in the registry. Egypt has one record, closed since 2024."],
  ana: ["زي ما تدوّر على بلدك في دليل وتلاقي مدخل واحد مكتوب جنبه «مقفول».",
    "Like looking your country up in a directory and finding one entry marked “closed”."],
  where: ["السجل <code>r3d100011021</code>، حقل <code>endDate</code> = 2024.",
    "Record <code>r3d100011021</code>, field <code>endDate</code> = 2024."],
  why: ["عشان أي حد يفتح التطبيق يعرف من أول شاشة إن السجل ده مش مصدر لمستودعات مصر.",
    "So anyone opening the app knows from the first screen that this registry is not a source for Egypt's repositories."]
};
