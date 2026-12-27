/* Part 2: plain-language explanations, part A (screens, charts, tables, controls).
   Every part carries Arabic and English text. */

var EX = {};

EX["screen:overview"] = {
  what: ["الصفحة دي بتلخّص السجل كله: كام مستودع متسجل، كام واحد لسه شغال، فين موجودين، وإمتى اتضافوا.",
    "This page sums up the whole registry: how many repositories are registered, how many still run, where they are, and when they were added."],
  ana: ["زي دفتر تليفونات للمكتبات: بيقولك مين موجود وعنوانه، ومش بيقولك كل مكتبة فيها كام كتاب.",
    "Like a phone book of libraries: it says who exists and where, not how many books each holds."],
  where: ["كل الأرقام محسوبة من ملف التصدير الرسمي: 3,553 سجلاً سُحبت في 26 ديسمبر 2026.",
    "Every number is computed from the official export: 3,553 records pulled on 26 December 2026."],
  why: ["قبل ما تدوّر على مستودع تودع فيه بياناتك، محتاج تعرف السجل ده مغطي إيه وناقصه إيه.",
    "Before you look for a repository to deposit data in, you need to know what this registry covers and misses."]
};

EX["screen:series"] = {
  what: ["بتعرض تغيّر السجل مع الوقت: إضافات كل سنة، وإغلاق، وتحديث، وسنوات تأسيس المستودعات.",
    "Shows how the registry changed over time: additions, closures and updates per year, and the repositories' founding years."],
  ana: ["زي ما تتابع عدد المتاجر في مول: العدد بيزيد لما تفتح متاجر وبيقل لما تقفل.",
    "Like watching the number of shops in a mall: the count rises as shops open and falls as they close."],
  where: ["من حقول السجل نفسها: <code>entryDate</code> و<code>endDate</code> و<code>lastUpdate</code> و<code>startDate</code>.",
    "From the registry's own fields: <code>entryDate</code>, <code>endDate</code>, <code>lastUpdate</code> and <code>startDate</code>."],
  why: ["السلسلة بتفرّق بين سجل كبير وسجل نشط: إضافة 100 مستودع وإغلاق 90 مش زي إضافة 100 وإغلاق صفر.",
    "The series separates a big registry from a live one: adding 100 and closing 90 is not adding 100 and closing none."]
};

EX["screen:compare"] = {
  what: ["بتقارن دول المنطقة في عدد المستودعات، ونسبة الوصول المفتوح، ونسبة الـDOI، ونسبة الشهادات.",
    "Compares the region's countries on repository count, open-access share, DOI share and certification share."],
  ana: ["زي ما تقارن فصول مدرسة بعدد الطلبة اللي عندهم الكتاب: العدد بيقول حجم الفصل، والنسبة بتقول كام واحد عنده الكتاب فعلاً.",
    "Like comparing classes by how many pupils own the textbook: the count gives class size, the share gives how many really have it."],
  where: ["كل سجل بيسمّي مؤسسة مسؤولة وبلدها، والجدول بيحسب كل سجل مرة واحدة ببلد المؤسسة الأولى.",
    "Each record names a responsible institution and its country; the table counts each record once under the first institution's country."],
  why: ["المشكلة مش في العدد بس: مستودع واحد بمعرّف دائم وشهادة أقوى من عشرة بلا سياسات.",
    "The issue is not only the count: one repository with a persistent identifier and a certificate is worth more than ten without policies."]
};

EX["screen:simulate"] = {
  what: ["حساب عادي على أرقام مقاسة: لو السجل كمل بنفس المعدل، هيكون كام بعد كام سنة. مش تنبؤ.",
    "Plain arithmetic on measured numbers: if the registry keeps the same rate, how big will it be in a given year. Not a forecast."],
  ana: ["زي ما تحسب ميعاد وصولك لو مشيت بنفس السرعة: الحساب صح، لكن الطريق ممكن يوقفك.",
    "Like working out your arrival time at a steady pace: the arithmetic is right, but the road may slow you down."],
  where: ["المعدلات محسوبة من تواريخ السجل 2010–2026، والأرقام اللي بتكتبها إنت هي الافتراض وبتتعرض مع الناتج.",
    "Rates come from the registry's own dates 2010–2026; the numbers you type are the assumption and are printed with the result."],
  why: ["بتخليك تشوف الفرق بين «السجل بيكبر» و«السجل بيكبر بالكاد»: صافي 2026 كان +10 سجلات.",
    "It shows the difference between “growing” and “barely growing”: the 2026 net change was +10 records."]
};

