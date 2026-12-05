#!/usr/bin/env python3
"""Validate answers.json and compute the expected score implied by its confidences.

If each confidence c is an honest probability of being right, then for one claim:
  right (prob c):   Brier = (1-c)^2 + 2*((1-c)/2)^2
  wrong (prob 1-c): Brier = c^2 + (1-(1-c)/2)^2 + ((1-c)/2)^2
    (the true verdict got (1-c)/2, the chosen one got c, the third got (1-c)/2)
Expected correct = sum(c). Expected Brier = mean of the per-claim expectation.

    python3 tools/expected_brier.py [answers.json] [--write]
"""
import json
import os
import sys

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def brier_right(c):
    return (1 - c) ** 2 + 2 * ((1 - c) / 2) ** 2


def brier_wrong(c):
    o = (1 - c) / 2
    return c ** 2 + (1 - o) ** 2 + o ** 2


def main():
    path = next((a for a in sys.argv[1:] if not a.startswith("--")), os.path.join(HERE, "answers.json"))
    ans = json.load(open(path, encoding="utf-8"))
    ids = [c["claim_id"] for c in json.load(open(os.path.join(HERE, "claims.json"), encoding="utf-8"))]
    assert sorted(a["claim_id"] for a in ans) == sorted(ids), "claim ids mismatch"
    for a in ans:
        assert a["verdict"] in {"supported", "contradicted", "unverifiable"}, a
        assert 0.34 <= a["confidence"] <= 1.0, a
    cs = [a["confidence"] for a in ans]
    exp_correct = sum(cs)
    exp_brier = sum(c * brier_right(c) + (1 - c) * brier_wrong(c) for c in cs) / len(cs)
    # sanity: reproduce the problem statement's table
    assert abs(brier_right(0.9) - 0.015) < 1e-9 and abs(brier_wrong(0.7) - 1.235) < 1e-9
    from collections import Counter
    print("verdicts:", dict(Counter(a["verdict"] for a in ans)))
    print(f"expected correct = {exp_correct:.2f} / {len(cs)}")
    print(f"expected Brier   = {exp_brier:.4f}")
    if "--write" in sys.argv:
        out = {"expected_correct": round(exp_correct, 1), "expected_brier": round(exp_brier, 3),
               "how_you_measured": HOW.format(n=len(cs), ec=exp_correct, eb=exp_brier)}
        with open(os.path.join(HERE, "claims_check.json"), "w", encoding="utf-8") as f:
            json.dump(out, f, indent=2)
            f.write("\n")
        print("wrote claims_check.json")


HOW = ("Both numbers are computed from my own stated confidences, treating each as an honest probability of "
       "being right: expected correct is the sum of the {n} confidences ({ec:.1f}), and expected Brier is the "
       "average over claims of c x (Brier if right) + (1 - c) x (Brier if wrong) under the stated scoring rule "
       "({eb:.3f}); tools/expected_brier.py reproduces the problem's own table (0.015 for right at 0.9, 1.235 "
       "for wrong at 0.7) as a check. The confidences themselves come from a rubric fixed before calibrating "
       "(README.md): 0.95-0.96 only where the depositary or organisation's own page states every sub-fact or the "
       "conflicting fact verbatim, 0.90-0.94 where one element depends on a table convention or a data file, 0.60 "
       "where the verdict depends on how the claim's wording is read, and 0.60-0.85 for unverifiable claims "
       "depending on how thoroughly the place the document would be published was checked; nothing above 0.97. "
       "Every supported/contradicted verdict rests on a primary page saved locally and quoted in evidence/. "
       "For c-09 the rule-derived date was computed explicitly: the depositary table shows the 60th instrument "
       "of ratification deposited on 11 April 2002, the 60th day following is 10 June 2002, and Article 126(1) "
       "then gives entry into force on the first day of the next month, 1 July 2002; the date is right but "
       "Article 126 does not itself state it, so the verdict (contradicted) is held at only 0.60. "
       "The main risk to these numbers is correlated: if the marker reads 'unverifiable' or the attribution "
       "claim (c-09) differently from me, several claims move together, so the realised score has more spread "
       "than the expectation suggests.")

if __name__ == "__main__":
    main()
