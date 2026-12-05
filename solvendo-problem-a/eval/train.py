#!/usr/bin/env python3
"""Train the pair scorer and estimate held-out quality.

Protocol (never report on the fold that was used for fitting/tuning):
  for f in (0, 1):
      fit LR + choose threshold/mode on fold f  ->  report P/R/F1 on fold 1-f
  then fit on ALL sample rows and write reconciler/weights.json (shipped model).

Training rows = every blocking candidate of every sample A row; label 1 iff the
pair is in sample_key. Blocking misses are NOT in the training rows but ARE
counted as false negatives in the held-out evaluation.

    python3 eval/train.py [--l2 1.0] [--no-write] [--drop FEATURE ...]
"""
import argparse
import json
import os
import sys
import zlib

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, ROOT)
sys.path.insert(0, os.path.join(ROOT, "eval"))
from common import REG_A, REG_B, fold_of, load_key  # noqa: E402
from evaluate import evaluate, fmt  # noqa: E402
from reconciler import pipeline  # noqa: E402
from reconciler.features import FEATURES, logit  # noqa: E402


def solve(M, v):
    """Gaussian elimination with partial pivoting."""
    n = len(v)
    M = [row[:] + [v[i]] for i, row in enumerate(M)]
    for c in range(n):
        p = max(range(c, n), key=lambda r: abs(M[r][c]))
        M[c], M[p] = M[p], M[c]
        for r in range(c + 1, n):
            k = M[r][c] / M[c][c]
            if k:
                for cc in range(c, n + 1):
                    M[r][cc] -= k * M[c][cc]
    x = [0.0] * n
    for r in range(n - 1, -1, -1):
        x[r] = (M[r][n] - sum(M[r][cc] * x[cc] for cc in range(r + 1, n))) / M[r][r]
    return x


def fit_lr(X, y, l2=1.0, iters=25, mask=None):
    """L2-regularised logistic regression by Newton/IRLS (bias not penalised)."""
    d = len(X[0])
    w = [0.0] * d
    for it in range(iters):
        H = [[0.0] * d for _ in range(d)]
        g = [0.0] * d
        for x, t in zip(X, y):
            p = logit(w, x)
            r = p * (1 - p)
            e = t - p
            nz = [k for k in range(d) if x[k]]
            for a in nz:
                xa = x[a]
                g[a] += e * xa
                ra = r * xa
                Ha = H[a]
                for b in nz:
                    Ha[b] += ra * x[b]
        for k in range(1, d):
            H[k][k] += l2
            g[k] -= l2 * w[k]
        for k in range(d):
            H[k][k] += 1e-9
            if mask is not None and not mask[k]:      # dropped feature: pin weight to 0
                H[k] = [0.0] * d; H[k][k] = 1.0; g[k] = 0.0
                for r in range(d):
                    if r != k:
                        H[r][k] = 0.0
        step = solve(H, g)
        w = [wi + si for wi, si in zip(w, step)]
        if max(abs(s) for s in step) < 1e-6:
            break
    return w


def score(rows, w):
    scored = {}
    for a_id, j, x, _ in rows:
        scored.setdefault(a_id, []).append((logit(w, x), j))
    return scored


def predict(rows, w, threshold, mode, delta, scored=None):
    return pipeline.select(scored or score(rows, w), threshold, mode, delta)


def tune(rows, w, key, a_ids, Bids):
    """Grid over threshold x selection mode on the given (training) rows."""
    best = None
    scored = score(rows, w)
    for mode, deltas in (("threshold", [0.0]), ("best", [0.0, 0.05, 0.1, 0.2, 0.3])):
        for delta in deltas:
            for t in [k / 100 for k in range(5, 96)]:
                pairs = predict(rows, w, t, mode, delta, scored)
                pred = {}
                for a, j in pairs:
                    pred.setdefault(a, set()).add(Bids[j])
                sub = {a: key[a] for a in a_ids}
                r = evaluate(pred, sub)
                cand = (r["F1"], -abs(t - 0.5), t, mode, delta)
                if best is None or cand > best:
                    best = cand
    return best[2], best[3], best[4], best[0]


L2_GRID = [0.03, 0.1, 0.3, 1.0]