EX["screen:analyses"] = {
  what: ["104 تحليلاً مرقّماً، كل واحد بيحسب أرقامه من نفس البيانات المخزّنة، وبيعرض المعادلة بالأرقام والافتراض والخلاصة.",
    "104 numbered analyses, each computing its figures from the same stored data and showing the formula with real numbers, the assumption and a conclusion."],
  ana: ["زي ما تحل مسألة وتكتب خطواتها: الناتج لوحده مش كفاية.",
    "Like working a problem and writing the steps: the answer alone is not enough."],
  where: ["كلها من لقطة 26 ديسمبر 2026 (3,553 سجلاً).",
    "All from the 26 December 2026 snapshot (3,553 records)."],
  why: ["التفاصيل هي اللي بتوضح الصورة: الإجمالي 3,553، لكن 28% من اللي اتضافوا في 2014 قفلوا خلاص.",
    "Detail is what shows the picture: the total is 3,553, but 28% of what was added in 2014 has already closed."]
};

EX["screen:sources"] = {
  what: ["بتقول البيانات جاية من فين، تحت أي ترخيص، إزاي اتحسبت الأرقام، وإيه اللي السجل مش بيقوله.",
    "States where the data comes from, under what licence, how the figures were counted, and what the registry does not say."],
  ana: ["زي علبة الدوا: المادة الفعالة وتاريخ الصلاحية والتحذيرات.",
    "Like a medicine box: the ingredient, the expiry date and the warnings."],
  where: ["من صفحة البيانات الرسمية للسجل: ملف تصدير يومي XML، والمسار وتاريخ السحب مكتوبين في الصفحة.",
    "From the registry's official data page: a daily XML export; the path and pull date are written on the page."],
  why: ["الترخيص بيحدد الاستخدام التجاري، والطريقة بتحدد لو الأرقام دي تنفع قرار.",
    "The licence decides commercial use, and the method decides whether these figures can carry a decision."]
};

EX["chart:growth"] = {
  what: ["عدد السجلات اللي اتضافت في كل سنة، من 2010 لـ2026. 2026 ناقصة لأن السنة ما خلصتش.",
    "Records added each year, 2010 to 2026. 2026 is incomplete because the year has not ended."],
  ana: ["زي ما تعد العربيات اللي دخلت الجراج كل سنة.",
    "Like counting the cars that entered a garage each year."],
  where: ["حقل <code>entryDate</code>. السنة الفاضية (2011) صفر حقيقي، مش سنة مفقودة.",
    "The <code>entryDate</code> field. The empty year (2011) is a true zero, not a missing year."],
  why: ["السجل اتبني بسرعة 2013–2016 وبعدها استقر على إضافات أقل.",
    "The registry was built quickly in 2013–2016 and has since settled at lower additions."]
};

EX["chart:cumulative"] = {
  what: ["مجموع السجلات التراكمي: كل سنة بتحط إضافاتها على اللي قبلها، وآخر قيمة هي الإجمالي.",
    "The running total: each year adds its entries to the years before, and the last value is the total."],
  ana: ["زي عداد كيلومترات: بيعلى كل ما تمشي، والخط بيبان مستوي لما تمشي قليل.",
    "Like an odometer: it rises as you drive and looks flat when you drive little."],
  where: ["نفس <code>entryDate</code> مجموعاً. مفيش سجلات بتتشال، فالمجموع ما بينقصش.",
    "The same <code>entryDate</code>, summed. Records are not removed, so the total never falls."],
  why: ["86% من السجل اتكوّن بعد 2013، فاللي بيبني عليه بيبني على حاجة عمرها عقد تقريباً.",
    "86% of the registry was built after 2013, so anyone building on it builds on something about a decade old."]
};

EX["chart:seriesLine"] = {
  what: ["السلسلة اللي اخترتها: كل نقطة سنة، وقيمتها العدد في السنة دي للمجموعة المختارة.",
    "The series you chose: each point is a year and its value is that year's count for the chosen group."],
  ana: ["زي رسم مبيعات محل: بتختار المحل كله ولا فرع واحد، والشكل بيتغير.",
    "Like a shop's sales chart: you choose the whole shop or one branch, and the shape changes."],
  where: ["من تواريخ السجل: الإضافة والإغلاق والتحديث والتأسيس.",
    "From the registry's dates: addition, closure, update and founding."],
  why: ["سلسلة بلد واحدة بتقول هل هي بتكبر ولا واقفة: مصر عندها سجل واحد من 2014 ومفيش بعده.",
    "One country's series says whether it grows or stands still: Egypt has one record from 2014 and nothing after."]
};

