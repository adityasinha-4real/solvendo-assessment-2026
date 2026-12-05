#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p eval/cache
for m in full core core_juris; do
  python3 eval/baseline_exact.py eval/cache/base_$m.csv --mode $m
  python3 eval/evaluate.py eval/cache/base_$m.csv --bootstrap 500
done
