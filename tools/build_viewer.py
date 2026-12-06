#!/usr/bin/env python3
"""Build viewer/data.js for the read-only results viewer (viewer/index.html).

Reads only committed outputs; never runs the model and never writes outside viewer/.
Stdlib only. Fails loudly (AssertionError / SystemExit) if anything does not join or
if a README number disagrees with the JSON it describes.

    python3 tools/build_viewer.py
"""
import csv
import hashlib
import importlib.util
import json
import os
import re
import sys
from collections import Counter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
A = os.path.join(ROOT, "solvendo-problem-a")
B = os.path.join(ROOT, "solvendo-problem-b")
OUT = os.path.join(ROOT, "viewer", "data.js")

# Claims whose "states parties" / "signed" number is the signatory count, or sits next to it
# (README.md, "Pattern found: parties vs signatories"). Checked against the quotes below.
PARTIES_VS_SIGNATORIES = ["c-05", "c-17", "c-26", "c-28"]


def read(path):
    with open(path, encoding="utf-8") as f:
        return f.read()


def load_json(path):
    with open(path, encoding="utf-8") as f:
        return json.load(f)


def fail(msg):
    sys.exit(f"build_viewer: {msg}")


def num(s):
    return float(s.replace(",", ""))


def md_table(text, heading):
    """Rows (lists of cells) of the first markdown table after `heading`."""
    i = text.find(heading)
    if i < 0:
        fail(f"heading not found: {heading!r}")
    rows = []
    for line in text[i:].splitlines()[1:]:
        s = line.strip()
        if not s.startswith("|"):
            if rows:
                break
            continue
        cells = [c.strip() for c in s.strip("|").split("|")]
        if all(set(c) <= set("-: ") for c in cells):
            continue
        rows.append(cells)
    return rows[1:]  # drop header


def unbold(s):
    return s.replace("**", "").strip()


# ---------------------------------------------------------------- Problem A
ERR = os.path.join(ROOT, "viewer", "heldout_errors")
ERR_COLS = ["a_record_id", "a_name", "a_jurisdiction", "a_city", "a_incorporated",
            "b_record_id", "b_name", "b_jurisdiction", "b_city", "b_incorporated"]


def heldout_errors(heldout):
    """Recompute held-out P/R/F1 from the committed predictions and check them against the claim."""
    key, key_a = set(), set()
    with open(os.path.join(A, "sample_key.csv"), encoding="utf-8", newline="") as f:
        for r in csv.DictReader(f):
            a, b = r["a_record_id"].strip(), (r["b_record_id"] or "").strip()
            key_a.add(a)
            if b:
                key.add((a, b))
    with open(os.path.join(ERR, "heldout_pairs.csv"), encoding="utf-8", newline="") as f:
        pred = {(r[0].strip(), r[1].strip()) for r in csv.reader(f) if r and r[0].strip() in key_a}
    tp, fp, fn = len(pred & key), len(pred - key), len(key - pred)
    p, r = tp / (tp + fp), tp / (tp + fn)
    f1 = 2 * p * r / (p + r)
    got = [round(p, 3), round(r, 3), round(f1, 3)]
    if got != [heldout["precision"], heldout["recall"], heldout["f1"]]:
        fail(f"viewer/heldout_errors/heldout_pairs.csv scores {got}, claims.json says {heldout}")

    def rows(name, n):
        with open(os.path.join(ERR, name), encoding="utf-8", newline="") as f:
            out = [{k: r.get(k, "") for k in ERR_COLS} for r in csv.DictReader(f)]
        if len(out) != n:
            fail(f"{name} has {len(out)} rows, recomputed count is {n}")
        return out

    return {"tp": tp, "fp": fp, "fn": fn, "precision": p, "recall": r, "f1": f1,
            "columns": ERR_COLS,
            "false_positives": rows("false_positives.csv", fp),
            "false_negatives": rows("false_negatives.csv", fn)}


