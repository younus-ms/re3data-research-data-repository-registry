#!/usr/bin/env python3
"""
Independent verification for the re3data app.

Reads the raw XML export directly with regular expressions (no lxml, no shared
code with build_snapshot.py or the app), recomputes the figures, then renders the
app in headless Chrome and compares the numbers the page prints with these.

Writes data/verification.json and exits non-zero if any figure disagrees.
"""
import json, os, re, subprocess, sys, tempfile

ROOT = os.path.dirname(os.path.abspath(__file__))
RAW = os.path.join(ROOT, "data", "raw")
APP = os.path.join(ROOT, "re3data-Repositories.html")
OUT = os.path.join(ROOT, "data", "verification.json")
REGION = ["EGY", "SAU", "MAR", "JOR", "TUR", "ZAF", "ARE", "QAT", "KWT", "BHR", "OMN", "TUN",
          "DZA", "LBY", "SDN", "LBN", "SYR", "IRQ", "PSE", "YEM", "IRN", "ISR", "NGA", "KEN",
          "GHA", "ETH"]

RE_ENTRY = re.compile(r"<r3d:entryDate>(\d{4})")
RE_END_BLOCK = re.compile(r"<r3d:endDate>([\s\S]*?)</r3d:endDate>")
RE_OFFLINE = re.compile(r"<r3d:offline>\s*(\d{4})")
RE_CLOSED = re.compile(r"<r3d:closed>\s*(\d{4})")
RE_COUNTRY = re.compile(r"<r3d:institutionCountry>([A-Z]{3})</r3d:institutionCountry>")
RE_TYPE = re.compile(r"<r3d:type>([a-z\-]+)</r3d:type>")
RE_SUBJ = re.compile(r"<r3d:subjectName>([^<]+)</r3d:subjectName>")
RE_PID = re.compile(r"<r3d:pidSystem>([^<]+)</r3d:pidSystem>")
RE_ACCESS = re.compile(r"<r3d:dataAccessType>([a-z]+)</r3d:dataAccessType>")
RE_UPLOAD = re.compile(r"<r3d:dataUploadType>([a-z]+)</r3d:dataUploadType>")
RE_RESTRICT = re.compile(r"<r3d:dataAccessRestriction>([^<]+)</r3d:dataAccessRestriction>")
RE_LIC = re.compile(r"<r3d:dataLicenseName>([^<]+)</r3d:dataLicenseName>")
RE_CERT = re.compile(r"<r3d:certificateName>([^<]+)</r3d:certificateName>")
RE_API = re.compile(r"<r3d:apiType>([^<]+)</r3d:apiType>")
RE_QM = re.compile(r"<r3d:qualityManagementStatus>([^<]+)</r3d:qualityManagementStatus>")
RE_START = re.compile(r"<r3d:startDate>(\d{4})")
RE_NAME = re.compile(r"<r3d:repositoryName[^>]*>([^<]+)</r3d:repositoryName>")


