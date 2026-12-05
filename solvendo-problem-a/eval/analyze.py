#!/usr/bin/env python3
"""Diagnostics (not for reporting): for false negatives that WERE blocking
candidates, show the score, the strongest feature contributions, and the
best competing B row for the same A.

    python3 eval/analyze.py eval/errors/<run>/false_negatives.csv
"""
import csv
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, ROOT)
sys.path.insert(0, os.path.join(ROOT, "eval"))
from common import REG_A, REG_B  # noqa: E402
from reconciler import pipeline  # noqa: E402
from reconciler.features import FEATURES, logit, pair_features  # noqa: E402


def contrib(w, x):
    c = sorted(((w[k] * x[k], FEATURES[k]) for k in range(1, len(x)) if x[k]), key=lambda t: -abs(t[0]))
    return " ".join(f"{n}{v:+.1f}" for v, n in c[:6])


def main():
    m = pipeline.load_model()
    w = m["weights"]
    A, B, cands, idf, PA, PB = pipeline.prepare(REG_A, REG_B)
    ai = {r.rid: i for i, r in enumerate(A)}
    bi = {r.rid: j for j, r in enumerate(B)}
    blocked = 0
    for r in csv.DictReader(open(sys.argv[1], encoding="utf-8")):
        i, j = ai[r["a_record_id"]], bi[r["b_record_id"]]
        if j not in cands[i]:
            blocked += 1
            continue
        x = pair_features(A[i], B[j], PA[i], PB[j], idf)
        p = logit(w, x)
        comp = max(((logit(w, pair_features(A[i], B[k], PA[i], PB[k], idf)), k)
                    for k in cands[i] if k != j), default=(0, None))
        print(f"p={p:.3f} {A[i].name!r} [{A[i].juris} {A[i].city}] <> {B[j].name!r} [{B[j].juris} {B[j].city}]")
        print(f"        {contrib(w, x)}")
        if comp[1] is not None and comp[0] > 0.1:
            print(f"        rival p={comp[0]:.3f} {B[comp[1]].name!r} [{B[comp[1]].juris} {B[comp[1]].city}]")
    print("blocking misses (not shown):", blocked)


if __name__ == "__main__":
    main()
