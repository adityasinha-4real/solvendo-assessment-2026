# Solvendo assessment — how to run it in Claude Code

Deadline Sun 6 Dec 23:59 IST. **Target submission: Sun 6 PM.** Everything below is tied to the scoring rules in `PROBLEM.md`.

---

## 0. The one thing that decides selection

Both problems are scored on **hidden data / hidden answers**, and both ask for **your own predicted score**. That second part is the real test: a candidate whose `claims.json` says F1 0.91 and actually gets 0.78 looks worse than one who says 0.80 and gets 0.79. Same for Brier. They are hiring for *knowing how good your work is*, not just for the number.

Then the interview is about your prompt history. What they want to see in it:
1. You built a way to **measure** before you built the thing.
2. The model gave you something plausible and wrong, **you caught it with evidence**, and changed direction.
3. You made the calls (thresholds, verdicts, confidence), the model did the typing and searching.

If your history reads as "write me a fuzzy matcher" → accept → submit, you lose, even with a decent score.

---

## 1. Setup (Fri night, ~45 min)

**Work inside WSL2 (Ubuntu), not native Windows.** `run.sh` must run on clean Linux; you want to discover breakage now, not have Solvendo discover it. Run `claude` from the WSL shell.

Repo layout (one repo, one folder per problem, matching their zip requirement):

```
solvendo-assessment/
  CLAUDE.md                 # rules below
  PROBLEM.md                # the attached file
  .gitattributes            # *.sh text eol=lf   <- CRLF in run.sh = instant fail on Linux
  problem_a/
    run.sh  SETUP.md  claims.json  matches.csv  README.md
    reconciler/            # code
    eval/                  # evaluate.py, error dumps, tuning scripts
    data/                  # register_a.csv, register_b.csv, sample_key.csv, checker (gitignored or not, your call)
  problem_b/
    claims.json            # THEIR 30 statements (input!)
    answers.json  claims_check.json  README.md
    evidence/c-001.md ...  # one file per claim
    tools/expected_brier.py
  prompt_history/
```

**Name trap:** `claims.json` means two different things. In A it is *your* expected-score output; in B it is *their* input. Keep them in separate folders and say so in CLAUDE.md, or Claude will mix them up.

`git init` and **commit after every meaningful iteration** with the metric in the message (`"token-IDF blocking: sample F1 0.842, P 0.91 R 0.78"`). The git log becomes a second, readable prompt history.

### CLAUDE.md (drop in as-is, edit as you learn)

```markdown
# Solvendo assessment
Full spec: @PROBLEM.md. Re-read the relevant section before changing output formats.

## Rules
- Problem A and B live in problem_a/ and problem_b/. `claims.json` in problem_a is OUR score
  estimate (output). `claims.json` in problem_b is THEIR input statements. Never confuse them.
- Never edit files in */data/ or problem_b/claims.json.
- Problem A runtime: Python 3.10+ standard library ONLY at runtime (no pip at run time, no internet).
  Must finish < 90 s on one core for 50k x 50k. Always time with `taskset -c 0`.
- Problem A: never tune a threshold on the same sample_key rows you report the score on.
  Use problem_a/eval/ splits.
- Every Problem A change must be followed by `python3 eval/evaluate.py` and the numbers reported.
  Don't claim an improvement without the before/after numbers.
- Problem B: a verdict of `supported`/`contradicted` requires a primary document (treaty text,
  UN voting record, official statistics release, court filing, official gazette/register).
  News articles, Wikipedia, think tanks = leads only, never the cited source.
- Problem B: judge every claim as of its `as_of` date.
- Don't invent URLs. If a page was not actually fetched, say so.
- Be blunt when my idea is wrong.
```

### Claude Code habits that matter here
- **Plan mode (Shift+Tab twice)** at the start of each phase. Make it propose; you push back; then execute. Pushback in plan mode is exactly the "untidy history" they want.
- **One session per problem**; `/clear` (or a new session) when switching. Don't let A's context bleed into B.
- Ask for **evidence, not claims**: "show me 20 false positives", "paste the exact sentence from the document".
- Use subagents only for parallel B research (Section 4). Not for A.

---

## 2. Time split

| When (IST) | What | Hours |
|---|---|---|
| Fri 10:30 PM – 12:30 AM | Setup, profile A data, build the A evaluator, naive baseline | 2 |
| Sat morning–afternoon | A: blocking, scoring, error-analysis loop, perf | 5 |
| Sat evening | B: triage all 30, deep research pass | 3 |
| Sun morning | B: verify sources yourself, red-team pass, calibrate, `claims_check.json` | 2.5 |
| Sun afternoon | A: clean-container test, `claims.json`; package, checkers, prompt history | 2 |
| **Sun 6 PM** | **Send.** Buffer for the unexpected. | |

