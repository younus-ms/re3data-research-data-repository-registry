import os, re

B = "."

def patch(fn, pairs):
    p = os.path.join(B, fn)
    s = open(p, encoding="utf-8").read()
    for a, b in pairs:
        if a not in s:
            print("  MISS", fn, a[:60])
        s = s.replace(a, b)
    open(p, "w", encoding="utf-8").write(s)

# 1) missing country names (Arabic + English)
patch("app1.js", [(
    '  EEC: ["European bodies (re3data code)", "جهات أوروبية (رمز re3data)"],',
    '''  MAR: ["Morocco", "المغرب"], JOR: ["Jordan", "الأردن"], ARE: ["United Arab Emirates", "الإمارات"],
  QAT: ["Qatar", "قطر"], KWT: ["Kuwait", "الكويت"], BHR: ["Bahrain", "البحرين"], OMN: ["Oman", "عُمان"],
  DZA: ["Algeria", "الجزائر"], LBY: ["Libya", "ليبيا"], SYR: ["Syria", "سوريا"], IRQ: ["Iraq", "العراق"],
  PSE: ["Palestine", "فلسطين"], YEM: ["Yemen", "اليمن"],
  EEC: ["European bodies (re3data code)", "جهات أوروبية (رمز re3data)"],''')])

# 2) prose em dashes -> comma / colon
patch("app3.js", [
    ('"صحة مصر (HDX) — Egypt health indicators"', '"صحة مصر (HDX): Egypt health indicators"'),
    ('"تعداد مصر ٢٠١٧ — Egypt 2017 Population and Housing Census"', '"تعداد مصر ٢٠١٧: Egypt 2017 Population and Housing Census"'),
    ('"البنك المركزي المصري — CBE Statistics"', '"البنك المركزي المصري: CBE Statistics"'),
    ('"البنك الدولي — مؤشرات التنمية"', '"البنك الدولي: مؤشرات التنمية"'),
    ('"World Bank — development indicators"', '"World Bank: development indicators"'),
    ('"منظمة الصحة العالمية — WHO Health (GHO)"', '"منظمة الصحة العالمية: WHO Health (GHO)"'),
    ('وسنوات تأسيس المستودعات — للعالم أو للمنطقة أو لبلد واحدة.', 'وسنوات تأسيس المستودعات، للعالم أو للمنطقة أو لبلد واحدة.'),
    ('founding years — for the world, the region, or one country.', 'founding years, for the world, the region, or one country.'),
    ('h += "<h3>" + esc(t(def.ar, def.en)) + " — " + esc(scopeName) + "</h3>";', 'h += "<h3>" + esc(t(def.ar, def.en)) + " · " + esc(scopeName) + "</h3>";'),
])

patch("app4.js", [
    ('"re3data.org — سجل مستودعات بيانات البحث، بيشغّله معهد كارلسروه للتكنولوجيا (KIT) وجامعة بيردو."',
     '"re3data.org: سجل مستودعات بيانات البحث، بيشغّله معهد كارلسروه للتكنولوجيا (KIT) وجامعة بيردو."'),
    ('"re3data.org — the registry of research data repositories, run by the Karlsruhe Institute of Technology (KIT) and Purdue University."',
     '"re3data.org: the registry of research data repositories, run by the Karlsruhe Institute of Technology (KIT) and Purdue University."'),
    ('كل شهاداته منتهية قبل 2026 — بيتحسبوا في العمود لكن مذكورين هنا.', 'كل شهاداته منتهية قبل 2026، وبيتحسبوا في العمود لكن مذكورين هنا.'),
    ('of which list only certificates that ended before 2026 — counted in the column and flagged here.',
     'of which list only certificates that ended before 2026; they are counted in the column and flagged here.'),
    ('وكلها لها تاريخ إغلاق — يعني الحقل والوصف متسقين، والحقل هو اللي اتحسب.', 'وكلها لها تاريخ إغلاق، يعني الحقل والوصف متسقين، والحقل هو اللي اتحسب.'),
    ('and all of them carry a closure date — the field and the text agree, and the field is what was counted.',
     'and all of them carry a closure date; the field and the text agree, and the field is what was counted.'),
    ('"26 December 2026 (pages /terms and /data)"', '"2026-12-26 (pages /terms and /data)"'),
])

patch("app5.js", [
    ('"المصدر: re3data.org — سجل مستودعات بيانات البحث · الترخيص: CC0 1.0 للسجلات · سُحبت البيانات 26 ديسمبر 2026"',
     '"المصدر: re3data.org، سجل مستودعات بيانات البحث · الترخيص: CC0 1.0 للسجلات · سُحبت البيانات 26 ديسمبر 2026"'),
    ('"Source: re3data.org — Registry of Research Data Repositories · Licence: CC0 1.0 for the entries · Data pulled 26 December 2026"',
     '"Source: re3data.org, Registry of Research Data Repositories · Licence: CC0 1.0 for the entries · Data pulled 26 December 2026"'),
])
print("done")
