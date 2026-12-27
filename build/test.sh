#!/bin/bash
cd .
google-chrome --headless=new --no-sandbox --disable-gpu --virtual-time-budget=25000 \
  --dump-dom "file://.?debug=1&selftest=1" 2>/dev/null > /tmp/dom.html
python3 build/read_selftest.py /tmp/dom.html
