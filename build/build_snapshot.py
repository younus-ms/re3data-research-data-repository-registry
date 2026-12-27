#!/usr/bin/env python3
"""
Build the re3data snapshot from the official daily data export.

Raw input: re3data-repositories.zip downloaded from
  https://www.re3data.org/export/re3data-repositories.zip
(one XML file per repository, re3data metadata schema 4.0)

Output: data/snapshot.json  (embedded verbatim into the single-file app)
"""
import json, os, re, sys, zipfile, io
from collections import Counter, defaultdict
from lxml import etree

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
RAW = os.path.join(ROOT, "data", "raw")
OUT = os.path.join(ROOT, "data", "snapshot.json")
NS = {"r3d": "http://www.re3data.org/schema/4-0"}

# The peer / neighbourhood set the pilots use, plus the wider Arab region.
REGION = [
    ("EGY", "Egypt", "مصر"),
    ("SAU", "Saudi Arabia", "السعودية"),
    ("MAR", "Morocco", "المغرب"),
    ("JOR", "Jordan", "الأردن"),
    ("TUR", "Türkiye", "تركيا"),
    ("ZAF", "South Africa", "جنوب أفريقيا"),
    ("ARE", "United Arab Emirates", "الإمارات"),
    ("QAT", "Qatar", "قطر"),
    ("KWT", "Kuwait", "الكويت"),
    ("BHR", "Bahrain", "البحرين"),
    ("OMN", "Oman", "عُمان"),
    ("TUN", "Tunisia", "تونس"),
    ("DZA", "Algeria", "الجزائر"),
    ("LBY", "Libya", "ليبيا"),
    ("SDN", "Sudan", "السودان"),
    ("LBN", "Lebanon", "لبنان"),
    ("SYR", "Syria", "سوريا"),
    ("IRQ", "Iraq", "العراق"),
    ("PSE", "Palestine", "فلسطين"),
    ("YEM", "Yemen", "اليمن"),
    ("IRN", "Iran", "إيران"),
    ("ISR", "Israel", "إسرائيل"),
    ("NGA", "Nigeria", "نيجيريا"),
    ("KEN", "Kenya", "كينيا"),
    ("GHA", "Ghana", "غانا"),
    ("ETH", "Ethiopia", "إثيوبيا"),
]
REGION_CODES = [c for c, _, _ in REGION]


def txt(el):
    return (el.text or "").strip() if el is not None else ""


def all_txt(node, path):
    return [txt(e) for e in node.findall(path, NS) if txt(e)]


def first_txt(node, path):
    v = all_txt(node, path)
    return v[0] if v else ""