def build_a():
    claims = load_json(os.path.join(A, "claims.json"))
    how = claims["how_you_measured"]
    readme_a = read(os.path.join(A, "README.md"))
    readme = read(os.path.join(ROOT, "README.md"))

    m = re.search(r"precision ([\d.]+), recall ([\d.]+), F1 ([\d.]+)", how)
    ci = re.search(r"P \[([\d.]+), ([\d.]+)\], R \[([\d.]+), ([\d.]+)\], F1 \[([\d.]+), ([\d.]+)\]", how)
    if not (m and ci):
        fail("held-out metrics not found in solvendo-problem-a/claims.json how_you_measured")
    heldout = {
        "precision": num(m[1]), "recall": num(m[2]), "f1": num(m[3]),
        "precision_ci": [num(ci[1]), num(ci[2])], "recall_ci": [num(ci[3]), num(ci[4])],
        "f1_ci": [num(ci[5]), num(ci[6])],
    }
    # cross-check against both READMEs' held-out row
    for name, text, label in (("solvendo-problem-a/README.md", readme_a, "Held-out, pooled over 2 folds"),
                              ("README.md", readme, "Held-out, pooled")):
        row = None
        for line in text.splitlines():
            if line.startswith(f"| {label} |"):
                row = [unbold(c) for c in line.strip("|").split("|")]
                break
        if row is None:
            fail(f"{name}: held-out row not found")
        got = [re.findall(r"[\d.]+", c) for c in row[1:4]]
        want = [[heldout[k]] + heldout[k + "_ci"] for k in ("precision", "recall", "f1")]
        if [[num(x) for x in g] for g in got] != want:
            fail(f"{name}: held-out row {row} != claims.json {want}")

    expected = {k: claims[k] for k in ("expected_precision", "expected_recall", "expected_f1")}
    for line in (readme.splitlines() + readme_a.splitlines()):
        if "Expected on the hidden files" in line or "Claimed for the hidden files" in line:
            vals = [num(v) for v in re.findall(r"\b0\.\d+", line)]
            if vals != [expected["expected_precision"], expected["expected_recall"], expected["expected_f1"]]:
                fail(f"README expected-score row {vals} != claims.json {expected}")

    baseline = next((line for line in readme_a.splitlines() if line.startswith("| Baseline: exact")), None)
    if baseline is None:
        fail("baseline row not found in solvendo-problem-a/README.md")
    bcells = [unbold(c) for c in baseline.strip("|").split("|")]
    ceiling = next((line for line in readme_a.splitlines() if line.startswith("| Candidate-generation ceiling")), "")
    ceiling_val = re.findall(r"\b0\.\d+", ceiling)

    rt = re.search(r"\*\*Run time:\*\* ([\d.]+) s in `([^`]+)` with `([^`]+)`; ([\d.]+) s on (.+?)\.?$", readme, re.M)
    if not rt:
        fail("run time line not found in README.md")

    steps = [{"step": unbold(r[0]), "f1": num(unbold(r[1])), "f1_text": unbold(r[1]), "change": r[2]}
             for r in md_table(readme_a, "## How it got here")]
    if not steps or round(steps[-1]["f1"], 3) != heldout["f1"]:
        fail(f"last pipeline step F1 {steps[-1:]} != held-out F1 {heldout['f1']}")

    approach = re.search(r"\*\*Approach:\*\* (.+?) Details are in", readme)

    mpath = os.path.join(A, "matches.csv")
    with open(mpath, "rb") as f:
        mbytes = f.read()
    n_pairs = mbytes.count(b"\n")
    m_pairs = re.search(r"outputs ([\d,]+) pairs", how)
    if m_pairs and int(num(m_pairs[1])) != n_pairs:
        fail(f"claims.json says {m_pairs[1]} pairs, matches.csv has {n_pairs}")

    return {
        "expected": expected,
        "heldout": heldout,
        "baseline": {"label": bcells[0], "precision": num(bcells[1]), "recall": num(bcells[2]), "f1": num(bcells[3])},
        "blocking_ceiling": num(ceiling_val[0]) if ceiling_val else None,
        "runtime": {"seconds": num(rt[1]), "image": rt[2], "flags": rt[3],
                    "alt_seconds": num(rt[4]), "alt_env": rt[5].strip()},
        "steps": steps,
        "method": approach[1].strip() if approach else "",
        "matches": {"pairs": n_pairs, "sha256": hashlib.sha256(mbytes).hexdigest()},
        "fp_fn": heldout_errors(heldout),
        "sources": {
            "expected": "solvendo-problem-a/claims.json: expected_precision / expected_recall / expected_f1",
            "heldout": "solvendo-problem-a/claims.json: how_you_measured (cross-checked with both READMEs)",
            "baseline": "solvendo-problem-a/README.md: Result table, Baseline row",
            "blocking_ceiling": "solvendo-problem-a/README.md: Result table, Candidate-generation ceiling row",
            "runtime": "README.md: Problem A, Run time",
            "steps": "solvendo-problem-a/README.md: How it got here",
            "matches": "solvendo-problem-a/matches.csv (row count, sha256)",
            "fp_fn": ("viewer/heldout_errors/: held-out predictions (heldout_pairs.csv, copied from the eval/train.py "
                      "run that wrote the shipped weights) and the FP/FN dumps from eval/evaluate.py --dump; "
                      "P/R/F1 recomputed here against sample_key.csv"),
        },
    }


# ---------------------------------------------------------------- Problem B
def evidence(cid):
    text = read(os.path.join(B, "evidence", f"{cid}.md"))
    sec = re.search(r"## Exact text\n(.*?)\n## ", text, re.S)
    if not sec:
        fail(f"evidence/{cid}.md: no 'Exact text' section")
    quote = "\n".join(l[2:] if l.startswith("> ") else l.lstrip(">")
                      for l in sec[1].strip().splitlines() if l.startswith(">"))
    subs = re.search(r"## Atomic sub-facts\n(.*?)\n## ", text, re.S)
    subfacts = [l[2:].strip() for l in subs[1].splitlines() if l.startswith("- ")] if subs else []
    return quote, subfacts


