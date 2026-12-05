#!/usr/bin/env python3
"""Floor baseline: link A and B rows whose normalised names are identical.

    python3 eval/baseline_exact.py OUT.csv [--mode full|core|core_juris]

full       = core tokens + canonical legal form must be equal
core       = core tokens only (legal form ignored)
core_juris = core tokens equal AND jurisdictions not conflicting
No tuning involved, so reporting on all folds is legitimate.
"""
import argparse
import csv
import os
import sys
from collections import defaultdict

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, ROOT)
from reconciler.normalize import split_name  # noqa: E402


def read(p):
    with open(p, newline="", encoding="utf-8") as f:
        return list(csv.DictReader(f))


def key(r, mode):
    core, legal = split_name(r["name"])
    if not core:
        return None
    k = " ".join(core)
    return (k, legal) if mode == "full" else k


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("out")
    ap.add_argument("--mode", default="full", choices=["full", "core", "core_juris"])
    args = ap.parse_args()
    A = read(os.path.join(ROOT, "register_a.csv"))
    B = read(os.path.join(ROOT, "register_b.csv"))
    idx = defaultdict(list)
    for r in B:
        k = key(r, args.mode)
        if k is not None:
            idx[k].append(r)
    n = 0
    with open(args.out, "w", newline="", encoding="utf-8") as f:
        w = csv.writer(f, lineterminator="\n")
        for r in A:
            k = key(r, args.mode)
            for b in idx.get(k, ()) if k is not None else ():
                if args.mode == "core_juris" and r["jurisdiction"] and b["jurisdiction"] \
                        and r["jurisdiction"] != b["jurisdiction"]:
                    continue
                w.writerow([r["record_id"], b["record_id"]]); n += 1
    print(f"{args.mode}: wrote {n} pairs")


if __name__ == "__main__":
    main()
