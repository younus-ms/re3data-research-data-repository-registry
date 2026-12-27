import json
s = open('/tmp/dom.html', encoding='utf-8').read()
i = s.find('id="selftest"')
j = s.find('>', i)
k = s.find('</pre>', j)
rep = json.loads(s[j + 1:k][len('SELFTEST '):])
print("counts:", rep['counts'])
print("errors:", len(rep['errors']), rep['errors'][:3])
for lg in ("ar", "en"):
    r = rep['langs'][lg]
    print(lg, "analyses", r['analyses'], "details", r['details'], "charts", r['charts'], "tables", r['tables'], "empties", r['empties'])
