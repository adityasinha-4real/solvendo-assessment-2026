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
    "soft_jac", "tok_sub", "tok_extra",
    "legal_eq", "legal_conflict",
    "juris_eq", "juris_conflict", "juris_conflict_inf",
    "city_eq", "city_conflict",
    "date_full_eq", "date_full_conflict", "year_eq", "year_conflict",
    "ref_eq", "ref_conflict",
    "addr_eq", "addr_conflict",
    "squash_eq",
    # non-name anchors that must be able to carry a match whose name changed
    "ref_x_namediff", "addr_x_namediff", "date_x_namediff",
]


_I_SOFT = FEATURES.index("soft_jac")
_I_REF = FEATURES.index("ref_eq")
_I_ADDR = FEATURES.index("addr_eq")
_I_DATE = FEATURES.index("date_full_eq")


def bigrams(s):
    s = "^" + s + "$"
    return frozenset(s[i:i + 2] for i in range(len(s) - 1))


_TOKBG = {}


def tok_bigrams(t):
    b = _TOKBG.get(t)
    if b is None:
        b = _TOKBG[t] = bigrams(t)
    return b


class Prep:
    """Per-record derived data reused across all its candidate pairs."""
    __slots__ = ("bg", "fbg", "first", "tokset", "idfsum", "ejuris", "inferred")

    def __init__(self, r, idf, city_juris=None):
        self.bg = bigrams(r.squash) if r.squash else frozenset()
        self.first = r.core[0] if r.core else ""
        self.fbg = bigrams(self.first) if self.first else frozenset()
        self.tokset = frozenset(r.core)
        self.idfsum = sum(idf.get(t, 0.0) for t in self.tokset)
        self.inferred = False
        self.ejuris = r.juris
        if not r.juris and city_juris and r.city in city_juris:
            self.ejuris = city_juris[r.city]
            self.inferred = True


def build_city_juris(*recsets, min_n=5, min_share=0.9):
    """City -> jurisdiction, learned from the input files themselves: only cities
    that (nearly) always appear with one jurisdiction. Used to fill a missing code."""
    from collections import defaultdict
    cnt = defaultdict(Counter)
    for recs in recsets:
        for r in recs:
            if r.city and r.juris:
                cnt[r.city][r.juris] += 1
    out = {}
    for city, c in cnt.items():
        j, n = c.most_common(1)[0]
        tot = sum(c.values())
        if tot >= min_n and n / tot >= min_share:
            out[city] = j
    return out


def osa(x, y, k):
    """Optimal-string-alignment distance (edits + adjacent swaps), or k+1 if > k."""
    if abs(len(x) - len(y)) > k:
        return k + 1
    prev2 = None
    prev = list(range(len(y) + 1))
    for i in range(1, len(x) + 1):
        cur = [i] + [0] * len(y)
        for j in range(1, len(y) + 1):
            c = 0 if x[i - 1] == y[j - 1] else 1
            v = min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + c)
            if i > 1 and j > 1 and x[i - 1] == y[j - 2] and x[i - 2] == y[j - 1]:
                v = min(v, prev2[j - 2] + 1)
            cur[j] = v
        if min(cur) > k:
            return k + 1
        prev2, prev = prev, cur
    return prev[-1]


_CLOSE = {}


def _subseq(s, l):
    """s is an in-order subsequence of l sharing its first letter."""
    if s[0] != l[0]:
        return False
    it = iter(l)
    return all(c in it for c in s)


def _tok_close(x, y):
    """Same word modulo a typo (OSA <= 1, <= 2 for long words), or an
    abbreviation/truncation (one is a >= 3 char prefix of the other).
    'exports'/'imports' (distance 2, short) are NOT close."""
    key = (x, y) if x < y else (y, x)
    r = _CLOSE.get(key)
    if r is None:
        s, l = (x, y) if len(x) <= len(y) else (y, x)
        if len(s) >= 3 and l.startswith(s):
            r = True                                    # truncation / abbreviation
        elif len(s) >= 4 and len(l) > len(s) + 1 and osa(s, l[:len(s)], 1) <= 1:
            r = True                                    # abbreviation with a typo: phrama/pharma(ceuticals)
        elif len(s) >= 3 and len(l) >= len(s) + 2 and _subseq(s, l):
            r = True                                    # contraction: bors/brothers, inds/industries
        else:
            k = 2 if len(s) >= 9 else 1
            r = osa(x, y, k) <= k
        _CLOSE[key] = r
    return r


def soft_align(ta, tb):
    """-> (matched, left_a, left_b) with exact then fuzzy one-to-one matching."""
    inter = ta & tb
    la = list(ta - inter)
    lb = list(tb - inter)
    m = len(inter)
    if la and lb:
        rest = []
        for x in la:
            hit = None
            for y in lb:
                if _tok_close(x, y):
                    hit = y
                    break
            if hit is None:
                rest.append(x)
            else:
                lb.remove(hit)
                m += 1
        la = rest
    return m, len(la), len(lb)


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
    # fuzzy token alignment: substitutions (both sides have a leftover word) are
    # evidence of a different company; extras (one side only) of truncation/omission
    if ta and tb:
        m, la, lb = soft_align(ta, tb)
        f += [m / (m + la + lb), float(min(la, lb)), float(abs(la - lb))]
    else:
        f += [0.0, 0.0, 0.0]
    # legal form
    if a.legal and b.legal:
        eq = set(a.legal) == set(b.legal)
        f += [1.0 if eq else 0.0, 1.0 if not (set(a.legal) & set(b.legal)) else 0.0]
    else:
        f += [0.0, 0.0]
    # jurisdiction
    if a.juris and b.juris:
        f += [1.0, 0.0, 0.0] if a.juris == b.juris else [0.0, 1.0, 0.0]
    elif pa.ejuris and pb.ejuris and pa.ejuris != pb.ejuris:
        f += [0.0, 0.0, 1.0]          # conflict only visible via city-inferred jurisdiction
    else:
        f += [0.0, 0.0, 0.0]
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
    f.append(1.0 if sa and sa == sb else 0.0)
    nd = 1.0 - f[_I_SOFT]
    f += [f[_I_REF] * nd, f[_I_ADDR] * nd, f[_I_DATE] * nd]
    return f


def logit(w, x):
    z = 0.0
    for wi, xi in zip(w, x):
        z += wi * xi
    if z < -35:
        return 0.0
    return 1.0 / (1.0 + math.exp(-z))
