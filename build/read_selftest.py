import re, json, sys

path = sys.argv[1] if len(sys.argv) > 1 else "/tmp/dom.html"
s = open(path, encoding="utf-8").read()
i = s.find('id="selftest"')
print("selftest index", i)
if i > 0:
    j = s.find(">", i)
    k = s.find("</pre>", j)
    txt = s[j + 1:k]
    print("len", len(txt))
    body = txt[len("SELFTEST "):]
    try:
        rep = json.loads(body)
        print(json.dumps(rep, indent=1, ensure_ascii=False)[:4000])
    except Exception as e:
        print("parse error", e)
        print(txt[:2000])
print("kpi cards", s.count('class="card kpi'))
print("ana cards", s.count('<section class="ana"'))
