import os
B = "."
R = "."

def patch(path, pairs):
    s = open(path, encoding="utf-8").read()
    for a, b in pairs:
        if a not in s:
            print("MISS", os.path.basename(path), a[:70])
        s = s.replace(a, b)
    open(path, "w", encoding="utf-8").write(s)

patch(os.path.join(B, "app2.js"), [
    ('["52 تحليلاً مرقّماً، كل واحد بيحسب أرقامه من نفس البيانات المخزّنة، وبيعرض المعادلة بالأرقام الحقيقية والافتراض والخلاصة المكتوبة.",\n    "52 numbered analyses, each computing its own figures from the same stored data and showing the formula with real numbers, the assumption, and a written conclusion."]',
     '["104 تحليلاً مرقّماً، كل واحد بيحسب أرقامه من نفس البيانات المخزّنة، وبيعرض المعادلة بالأرقام الحقيقية والافتراض والخلاصة المكتوبة.",\n    "104 numbered analyses, each computing its own figures from the same stored data and showing the formula with real numbers, the assumption, and a written conclusion."]'),
    ('["التفاصيل هي اللي بتوضح الصورة: الرقم الإجمالي بيقول 3,553، لكن التحليل رقم 10 بيقول إن 28% من اللي اتضافوا في 2014 قفلوا خلاص.",\n    "Detail is what shows the picture: the total says 3,553, but analysis 10 says 28% of what was added in 2014 has already closed."]',
     '["التفاصيل هي اللي بتوضح الصورة: الرقم الإجمالي بيقول 3,553، لكن التحليل رقم 10 بيقول إن 28% من اللي اتضافوا في 2014 قفلوا خلاص، والتحليل 52 بيحسب صافي 2026 بـ10 سجلات فقط.",\n    "Detail is what shows the picture: the total says 3,553, but analysis 10 says 28% of what was added in 2014 has already closed, and analysis 52 puts the 2026 net at ten records."]'),
])

patch(os.path.join(R, "README.md"), [
    ("**52 تحليلاً مرقّماً** في 6 أقسام", "**104 تحليلاً مرقّماً** في 6 أقسام"),
    ("| التحليلات | **52 تحليلاً مرقّماً** في 6 أقسام، كل واحد بأرقامه ومعادلته وافتراضه وخلاصته |",
     "| التحليلات | **104 تحليلاً مرقّماً** في 6 أقسام، كل واحد بأرقامه ومعادلته وافتراضه وخلاصته المستخلصة من البيانات |"),
    ("- **52 تحليلاً مرقّماً** في 6 أقسام: السجل نفسه، مصر والمنطقة، الانفتاح والوصول، البنية التحتية، التخصص والجغرافيا، الزمن والجودة.",
     "- **104 تحليلاً مرقّماً** في 6 أقسام: السجل نفسه، مصر والمنطقة، الانفتاح والوصول، البنية التحتية، التخصص والجغرافيا، الزمن والجودة. كل تحليل بينتهي بخلاصة مستخلصة من أرقامه، مش وصفاً لها."),
    ("**0 أخطاء JavaScript**، 52 تحليلاً في كل لغة، 25 رسماً، 19 جدولاً.",
     "**0 أخطاء JavaScript**، 104 تحليلاً في كل لغة، 27 رسماً، 37 جدولاً."),
    ("| Analyses | **52 numbered analyses** in six sections, each with its figures, formula, assumption and conclusion |",
     "| Analyses | **104 numbered analyses** in six sections, each with its figures, formula, assumption and a conclusion drawn from the data |"),
    ("- **52 numbered analyses** in six sections: the registry itself, Egypt and the region, openness and access, infrastructure, subjects and geography, time and quality.",
     "- **104 numbered analyses** in six sections: the registry itself, Egypt and the region, openness and access, infrastructure, subjects and geography, time and quality. Each ends with a conclusion drawn from its own figures, not a restatement of them."),
    ("**zero JavaScript errors**, 52 analyses per language, 25 charts, 19 tables.",
     "**zero JavaScript errors**, 104 analyses per language, 27 charts, 37 tables."),
    ("build/ana1..ana5.js         التحليلات الـ52", "build/ana1..ana8.js         التحليلات الـ104"),
])

patch(os.path.join(R, "LOG.md"), [
    ("Single self-contained HTML (~724 KB): shell + CSS + engine + 52 analyses + the snapshot embedded as JSON.",
     "Single self-contained HTML (~841 KB): shell + CSS + engine + 104 analyses + the snapshot embedded as JSON."),
    ("- 37 plain explanations on screens, charts, tables and controls, plus 52 on the analyses: every one has all four parts in both languages.",
     "- 37 plain explanations on screens, charts, tables and controls, plus 104 on the analyses: every one has all four parts in both languages."),
    ("- Six screens: overview, series, comparison, simulation, 52 analyses, sources and method.",
     "- Six screens: overview, series, comparison, simulation, 104 analyses, sources and method."),
    ("1. **Self-test in headless Chrome:** 0 JS errors; 6 screens × 2 languages; 52 analyses rendered in each language; 52 explanation blocks per language; 25 charts; 19 tables; 160 control steps; no empty screen.",
     "1. **Self-test in headless Chrome:** 0 JS errors; 6 screens × 2 languages; 104 analyses rendered in each language; 104 explanation blocks per language; 27 charts; 37 tables; 264 control steps; no empty screen."),
    ("- `re3data-Repositories.html`, `README.md`, `LOG.md`, `CODE-GUIDE.md`, `shots/` (12 PNG), `build/` (shell, css, app1–5, ana1–5, build_snapshot.py, checks.py, build.py)",
     "- `re3data-Repositories.html`, `README.md`, `LOG.md`, `CODE-GUIDE.md`, `shots/` (12 PNG), `build/` (shell, css, app1–5, ana1–8, build_snapshot.py, checks.py, build.py)"),
    ("- `ana1` — 1–10, the registry itself.", "- `ana1` — 1–10, the registry itself. `ana6` — 53–68, growth over time and the region in depth. `ana7` — 69–83, openness, licences and access conditions. `ana8` — 84–104, metadata, breadth, freshness, closures and the closing scorecards."),
])

patch(os.path.join(R, "CODE-GUIDE.md"), [
    ("- 52 numbered analyses", "- 104 numbered analyses"),
    ("`app.css` adds what this source needs", "`app.css` adds what this source needs"),
    ("- `ana5` — 41–52, subjects, time, quality and the Egypt scorecard.",
     "- `ana5` — 41–52, subjects, time, quality and the Egypt scorecard.\n- `ana6` — 53–68, annual growth, concentration over time and the region in depth.\n- `ana7` — 69–83, openness by type and subject, licences, fees and conditions.\n- `ana8` — 84–104, metadata, breadth, freshness, closures and the closing scorecards."),
])
print("docs patched")
