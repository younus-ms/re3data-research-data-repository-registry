import os, re
RAW = "."
strict = re.compile(r"<r3d:endDate>\s*<r3d:(offline|closed)>(\d{4})")
loose = re.compile(r"<r3d:endDate>[\s\S]{0,120}?<r3d:(offline|closed)>\s*(\d{4})")
only_loose = []
counts = {"strict": 0, "loose": 0}
for f in sorted(os.listdir(RAW)):
    if not f.endswith(".xml"):
        continue
    s = open(os.path.join(RAW, f), encoding="utf-8").read()
    a = strict.search(s)
    b = loose.search(s)
    if a:
        counts["strict"] += 1
    if b:
        counts["loose"] += 1
    if b and not a:
        only_loose.append((f, s[s.find("<r3d:endDate>"):s.find("<r3d:endDate>") + 90].replace("\n", " ")))
print(counts, len(only_loose))
for x in only_loose[:12]:
    print(x)
