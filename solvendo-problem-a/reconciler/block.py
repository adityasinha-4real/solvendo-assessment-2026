"""Candidate generation: union of several cheap blocking keys.

Name keys handle spelling noise; non-name keys (registry digits, address,
full incorporation date) catch renamed companies and empty names, which share
no name token at all. Oversized buckets are skipped so generic keys cannot blow
up the candidate count.
"""
from collections import defaultdict
from itertools import combinations


def name_keys(r):
    ks = []
    core = sorted(set(r.core))
    if len(core) >= 2:
        ks += ["p:" + a + "|" + b for a, b in combinations(core, 2)]
    elif core:
        ks.append("u:" + core[0])
    s = r.squash
    if s:
        ks.append("q:" + s)              # exact squashed name: spacing noise ('ULMAVIFORGINGS')
    if r.core:
        # First word with edit distance <= 1 (symmetric deletions), scoped by
        # jurisdiction or city so common stems stay in small buckets.
        # Handles typos/truncations elsewhere in the name and typos in the stem.
        t = r.core[0]
        variants = {t} | ({t[:i] + t[i + 1:] for i in range(len(t))} if len(t) >= 4 else set())
        scopes = []
        if r.juris:
            scopes.append("J" + r.juris)
        if len(r.city) >= 3:
            scopes.append("C" + r.city[:3])
        ks += ["f:" + sc + ":" + v for sc in scopes for v in variants]
    if len(s) >= 6:
        ks.append("h:" + s[:6])          # head of squashed name: typo near the end / truncation
        ks.append("t:" + s[-6:])         # tail: typo near the start
    elif s:
        ks.append("h:" + s)
    return ks


def other_keys(r):
    ks = []
    if r.ref:
        ks.append("r:" + r.ref)
    if r.addr:
        ks.append("a:" + r.addr)
    for d in r.dates:
        ks.append("d:%d-%d-%d" % d)
    return ks


def keys(r, use_other=True):
    return name_keys(r) + (other_keys(r) if use_other else [])


def build_index(B, use_other=True):
    idx = defaultdict(list)
    for j, r in enumerate(B):
        for k in keys(r, use_other):
            idx[k].append(j)
    return idx


def candidates(A, B, cap=60, use_other=True):
    """-> list (per A row) of dict {b_index: number of shared keys}."""
    idx = build_index(B, use_other)
    out = []
    for r in A:
        c = {}
        for k in keys(r, use_other):
            lst = idx.get(k)
            if lst and len(lst) <= cap:
                for j in lst:
                    c[j] = c.get(j, 0) + 1
        out.append(c)
    return out
