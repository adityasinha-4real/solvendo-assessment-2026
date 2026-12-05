#!/bin/sh
# Usage: ./run.sh register_a.csv register_b.csv matches.csv
# Python 3.10+ standard library only. No network, no installs.
set -eu
if [ "$#" -ne 3 ]; then
    echo "usage: $0 register_a.csv register_b.csv matches.csv" >&2
    exit 2
fi
HERE=$(cd "$(dirname "$0")" && pwd)
abspath() { case "$1" in /*) printf '%s\n' "$1" ;; *) printf '%s/%s\n' "$(pwd)" "$1" ;; esac; }
A=$(abspath "$1"); B=$(abspath "$2"); OUT=$(abspath "$3")
cd "$HERE"
exec python3 -m reconciler "$A" "$B" "$OUT"
