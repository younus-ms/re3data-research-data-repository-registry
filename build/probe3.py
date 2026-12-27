import os, re, json
from collections import Counter
RAW = "."
strict = re.compile(r"<r3d:endDate>\s*<r3d:(offline|closed)>(\d{4})")
years = Counter()
odd = []
for f in sorted(os.listdir(RAW)):
    if not f.endswith(".xml"):
        continue
    s = open(os.path.join(RAW, f), encoding="utf-8").read()
    m = strict.search(s)
    if not m:
        continue
    years[m.group(2)] += 1
    blk = s[s.find("<r3d:endDate>"):s.find("</r3d:endDate>") + 14]
    if len(re.findall(r"<r3d:(offline|closed)>", blk)) > 1:
        odd.append((f, " ".join(blk.split())[:140]))
print(sorted(years.items(), key=lambda kv: -kv[1]))
print("multi-value blocks:", len(odd))
for x in odd[:8]:
    print(x)
