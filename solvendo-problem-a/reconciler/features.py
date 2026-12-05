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
    __slots__ = ("bg", "fbg", "first", "tokset", "idfsum", "ejuris", "inferred", "legal")

    def __init__(self, r, idf, city_juris=None):
        self.legal = frozenset(r.legal)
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


_POS = None   # set by set_prune_weights(): max(0, w_k) per feature


def set_prune_weights(w):
    """Must be called before using pair_features(..., prune=...).
    Returns False (and pruning must not be used) if the bound's assumptions fail."""
    global _POS
    _POS = [max(0.0, v) for v in w]
    # the bound hard-codes these feature positions
    assert [FEATURES[k] for k in (1, 2, 9, 10, 11, 28, 29, 30)] == [
        "tok_jac", "idf_jac", "soft_jac", "tok_sub", "tok_extra",
        "ref_x_namediff", "addr_x_namediff", "date_x_namediff"]
    # tok_sub / tok_extra are unbounded counts >= 0: best case is 0 only if weights <= 0
    return w[10] <= 0 and w[11] <= 0


_CITY = {}


def _city(x, y):
    k = (x, y)
    r = _CITY.get(k)
    if r is None:
        c = city_compatible(x, y)
        r = _CITY[k] = (0.0, 0.0) if c is None else ((1.0, 0.0) if c else (0.0, 1.0))
    return r


def pair_features(a, b, pa, pb, idf, prune=None):
    """Feature vector, in the order of FEATURES. Written flat for speed
    (~1M calls per run); every value is 0/1 or a ratio in [0, 1] except the
    small integer counts tok_sub / tok_extra.

    prune = (weights, zmin): exact early exit. The cheap features are computed
    first; the token-alignment features (the expensive part) are then assumed
    to take their most favourable values. If even that logit is below zmin the
    pair cannot be selected and None is returned. No selectable pair is lost.
    """
    ta, tb = pa.tokset, pb.tokset
    sa, sb = a.squash, b.squash
    x, y = pa.bg, pb.bg
    bd = 2.0 * len(x & y) / (len(x) + len(y)) if x and y else 0.0
    x, y = pa.fbg, pb.fbg
    fd = 2.0 * len(x & y) / (len(x) + len(y)) if x and y else 0.0
    first_eq = 1.0 if pa.first and pa.first == pb.first else 0.0
    if sa and sb:
        ls, lb_ = len(sa), len(sb)
        if ls < lb_:
            trunc = 1.0 if ls >= 5 and sb.startswith(sa) else 0.0
            lr = ls / lb_
        elif lb_ < ls:
            trunc = 1.0 if lb_ >= 5 and sa.startswith(sb) else 0.0
            lr = lb_ / ls
        else:
            trunc, lr = 0.0, 1.0
        empty = 0.0
        sq_eq = 1.0 if sa == sb else 0.0
    else:
        trunc = lr = sq_eq = 0.0
        empty = 1.0
    # --- legal form ---
    if pa.legal and pb.legal:
        leq = 1.0 if pa.legal == pb.legal else 0.0
        lcf = 1.0 if pa.legal.isdisjoint(pb.legal) else 0.0
    else:
        leq = lcf = 0.0
    # --- jurisdiction (raw, then city-inferred) ---
    je = jc = ji = 0.0
    if a.juris and b.juris:
        if a.juris == b.juris:
            je = 1.0
        else:
            jc = 1.0
    elif pa.ejuris and pb.ejuris and pa.ejuris != pb.ejuris:
        ji = 1.0
    ce, cc = _city(a.city, b.city) if a.city and b.city else (0.0, 0.0)
    # --- dates ---
    if a.dates and b.dates:
        de, dc = (0.0, 1.0) if a.dates.isdisjoint(b.dates) else (1.0, 0.0)
    else:
        de = dc = 0.0
    if a.year and b.year:
        ye, yc = (1.0, 0.0) if a.year == b.year else (0.0, 1.0)
    else:
        ye = yc = 0.0
    # --- registry digits / address ---
    if a.ref and b.ref:
        re_, rc = (1.0, 0.0) if a.ref == b.ref else (0.0, 1.0)
    else:
        re_ = rc = 0.0
    if a.addr and b.addr:
        ae, ac = (1.0, 0.0) if a.addr == b.addr else (0.0, 1.0)
    else:
        ae = ac = 0.0
    if prune is not None:
        w, zmin = prune
        z = (w[0] + w[3] * bd + w[4] * fd + w[5] * first_eq + w[6] * trunc + w[7] * empty
             + w[8] * lr + w[12] * leq + w[13] * lcf + w[14] * je + w[15] * jc + w[16] * ji
             + w[17] * ce + w[18] * cc + w[19] * de + w[20] * dc + w[21] * ye + w[22] * yc
             + w[23] * re_ + w[24] * rc + w[25] * ae + w[26] * ac + w[27] * sq_eq)
        # best case for the token features: ratios at whichever end of [0,1]
        # helps, counts at 0, interactions at 1 only if their anchor is present
        z += _POS[1] + _POS[2] + _POS[9]
        if re_:
            z += _POS[28]
        if ae:
            z += _POS[29]
        if de:
            z += _POS[30]
        if z < zmin:
            return None
    # --- name tokens (expensive part) ---
    if ta and tb:
        inter = ta & tb
        ni = len(inter)
        tok_jac = ni / (len(ta) + len(tb) - ni)
        si = 0.0
        for t in inter:
            si += idf.get(t, 0.0)
        su = pa.idfsum + pb.idfsum - si
        idf_jac = si / su if su > 0 else 0.0
        if ta == tb:
            soft, sub, extra = 1.0, 0.0, 0.0
        else:
            m, la, lb = soft_align(ta, tb)
            soft = m / (m + la + lb)
            sub = float(la if la < lb else lb)
            extra = float(la - lb if la > lb else lb - la)
    else:
        tok_jac = idf_jac = soft = sub = extra = 0.0
    nd = 1.0 - soft
    return [1.0, tok_jac, idf_jac, bd, fd, first_eq, trunc, empty, lr,
            soft, sub, extra, leq, lcf, je, jc, ji, ce, cc,
            de, dc, ye, yc, re_, rc, ae, ac, sq_eq,
            re_ * nd, ae * nd, de * nd]


def logit(w, x):
    z = 0.0
    for wi, xi in zip(w, x):
        z += wi * xi
    if z < -35:
        return 0.0
    return 1.0 / (1.0 + math.exp(-z))
