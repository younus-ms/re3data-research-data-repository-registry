import os, re
RAW = "."
bad = []
noc = []
for f in sorted(os.listdir(RAW)):
    if not f.endswith(".xml"):
        continue
    s = open(os.path.join(RAW, f), encoding="utf-8").read()
    m = re.search(r"<r3d:startDate>(.*?)</r3d:startDate>", s)
    if m:
        v = m.group(1).strip()
        if not re.match(r"^\d{4}", v):
            bad.append((f, v))
    if "<r3d:institution>" not in s:
        noc.append(f)
print("non-numeric startDate:", bad)
print("records without institution:", noc)
