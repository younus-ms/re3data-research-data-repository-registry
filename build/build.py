#!/usr/bin/env python3
"""Assemble the single-file app: shell + css + embedded snapshot + scripts."""
import os, json

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
OUT = os.path.join(ROOT, "re3data-Repositories.html")

def read(p):
    with open(os.path.join(HERE, p), encoding="utf-8") as f:
        return f.read()

shell = read("shell.html")
css = read("who.css") + "\n" + read("app.css")
data = read(os.path.join(ROOT, "data", "snapshot.json")).strip()
app = "\n".join(read(f) for f in ["app1.js", "app2.js", "app2b.js", "app2c.js", "app3.js", "app4.js", "app5.js"])
ana = "\n".join(read(f) for f in ["ana1.js", "ana2.js", "ana3.js", "ana4.js", "ana5.js", "ana6.js", "ana7.js", "ana8.js"])
boot = "\nboot();\n"

html = (shell.replace("/*CSS*/", css)
             .replace("/*DATA*/", data)
             .replace("/*APP*/", app)
             .replace("/*ANA*/", ana)
             .replace("/*BOOT*/", boot))

with open(OUT, "w", encoding="utf-8") as f:
    f.write(html)

print("wrote", OUT, os.path.getsize(OUT), "bytes")
# sanity: no leftover placeholders
for k in ["/*CSS*/", "/*DATA*/", "/*APP*/", "/*ANA*/", "/*BOOT*/"]:
    assert k not in html, k
print("ok")