A first because it is the bigger build and your strength; B is where most candidates lose points to overconfidence, so give it a fresh head Sunday morning for the verification pass.

---

## 3. Problem A — The Reconciler

### Where the naive answer fails (what "works but is not good" means here)

| Naive model answer | Why it loses F1 on hidden data |
|---|---|
| Lowercase + strip suffix + `rapidfuzz`/`fuzzywuzzy` ratio > 85 | Needs pip at runtime (no internet) unless vendored; single global threshold; "ABC Holdings" vs "ABC Trading" scores high → precision dies. |
| All-pairs comparison | 2.5 billion pairs. Never finishes in 90 s. |
| Blocking on first token / first 3 chars | "The Reliance…", "M/s Reliance…", "Reliance" vs "Rel." → silent recall loss you never see unless you measure recall per error type. |
| Strip all legal suffixes | "X Ltd" (UK) vs "X Inc" (US) can be **different companies**; suffix + jurisdiction is evidence, not noise. |
| Ignore jurisdiction / city / incorporated | Those break ties between generic names. Conflicting jurisdiction should be a strong negative; missing is neutral. |
| Assume 1:1 | Check `sample_key.csv`: does one A row ever map to several B rows (duplicates in B)? Your assignment step must match what the key shows. |
| Tune threshold on the whole sample_key, report that number | Optimistic estimate → your `claims.json` is wrong → looks bad. |
| Rules hand-written from looking at these specific rows | They score on *a second pair of files*. Rules must be generic. |

### Architecture to steer the model toward

1. **Normalise** (stdlib): Unicode NFKD + strip accents, casefold, `&`→`and`, punctuation→space, collapse spaces, drop "the"/"m/s". Map legal forms to canonical tokens (`ltd|limited|ltd.` → `LTD`, `pvt|private`, `inc|incorporated`, `corp|corporation`, `co|company`, `gmbh`, `sa`, `ag`, `llc`, `plc`, …) and keep them as a **separate field**. Expand common abbreviations (`inds`→`industries`, `intl`→`international`, `mfg`, `tech`, `svcs`, `hldgs`, `grp`, `natl`, `bros`…). Parse `incorporated` into a year (multiple formats, year-only).
2. **Blocking with multiple keys, union of candidates**: inverted index on the **rarest 1–2 tokens** of each name (IDF computed on both files), plus a sorted-token key, plus a character-trigram or acronym key for things like "IBM" vs "International Business Machines". Cap bucket sizes. Measure **blocking recall** on sample_key separately: it is the ceiling on your final recall.
3. **Score candidate pairs with features**: IDF-weighted token overlap, Jaro-Winkler on the core name, trigram Jaccard, legal-form agree/conflict, jurisdiction agree/conflict/missing, city match (prefix match for shortened cities), year agree/conflict, address token overlap.
4. **Combine with logistic regression trained offline** on sample_key-derived labels (positives = key pairs; negatives = other candidates of those A rows). Training can use sklearn in `eval/`; **ship the learned weights as JSON** so runtime is stdlib-only. This is the unconventional bit that beats a hand-tuned threshold and is easy to defend in the interview.
5. **Assignment**: per A row, keep the best candidate above threshold; allow extra matches only if the key shows 1:many and the score is close. Pick the threshold that maximises F1 on the **held-out** half.
6. Write a debug file (`matches_explained.csv`: ids, names, score, top features). Not submitted as the answer, but include it; it shows explainability.

### Evaluation (build this FIRST)

`sample_key.csv` = 2,500 A rows with **all** their correct matches. So, restricted to those A ids:
- **Recall** = key pairs you found / key pairs. Exact.
- **Precision** = your predicted pairs whose `a_record_id` is in the sample that are in the key. Exact for that subset.
- Check whether A rows with **no** match appear in the key (they tell you how many rows should produce nothing, which matters for precision).

What the sample can't tell you: the hidden files may have a different noise mix, and 2,500 rows give a confidence interval, not a point. So:
- Split the key 50/50 (or 5-fold) by A id. Train/tune on one part, report on the other.
- **Bootstrap** the held-out estimate (resample A ids 1,000×) → 95% CI for P, R, F1.
- In `claims.json`, report something like the held-out point estimate shaded slightly down for distribution shift, and say why in `how_you_measured`.

### Prompt sequence (type these, in this order; push back where marked)