EX["chart:compareBars"] = {
  what: ["أعمدة أفقية بتقارن دول المنطقة في المقياس المختار، وكل عمود بيبدأ من صفر.",
    "Horizontal bars comparing the region's countries on the chosen metric; every bar starts at zero."],
  ana: ["زي ما تحط مساطر جنب بعض: لو بدأت من النص، فرق سنتيمتر هيبان نص متر.",
    "Like lining up rulers: start from halfway and a one-centimetre gap looks like half a metre."],
  where: ["محسوبة من السجلات: العدد لكل بلد، ومنه نسب الوصول المفتوح والـDOI والشهادات.",
    "Computed from the records: the count per country, and from it the open, DOI and certificate shares."],
  why: ["جنوب أفريقيا 22 سجلاً وتركيا 4 والسعودية 2 ومصر 1 مقفول: الفرق في العدد أول حاجة أي حد هيشوفها.",
    "South Africa 22 records, Türkiye 4, Saudi Arabia 2, Egypt 1 and closed: the count gap is the first thing anyone sees."]
};

EX["table:coverage"] = {
  what: ["لكل بلد في المنطقة: كام سجل، كام لسه شغال، وأول وآخر سنة اتضاف فيها سجل.",
    "For each regional country: how many records, how many still run, and the first and last year a record was added."],
  ana: ["زي كشف حضور: العدد الكلي مش المهم لو نصهم مش حاضر.",
    "Like an attendance sheet: the total does not matter if half are absent."],
  where: ["كل سجل مرة واحدة ببلد مؤسسته الأولى، وآخر إضافة من <code>entryDate</code>.",
    "Each record once under its first institution's country; the last addition from <code>entryDate</code>."],
  why: ["عشان تعرف مين عنده بنية تحتية فعلية ومين عنده سجل واحد قديم على الورق.",
    "To tell who has real infrastructure from who has one old record on paper."]
};

EX["table:series"] = {
  what: ["السنة بالسنة: العدد، والمجموع التراكمي، وحالة السنة (كاملة أو جزئية أو صفر حقيقي).",
    "Year by year: the count, the running total, and the year's status (complete, partial, true zero)."],
  ana: ["زي جدول مباريات: كل صف نتيجة، والعمود الأخير الترتيب بعدها.",
    "Like a league table: each row a result, the last column the standing after it."],
  where: ["من تواريخ السجل، والسنة الجزئية هي 2026 لأن آخر يوم في البيانات 26 ديسمبر.",
    "From the registry's dates; the partial year is 2026 because the data ends on 26 December."],
  why: ["عشان أي مقارنة بسنة سابقة تكون عادلة، مش 2026 الناقصة ضد 2025 الكاملة.",
    "So a comparison with an earlier year is fair, not an incomplete 2026 against a full 2025."]
};

EX["table:compare"] = {
  what: ["لكل بلد في المنطقة: السجلات، النشط، المفتوح، الـDOI، الشهادة، والفرق عن أعلى دولة.",
    "Per regional country: records, active, open, DOI, certified, and the gap to the top country."],
  ana: ["زي مقارنة فواتير: الرقم لوحده مش كفاية، عايز الفرق عن أعلى واحد.",
    "Like comparing bills: the number alone is not enough, you want the gap to the highest."],
  where: ["محسوب من السجلات؛ الفرق = سجلات البلد ناقص سجلات أعلى بلد.",
    "Computed from the records; the gap = the country's records minus the highest count."],
  why: ["بيقول حجم الفجوة بالأرقام: مصر أقل من جنوب أفريقيا بـ21 سجلاً وعندها صفر نشط.",
    "It gives the gap in numbers: Egypt is 21 records behind South Africa and has zero active."]
};

EX["table:regionRepos"] = {
  what: ["كل مستودع في المنطقة (39 سجلاً): الاسم والبلد وسنة الإضافة والحالة والوصول والـDOI والشهادة.",
    "Every repository in the region (39 records): name, country, year added, status, access, DOI and certificate."],
  ana: ["زي كشف بأسماء الطلبة ودرجاتهم، مش متوسط الفصل بس.",
    "Like a list of pupils with marks, not just the class average."],
  where: ["كل صف سجل واحد، والأعمدة من حقوله <code>dataAccess</code> و<code>pidSystem</code> و<code>certificate</code> و<code>endDate</code>.",
    "Each row is one record; the columns come from its fields <code>dataAccess</code>, <code>pidSystem</code>, <code>certificate</code> and <code>endDate</code>."],
  why: ["ده اللي بيخلي الأرقام أسماء: الخمس شهادات كلها في جنوب أفريقيا، ومصر عندها سجل واحد مقفول.",
    "It turns numbers into names: all five certificates are in South Africa, and Egypt has one closed record."]
};

