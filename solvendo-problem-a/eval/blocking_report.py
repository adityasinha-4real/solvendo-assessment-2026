#!/usr/bin/env python3
"""Blocking recall = share of sample_key pairs that survive candidate generation.
This is the ceiling on final recall. Also reports candidate volume and time.

    python3 eval/blocking_report.py [--cap 60] [--no-other] [--dump-missed N]
"""
import argparse
import os
import sys
import time
from collections import Counter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, ROOT)
sys.path.insert(0, os.path.join(ROOT, "eval"))
from common import REG_A, REG_B, fold_of, load_key  # noqa: E402
from reconciler import block, records  # noqa: E402


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--cap", type=int, default=60)
    ap.add_argument("--no-other", action="store_true")
    ap.add_argument("--dump-missed", type=int, default=0)
    args = ap.parse_args()

    t0 = time.time()
    A, B = records.load(REG_A), records.load(REG_B)
    t1 = time.time()
    cands = block.candidates(A, B, cap=args.cap, use_other=not args.no_other)
    t2 = time.time()
    ai = {r.rid: i for i, r in enumerate(A)}
    bi = {r.rid: j for j, r in enumerate(B)}
    key = load_key()
    hit = Counter(); tot = Counter(); missed = []
    for a, bs in key.items():
        for b in bs:
            f = fold_of(a)
            tot[f] += 1
            if bi[b] in cands[ai[a]]:
                hit[f] += 1
            else:
                missed.append((a, b))
    n = sum(len(c) for c in cands)
    print(f"load {t1 - t0:.1f}s  block {t2 - t1:.1f}s  cap={args.cap} other={not args.no_other}")
    print(f"candidates total {n:,}  per A row {n / len(A):.1f}  max {max(len(c) for c in cands)}")
    for f in (0, 1):
        print(f"fold{f} blocking recall {hit[f]}/{tot[f]} = {hit[f] / tot[f]:.4f}")
    print(f"all   blocking recall {sum(hit.values())}/{sum(tot.values())} = "
          f"{sum(hit.values()) / sum(tot.values()):.4f}")
    Ar = {r.rid: r for r in A}; Br = {r.rid: r for r in B}
    for a, b in missed[:args.dump_missed]:
        x, y = Ar[a], Br[b]
        print(f"  MISS {x.name!r:48} {x.juris:2} {x.city:12} {sorted(x.dates)!s:28} {x.ref:9} {x.addr}")
        print(f"       {y.name!r:48} {y.juris:2} {y.city:12} {sorted(y.dates)!s:28} {y.ref:9} {y.addr}")


if __name__ == "__main__":
    main()