def build_b():
    claims = load_json(os.path.join(B, "claims.json"))
    answers = load_json(os.path.join(B, "answers.json"))
    check = load_json(os.path.join(B, "claims_check.json"))

    cids = [c["claim_id"] for c in claims]
    aids = [a["claim_id"] for a in answers]
    if len(cids) != 30 or len(set(cids)) != 30:
        fail(f"claims.json has {len(cids)} rows / {len(set(cids))} unique ids, expected 30")
    if sorted(cids) != sorted(aids):
        fail(f"ids do not join 30/30: only in claims {sorted(set(cids) - set(aids))}, "
             f"only in answers {sorted(set(aids) - set(cids))}")
    by_id = {a["claim_id"]: a for a in answers}

    rows = []
    for c in claims:
        a = by_id[c["claim_id"]]
        quote, subfacts = evidence(c["claim_id"])
        urls = [u.rstrip(".,;)") for u in re.findall(r"https?://[^\s;)\"']+", a["primary_source"])]
        rows.append({
            "id": c["claim_id"], "claim": c["claim"], "stated_source": c["stated_source"],
            "as_of": c["as_of"], "verdict": a["verdict"], "confidence": a["confidence"],
            "primary_source": a["primary_source"], "urls": list(dict.fromkeys(urls)),
            "quote": quote, "subfacts": subfacts, "reasoning": a["reasoning"],
            "pattern": c["claim_id"] in PARTIES_VS_SIGNATORIES,
        })
    if len(rows) != 30:
        fail(f"joined {len(rows)} rows, expected 30")

    for cid in PARTIES_VS_SIGNATORIES:
        r = next(r for r in rows if r["id"] == cid)
        if r["verdict"] != "contradicted" or "Signatories" not in r["quote"]:
            fail(f"{cid} flagged parties-vs-signatories but verdict/quote does not show it")

    # expected score, using the functions in solvendo-problem-b/tools/expected_brier.py
    spec = importlib.util.spec_from_file_location("expected_brier", os.path.join(B, "tools", "expected_brier.py"))
    eb = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(eb)
    cs = [r["confidence"] for r in rows]
    exp_correct = sum(cs)
    exp_brier = sum(c * eb.brier_right(c) + (1 - c) * eb.brier_wrong(c) for c in cs) / len(cs)
    if round(exp_correct, 1) != check["expected_correct"] or round(exp_brier, 3) != check["expected_brier"]:
        fail(f"expected_brier.py gives {exp_correct:.3f}/{exp_brier:.4f}, claims_check.json says "
             f"{check['expected_correct']}/{check['expected_brier']}")

    counts = Counter(r["verdict"] for r in rows)
    counts = {k: counts.get(k, 0) for k in ("supported", "contradicted", "unverifiable")}
    for name in ("README.md", "solvendo-problem-b/README.md"):
        text = read(os.path.join(ROOT, name))
        for k, v in counts.items():
            if not re.search(rf"\b{v} {k}", text):
                fail(f"{name} does not state '{v} {k}'")
        if str(check["expected_correct"]) not in text or str(check["expected_brier"]) not in text:
            fail(f"{name} does not state expected correct {check['expected_correct']} / Brier {check['expected_brier']}")

    return {
        "rows": rows,
        "counts": counts,
        "expected_correct": check["expected_correct"],
        "expected_brier": check["expected_brier"],
        "expected_correct_exact": round(exp_correct, 4),
        "expected_brier_exact": round(exp_brier, 5),
        "max_confidence": max(cs),
        "method": ("Primary sources only: depositary and organisation pages downloaded raw and quoted. "
                   "Each claim split into atomic sub-facts and judged as of its as_of date; "
                   "confidences from a rubric fixed before calibrating."),
        "sources": {
            "rows": "solvendo-problem-b/claims.json + answers.json joined by claim_id; quote and sub-facts from evidence/c-XX.md",
            "expected": "solvendo-problem-b/claims_check.json, recomputed with tools/expected_brier.py",
        },
    }


def main():
    data = {"problem_a": build_a(), "problem_b": build_b()}
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    body = json.dumps(data, ensure_ascii=False, indent=1, sort_keys=True)
    with open(OUT, "w", encoding="utf-8", newline="\n") as f:
        f.write("window.DATA = " + body + ";\n")
    b = data["problem_b"]
    print(f"wrote {os.path.relpath(OUT, ROOT)}: A held-out F1 {data['problem_a']['heldout']['f1']}, "
          f"{len(data['problem_a']['steps'])} steps; B {len(b['rows'])} claims joined, {b['counts']}, "
          f"expected {b['expected_correct']} / Brier {b['expected_brier']}")


if __name__ == "__main__":
    main()
