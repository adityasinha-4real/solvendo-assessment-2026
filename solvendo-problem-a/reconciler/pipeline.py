"""End-to-end matching: load -> block -> features -> score -> select pairs."""
import json
import os
import time

from . import block, records
from .features import FEATURES, Prep, build_city_juris, build_idf, logit, pair_features

HERE = os.path.dirname(os.path.abspath(__file__))
WEIGHTS = os.path.join(HERE, "weights.json")
CAP = 20


def log(msg, t0=[time.time()]):
    print(f"[{time.time() - t0[0]:6.1f}s] {msg}", flush=True)


def prepare(path_a, path_b, cap=CAP):
    A = records.load(path_a)
    B = records.load(path_b)
    log(f"loaded A={len(A)} B={len(B)}")
    cands = block.candidates(A, B, cap=cap)
    log(f"blocked: {sum(len(c) for c in cands):,} candidate pairs")
    idf = build_idf(A, B)
    cj = build_city_juris(A, B)
    PA = [Prep(r, idf, cj) for r in A]
    PB = [Prep(r, idf, cj) for r in B]
    return A, B, cands, idf, PA, PB


def featurize(A, B, cands, idf, PA, PB, rows=None):
    """Yield (i, j, x) for every candidate pair (optionally only A indices in rows)."""
    it = range(len(A)) if rows is None else rows
    for i in it:
        a, pa = A[i], PA[i]
        for j in cands[i]:
            yield i, j, pair_features(a, B[j], pa, PB[j], idf)


def select(scored, threshold, mode="threshold", delta=0.0, bside=False):
    """scored: dict i -> list of (p, j). Returns set of (i, j).

    threshold : every pair with p >= threshold (allows 1:many)
    best      : per A only the top pair (if >= threshold), plus any others
                within `delta` of it (near-duplicate B rows)
    bside     : additionally, per B keep only A rows within `delta` of that
                B's best A (one B row is rarely two different companies)
    """
    kept = []
    for i, lst in scored.items():
        keep = [(p, j) for p, j in lst if p >= threshold]
        if not keep:
            continue
        if mode == "best":
            top = max(p for p, _ in keep)
            keep = [(p, j) for p, j in keep if p >= top - delta]
        kept += [(p, i, j) for p, j in keep]
    if bside:
        bbest = {}
        for p, i, j in kept:
            if p > bbest.get(j, -1.0):
                bbest[j] = p
        kept = [(p, i, j) for p, i, j in kept if p >= bbest[j] - delta]
    return {(i, j) for _, i, j in kept}


def load_model(path=WEIGHTS):
    with open(path) as f:
        m = json.load(f)
    assert m["features"] == FEATURES, "weights.json was trained on a different feature set"
    return m


def run(path_a, path_b, path_out, model_path=WEIGHTS, explain_path=None):
    m = load_model(model_path)
    w = m["weights"]
    A, B, cands, idf, PA, PB = prepare(path_a, path_b, m.get("cap", CAP))
    scored = {}
    for i, j, x in featurize(A, B, cands, idf, PA, PB):
        p = logit(w, x)
        if p >= m["threshold"] - m.get("delta", 0.0) - 1e-9:
            scored.setdefault(i, []).append((p, j))
    log(f"scored; {sum(len(v) for v in scored.values()):,} pairs near threshold")
    pairs = select(scored, m["threshold"], m.get("mode", "threshold"), m.get("delta", 0.0),
                   m.get("bside", False))
    if not pairs:   # check_format rejects an empty file; emit the single best pair
        best = max(((p, i, j) for i, l in scored.items() for p, j in l), default=None)
        if best:
            pairs = {(best[1], best[2])}
    with open(path_out, "w", encoding="utf-8", newline="") as f:
        for i, j in sorted(pairs):
            f.write(f"{A[i].rid},{B[j].rid}\n")
    log(f"wrote {len(pairs):,} pairs to {path_out}")
    if explain_path:
        write_explain(explain_path, pairs, scored, A, B, cands, idf, PA, PB, w)


def write_explain(path, pairs, scored, A, B, cands, idf, PA, PB, w):
    import csv
    pmap = {(i, j): p for i, l in scored.items() for p, j in l}
    with open(path, "w", encoding="utf-8", newline="") as f:
        wr = csv.writer(f, lineterminator="\n")
        wr.writerow(["a_record_id", "b_record_id", "score", "a_name", "b_name", "top_features"])
        for i, j in sorted(pairs):
            x = pair_features(A[i], B[j], PA[i], PB[j], idf)
            contrib = sorted(((w[k] * x[k], FEATURES[k]) for k in range(1, len(x)) if x[k]),
                             key=lambda t: -abs(t[0]))[:4]
            wr.writerow([A[i].rid, B[j].rid, f"{pmap[(i, j)]:.3f}", A[i].name, B[j].name,
                         "; ".join(f"{n}{c:+.1f}" for c, n in contrib)])
