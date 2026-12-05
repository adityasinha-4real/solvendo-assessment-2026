"""Load a register CSV into compact preprocessed records."""
import csv
from collections import namedtuple

from .normalize import (LEGAL_TOKENS, city_compatible, norm_city, norm_text,  # noqa: F401
                        parse_date, ref_digits, split_name_full)

Rec = namedtuple("Rec", "rid name core legal squash juris city addr year dates ref")

# Surface spellings of legal forms that can end up glued to the last word
# ("FinancePte", "HoldingsL tda"); stripped from the end of the squashed name.
_GLUED = sorted({k for k in LEGAL_TOKENS if len(k) >= 2} |
                {"kabushikikaisha", "privatelimited", "pvtltd", "coltd"}, key=len, reverse=True)


_GLUED_SET = set(_GLUED)
_GLUED_LENS = sorted({len(g) for g in _GLUED}, reverse=True)


def squash(core):
    s = "".join(core)
    while True:
        for n in _GLUED_LENS:
            if len(s) - n >= 4 and s[-n:] in _GLUED_SET:
                s = s[:-n]
                break
        else:
            return s


def _has_digit(s):
    return any(c.isdigit() for c in s)


def fix_city_address(city, addr):
    """Repair rows where a street address sits in the city column: if the
    city has digits and the address does not, the two are swapped; if the
    address is empty, the city text becomes the address and the part after
    its last comma becomes the city."""
    city, addr = (city or "").strip(), (addr or "").strip()
    if city and _has_digit(city):
        if addr and not _has_digit(addr):
            return addr, city
        if not addr:
            return city.rsplit(",", 1)[-1].strip() if "," in city else "", city
    return city, addr


def make_rec(r):
    core, legal, full = split_name_full(r.get("name", ""))
    year, dates = parse_date(r.get("incorporated", ""))
    city, addr = fix_city_address(r.get("city", ""), r.get("address_line", ""))
    return Rec(
        rid=r["record_id"],
        name=r.get("name", ""),
        core=tuple(core),
        legal=legal,
        squash=squash(full),
        juris=(r.get("jurisdiction") or "").strip().upper(),
        city=norm_city(city),
        addr=norm_text(addr),
        year=year,
        dates=dates,
        ref=ref_digits(r.get("registry_ref", "")),
    )


def load(path):
    with open(path, newline="", encoding="utf-8") as f:
        return [make_rec(r) for r in csv.DictReader(f)]
