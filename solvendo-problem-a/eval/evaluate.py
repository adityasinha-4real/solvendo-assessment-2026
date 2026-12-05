#!/usr/bin/env python3
"""Score a matches.csv against sample_key.csv.

Scoring is restricted to A ids that appear in the key. The key lists ALL correct
matches for those ids, so on that subset precision and recall are exact.

    python3 eval/evaluate.py matches.csv                 # both folds + all
    python3 eval/evaluate.py matches.csv --fold 1        # one held-out fold only
    python3 eval/evaluate.py matches.csv --bootstrap 1000 --dump eval/errors

Folds: crc32(a_id) % 2. A model tuned on fold f must only be reported on fold 1-f.
"""
import argparse
import csv
import os
import random
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import KEY, REG_A, REG_B, fold_of, load_key, load_pairs, load_register  # noqa: E402

COLS = ["record_id", "name", "jurisdiction", "city", "address_line", "incorporated", "registry_ref"]


def per_a_counts(key, pred, a_ids):
    """List of (tp, fp, fn) per A id - the unit we bootstrap over."""
    out = []
    for a in a_ids:
        truth, got = key[a], pred.get(a, set())
        tp = len(truth & got)
        out.append((tp, len(got) - tp, len(truth) - tp))
    return out


def prf(counts):
    tp = sum(c[0] for c in counts)
    fp = sum(c[1] for c in counts)
    fn = sum(c[2] for c in counts)
    p = tp / (tp + fp) if tp + fp else 0.0
    r = tp / (tp + fn) if tp + fn else 0.0
    f = 2 * p * r / (p + r) if p + r else 0.0
    return p, r, f, tp, fp, fn


def bootstrap(counts, n, seed=0):
    rng = random.Random(seed)
    ps, rs, fs = [], [], []
    m = len(counts)
    for _ in range(n):
        p, r, f, *_ = prf([counts[rng.randrange(m)] for _ in range(m)])
        ps.append(p); rs.append(r); fs.append(f)
    def ci(xs):
        xs.sort()
        return xs[int(0.025 * n)], xs[int(0.975 * n) - 1]
    return ci(ps), ci(rs), ci(fs)


def evaluate(pred, key, fold=None, n_boot=0, k=2):
    a_ids = sorted(a for a in key if fold is None or fold_of(a, k) == fold)
    counts = per_a_counts(key, pred, a_ids)
    p, r, f, tp, fp, fn = prf(counts)
    res = {"n_a": len(a_ids), "P": p, "R": r, "F1": f, "tp": tp, "fp": fp, "fn": fn}
    if n_boot:
        res["P_ci"], res["R_ci"], res["F1_ci"] = bootstrap(counts, n_boot)
    return res


def fmt(name, r):
    s = (f"{name:8s} nA={r['n_a']:5d}  P={r['P']:.4f}  R={r['R']:.4f}  F1={r['F1']:.4f}"
         f"  (tp={r['tp']} fp={r['fp']} fn={r['fn']})")
    if "F1_ci" in r:
        s += ("\n         95% CI  P=[{:.3f},{:.3f}]  R=[{:.3f},{:.3f}]  F1=[{:.3f},{:.3f}]"
              .format(*r["P_ci"], *r["R_ci"], *r["F1_ci"]))
    return s


def dump_errors(pred, key, out_dir, fold=None, k=2):
    os.makedirs(out_dir, exist_ok=True)
    A, B = load_register(REG_A), load_register(REG_B)
    fps, fns = [], []
    for a, truth in key.items():
        if fold is not None and fold_of(a, k) != fold:
            continue
        got = pred.get(a, set())
        fps += [(a, b) for b in sorted(got - truth)]
        fns += [(a, b) for b in sorted(truth - got)]
    for fname, rows in (("false_positives.csv", fps), ("false_negatives.csv", fns)):
        with open(os.path.join(out_dir, fname), "w", newline="", encoding="utf-8") as f:
            w = csv.writer(f)
            w.writerow(["a_" + c for c in COLS] + ["b_" + c for c in COLS])
            for a, b in rows:
                ra = A.get(a, {}); rb = B.get(b, {})
                w.writerow([ra.get(c, "") for c in COLS] + [rb.get(c, "") for c in COLS])
    return len(fps), len(fns)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("matches")
    ap.add_argument("--key", default=KEY)
    ap.add_argument("--fold", type=int, choices=[0, 1], help="report only this fold")
    ap.add_argument("--bootstrap", type=int, default=0, metavar="N")
    ap.add_argument("--dump", metavar="DIR", help="write FP/FN side-by-side CSVs")
    args = ap.parse_args()

    key = load_key(args.key)
    pred = load_pairs(args.matches)
    folds = [args.fold] if args.fold is not None else [0, 1, None]
    for fo in folds:
        print(fmt("all" if fo is None else f"fold{fo}", evaluate(pred, key, fo, args.bootstrap)))
    if args.dump:
        nfp, nfn = dump_errors(pred, key, args.dump, args.fold)
        print(f"dumped {nfp} FPs, {nfn} FNs to {args.dump}")


if __name__ == "__main__":
    main()
