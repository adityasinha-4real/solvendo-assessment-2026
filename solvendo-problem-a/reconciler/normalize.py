"""Field normalisation. Standard library only.

Everything here is generic company-register cleaning: case, punctuation, dotted
acronyms, legal-form canonicalisation, standard business abbreviations, date
parsing with day/month ambiguity, reference-number digits. Nothing is keyed to
specific rows of the sample files.
"""
import re
import unicodedata

# ---- legal forms ------------------------------------------------------------
# Multi-token spellings are collapsed first, then single tokens are mapped.
LEGAL_PHRASES = [
    (("kabushiki", "kaisha"), "kk"),
    (("societe", "anonyme"), "sa"),
    (("public", "limited", "company"), "plc"),
    (("limited", "liability", "company"), "llc"),
    (("private", "limited"), "pvt ltd"),
    (("free", "zone", "establishment"), "fze"),
]
LEGAL_TOKENS = {
    "ltd": "ltd", "limited": "ltd", "ltda": "ltda", "limitada": "ltda",
    "pvt": "pvt", "private": "pvt", "pte": "pte", "pet": "pte",
    "co": "co", "company": "co", "corp": "corp", "corporation": "corp",
    "inc": "inc", "incorporated": "inc", "llc": "llc", "plc": "plc",
    "gmbh": "gmbh", "ag": "ag", "aktiengesellschaft": "ag", "sa": "sa",
    "sarl": "sarl", "saarl": "sarl", "bv": "bv", "nv": "nv", "kk": "kk",
    "fze": "fze", "fzco": "fzco", "fzc": "fzc", "llp": "llp", "lp": "lp",
    "kg": "kg", "spa": "spa", "srl": "srl", "oy": "oy", "ab": "ab", "as": "as",
}
# ---- standard business abbreviations ---------------------------------------
ABBREV = {
    "intl": "international", "int'l": "international", "inds": "industries",
    "ind": "industries", "indus": "industries", "bros": "brothers", "tech": "technologies",
    "techs": "technologies", "infra": "infrastructure", "ent": "enterprises",
    "ents": "enterprises", "engg": "engineering", "eng": "engineering",
    "elec": "electronics", "chem": "chemicals", "chems": "chemicals",
    "os": "overseas", "mfg": "manufacturing", "mfrs": "manufacturers",
    "natl": "national", "nat'l": "national", "grp": "group", "hldgs": "holdings",
    "hldg": "holdings", "svcs": "services", "svc": "services", "pharma": "pharmaceuticals",
    "pharm": "pharmaceuticals", "mgmt": "management", "assoc": "associates",
    "dev": "development", "invest": "investments", "trdg": "trading", "exp": "exports",
    "imp": "imports", "sys": "systems", "sols": "solutions", "intern": "international",
}
STOP = {"the", "and", "of", "ms", "m/s"}

_DOTTED = re.compile(r"\b(?:[a-z]\.){1,}[a-z]?\b\.?")      # g.m.b.h. / s.a / p.l.c.
_SLASHED = re.compile(r"\b([a-z])/([a-z])\b")                # o/s, m/s
_TOKEN = re.compile(r"[a-z0-9]+")


def ascii_fold(s):
    if s.isascii():
        return s
    return unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode()


def tokenize(name):
    """Lowercased, punctuation-free tokens with dotted acronyms joined."""
    s = ascii_fold(name).lower().replace("&", " and ").replace("'", "")
    s = _DOTTED.sub(lambda m: m.group().replace(".", "") + " ", s)
    s = _SLASHED.sub(r"\1\2", s)
    return _TOKEN.findall(s)


_PHRASE_FIRST = {ph[0] for ph, _ in LEGAL_PHRASES}


def _collapse_phrases(toks):
    if _PHRASE_FIRST.isdisjoint(toks):
        return toks
    out, i = [], 0
    while i < len(toks):
        for ph, rep in LEGAL_PHRASES:
            if tuple(toks[i:i + len(ph)]) == ph:
                out.extend(rep.split())
                i += len(ph)
                break
        else:
            out.append(toks[i])
            i += 1
    return out


def split_name_full(name):
    """-> (core_tokens, legal_tokens, core_with_stopwords).

    Legal tokens are taken only from the END of the name (a trailing run), so
    'Yorika & Co Steel NV' keeps 'co' in the core but 'Steel Co Ltd' does not.
    Core tokens get abbreviation expansion and stop-word removal; the third
    value keeps stop-words (used for the space-free form, where 'an dSons'
    must still line up with 'and Sons').
    """
    toks = _collapse_phrases(tokenize(name))
    j = len(toks)
    while j > 0 and toks[j - 1] in LEGAL_TOKENS:
        j -= 1
    if j == 0:                      # name is nothing but legal words: keep them as core
        j = len(toks)
    legal = tuple(LEGAL_TOKENS[t] for t in toks[j:])
    full = [ABBREV.get(t, t) for t in toks[:j]]
    core = [t for t in full if t not in STOP]
    return core, legal, full


def split_name(name):
    core, legal, _ = split_name_full(name)
    return core, legal


# ---- dates ------------------------------------------------------------------
_MON = {m: i for i, m in enumerate(
    ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"], 1)}
_DIM = [0, 31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]


def _valid(y, m, d):
    return 1800 <= y <= 2100 and 1 <= m <= 12 and 1 <= d <= _DIM[m]


def parse_date(s):
    """-> (year or None, frozenset of (y,m,d) candidates).

    Slash dates are ambiguous (DD/MM and MM/DD both occur in the same file),
    so both readings are kept when both are valid. Invalid dates -> missing.
    """
    s = (s or "").strip()
    if not s:
        return None, frozenset()
    m = re.fullmatch(r"(\d{4})", s)
    if m:
        y = int(m[1])
        return (y if 1800 <= y <= 2100 else None), frozenset()
    m = re.fullmatch(r"(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})", s)
    if m:
        y, mo, d = int(m[1]), int(m[2]), int(m[3])
        return (y, frozenset({(y, mo, d)})) if _valid(y, mo, d) else (None, frozenset())
    m = re.fullmatch(r"(\d{1,2})[ -]([A-Za-z]{3})[A-Za-z]*\.?[ -,]*(\d{4})", s)
    if m and m[2].lower() in _MON:
        y, mo, d = int(m[3]), _MON[m[2].lower()], int(m[1])
        return (y, frozenset({(y, mo, d)})) if _valid(y, mo, d) else (None, frozenset())
    m = re.fullmatch(r"(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})", s)
    if m:
        x, z, y = int(m[1]), int(m[2]), int(m[3])
        c = {t for t in ((y, z, x), (y, x, z)) if _valid(*t)}
        return (y if c else None), frozenset(c)
    m = re.search(r"\b(1[89]\d\d|20\d\d)\b", s)   # last resort: any plausible year
    return (int(m[1]) if m else None), frozenset()


# ---- other fields -----------------------------------------------------------
def ref_digits(s):
    d = re.sub(r"\D", "", s or "")
    return d if len(d) >= 4 else ""


def norm_text(s):
    return " ".join(_TOKEN.findall(ascii_fold(s or "").lower()))


def norm_city(s):
    return norm_text(s)


def city_compatible(a, b):
    """Equal, or one is a >=3-char prefix abbreviation of the other ('sin'/'singapore')."""
    if not a or not b:
        return None
    if a == b:
        return True
    a1, b1 = a.replace(" ", ""), b.replace(" ", "")
    s, l = (a1, b1) if len(a1) <= len(b1) else (b1, a1)
    return len(s) >= 3 and l.startswith(s)