EX["ctl:series"] = {
  what: ["بتختار السلسلة: إضافات، تراكمي، إغلاق، تحديث، أو سنوات التأسيس.",
    "Choose the series: additions, cumulative, closures, updates, or founding years."],
  ana: ["زي ريموت التليفزيون: نفس الشاشة، قناة مختلفة.",
    "Like a remote control: same screen, different channel."],
  where: ["كل سلسلة من حقل مختلف، ومكتوب تحت الرسم أي حقل.",
    "Each series comes from a different field, named under the chart."],
  why: ["السجل بيبان نام لما تشوف الإضافات وصاحي لما تشوف التحديثات.",
    "The registry looks asleep on additions and awake on updates."]
};

EX["ctl:scope"] = {
  what: ["بتحدد المجموعة: العالم، المنطقة، أو بلد واحدة.",
    "Choose the group: the world, the region, or one country."],
  ana: ["زي ما تزوّم على خريطة.",
    "Like zooming a map."],
  where: ["التقسيم ببلد المؤسسة الأولى في كل سجل.",
    "Grouped by the first institution's country in each record."],
  why: ["نفس الرقم بيقول حاجة مختلفة: 39 سجلاً في المنطقة، 22 منهم في بلد واحدة.",
    "The same number says different things: 39 records in the region, 22 of them in one country."]
};

EX["ctl:metric"] = {
  what: ["بتختار المقياس اللي الأعمدة بتقارنه: العدد، أو الوصول المفتوح، أو الـDOI، أو الشهادات.",
    "Choose what the bars compare: count, open access, DOI, or certificates."],
  ana: ["زي ما تغيّر المسطرة: نفس الأعمدة، مقياس مختلف.",
    "Like changing the ruler: same bars, different measure."],
  where: ["النِسب على سجلات البلد نفسه، مش على سجلات المنطقة.",
    "Shares are on that country's own records, not the region's."],
  why: ["بلد عندها 4 سجلات كلها بمعرّف دائم أحسن من بلد عندها 20 بلا معرّف.",
    "A country with 4 records all carrying identifiers beats one with 20 and none."]
};

EX["ctl:simRate"] = {
  what: ["السجلات الصافية اللي بتفترض إن السجل بيكسبها كل سنة: إضافات ناقص إغلاق.",
    "The net records you assume the registry gains each year: additions minus closures."],
  ana: ["زي ما تفترض إن حسابك بيزيد 100 كل شهر.",
    "Like assuming your account grows by 100 a month."],
  where: ["الافتراضي متوسط صافي 2023–2025 من بيانات السجل، وتقدر تغيّره.",
    "The default is the 2023–2025 net average from the registry; you can change it."],
  why: ["صافي 2026 كان +10 مقابل +91 في 2025، والفرق بيفرق 260 سجلاً بحلول 2030.",
    "The 2026 net was +10 against +91 in 2025, a difference worth 260 records by 2030."]
};

EX["ctl:simTarget"] = {
  what: ["العدد اللي عايز مصر توصله، والسنين اللي بتحسب عليها.",
    "The count you want Egypt to reach, and the horizon you measure to."],
  ana: ["زي ما تحدد هدف وتشوف محتاج كام خطوة في السنة.",
    "Like setting a goal and seeing the steps per year it takes."],
  where: ["البداية هي الواقع: صفر مستودع نشط لمصر، لأن سجلها الوحيد مقفول من 2024.",
    "The start is reality: zero active Egyptian repositories, because the only record closed in 2024."],
  why: ["عشان الهدف يتحول لرقم: للوصول لعدد تركيا بمعدل سجل كل سنة محتاج 4 سنين.",
    "So the goal becomes a number: reaching Türkiye's count at one record a year takes four years."]
};

EX["ctl:export"] = {
  what: ["بيصدّر اللي على الشاشة كملف CSV بترميز UTF-8.",
    "Exports what is on screen as a UTF-8 CSV file."],
  ana: ["زي ما تصوّر الشاشة، بس بجدول تقدر تعدّل فيه.",
    "Like screenshotting the screen, but as an editable table."],
  where: ["من نفس البيانات المخزّنة في الملف، مش من الشاشة.",
    "From the same stored data in the file, not from the screen."],
  why: ["عشان تراجع أي رقم بنفسك أو تحطه في تقرير.",
    "So you can check any figure yourself or put it in a report."]
};

EX["ctl:lang"] = {
  what: ["بيغيّر اللغة بين العربية والإنجليزية وبيقلب اتجاه الصفحة.",
    "Switches the language between Arabic and English and flips the page direction."],
  ana: ["زي ما تقلب كتاب من وشه لضهره.",
    "Like turning a book around."],
  where: ["الترجمة مكتوبة جوّه الملف، مفيش ترجمة آلية.",
    "The translation is written inside the file; there is no machine translation."],
  why: ["الأرقام واحدة في اللغتين، فتقدر تراجع مع أي حد بأي لغة.",
    "The numbers are identical in both languages, so you can review with anyone."]
};