def parse(path):
    tree = etree.parse(path)
    repo = tree.find(".//r3d:repository", NS)
    if repo is None:
        return None
    rec = {}
    rec["id"] = first_txt(repo, "r3d:identifiers/r3d:re3data")
    rec["doi"] = first_txt(repo, "r3d:identifiers/r3d:doi")
    names = repo.findall("r3d:repositoryName", NS)
    rec["name"] = ""
    for n in names:
        if n.get("language") == "eng":
            rec["name"] = txt(n)
            break
    if not rec["name"] and names:
        rec["name"] = txt(names[0])
    rec["url"] = first_txt(repo, "r3d:repositoryUrl")
    rec["desc"] = first_txt(repo, "r3d:description")[:400]
    rec["types"] = all_txt(repo, "r3d:type")
    rec["providerTypes"] = all_txt(repo, "r3d:providerType")
    rec["contentTypes"] = all_txt(repo, "r3d:contentType/r3d:contentTypeName")
    rec["langs"] = all_txt(repo, "r3d:repositoryLanguage")
    rec["keywords"] = all_txt(repo, "r3d:keyword")
    subs = []
    subs_top = []
    for s in repo.findall("r3d:subject", NS):
        sid = first_txt(s, "r3d:subjectId")
        sname = first_txt(s, "r3d:subjectName")
        if sname:
            subs.append(sname)
        if sid and len(sid) == 1:
            subs_top.append(sname)
    rec["subjects"] = subs
    rec["subjectsTop"] = subs_top
    insts = []
    for i in repo.findall("r3d:institution", NS):
        insts.append({
            "name": first_txt(i, "r3d:institutionName"),
            "country": first_txt(i, "r3d:institutionCountry"),
            "type": first_txt(i, "r3d:institutionType"),
            "resp": all_txt(i, "r3d:responsibilityType"),
        })
    rec["insts"] = insts
    rec["country"] = insts[0]["country"] if insts else ""
    rec["countries"] = sorted({i["country"] for i in insts if i["country"]})
    rec["instTypes"] = sorted({i["type"] for i in insts if i["type"]})
    rec["startDate"] = first_txt(repo, "r3d:startDate")[:10]
    rec["endDate"] = first_txt(repo, "r3d:endDate/r3d:offline")[:10] or first_txt(repo, "r3d:endDate/r3d:closed")[:10]
    rec["endKind"] = "offline" if repo.find("r3d:endDate/r3d:offline", NS) is not None else ("closed" if repo.find("r3d:endDate/r3d:closed", NS) is not None else "")
    rec["entryDate"] = first_txt(repo, "r3d:entryDate")[:10]
    rec["lastUpdate"] = first_txt(repo, "r3d:lastUpdate")[:10]
    rec["dbAccess"] = first_txt(repo, "r3d:databaseAccess/r3d:databaseAccessType")
    rec["dataAccess"] = all_txt(repo, "r3d:dataAccess/r3d:dataAccessType")
    rec["dataAccessRestrictions"] = all_txt(repo, "r3d:dataAccess/r3d:dataAccessRestriction")
    rec["dataUpload"] = all_txt(repo, "r3d:dataUpload/r3d:dataUploadType")
    rec["dataLicenses"] = all_txt(repo, "r3d:dataLicense/r3d:dataLicenseName")
    rec["dbLicenses"] = all_txt(repo, "r3d:databaseLicense/r3d:databaseLicenseName")
    rec["software"] = all_txt(repo, "r3d:software")
    rec["apiTypes"] = all_txt(repo, "r3d:api/r3d:apiType")
    rec["pidSystems"] = all_txt(repo, "r3d:pidSystem")
    rec["certificates"] = [txt(c) for c in repo.findall("r3d:certificate/r3d:certificateName", NS)]
    cends = [txt(c) for c in repo.findall("r3d:certificate/r3d:certificateEndDate", NS)]
    cyrs = [int(c[:4]) for c in cends if c and c[:4].isdigit()]
    rec["certExpired"] = 1 if (rec["certificates"] and len(cyrs) == len(rec["certificates"]) and max(cyrs) < 2026) else 0
    rec["metadataStandards"] = all_txt(repo, "r3d:metadataStandard/r3d:metadataStandardName")
    rec["qmStatus"] = first_txt(repo, "r3d:qualityManagement/r3d:qualityManagementStatus")
    rec["policies"] = len(repo.findall("r3d:policy", NS))
    rec["enhancedPub"] = first_txt(repo, "r3d:enhancedPublication")
    rec["metrics"] = all_txt(repo, "r3d:metrics/r3d:metricName")
    rec["funders"] = [txt(f) for f in repo.findall("r3d:fundingInformation/r3d:funderName", NS)]
    return rec


