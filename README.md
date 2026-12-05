# Solvendo Internship 2026 — submission (Aditya Sinha)

| Folder | What's inside |
|---|---|
| `solvendo-problem-a/` | **The Reconciler.** `run.sh`, `SETUP.md`, `README.md`, `claims.json` (expected score), `matches.csv` (answer for the given files), `matches_explained.csv`, `reconciler/` (stdlib-only runtime and `weights.json`), `eval/` (evaluator, training, ablations), plus Solvendo's inputs, unchanged |
| `solvendo-problem-b/` | **The Verifier.** `answers.json`, `claims_check.json` (expected score), `README.md` (method and calibration rubric), `triage.md` (priors before research, plus the red-team log), `evidence/c-XX.md` (one per claim, with the exact quoted text), `evidence/raw/` (primary pages as downloaded), `tools/`, plus Solvendo's `claims.json` input, unchanged |
| `prompt_history/` | `README.md` (turning points and dead ends) and `raw/` (unedited Claude Code session transcripts) |
| `CLAUDE.md`, `PLAN.md`, `GOAL.md` | The rules and plan given to the AI tool before starting. Part of the process record |

The `git log` is a second, readable history: every commit carries the metric at that point.
Repo: https://github.com/adityasinha-4real/solvendo-assessment-2026

## Problem A — The Reconciler

```sh
cd solvendo-problem-a
./run.sh register_a.csv register_b.csv matches.csv      # python3 >= 3.10, standard library only, no network
python3 check_format.py matches.csv
```

- **Run time:** 38.5 s in `python:3.10-slim` with `--network none --cpus=1`; 30 s on Python 3.12 pinned to one core.
- **Approach:** multi-key blocking (name keys, plus registry digits, address and date for renamed companies), 31 pairwise features, and a logistic regression trained offline in pure Python and shipped as JSON weights. Details are in `solvendo-problem-a/README.md`.

**Measured on held-out data.** Two folds split by A id; each fold is scored by a model and threshold fitted on the other fold. Brackets are 95% bootstrap intervals.

| | Precision | Recall | F1 |
|---|---|---|---|
| Held-out, pooled | 0.993 [0.989, 0.997] | 0.942 [0.931, 0.953] | 0.967 [0.961, 0.973] |
| **Expected on the hidden files** (`claims.json`) | **0.99** | **0.935** | **0.96** |

The claim is shaded slightly down for distribution shift. About 3.5% of true pairs in the sample are renamed companies that share nothing but city and jurisdiction, and those are not recoverable.

## Problem B — The Verifier

**Method**

- **Primary sources only.** Every supported or contradicted verdict cites the publishing authority's own page:
  - UN Treaty Collection depositary status pages: BBNJ, Rome Statute, ATT, TPNW, Paris
  - NATO's member-countries page
  - WTO accession pages and the WTO's own member counter
  - the Rome Statute text (Article 126)

  Pages were downloaded and quoted from the raw text. News, NGO and search snippets were used only as leads.
- **as_of discipline.** Each claim is judged as of its `as_of` date (2026-12-04). The UNTC pages are stamped "STATUS AS AT 05-12-2026", and none records a deposit dated 4–5 December that changes a fact used.
- **Calibration policy.** The rubric was fixed before calibrating:

  | Confidence | When |
  |---|---|
  | 0.95–0.96 | The primary text states every sub-fact (or the conflicting fact) verbatim |
  | 0.90–0.94 | One element depends on a table convention or a data file |
  | 0.60 | The verdict depends on how the claim's wording is read |
  | 0.60–0.85 | `unverifiable`, when the place the document would be published was checked |

  Never above 0.97. Every verdict at 0.80 or above was hand-checked, followed by a red-team pass logged in `triage.md`.
- **Pattern found: parties vs signatories.** Four "currently has N states parties" style claims use the **signatory** count:

  | Treaty | Claimed | Actual parties | Signatories |
  |---|---|---|---|
  | Rome Statute | 137 | 125 | 137 |
  | ATT | 130 | 118 | 130 |
  | TPNW | 96 | 75 | 96 |
  | BBNJ (claims "117 signed") | 117 | 118 | 145 |

  Several other claims are near-miss twins of true ones: WTO 165th vs 166th member, Sweden 2024 not 2023, BBNJ 120 days not 60, Tonga acceded rather than signed and ratified.

**Result:** 12 supported, 12 contradicted, 6 unverifiable. **Expected correct 27.1 / 30; expected Brier 0.166** (`claims_check.json`).

## Checks run before packaging

- `solvendo-problem-a/check_format.py`: OK
- `solvendo-problem-b/check_format.py answers.json claims.json`: OK
- `run.sh` re-run from the unzipped archive
