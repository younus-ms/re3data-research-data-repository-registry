#!/usr/bin/env python3
"""Source-level checks on the raw re3data export. Findings go into LOG.md and the app."""
import os, json
from collections import Counter
from lxml import etree

NS = {"r3d": "http://www.re3data.org/schema/4-0"}
RAW = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "data", "raw")

nla_noend = 0
nla = 0
cert_expired = []
cert_records = 0
for f in sorted(os.listdir(RAW)):
    if not f.endswith(".xml"):
        continue
    t = etree.parse(os.path.join(RAW, f))
    d = (t.findtext(".//r3d:description", default="", namespaces=NS) or "").lower()
    end = t.find(".//r3d:endDate", NS)
    has_end = end is not None and len(end) > 0
    if "no longer available" in d:
        nla += 1
        if not has_end:
            nla_noend += 1
    certs = t.findall(".//r3d:certificate", NS)
    if certs:
        cert_records += 1
        ends = [c.findtext("r3d:certificateEndDate", default="", namespaces=NS) for c in certs]
        yrs = [int(e[:4]) for e in ends if e and e[:4].isdigit()]
        if yrs and len(yrs) == len(certs) and max(yrs) < 2026:
            cert_expired.append((f, t.findtext(".//r3d:repositoryName", default="", namespaces=NS), max(yrs)))

print(json.dumps({
    "descNoLongerAvailable": nla,
    "descNoLongerAvailableWithoutEndDate": nla_noend,
    "recordsWithCertificate": cert_records,
    "recordsWithOnlyExpiredCertificates": len(cert_expired),
    "expiredDetail": cert_expired,
}, indent=1, ensure_ascii=False))