1. *(plan mode)* "Read @PROBLEM.md Problem A and profile `problem_a/data/`: row counts, null rates per column, 30 random rows from each file side by side, date formats in `incorporated`, distribution of jurisdiction codes, and the structure of sample_key.csv (does any A id have 0 or >1 matches? how many?). Don't write the matcher yet."
2. "Write `eval/evaluate.py`: takes matches.csv + sample_key.csv, computes precision/recall/F1 restricted to sample A ids, with a `--split` option for held-out folds and `--bootstrap` for 95% CIs. Also dump false positives and false negatives with both names side by side to `eval/errors/`."
3. "Now the simplest baseline: normalised exact name match. Run it, report numbers." *(You want a floor. Commit it.)*
4. "Propose a fuzzy matcher." → **It will probably suggest rapidfuzz + one threshold.** Push back in writing: "No pip at runtime, 90 s single core, and a global threshold will kill precision on generic names. Show me blocking recall first." Keep this exchange; it is gold for the interview.
5. "Implement multi-key blocking. Report blocking recall on the sample and candidates-per-A-row. Time it with `taskset -c 0`."
6. "Show me the 30 false negatives that blocking missed. Group them by cause." → fix causes, rerun. Repeat 2–3 times.
7. "Add pairwise features and a logistic-regression scorer trained in eval/ on fold 1, weights exported to JSON. Threshold chosen on fold 1, reported on fold 2."
8. "Show the top 30 false positives by score. What feature would have rejected them?" → iterate.
9. "Full 50k × 50k run under `taskset -c 0` with `/usr/bin/time -v`. Report wall time and peak memory." Target < 45 s so a slower grading machine still passes.
10. "Write `run.sh` and `SETUP.md`. Test in `docker run --rm --network none --cpus=1 -v $PWD:/w -w /w python:3.12-slim ./run.sh data/register_a.csv data/register_b.csv /tmp/m.csv`. Then run their format checker." If you don't have Docker, a fresh WSL distro without your venv is the next best thing.
11. "Compute bootstrap CIs on the held-out fold and draft `claims.json`." Write the paragraph yourself, then let it edit.

---

## 4. Problem B — The Verifier

### Where the naive answer fails

| Naive | Reality |
|---|---|
| Model answers 30 claims from memory | Many claims are 2026; model knowledge is stale. Even old facts: subtle number/date swaps are exactly what models "confirm". |
| Cites Reuters/Wikipedia | **Explicitly not counted.** Must be the treaty text, UN voting record, stats release, filing, gazette. |
| Confidence 0.85–0.95 everywhere | A wrong 0.9 costs 1.715; a right 0.9 saves only 0.36 vs a right 0.5. Overconfidence is the main way to lose. |
| Trusts `stated_source` | Some claims may cite the wrong body/document. Find the real authoritative document yourself. |
| Ignores `as_of` | A fact that changed after `as_of` is still true; a fact that only became true after `as_of` is not. |
| Says `unverifiable` when stuck | Unverifiable is correct only when the document truly isn't public. If the document exists and you didn't find it, that's a miss. |

### The traps to check on every single claim
Decompose each claim into atomic parts and check each against the document:
- **Numbers**: exact figure, unit (million vs billion), currency, nominal vs real, period (calendar vs fiscal year, month vs YTD), preliminary vs revised release (use the release available on `as_of`).
- **Votes**: exact for/against/abstain counts; **General Assembly vs Security Council**; resolution number; a veto means "not adopted" even with a majority.
- **Treaties**: signed ≠ ratified ≠ entered into force; party count on a date; reservations.
- **Sanctions**: designated vs proposed; which authority (OFAC vs EU Council vs UK OFSI); listing date; delisting.
- **Elections**: official commission's certified result, not projections; seat count vs vote share.
- **Courts**: filed vs ruled; which court; docket number; provisional measures vs judgment.
- **Quantifiers & attribution**: "first", "all", "unanimously", "largest", who said it.

### Primary source map (give this to Claude)
UN votes: UN Digital Library voting records, UN Docs (`undocs.org`) for resolution text. Treaties: UN Treaty Collection (`treaties.un.org`) status pages, depositary notifications. US sanctions: OFAC recent actions / SDN list, Federal Register. EU: EUR-Lex Official Journal. UK: OFSI consolidated list / gov.uk notices. Trade: national statistics office / customs releases, Eurostat, WTO/IMF official datasets. Elections: the national election commission. Courts: ICJ/ICC/ITLOS case pages, CourtListener/PACER, national court sites. Official statements: the ministry's own site.

