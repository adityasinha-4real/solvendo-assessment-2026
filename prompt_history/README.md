# Prompt history

**Tool:** Claude Code (CLI, model Claude Opus 5.5), one session for Problem A, then Problem B in the same session.
**Raw transcripts:** `raw/` (exported JSONL and Markdown, unedited).
**Second history:** `git log`. Every commit message carries the metric at that point.

All times are IST, Saturday 5 December 2026. Hashes are from the pushed history. History was rewritten once before the first push, only to remove AI co-author trailers. Because of that, one commit message refers to an old hash: `492e274` = `42b04e3`.

## Problem A — turning points

| Time | Commit | What I asked | What changed | Metric |
|---|---|---|---|---|
| ~02:45–08:45 | — | Profile the data and propose a plan per PLAN.md §3. Tell me where you disagree. No matcher yet. | The profile overturned parts of my plan: 37% of A rows have no match, 1:many matches exist, DD/MM and MM/DD are mixed in one column, `registry_ref` digits agree 142/142, and 5.5% of true pairs share no name token. So: non-name blocking keys, date *sets* instead of a year, and no "best candidate per row". | — |
| 08:45 | `0705465` | Set up git | Repo, `.gitattributes` (LF for `.sh`), inputs committed read-only | — |
| 08:46 | `6dd2e20` | Build the evaluator first | 2-fold split by `crc32(a_id)`, bootstrap CIs, FP/FN dumps. A self-test confirms the perfect file scores 1.000 | — |
| 08:48 | `bdd0e5f` | Floor: exact normalised name | Legal-form canonicalisation. A jurisdiction-conflict check took P from 0.944 to 0.985 | **F1 0.902** (P 0.985, R 0.832) |
| 08:55 | `2085e94` | Blocking with measured recall, then features + LR | Name-only keys gave blocking recall 0.904. Adding ref/address/date keys took it to 0.949, and first-word edit-distance variants scoped by jurisdiction/city to 0.965. LR trained by pure-Python IRLS | **0.957** held-out |
| 09:04 | `42b04e3` | Show the false positives and false negatives; what would reject them? | FPs were mostly "same stem, one word swapped" (Minerals vs Glass). Fuzzy token alignment separating *substitution* from *typo*, plus jurisdiction inferred from city: FP 35 → 19 (0.961). Then abbreviation/subsequence matching and the squashed name kept with stop-words (0.9665) | **0.9665** |
| 09:31 | `b7e51b8` | Full run on one core | 57 s at first, too close to the 90 s limit. Flattened features (identical on 211,920 pairs), a speed gate (−3 TP), and an exact logit-bound pruning step (byte-identical output) | 0.9655, **30 s** |
| 09:51 | `d072e7f` | Check how often true pairs have conflicting fields | On 1,591 true pairs: 0 conflicts on jurisdiction, legal form, ref, date and year. The 5 city "conflicts" were all city/address columns swapped in the data. Repaired them: FP 16 → 11 | **0.9670** |
| 09:54 | `3db6bee` | Deliverables + clean-room test | `python:3.10-slim`, `--network none --cpus=1`: 38.5 s, format checker OK. Claimed P 0.99 / R 0.935 / F1 0.96 (shaded down from the held-out 0.967 [0.961, 0.973]) | — |

## Dead ends and things the model got wrong

- **Credit given to the wrong feature.** Commit `42b04e3` bundled anchor × name-difference interaction features with the token-matching fixes, and the message credited the gain partly to the interactions. A later ablation showed they change nothing (0.9655 with and without). The gain came from the token-closeness and squash fixes. The correction is recorded in `d072e7f` and the Problem A README.
- **Regularisation by inner CV.** I chose L2 strength by nested CV inside each training fold, so the held-out fold was untouched. It picked 0.1, but held-out F1 was 0.9657 vs 0.9670 for the existing default 1.0, and fold thresholds diverged (0.48 vs 0.16). Kept 1.0. The difference is within the CI.
- **Two wrong guesses about the speed bottleneck.**
  1. "Per-pair feature cost": a Dice gate removed 29% of pairs but wall time barely moved (57 s → 56 s).
  2. "Garbage collector": disabling GC with the gate off gave 60 s.

  A direct benchmark then showed the laptop itself is noisy (the same work measured 41.5–48.6 s; P-core vs E-core). What actually worked was the exact logit-bound pruning, verified by byte-identical output rather than single timings.
- **First token-closeness rule was wrong.** Bigram Dice ≥ 0.6 rated `exports`/`imports` the same as `granite`/`grantie` (both 0.625), which would have merged different companies. Replaced with edit distance allowing transpositions, plus abbreviation rules, and checked on a list of word pairs.
- **Smaller candidate buckets rejected.** Cap 12 would cut candidates by 26% but lose 1 true pair; cap 10 loses 6. Kept 20, because the hidden files may have larger name families.
- **Unreachable recall accepted.** 57 true pairs (about 3.5%) are renamed companies sharing only city and jurisdiction with their partner. Non-matches with the same city and date look identical to them, so I did not try to force them.

## Problem B

See the transcript from the "Problem B" prompt onward, and `solvendo-problem-b/README.md`.
