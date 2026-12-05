# Problem A — The Reconciler

`./run.sh register_a.csv register_b.csv matches.csv` takes 30–40 s on one core, uses the standard library only and needs no network. Setup details are in [SETUP.md](SETUP.md).

## Result (held-out, never tuned on)

| | Precision | Recall | F1 |
|---|---|---|---|
| Held-out, pooled over 2 folds | **0.993** [0.989, 0.997] | **0.942** [0.931, 0.953] | **0.967** [0.961, 0.973] |
| Candidate-generation ceiling | – | 0.965 | – |
| Baseline: exact normalised name + no jurisdiction conflict | 0.985 | 0.832 | 0.902 |
| **Claimed for the hidden files** ([claims.json](claims.json)) | 0.99 | 0.935 | 0.96 |

Brackets are 95% bootstrap intervals over A ids.

**Protocol.** Folds are `crc32(a_record_id) % 2`. The model and its threshold are fit on one fold and scored on the other, in both directions, and the two held-out halves are pooled. `sample_key.csv` lists every match for its 2,500 A ids, including the 920 that have none, so precision and recall on those ids are exact.

## What the data showed (and what that changed)

Profiling before writing any matcher (exact counts are in the git history and the prompt log):

| Finding | Consequence |
|---|---|
| 36.8% of sample A rows have **no** match, and many have a near-identical name in B with a different jurisdiction or city | "Best candidate per row" would add about 900 false positives per 2,500 rows, so the matcher thresholds every pair instead |
| 66 A ids have 2–3 matches (duplicates in B) | No strict 1:1 assignment. Per A row, keep the top pair plus any within a tuned margin |
| Slash dates mix DD/MM and MM/DD in the same file (3,514 are provably MM/DD) | Each date is parsed to the *set* of valid readings, and two dates are compared by whether those sets intersect |
| `registry_ref` digits agree on 142/142 true pairs, but the prefix differs (`A…` vs `B…`) | Compare the digits only. Used as a blocking key and a feature, but ablation shows the model loses only 0.002 F1 without it |
| 91 true pairs (5.5%) share **no** name token: renames and empty names | Blocking also keys on ref digits, address and full date, not only the name |
| On 1,591 true candidate pairs: 0 jurisdiction, legal-form, ref, date or year conflicts. 5 city "conflicts", all caused by city and address being swapped | Conflicts are strong negative features. Swapped city/address columns are repaired |
| Noise: case, `&`/`and`, dotted legal forms, abbreviations (`Intl`, `Engg`, `O/S`), typos, glued or split words (`HoldingsL tda`, `ULMAVIFORGINGS`), truncation (`YORYER UNIT`) | Legal-form canonicalisation, an abbreviation map, a space-free "squashed" name, and edit-distance token alignment |

## Pipeline (`reconciler/`)

1. **`normalize.py` / `records.py`.** Tokenise and join dotted acronyms (`G.m.b.H.` → `gmbh`). Strip a trailing run of legal-form words into a separate, canonical field. Expand standard abbreviations. Build a squashed name (no spaces, glued legal suffixes removed). Parse dates into sets, take the digits of `registry_ref`, normalise the address, and repair the city/address column swap.
2. **`block.py`.** Candidates are the union of several keys:
   - every pair of core name tokens
   - the exact squashed name, plus its head and tail 6 characters
   - the first word and all its one-letter deletions, scoped by jurisdiction or by city prefix, so a typo or truncation still meets its partner in a small bucket
   - registry digits, normalised address and full date

   Buckets larger than 20 are skipped. About 21 candidates per A row, blocking recall 0.965.
3. **`features.py`.** 31 features:
   - IDF-weighted and plain token Jaccard
   - bigram Dice of the squashed name and of the first word
   - truncation, and equality of the squashed names
   - fuzzy token alignment. Edit distance ≤ 1 with transpositions, or an abbreviation prefix or subsequence, counts as a match. Leftover words on *both* sides count as substitutions (a different company); leftovers on one side as extras (truncation)
   - agree / conflict indicators for legal form, jurisdiction (also inferred from the city via a city→country map learned from the input files at run time), city (prefix-aware: `SIN` = `Singapore`), full date, year, registry digits and address
4. **Scorer.** Logistic regression trained offline by IRLS in pure Python (`eval/train.py`), shipped as `weights.json`.
5. **Selection.** Keep pairs with p ≥ threshold. Per A row, keep the best pair plus any within `delta` of it (for duplicates in B).
6. **Speed** (none of these change the output):
   - a Dice ≥ 0.4 *or* shared-anchor gate, which is part of the model and also applied in training
   - an exact logit upper bound that skips the expensive token alignment for pairs that cannot reach the threshold. Output is byte-identical to the unpruned run
   - garbage collection disabled during the run

## How it got here (from `git log`)

| Step | Held-out F1 | Change |
|---|---|---|
| Baseline | 0.902 | Exact normalised name, no jurisdiction conflict |
| LR v1 | 0.957 | Multi-key blocking + bigram/IDF features + LR |
| LR v2 | 0.961 | Fuzzy token alignment (word *substitution* vs typo) + jurisdiction inferred from city. FP 35 → 19 |
| LR v3 | 0.9665 | Abbreviation/subsequence token matching; squash before stop-word removal |
| Gate | 0.9655 | Speed gate (−3 TP, within noise). Run time 57 s → 30 s |
| City fix | **0.9670** | City/address column-swap repair. FP 16 → 11 |

## Things tried that did not help

- **Anchor × name-difference interaction features.** Added to let a shared registry number or address carry a renamed company. The ablation shows no measurable effect; they are kept because they are harmless.
- **L2 strength chosen by nested CV inside each training fold.** Picked 0.1, scored 0.9657 vs 0.9670 for the default 1.0, and made thresholds unstable across folds. Kept 1.0.
- **Lower bucket caps.** Cap 12 cuts candidates by 26% but loses a true pair; cap 10 loses 6. Kept 20 for robustness on unseen data.

## Known limits

- **Renamed companies with no shared identifier.** These are true pairs whose only common fields are city and jurisdiction (about 3.5% of true pairs in the sample). They are not recoverable without accepting many false positives, because non-matching companies with the same city and date look identical to them.
- **Same stem, one different word** (`Ravwan` vs `Ravan Group Solutions`). These are decided by the model and are the main remaining source of false positives.

## Files

| Path | What |
|---|---|
| `run.sh`, `reconciler/` | Runtime (stdlib only), including `weights.json` |
| `matches.csv` | Answer for the given registers |
| `matches_explained.csv` | Same pairs, with score and top feature contributions |
| `claims.json` | Expected score on the hidden files, and how it was measured |
| `eval/evaluate.py` | P/R/F1 on sample_key, folds, bootstrap CIs, FP/FN dumps |
| `eval/train.py` | 2-fold held-out training/report, feature ablation (`--drop`), final model |
| `eval/blocking_report.py` | Blocking recall and candidate volume |
| `eval/baseline_exact.py` | The 0.902 floor |
| `eval/analyze.py` | Per-FN diagnostics: score, contributions, rival candidate |
| `eval/common.py` | Shared loaders and fold assignment for the eval scripts |
| `eval/selftest.sh` | Sanity check of the evaluator: the perfect file scores 1.000; a partial file gives known TP/FP counts |
| `eval/run_baselines.sh` | Runs the exact-name baselines through the evaluator |