### Workflow
1. **Triage** (one pass, all 30): for each claim, list atomic sub-facts, the authoritative publisher, and an initial gut verdict. No web yet. This is your "prior", keep it to show how much research moved you.
2. **Research one claim per evidence file** `evidence/c-0XX.md` with: sub-facts, URL of primary document actually fetched, **exact quoted sentence/table row**, as_of check, verdict, confidence + one-line justification. Claude Code has WebSearch/WebFetch; parallel subagents (5–6 claims each) are fine for speed.
3. **You personally open every primary URL** for anything you rate ≥ 0.8. Models fabricate and misread PDFs. If you didn't see it, it doesn't get ≥ 0.8.
4. **Red-team pass in a fresh session**: "For each verdict, try to prove it wrong. Look for a later revision, the wrong body, a unit mistake, an as_of issue."
5. **Calibrate with a fixed rubric** (decide it before looking at answers, write it in the README):
   - 0.92–0.97: exact quote from the primary document matches every sub-fact, and you read it yourself.
   - 0.75–0.9: primary document found, one element needs inference (e.g., date of entry into force computed).
   - 0.55–0.7: only secondary sources, or primary source ambiguous.
   - `unverifiable` 0.6–0.85: you checked the place the document *would* be and it's not public (sealed filing, non-public vote, unpublished data).
   - **Never 1.0.** The gain from 0.97→1.0 is ~0.001; the loss if wrong is 0.12 extra.
6. **`claims_check.json` from your own confidences** (deterministic, defensible). If your confidence `c` is honest, expected correct = Σc, and expected Brier per claim = `c·[(1−c)² + 2((1−c)/2)²] + (1−c)·[c² + (1−(1−c)/2)² + ((1−c)/2)²]`; average over 30. Have Claude write `tools/expected_brier.py` that does this and validates `answers.json` (ids, verdict words, 0.34 ≤ c ≤ 1). `how_you_measured` = "expected values computed from my stated confidences, which follow the rubric in README; rubric itself was sanity-checked on N claims where …".

### Prompt sequence
1. "Read @PROBLEM.md Problem B and `problem_b/claims.json`. For each claim: atomic sub-facts, the authoritative publisher, what kind of document settles it, and the specific trap it might contain (unit, body, date, signed/ratified…). No browsing yet. Table output."
2. "Research c-001 to c-006. For each, fetch the primary document, write `evidence/c-0XX.md` with the exact quoted text. If you only found news coverage, say so and mark it."
3. *(You open the links.)* Expect to write things like: "c-004: you said 'supported' but the document you quoted is the draft resolution, not the adopted one" / "this URL 404s, you made it up". **Keep these exchanges.**
4. Repeat for remaining claims.
5. Fresh session: "Red team: here are 30 verdicts with evidence. Argue against each. Flag any where the quote does not establish every sub-fact."
6. "Apply the rubric in README to set confidence. Then run `tools/expected_brier.py` and generate `claims_check.json`." Run their format checker.

---

## 5. Prompt history: keeping and presenting it

- Claude Code saves every session as JSONL under `~/.claude/projects/<project-path>/` (inside WSL: the Linux home). At the end, copy that whole folder into `prompt_history/raw/`. Also run `/export` at the end of each session for a readable Markdown/text copy.
- **Don't edit, don't trim, don't re-run prompts to look smarter.** They said untidy explicitly. Only remove secrets if any slipped in.
- Add `prompt_history/README.md` (short, written by you, not the model): which session covers what, and 5–8 bullets of turning points with timestamps: "Sat 14:10, model's rapidfuzz approach hit P=0.71 on generic names, switched to IDF blocking + LR". This is your interview script.
- **Include every AI tool you used**, including this planning chat and any Gemini/Copilot/Antigravity/Codex sessions. If something can't be shared, one line saying so (they explicitly allow that).

---

## 6. Packaging (Sun afternoon)

- `aditya_sinha.zip` (their "yourname.zip") → `problem_a/`, `problem_b/`, `prompt_history/`, top-level `README.md` with 10-line summary + expected scores. A GitHub link is also accepted; if you use one, make it public or invite them, and still attach the zip so they don't depend on access.
- Walk their checklist literally: both problems present; exact file names; **both format checkers pass**; `run.sh` tested in a no-network container on one core; both expected-score files present; prompt history included.
- `matches.csv` has **no header**. `run.sh` is LF and executable (`git update-index --chmod=+x problem_a/run.sh`).
- Send from your own mail with a short body. Don't send on Sunday night.

---

## 7. Blunt risks for you specifically
- **Windows**: CRLF, `python` vs `python3`, path separators. Test in Linux, not PowerShell.
- **Over-engineering A** (embeddings, ML libraries at runtime): no internet, one core, 90 s. A clean stdlib solution with a measured 0.9 F1 beats a clever one that doesn't run.
- **Letting Claude own B**: the model will confidently "verify" claims with a news link. Every high-confidence verdict must be one you checked with your own eyes.
- **Inflated self-estimates**: report the held-out / honest number. Being well calibrated about yourself is half the signal.
