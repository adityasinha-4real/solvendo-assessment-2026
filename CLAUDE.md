# Solvendo internship assessment

Full spec: @PROBLEM.md. Working plan: @PLAN.md. Re-read the relevant PROBLEM.md section before touching any output format.

## Layout (inputs given by Solvendo are READ-ONLY)
- `solvendo-problem-a/` → Problem A
  - inputs: `register_a.csv`, `register_b.csv`, `sample_key.csv`, `check_format.py`
  - outputs we create: `run.sh`, `SETUP.md`, `README.md`, `claims.json`, `matches.csv`, `reconciler/` (code), `eval/` (evaluator, tuning, error dumps), `matches_explained.csv`
- `solvendo-problem-b/` → Problem B
  - inputs: `claims.json` (THEIR 30 statements), `check_format.py`
  - outputs we create: `answers.json`, `claims_check.json`, `README.md`, `triage.md`, `REVIEW_QUEUE.md`, `evidence/c-XXX.md`, `tools/expected_brier.py`
- `prompt_history/` → exported sessions + `raw/` JSONL + my README

**Name trap:** `solvendo-problem-a/claims.json` = OUR expected-score output. `solvendo-problem-b/claims.json` = THEIR input. Never confuse or overwrite them.

## Hard rules
- Never edit `register_a.csv`, `register_b.csv`, `sample_key.csv`, either `check_format.py`, or `solvendo-problem-b/claims.json`.
- Never send email or contact Solvendo / hr@solvendo.io. Never push to a remote unless I ask.
- Commit after every meaningful iteration; put the metric in the message (e.g. `IDF blocking: heldout F1 0.842 P 0.91 R 0.78`).
- Don't invent URLs, numbers, or results. If you didn't run or fetch it in this session, say so.
- Be blunt when my idea is wrong; show evidence.

## Problem A rules
- Runtime = Python 3.10+ standard library ONLY (offline, no pip at run time). sklearn etc. allowed only in `eval/` for offline training; ship learned weights as JSON.
- `./run.sh register_a.csv register_b.csv matches.csv` must work on clean Linux with no internet, < 90 s on one core. Target < 60 s. Always time with `taskset -c 0`.
- `run.sh`: LF line endings, executable, uses `python3`, resolves paths relative to its own dir.
- `matches.csv`: two columns `a_record_id,b_record_id`, NO header.
- Evaluation: split sample_key by A id into folds. Fit/tune on one fold, report on the other. Never report numbers from the fold you tuned on. Bootstrap 95% CIs.
- After every change: rerun the evaluator, show before/after numbers. No claimed improvement without numbers.
- Rules must be generic. Scoring uses a different hidden file pair, so don't hardcode anything learned from specific rows.

## Problem B rules
- `supported`/`contradicted` require the PRIMARY document: treaty text, UN voting record, official statistics release, court filing, official gazette/register, ministry's own statement. News, Wikipedia, think tanks = leads only, never `primary_source`.
- Judge every claim as of its `as_of` date.
- Decompose each claim into atomic sub-facts; every sub-fact must be established for `supported`.
- Confidence rubric (PLAN.md §4): max 0.97, never 1.0; ≤ 0.6 if the primary document wasn't actually fetched/read.
- `unverifiable` only when the authoritative place was checked and the document is not public.
