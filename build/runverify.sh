#!/bin/bash
cd .
nohup python3 verify.py > /tmp/verify.out 2>&1 &
echo started $!