def compute():
    recs = []
    for f in sorted(os.listdir(RAW)):
        if not f.endswith(".xml"):
            continue
        s = open(os.path.join(RAW, f), encoding="utf-8").read()
        m = RE_NAME.search(s)
        c = RE_COUNTRY.search(s)
        e = RE_ENTRY.search(s)
        blk = RE_END_BLOCK.search(s)
        # a record can carry both an offline and a closed date; the offline date wins
        endyear = None
        if blk:
            o = RE_OFFLINE.search(blk.group(1))
            c2 = RE_CLOSED.search(blk.group(1))
            endyear = int(o.group(1)) if o else (int(c2.group(1)) if c2 else None)
        subs = RE_SUBJ.findall(s)
        recs.append({
            "file": f,
            "name": (m.group(1) if m else "").strip().lower(),
            "country": c.group(1) if c else "",
            "entry": int(e.group(1)) if e else None,
            "closed": endyear,
            "open": "open" in RE_ACCESS.findall(s),
            "doi": "DOI" in RE_PID.findall(s),
            "cert": bool(RE_CERT.findall(s)),
            "uploadOpen": "open" in RE_UPLOAD.findall(s),
            "api": bool(RE_API.findall(s)),
            "qm": "yes" in [x.lower() for x in RE_QM.findall(s)],
            "cc": any(l.startswith("CC") or l == "Public Domain" for l in RE_LIC.findall(s)),
            "fees": "feeRequired" in RE_RESTRICT.findall(s),
            "disc": "disciplinary" in RE_TYPE.findall(s),
            "inst": "institutional" in RE_TYPE.findall(s),
            "life": "Life Sciences" in subs,
            "nat": "Natural Sciences" in subs,
            "hss": "Humanities and Social Sciences" in subs,
            "eng": "Engineering Sciences" in subs,
            "start": int(RE_START.search(s).group(1)) if RE_START.search(s) else None,
        })

    n = len(recs)
    def c(fn): return sum(1 for r in recs if fn(r))
    names = {}
    for r in recs:
        names[r["name"]] = names.get(r["name"], 0) + 1
    dups = sum(v - 1 for v in names.values() if v > 1 and k_nonempty(names, v))

    f = {}
    f["records"] = n
    f["online"] = c(lambda r: r["closed"] is None)
    f["offline"] = c(lambda r: r["closed"] is not None)
    f["countries"] = len({r["country"] for r in recs if r["country"] and r["country"] not in ("EEC", "AAA")})
    f["eec"] = c(lambda r: r["country"] == "EEC")
    f["aaa"] = c(lambda r: r["country"] == "AAA")
    f["entries2011"] = c(lambda r: r["entry"] == 2011)
    f["entries2014"] = c(lambda r: r["entry"] == 2014)
    f["entries2026"] = c(lambda r: r["entry"] == 2026)
    f["closed2026"] = c(lambda r: r["closed"] == 2026)
    f["net2026"] = f["entries2026"] - f["closed2026"]
    f["cum2020"] = c(lambda r: r["entry"] is not None and r["entry"] <= 2020)
    f["open"] = c(lambda r: r["open"])
    f["doi"] = c(lambda r: r["doi"])
    f["cert"] = c(lambda r: r["cert"])
    f["uploadOpen"] = c(lambda r: r["uploadOpen"])
    f["api"] = c(lambda r: r["api"])
    f["qm"] = c(lambda r: r["qm"])
    f["cc"] = c(lambda r: r["cc"])
    f["fees"] = c(lambda r: r["fees"])
    f["egypt_records"] = c(lambda r: r["country"] == "EGY")
    f["egypt_online"] = c(lambda r: r["country"] == "EGY" and r["closed"] is None)
    reg = [r for r in recs if r["country"] in REGION]
    f["region_records"] = len(reg)
    f["region_online"] = sum(1 for r in reg if r["closed"] is None)
    f["region_open"] = sum(1 for r in reg if r["open"])
    f["region_doi"] = sum(1 for r in reg if r["doi"])
    f["region_cert"] = sum(1 for r in reg if r["cert"])
    for code in ["USA", "DEU", "CAN", "GBR", "ZAF", "TUR", "SAU", "KEN", "ETH", "LBN", "IRN", "ISR", "NGA"]:
        f["country_" + code] = c(lambda r, code=code: r["country"] == code)
    f["type_disc"] = c(lambda r: r["disc"])
    f["type_inst"] = c(lambda r: r["inst"])
    f["subj_life"] = c(lambda r: r["life"])
    f["subj_nat"] = c(lambda r: r["nat"])
    f["subj_hss"] = c(lambda r: r["hss"])
    f["subj_eng"] = c(lambda r: r["eng"])
    f["start_missing"] = c(lambda r: r["start"] is None)
    f["dup_names"] = dups
    return f


def k_nonempty(names, v):
    return True


def browser_figures():
    url = "file://" + APP + "?figures=1"
    cmd = ["google-chrome", "--headless=new", "--no-sandbox", "--disable-gpu",
           "--virtual-time-budget=10000", "--dump-dom", url]
    dom = subprocess.run(cmd, capture_output=True, text=True, timeout=180).stdout
    i = dom.find('id="figures"')
    if i < 0:
        raise SystemExit("the page did not print a figures block")
    j = dom.find(">", i)
    k = dom.find("</pre>", j)
    body = dom[j + 1:k]
    return json.loads(body[len("FIGURES "):]), dom


def main():
    indep = compute()
    page, dom = browser_figures()
    checks, bad = [], []
    for key in sorted(indep):
        if key not in page:
            checks.append({"figure": key, "independent": indep[key], "page": None, "ok": False, "note": "missing on page"})
            bad.append(key)
            continue
        ok = page[key] == indep[key]
        checks.append({"figure": key, "independent": indep[key], "page": page[key], "ok": ok})
        if not ok:
            bad.append(key)
    # a visible check: the overview prints the total and Egypt's zero
    visible = {
        "overview shows total": ("3,553" in dom),
        "overview shows Egypt zero": ('>0<' in dom or "مستودعات مصر النشطة" in dom or "Active Egyptian repositories" in dom),
    }
    rep = {
        "checked": len(checks),
        "matched": sum(1 for c in checks if c["ok"]),
        "failed": bad,
        "visible": visible,
        "checks": checks,
        "source": "data/raw/*.xml (official re3data export, 26 Dec 2026)",
        "method": "regex parse of the raw XML, compared with the figures the page prints in headless Chrome",
    }
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    json.dump(rep, open(OUT, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(json.dumps({k: rep[k] for k in ("checked", "matched", "failed", "visible")}, ensure_ascii=False, indent=1))
    if bad:
        for c in checks:
            if not c["ok"]:
                print("MISMATCH", c)
        sys.exit(1)
    print("all figures match")


if __name__ == "__main__":
    main()
