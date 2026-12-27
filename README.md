# سجل مستودعات البحث — re3data research data repository registry

![لقطة من البرنامج / Screenshot](shots/overview-ar.png)

**أسئلة يجيبها:** أي المستودعات تمنح تراخيص واضحة؟ وأي البلدان تتصدر؟
**Questions it answers:** Which repositories grant clear licences, and which countries lead the count?

### تطبيق تحليل من سجل re3data لمستودعات بيانات البحث — ملف HTML واحد يعمل بدون إنترنت

---

## بالعربي

### إيه ده؟
تطبيق واحد، ملف HTML واحد، بيفتح بالدبل كليك من غير إنترنت ومن غير تثبيت. جواه لقطة كاملة من **re3data.org**، سجل مستودعات بيانات البحث الذي يشغّله معهد كارلسروه للتكنولوجيا (KIT) وجامعة بيردو: **3,553 سجلاً** سُحبت في **26 ديسمبر 2026** من التصدير اليومي الرسمي.

**الملف:** `re3data-Repositories.html` (حوالي 724 كيلوبايت، البيانات مخزّنة جواه).

### مصر في هذا السجل: صفر مستودع نشط
مصر عندها **سجل واحد** فقط في re3data: «بوابة معلومات مصر» (Egypt's Information Portal) التابعة لمركز المعلومات ودعم اتخاذ القرار بمجلس الوزراء. السجل أُضيف في **15 سبتمبر 2014**، وآخر تحديث له **11 ديسمبر 2024**، ومعلَّم في السجل نفسه بأنه **غير متاح من 2024**. النتيجة العملية: **صفر مستودع مصري نشط** في هذا السجل.

لذلك هذا التطبيق **ليس مصدراً لأي إحصاء مصري**. لمؤشرات مصر استخدم المشاريع الأخرى في نفس فولدر «Open Data»: صحة مصر (HDX)، تعليم مصر (البنك الدولي عبر HDX)، تعداد مصر ٢٠١٧، البنك المركزي المصري، محاصيل وثروة حيوانية مصر (FAO عبر HDX)، البنك الدولي — مؤشرات التنمية، ومنظمة الصحة العالمية (GHO).

### الشاشات
| الشاشة | فيها إيه |
|---|---|
| نظرة عامة | 10 أرقام رئيسية، صندوق مصر، رسم الإضافات لكل سنة، الرسم التراكمي، وجدول تغطية 26 دولة في المنطقة |
| السلاسل الزمنية | إضافات / تراكمي / إغلاق / تحديث / سنوات تأسيس — للعالم أو المنطقة أو بلد واحدة، رسم وجدول سنة بسنة |
| مقارنة الدول | 26 دولة في المنطقة: العدد، النشط، الوصول المفتوح، الـDOI، الشهادة، الفرق عن الأعلى، وقائمة الـ39 مستودعاً الإقليمي |
| محاكاة | ثلاثة سيناريوهات: حجم السجل في 2030، مصر إلى هدف، وخصائص متوقعة عند عدد مستودعات مفترض — كلها بمعادلة ظاهرة |
| التحليلات | **104 تحليلاً مرقّماً** في 6 أقسام، كل واحد بأرقامه ومعادلته وافتراضه وخلاصته |
| المصادر والمنهج | المصدر، الترخيص، مسار التنزيل وتاريخه، طريقة الحساب، ملاحظات جودة البيانات، الحدود، وتنزيل CSV |

### اللي موجود ومطلوب
- **ملف واحد يفتح بالدبل كليك ويعمل أوفلاين**: مفيش أي طلب شبكة وقت التشغيل، ولا مكتبة خارجية واحدة، وكل الرسوم SVG مكتوبة بالإيد.
- **عربي وإنجليزي** بزر تبديل، **مع لغة افتراضية قابلة للتحديد** بتتحفظ في المتصفح، واتجاه RTL كامل.
- **شرح مبسط** (مطوي، يفتح بكليك) على كل شاشة وكل رسم وكل جدول وكل تحكم وكل تحليل: ما الذي يقيسه، مثال من الحياة، من أين تأتي الأرقام، ولماذا يهم — بالإنجليزية الكاملة.
- **104 تحليلاً مرقّماً** في 6 أقسام: السجل نفسه، مصر والمنطقة، الانفتاح والوصول، البنية التحتية، التخصص والجغرافيا، الزمن والجودة.
- **كل رقم بيسمّي مؤشره وسنته**: الحقل المستخدم مكتوب تحت كل رسم وجدول، وتاريخ السحب مكتوب في الترويسة والتذييل وصفحة المصادر.
- **مفيش ملء فراغات**: السنة اللي ملهاش سجل بتتعرض صفراً حقيقياً أو فراغاً مسمّى، ومفيش أي استيفاء بين سنتين.
- **الإسقاطات مكتوب عليها «إسقاط»** والمعادلة ظاهرة، ومفيش رقم إسقاط منسوب للسجل.
- **تصدير CSV** من شاشات السلاسل والمقارنة والمصادر (كل السجلات 3,553 صفاً).

### الترخيص (كما يعلنه السجل)
- **سجلات البيانات: CC0 1.0** — تنازل عن حقوق النشر، بدون أي قيد على الاستخدام، **بما فيه الاستخدام التجاري**.
- **محتوى الموقع غير السجلات: CC BY 4.0** — نسبة العمل مطلوبة، والشعارات مستثناة.
- **لا يوجد قيد تجاري على البيانات**. السجل بيطلب الاقتباس: `re3data.org — Registry of Research Data Repositories. https://doi.org/10.17616/R3D`

### التحقق
سكربت مستقل (`verify.py`) بيقرأ نفس ملفات XML الخام بتعبيرات نمطية (من غير أي كود مشترك مع التطبيق) ويحسب **48 رقماً**، وبعدين بيفتح الصفحة في متصفح حقيقي (Chrome بلا واجهة) ويقارن الأرقام اللي الصفحة بتطبعها: **48 من 48 مطابقة**. النتيجة في `data/verification.json`.

اختبار ذاتي (`?selftest=1`): يمر على الشاشات الست في اللغتين، يفتح كل شرح، ويجرّب كل تحكم: **0 أخطاء JavaScript**، 104 تحليلاً في كل لغة، 27 رسماً، 37 جدولاً.

### الملفات
```
re3data-Repositories.html   التطبيق (افتحه بالدبل كليك)
shots/                      12 صورة حقيقية من التطبيق (6 شاشات × عربي/إنجليزي)
build/shell.html            الهيكل
build/who.css + app.css     التنسيق
build/app1..app5.js         المحرك (بيانات، لغة، رسوم، شاشات، CSV، اختبار ذاتي)
build/ana1..ana8.js         التحليلات الـ104
build/build_snapshot.py     بناء اللقطة من ملفات XML
build/checks.py             فحوص جودة البيانات
build/build.py              تجميع الملف الواحد
data/snapshot.json          اللقطة المخزّنة (نفسها المدمجة في الملف)
data/re3data-repositories.zip  التصدير الرسمي كما نُزّل (36 ميجابايت XML مضغوطة)
data/verification.json      نتيجة التحقق المستقل
verify.py                   سكربت التحقق
LOG.md                      سجل المشروع
CODE-GUIDE.md               شرح كل جزء من الكود
```

### ملاحظات تشغيل
- يفتح في Chrome أو Edge أو Firefox حديث. مفيش أي تثبيت ومفيش إنترنت.
- الأرقام كلها إنجليزية (1234.5) في اللغتين عشان النقل لـExcel مايتلغبطش.
- زر «تنزيل CSV» بينزّل ملف UTF-8 بعلامة BOM عشان يفتح عربي صح في Excel.
- أول فتح بيستخدم اللغة الافتراضية المحفوظة (العربية افتراضياً)، وتقدر تغيّرها من أعلى الصفحة أو من التذييل.

---

## English

### What this is
One HTML file that opens with a double click, works fully offline, and holds a complete snapshot of **re3data.org**, the registry of research data repositories run by the Karlsruhe Institute of Technology (KIT) and Purdue University: **3,553 records** pulled on **26 December 2026** from the official daily export.

**File:** `re3data-Repositories.html` (~724 KB, data embedded).

### Egypt in this registry: zero active repositories
Egypt has exactly **one record** in re3data: "Egypt's Information Portal", run by the Egyptian Cabinet's Information and Decision Support Center. It was added on **15 September 2014**, last updated on **11 December 2024**, and the registry itself marks it **unavailable since 2024**. In practice: **zero active Egyptian repositories** in this registry.

This app is therefore **not a source for any Egyptian statistic**. For Egypt's own indicators use the other projects in the same «Open Data» folder: Egypt health (HDX), Egypt education (World Bank via HDX), Egypt 2017 census, Central Bank of Egypt, Egypt FAOSTAT (FAO via HDX), World Bank development indicators, and WHO health (GHO).

### Screens
| Screen | What it holds |
|---|---|
| Overview | Ten headline figures, the Egypt box, records added per year, the cumulative line, and a coverage table for 26 regional countries |
| Series | Additions / cumulative / closures / updates / founding years, for the world, the region or one country, as chart and year-by-year table |
| Comparison | The 26 regional countries on count, active, open access, DOI and certificates, with the gap to the top, plus all 39 regional repositories |
| Simulation | Three scenarios: registry size in 2030, Egypt to a target, and expected attributes at an assumed count, each with its formula printed |
| Analyses | **104 numbered analyses** in six sections, each with its figures, formula, assumption and a conclusion drawn from the data |
| Sources & method | Source, licence, download path and date, counting rules, data-quality notes, limits, and CSV downloads |

### What is in it
- **One offline file**: no network call at runtime, no external library, every chart hand-written SVG.
- **Arabic and English** with a switch, a **configurable default language** saved in the browser, and full RTL.
- **A plain explanation** (collapsed, one click) on every screen, chart, table, control and analysis: what it measures, an everyday analogy, where the numbers come from, why it matters, written in full in both languages.
- **104 numbered analyses** in six sections: the registry itself, Egypt and the region, openness and access, infrastructure, subjects and geography, time and quality. Each ends with a conclusion drawn from its own figures, not a restatement of them.
- **Every figure names its field and year**; the field used is printed under each chart and table, and the pull date is in the header, the footer and the sources screen.
- **No gap filling**: a year with no record is shown as a true zero or a named gap, never interpolated.
- **Projections are labelled** and print their formula; no projected figure is attributed to the registry.
- **CSV export** from the series, comparison and sources screens (all 3,553 records).

### Licence (as the registry states it)
- **Database entries: CC0 1.0**, a copyright waiver with no restriction on use, **including commercial use**.
- **Site content other than the entries: CC BY 4.0**, attribution required, logos excluded.
- **No commercial restriction on the data.** The registry asks to be cited: `re3data.org — Registry of Research Data Repositories. https://doi.org/10.17616/R3D`

### Verification
An independent script (`verify.py`) reads the same raw XML files with regular expressions (no code shared with the app), recomputes **48 figures**, then renders the page in a real browser (headless Chrome) and compares what the page prints: **48 of 48 match**. The result is in `data/verification.json`.

A self-test (`?selftest=1`) walks all six screens in both languages, opens every explanation and exercises every control: **zero JavaScript errors**, 104 analyses per language, 27 charts, 37 tables.

### Files
See the Arabic block above; the tree is identical.

### Running notes
- Opens in a current Chrome, Edge or Firefox. No install, no internet.
- All numbers are Western digits in both languages so they survive a move to Excel.
- "Download CSV" writes UTF-8 with a BOM so Arabic opens correctly in Excel.
- The first open uses the saved default language (Arabic by default); it can be changed from the top bar or the footer.

## لينكس / Linux

```bash
bash run.sh
# ثم افتح http://localhost:8000/re3data-Repositories.html في المتصفح
```

نفس الخطوات من شِل: السكربت يبدأ سيرفر محلي على المنفذ 8000 (غيّره بـ `PORT=9000 bash run.sh`).

```bash
bash run.sh
# then open http://localhost:8000/re3data-Repositories.html in the browser
```

The same steps from a shell: the script starts a local server on port 8000 (change it with `PORT=9000 bash run.sh`).