def main():
    files = sorted(f for f in os.listdir(RAW) if f.endswith(".xml"))
    recs = []
    for f in files:
        r = parse(os.path.join(RAW, f))
        if r and r["id"]:
            recs.append(r)
    recs.sort(key=lambda r: r["id"])

    def yr(d):
        return int(d[:4]) if d and len(d) >= 4 and d[:4].isdigit() else None

    # ---------- derived flags ----------
    for r in recs:
        r["entryYear"] = yr(r["entryDate"])
        r["updateYear"] = yr(r["lastUpdate"])
        r["startYear"] = yr(r["startDate"])
        r["endYear"] = yr(r["endDate"])
        r["online"] = 1 if not r["endDate"] else 0
        r["openData"] = 1 if "open" in r["dataAccess"] else 0
        r["restricted"] = 1 if "restricted" in r["dataAccess"] else 0
        r["closedData"] = 1 if "closed" in r["dataAccess"] else 0
        r["hasDOI"] = 1 if any(p.upper().startswith("DOI") for p in r["pidSystems"]) else 0
        r["anyPID"] = 1 if any(p.lower() != "none" for p in r["pidSystems"]) else 0
        r["cert"] = 1 if r["certificates"] else 0
        r["api"] = 1 if r["apiTypes"] else 0
        r["oai"] = 1 if any("OAI" in a for a in r["apiTypes"]) else 0
        r["qm"] = 1 if r["qmStatus"].lower() == "yes" else 0
        r["institutional"] = 1 if "institutional" in r["types"] else 0
        r["disciplinary"] = 1 if "disciplinary" in r["types"] else 0
        r["openUpload"] = 1 if "open" in r["dataUpload"] else 0
        r["licCC"] = 1 if any(l.startswith("CC") or l == "Public Domain" for l in r["dataLicenses"]) else 0
        r["fees"] = 1 if any("fee" in x.lower() for x in r["dataAccessRestrictions"]) else 0

    n = len(recs)
    online = [r for r in recs if r["online"]]

    # ---------- yearly series ----------
    years = list(range(2010, 2027))
    entries_all = Counter(r["entryYear"] for r in recs if r["entryYear"])
    entries_online = Counter(r["entryYear"] for r in online if r["entryYear"])
    updates = Counter(r["updateYear"] for r in recs if r["updateYear"])
    starts = Counter(r["startYear"] for r in recs if r["startYear"] and r["startYear"] >= 1990)
    ends = Counter(r["endYear"] for r in recs if r["endYear"])

    cum = []
    t = 0
    for y in years:
        t += entries_all.get(y, 0)
        cum.append(t)

    # per-country yearly entries for the region
    region_series = {}
    for code in REGION_CODES:
        c = Counter(r["entryYear"] for r in recs if r["country"] == code and r["entryYear"])
        region_series[code] = [c.get(y, 0) for y in years]

    # ---------- country aggregates ----------
    by_country = defaultdict(list)
    for r in recs:
        if r["country"]:
            by_country[r["country"]].append(r)
    countries = []
    for code, rs in by_country.items():
        countries.append({
            "code": code,
            "repos": len(rs),
            "online": sum(r["online"] for r in rs),
            "open": sum(r["openData"] for r in rs),
            "doi": sum(r["hasDOI"] for r in rs),
            "cert": sum(r["cert"] for r in rs),
            "inst": sum(r["institutional"] for r in rs),
            "disc": sum(r["disciplinary"] for r in rs),
            "api": sum(r["api"] for r in rs),
            "lastEntry": max([r["entryDate"] for r in rs if r["entryDate"]] or [""]),
            "firstEntry": min([r["entryDate"] for r in rs if r["entryDate"]] or [""]),
        })
    countries.sort(key=lambda c: (-c["repos"], c["code"]))

    # ---------- distributions ----------
    def dist(key, flag=None, only_online=False, topn=0):
        src = online if only_online else recs
        c = Counter()
        for r in src:
            v = r[key]
            if isinstance(v, list):
                for x in v:
                    if x:
                        c[x] += 1
            elif v:
                c[v] += 1
        items = sorted(c.items(), key=lambda kv: (-kv[1], kv[0]))
        if topn:
            items = items[:topn]
        return items

    subjects_top = Counter()
    for r in recs:
        for s in r["subjectsTop"]:
            subjects_top[s] += 1
    content = Counter()
    for r in recs:
        for c in r["contentTypes"]:
            content[c] += 1
    pids = Counter()
    for r in recs:
        for p in r["pidSystems"]:
            pids[p] += 1
    soft = Counter()
    for r in recs:
        for s in r["software"]:
            soft[s] += 1
    certs = Counter()
    for r in recs:
        for c in r["certificates"]:
            certs[c] += 1
    lic = Counter()
    for r in recs:
        for l in r["dataLicenses"]:
            lic[l] += 1
    mdstd = Counter()
    for r in recs:
        for m in r["metadataStandards"]:
            mdstd[m] += 1
    apis = Counter()
    for r in recs:
        for a in r["apiTypes"]:
            apis[a] += 1
    itypes = Counter()
    for r in recs:
        for i in r["instTypes"]:
            itypes[i] += 1
    langs = Counter()
    for r in recs:
        for l in r["langs"]:
            langs[l] += 1
    rtypes = Counter()
    for r in recs:
        for t_ in r["types"]:
            rtypes[t_] += 1
    access = Counter()
    for r in recs:
        for a in r["dataAccess"]:
            access[a] += 1

    # ---------- region repositories (full records, for the comparison table) ----------
    region_repos = []
    for r in recs:
        if r["country"] in REGION_CODES:
            region_repos.append({
                "id": r["id"], "name": r["name"], "country": r["country"],
                "url": r["url"], "year": r["entryYear"], "types": r["types"],
                "online": r["online"], "endDate": r["endDate"],
                "open": r["openData"], "doi": r["hasDOI"], "cert": r["cert"],
                "api": r["api"], "inst": r["institutional"], "disc": r["disciplinary"],
                "subjectsTop": r["subjectsTop"], "insts": [i["name"] for i in r["insts"]][:2],
                "pids": r["pidSystems"], "certs": r["certificates"],
                "startDate": r["startDate"],
            })

    # Egypt records: every record whose primary institution country is EGY
    egypt = [r for r in recs if r["country"] == "EGY"]

    # Records that mention Egypt in name/description/keywords but sit elsewhere
    egypt_mentions = []
    for r in recs:
        if r["country"] == "EGY":
            continue
        blob = (r["name"] + " " + r["desc"] + " " + " ".join(r["keywords"])).lower()
        if "egypt" in blob:
            egypt_mentions.append({
                "id": r["id"], "name": r["name"], "country": r["country"],
                "year": r["entryYear"], "url": r["url"],
                "where": "name" if "egypt" in r["name"].lower() else ("keyword" if any("egypt" in k.lower() for k in r["keywords"]) else "description"),
            })

    # ---------- compact repository list (all records) ----------
    # row schema (also used by verify.py's cross-check):
    # 0 id, 1 name, 2 country, 3 entryYear, 4 type, 5 open, 6 doi, 7 cert, 8 online,
    # 9 restricted, 10 uploadOpen, 11 api, 12 qm, 13 ccLicence, 14 nSubjects,
    # 15 startYear, 16 endYear, 17 updateYear, 18 nContent, 19 fees
    repo_index = []
    for r in recs:
        repo_index.append([
            r["id"], r["name"][:90], r["country"], r["entryYear"] or 0,
            (r["types"][0] if r["types"] else ""),
            1 if r["openData"] else 0, 1 if r["hasDOI"] else 0,
            1 if r["cert"] else 0, 1 if r["online"] else 0,
            1 if r["restricted"] else 0, 1 if r["openUpload"] else 0,
            1 if r["api"] else 0, 1 if r["qm"] else 0, 1 if r["licCC"] else 0,
            len(r["subjects"]), r["startYear"] or 0, r["endYear"] or 0, r["updateYear"] or 0,
            len(r["contentTypes"]), 1 if r["fees"] else 0,
            1 if any(c.lower() == "software" for c in r["contentTypes"]) else 0,
            1 if len(r["subjectsTop"]) >= 2 else 0,
            1 if r["certExpired"] else 0,
            1 if r["metadataStandards"] else 0,
        ])

    # ---------- per-country subject and per-type cross tabs ----------
    country_subjects = {}
    for code in by_country:
        rs = by_country[code]
        row = []
        for s in ["Life Sciences", "Natural Sciences", "Humanities and Social Sciences", "Engineering Sciences"]:
            row.append(sum(1 for r in rs if s in r["subjectsTop"]))
        country_subjects[code] = row
    type_stats = {}
    for t_ in ["disciplinary", "institutional", "other", "multidisciplinary", "governmental", "project-related"]:
        rs = [r for r in recs if t_ in r["types"]]
        type_stats[t_] = {
            "n": len(rs),
            "open": sum(r["openData"] for r in rs),
            "doi": sum(r["hasDOI"] for r in rs),
            "cert": sum(r["cert"] for r in rs),
            "api": sum(r["api"] for r in rs),
            "online": sum(r["online"] for r in rs),
        }
    subject_stats = {}
    for s in ["Life Sciences", "Natural Sciences", "Humanities and Social Sciences", "Engineering Sciences"]:
        rs = [r for r in recs if s in r["subjectsTop"]]
        subject_stats[s] = {
            "n": len(rs),
            "open": sum(r["openData"] for r in rs),
            "doi": sum(r["hasDOI"] for r in rs),
            "cert": sum(r["cert"] for r in rs),
        }

    # ---------- extra distributions used by the analyses ----------
    restrictions = Counter()
    for r in recs:
        for x in r["dataAccessRestrictions"]:
            restrictions[x] += 1
    providers = Counter()
    for r in recs:
        for x in r["providerTypes"]:
            providers[x] += 1
    kw = Counter()
    for r in recs:
        for k in r["keywords"]:
            kw[k] += 1
    cohort = []
    for y in years:
        rs = [r for r in recs if r["entryYear"] == y]
        cohort.append([y, len(rs), sum(1 for r in rs if not r["online"])])
    ara = [r for r in recs if "ara" in r["langs"]]

    snap = {
        "meta": {
            "source": "re3data.org — Registry of Research Data Repositories",
            "sourceUrl": "https://www.re3data.org/",
            "downloadUrl": "https://www.re3data.org/export/re3data-repositories.zip",
            "apiUrl": "https://www.re3data.org/api/v40/repositories",
            "schema": "re3data metadata schema 4.0 (August 2023), doi:10.48440/re3.014",
            "pulled": "2026-12-26",
            "pulledTime": "2026-12-26T19:28 EET",
            "licenceData": "CC0 1.0 Universal (public domain dedication) for the database entries",
            "licenceSite": "CC BY 4.0 for site content other than the database entries and logos",
            "commercial": "No commercial restriction: CC0 waives copyright, so reuse including commercial reuse is allowed. Attribution is not legally required under CC0; re3data asks that the service be cited.",
            "cite": "re3data.org — Registry of Research Data Repositories. https://doi.org/10.17616/R3D (accessed 2026-12-26)",
            "files": len(files),
            "records": n,
            "online": len(online),
            "offline": n - len(online),
            "years": years,
        },
        "years": years,
        "entries": [entries_all.get(y, 0) for y in years],
        "entriesOnline": [entries_online.get(y, 0) for y in years],
        "cumulative": cum,
        "updates": [updates.get(y, 0) for y in years],
        "starts": [[y, starts.get(y, 0)] for y in sorted(starts)],
        "ends": [[y, ends.get(y, 0)] for y in sorted(ends)],
        "region": [{"code": c, "en": e, "ar": a} for c, e, a in REGION],
        "regionSeries": region_series,
        "countries": countries,
        "countryCount": len(countries),
        "dist": {
            "types": dist("types"),
            "subjectsTop": sorted(subjects_top.items(), key=lambda kv: (-kv[1], kv[0])),
            "content": sorted(content.items(), key=lambda kv: (-kv[1], kv[0])),
            "pids": sorted(pids.items(), key=lambda kv: (-kv[1], kv[0])),
            "software": sorted(soft.items(), key=lambda kv: (-kv[1], kv[0]))[:25],
            "certs": sorted(certs.items(), key=lambda kv: (-kv[1], kv[0])),
            "licences": sorted(lic.items(), key=lambda kv: (-kv[1], kv[0]))[:20],
            "mdstd": sorted(mdstd.items(), key=lambda kv: (-kv[1], kv[0]))[:15],
            "apis": sorted(apis.items(), key=lambda kv: (-kv[1], kv[0])),
            "instTypes": sorted(itypes.items(), key=lambda kv: (-kv[1], kv[0])),
            "langs": sorted(langs.items(), key=lambda kv: (-kv[1], kv[0]))[:15],
            "access": sorted(access.items(), key=lambda kv: (-kv[1], kv[0])),
            "upload": sorted(Counter(u for r in recs for u in r["dataUpload"]).items(), key=lambda kv: -kv[1]),
        },
        "flags": {
            "open": sum(r["openData"] for r in recs),
            "restricted": sum(r["restricted"] for r in recs),
            "closedData": sum(r["closedData"] for r in recs),
            "doi": sum(r["hasDOI"] for r in recs),
            "anyPID": sum(r["anyPID"] for r in recs),
            "cert": sum(r["cert"] for r in recs),
            "api": sum(r["api"] for r in recs),
            "oai": sum(r["oai"] for r in recs),
            "qm": sum(r["qm"] for r in recs),
            "institutional": sum(r["institutional"] for r in recs),
            "disciplinary": sum(r["disciplinary"] for r in recs),
            "openUpload": sum(r["openUpload"] for r in recs),
            "noInst": sum(1 for r in recs if not r["insts"]),
            "noStart": sum(1 for r in recs if not r["startDate"]),
            "noLicence": sum(1 for r in recs if not r["dataLicenses"]),
            "noSubject": sum(1 for r in recs if not r["subjects"]),
        },
        "egypt": egypt,
        "egyptMentions": egypt_mentions,
        "regionRepos": region_repos,
        "repoIndex": repo_index,
        "extra": {
            "restrictions": sorted(restrictions.items(), key=lambda kv: (-kv[1], kv[0]))[:12],
            "providers": sorted(providers.items(), key=lambda kv: (-kv[1], kv[0])),
            "keywords": sorted(kw.items(), key=lambda kv: (-kv[1], kv[0]))[:24],
            "cohort": cohort,
            "arabicLang": len(ara),
            "countrySubjects": country_subjects,
            "typeStats": type_stats,
            "subjectStats": subject_stats,
            "certExpired": sum(r["certExpired"] for r in recs),
        },
    }

    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(snap, f, ensure_ascii=False, separators=(",", ":"))
    print("records", n, "online", len(online), "countries", len(countries))
    print("snapshot bytes", os.path.getsize(OUT))
    print("egypt", len(egypt), "mentions", len(egypt_mentions), "regionRepos", len(region_repos))


if __name__ == "__main__":
    main()