def inner_half(a_id):
    """Second, independent split used only inside a training fold."""
    return (zlib.crc32(a_id.encode()) // 2) % 2


def pred_dict(pairs, Bids):
    pred = {}
    for a, j in pairs:
        pred.setdefault(a, set()).add(Bids[j])
    return pred


def choose_l2(rows, a_ids, key, Bids, mask, grid=L2_GRID):
    """Nested CV inside one training fold (rows/a_ids belong to it only): fit and
    tune the threshold on one inner half, score F1 on the other, both ways.
    The outer held-out fold is never touched. Ties go to the stronger penalty."""
    scores = {}
    for l2 in grid:
        f1s = []
        for g in (0, 1):
            tr = [r for r in rows if inner_half(r[0]) == g]
            te = [r for r in rows if inner_half(r[0]) != g]
            tr_ids = [a for a in a_ids if inner_half(a) == g]
            te_key = {a: key[a] for a in a_ids if inner_half(a) != g}
            w = fit_lr([r[2] for r in tr], [r[3] for r in tr], l2, mask=mask)
            t, mode, delta, _ = tune(tr, w, key, tr_ids, Bids)
            f1s.append(evaluate(pred_dict(predict(te, w, t, mode, delta), Bids), te_key)["F1"])
        scores[l2] = sum(f1s) / 2
    best = max(scores, key=lambda k: (round(scores[k], 4), k))
    return best, scores


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--l2", default="1.0", help="float, or 'auto' = nested CV over %s" % L2_GRID)
    ap.add_argument("--no-write", action="store_true")
    ap.add_argument("--drop", nargs="*", default=[], help="feature names to exclude (ablation)")
    ap.add_argument("--bootstrap", type=int, default=1000)
    args = ap.parse_args()

    key = load_key()
    A, B, cands, idf, PA, PB = pipeline.prepare(REG_A, REG_B)
    Bids = [r.rid for r in B]
    ai = {r.rid: i for i, r in enumerate(A)}
    rows = []                      # (a_id, j, x, label)
    for i, j, x in pipeline.featurize(A, B, cands, idf, PA, PB, rows=[ai[a] for a in key]):
        a = A[i].rid
        rows.append((a, j, x, 1 if Bids[j] in key[a] else 0))
    pipeline.log(f"training rows {len(rows):,}  positives {sum(r[3] for r in rows)}")
    mask = [f not in args.drop for f in FEATURES]

    results = []
    heldout = open(os.path.join(ROOT, "eval", "cache", "heldout_pairs.csv"), "w")
    for f in (0, 1):
        tr = [r for r in rows if fold_of(r[0]) == f]
        te = [r for r in rows if fold_of(r[0]) != f]
        tr_ids = [a for a in key if fold_of(a) == f]
        if args.l2 == "auto":
            l2, sc = choose_l2(tr, tr_ids, key, Bids, mask)
            print(f"train fold{f}: nested-CV l2 -> {l2}  " +
                  " ".join(f"{k}:{v:.4f}" for k, v in sc.items()))
        else:
            l2 = float(args.l2)
        w = fit_lr([r[2] for r in tr], [r[3] for r in tr], l2, mask=mask)
        t, mode, delta, f1_tr = tune(tr, w, key, tr_ids, Bids)
        pairs = predict(te, w, t, mode, delta)
        pred = {}
        for a, j in pairs:
            pred.setdefault(a, set()).add(Bids[j])
            heldout.write(f"{a},{Bids[j]}\n")
        res = evaluate(pred, key, fold=1 - f, n_boot=args.bootstrap)
        results.append(res)
        print(f"train fold{f}: thr={t:.2f} mode={mode} delta={delta}  train-F1={f1_tr:.4f}")
        print("  held-out " + fmt(f"fold{1 - f}", res))

    heldout.close()
    tp = sum(r["tp"] for r in results); fp = sum(r["fp"] for r in results)
    fn = sum(r["fn"] for r in results)
    P = tp / (tp + fp); R = tp / (tp + fn); F = 2 * P * R / (P + R)
    print(f"POOLED held-out  P={P:.4f}  R={R:.4f}  F1={F:.4f}  (tp={tp} fp={fp} fn={fn})")

    if args.l2 == "auto":
        l2, sc = choose_l2(rows, list(key), key, Bids, mask)
        print(f"final: nested-CV l2 -> {l2}  " + " ".join(f"{k}:{v:.4f}" for k, v in sc.items()))
    else:
        l2 = float(args.l2)
    w = fit_lr([r[2] for r in rows], [r[3] for r in rows], l2, mask=mask)
    t, mode, delta, f1_all = tune(rows, w, key, list(key), Bids)
    print(f"final model (all sample rows): l2={l2} thr={t:.2f} mode={mode} delta={delta} "
          f"in-sample F1={f1_all:.4f}")
    for n, wi in sorted(zip(FEATURES, w), key=lambda z: -abs(z[1])):
        print(f"   {n:20s} {wi:+.3f}")
    if not args.no_write:
        with open(pipeline.WEIGHTS, "w") as fh:
            json.dump({"features": FEATURES, "weights": w, "threshold": t, "mode": mode,
                       "delta": delta, "cap": pipeline.CAP, "l2": l2,
                       "heldout_pooled": {"P": P, "R": R, "F1": F}}, fh, indent=1)
        print("wrote", pipeline.WEIGHTS)


if __name__ == "__main__":
    main()
