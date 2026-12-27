import re, os
B = "."

def rw(f, fn):
    p = os.path.join(B, f)
    s = open(p, encoding="utf-8").read()
    s2 = fn(s)
    open(p, "w", encoding="utf-8").write(s2)
    print(f, "changed" if s2 != s else "unchanged")

# 1) table(): accept pre-built <td> cells
def f1(s):
    old = '''    rows.map(function (r) { return "<tr>" + r.map(function (c) { return "<td>" + c + "</td>"; }).join("") + "</tr>"; }).join("") +'''
    new = '''    rows.map(function (r) {
      return "<tr>" + r.map(function (c) {
        var x = String(c);
        return x.slice(0, 3) === "<td" ? x : "<td>" + x + "</td>";
      }).join("") + "</tr>";
    }).join("") +'''
    assert old in s
    return s.replace(old, new)

rw("app1.js", f1)

# 2) distVal: fall back to EXTRA distributions
def f2(s):
    old = '''function distVal(key, name) {
  var a = DIST[key].filter(function (x) { return x[0] === name; })[0];
  return a ? a[1] : 0;
}'''
    new = '''function distVal(key, name) {
  var src = DIST[key] || (EXTRA && EXTRA[key]) || [];
  var a = src.filter(function (x) { return x[0] === name; })[0];
  return a ? a[1] : 0;
}'''
    assert old in s
    s = s.replace(old, new)
    # 3) drop dead code in analysis 30
    s = s.replace('''    var none = distVal("pids", "none");
    var noField = cnt(function (r) { return r[6] === 0 && !hasPidField(r); });''',
                  '''    var none = distVal("pids", "none");''')
    s = s.replace('''
function hasPidField(r) { return r[6] === 1 || (D.pidNone && D.pidNone[r[0]]); }
''', "\n")
    return s

rw("ana3.js", f2)

# 4) analysis 38: replace the placeholder "both" card with a real figure
def f4(s):
    old = '''        figCard(t("الاتنين", "Both"), fmt(cnt(function (r) { return r[4] !== "" && D.regionRepos.length >= 0 && false; }) || 0), "", "")'''
    new = '''        figCard(t("بلا نوع مزوّد", "No provider type"), fmt(N - Math.max(dp, sp)), "", pctOf(N - Math.max(dp, sp), N) + "%")'''
    assert old in s
    return s.replace(old, new)

rw("ana4.js", f4)

# 5) analysis 44 unused var, 52 FL.online
def f5(s):
    s = s.replace('''    var counts = subs.map(function (s) { return rr.filter(function (r) { return false; }).length; });
''', "")
    s = s.replace("num(FL.online)", "num(N - FL_offline())")
    return s

rw("ana5.js", f5)

# 6) prose em dashes -> comma / period (keep the "—" placeholder inside table cells)
def f6(s):
    reps = [
        ('<td><b>CC0 1.0</b> — ' + 'x', 'unused'),
    ]
    return s

# targeted prose fixes
def fix_dash(path, pairs):
    s = open(path, encoding="utf-8").read()
    for a, b in pairs:
        if a in s:
            s = s.replace(a, b)
    open(path, "w", encoding="utf-8").write(s)

fix_dash(os.path.join(B, "app4.js"), [
    ('<b>CC0 1.0</b> — ', '<b>CC0 1.0</b>: '),
    ('<b>CC BY 4.0</b> — ', '<b>CC BY 4.0</b>: '),
    ('26 December 2026 — /terms, /data', '26 December 2026 (pages /terms and /data)'),
])
fix_dash(os.path.join(B, "ana5.js"), [
    ("83 إغلاقاً في 2026 مقابل 45 في 2025 — زيادة 84%", "83 إغلاقاً في 2026 مقابل 45 في 2025، بزيادة 84%"),
])
print("done")
