#!/bin/bash
cd .
python3 build/build.py > /dev/null
for lg in ar en; do
  for s in overview series compare simulate analyses sources; do
    google-chrome --headless=new --no-sandbox --disable-gpu --hide-scrollbars \
      --window-size=1400,2000 --virtual-time-budget=8000 \
      --screenshot="shots/$s-$lg.png" \
      "file://.?lang=$lg#$s" > /dev/null 2>&1
  done
done
ls shots | wc -l
