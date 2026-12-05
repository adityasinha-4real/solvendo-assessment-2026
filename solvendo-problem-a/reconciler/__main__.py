"""python3 -m reconciler register_a.csv register_b.csv matches.csv [--explain FILE]"""
import argparse
import gc

from .pipeline import run


def main():
    # The run allocates millions of short-lived lists while ~1M long-lived
    # objects (records, indexes) are alive; the cyclic GC would rescan them
    # repeatedly. Nothing here creates reference cycles worth collecting.
    gc.disable()
    ap = argparse.ArgumentParser(prog="reconciler")
    ap.add_argument("register_a")
    ap.add_argument("register_b")
    ap.add_argument("out")
    ap.add_argument("--explain", help="also write a CSV with score and top features per pair")
    a = ap.parse_args()
    run(a.register_a, a.register_b, a.out, explain_path=a.explain)


if __name__ == "__main__":
    main()
