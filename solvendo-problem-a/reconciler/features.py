"""Pairwise features for a candidate (A record, B record). Standard library only.

All features are generic record-linkage signals: token overlap (IDF-weighted),
character-bigram similarity of the space-free name (robust to typos, glued or
split words), truncation, legal form, and agree/conflict/missing indicators for
jurisdiction, city, incorporation date, registry digits and address.
"""
import math
from collections import Counter

from .normalize import city_compatible

FEATURES = [
    "bias",
    "tok_jac", "idf_jac", "bigram_dice", "first_dice", "first_eq",
    "trunc", "name_empty", "len_ratio",
    "legal_eq", "legal_conflict",
    "juris_eq", "juris_conflict",
    "city_eq", "city_conflict",
    "date_full_eq", "date_full_conflict", "year_eq", "year_conflict",
    "ref_eq", "ref_conflict",
    "addr_eq", "addr_conflict",
]


def bigrams(s):
    s = "^" + s + "$"
    return frozenset(s[i:i + 2] for i in range(len(s) - 1))


class Prep:
    """Per-record derived data reused across all its candidate pairs."""
    __slots__ = ("bg", "fbg", "first", "tokset", "idfsum")

    def __init__(self, r, idf):
        self.bg = bigrams(r.squash) if r.squash else frozenset()
        self.first = r.core[0] if r.core else ""
        self.fbg = bigrams(self.first) if self.first else frozenset()
        self.tokset = frozenset(r.core)
        self.idfsum = sum(idf.get(t, 0.0) for t in self.tokset)


def build_idf(*recsets):
    df = Counter()
    n = 0
    for recs in recsets:
        for r in recs:
            df.update(set(r.core))
            n += 1
    return {t: math.log(n / c) for t, c in df.items()}


def dice(x, y):
    if not x or not y:
        return 0.0
    return 2.0 * len(x & y) / (len(x) + len(y))


def pair_features(a, b, pa, pb, idf):
    """Feature vector (without the competition features rank1/margin)."""
    f = [1.0]
    ta, tb = pa.tokset, pb.tokset
    if ta and tb:
        inter = ta & tb
        f.append(len(inter) / len(ta | tb))
        si = sum(idf.get(t, 0.0) for t in inter)
        su = pa.idfsum + pb.idfsum - si
        f.append(si / su if su > 0 else 0.0)
    else:
        f += [0.0, 0.0]
    f.append(dice(pa.bg, pb.bg))
    f.append(dice(pa.fbg, pb.fbg))
    f.append(1.0 if pa.first and pa.first == pb.first else 0.0)
    sa, sb = a.squash, b.squash
    if sa and sb and len(sa) != len(sb):
        s, l = (sa, sb) if len(sa) < len(sb) else (sb, sa)
        f.append(1.0 if len(s) >= 5 and l.startswith(s) else 0.0)
    else:
        f.append(0.0)
    f.append(1.0 if not sa or not sb else 0.0)
    f.append(min(len(sa), len(sb)) / max(len(sa), len(sb)) if sa and sb else 0.0)
    # legal form
    if a.legal and b.legal:
        eq = set(a.legal) == set(b.legal)
        f += [1.0 if eq else 0.0, 1.0 if not (set(a.legal) & set(b.legal)) else 0.0]
    else:
        f += [0.0, 0.0]
    # jurisdiction
    if a.juris and b.juris:
        f += [1.0, 0.0] if a.juris == b.juris else [0.0, 1.0]
    else:
        f += [0.0, 0.0]
    # city
    c = city_compatible(a.city, b.city)
    f += [0.0, 0.0] if c is None else ([1.0, 0.0] if c else [0.0, 1.0])
    # incorporation date
    if a.dates and b.dates:
        f += [1.0, 0.0] if a.dates & b.dates else [0.0, 1.0]
    else:
        f += [0.0, 0.0]
    if a.year and b.year:
        f += [1.0, 0.0] if a.year == b.year else [0.0, 1.0]
    else:
        f += [0.0, 0.0]
    # registry digits
    if a.ref and b.ref:
        f += [1.0, 0.0] if a.ref == b.ref else [0.0, 1.0]
    else:
        f += [0.0, 0.0]
    # address
    if a.addr and b.addr:
        f += [1.0, 0.0] if a.addr == b.addr else [0.0, 1.0]
    else:
        f += [0.0, 0.0]
    return f


def logit(w, x):
    z = 0.0
    for wi, xi in zip(w, x):
        z += wi * xi
    if z < -35:
        return 0.0
    return 1.0 / (1.0 + math.exp(-z))
