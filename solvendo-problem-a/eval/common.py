"""Shared helpers for evaluation: key loading and deterministic fold assignment."""
import csv
import os
import zlib
from collections import defaultdict

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
KEY = os.path.join(ROOT, "sample_key.csv")
REG_A = os.path.join(ROOT, "register_a.csv")
REG_B = os.path.join(ROOT, "register_b.csv")


def fold_of(a_id, k=2):
    """Deterministic fold (0..k-1) from the A id. Same id -> same fold, always."""
    return zlib.crc32(a_id.encode()) % k


def load_key(path=KEY):
    """Return {a_id: set(b_ids)}; A ids with no match map to an empty set."""
    key = defaultdict(set)
    with open(path, newline="", encoding="utf-8") as f:
        for r in csv.DictReader(f):
            a = r["a_record_id"].strip()
            b = (r["b_record_id"] or "").strip()
            key[a]
            if b:
                key[a].add(b)
    return dict(key)


def load_pairs(path):
    """Read a headerless a,b matches file into {a_id: set(b_ids)}."""
    out = defaultdict(set)
    with open(path, newline="", encoding="utf-8") as f:
        for row in csv.reader(f):
            if len(row) < 2 or row[0] == "a_record_id":
                continue
            out[row[0].strip()].add(row[1].strip())
    return out


def load_register(path):
    with open(path, newline="", encoding="utf-8") as f:
        return {r["record_id"]: r for r in csv.DictReader(f)}
