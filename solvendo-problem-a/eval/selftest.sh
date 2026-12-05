#!/usr/bin/env bash
# Sanity check for evaluate.py: perfect file -> F1 1.0; partial file -> known tp/fp.
set -euo pipefail
cd "$(dirname "$0")/.."
S=$(mktemp -d)
tail -n +2 sample_key.csv | tr -d '\r' | awk -F, '$2!=""' > "$S/perfect.csv"
head -800 "$S/perfect.csv" > "$S/half.csv"
echo "A000056,B000001" >> "$S/half.csv"   # A000056 has no match in the key -> 1 FP
python3 eval/evaluate.py "$S/perfect.csv"
echo ---
python3 eval/evaluate.py "$S/half.csv" --bootstrap 200
rm -rf "$S"
