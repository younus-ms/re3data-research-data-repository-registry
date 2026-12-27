#!/bin/bash
cd .
python3 build/build.py || exit 1
node build/check.js
