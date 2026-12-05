# /goal + starting prompts for Claude Code (VS Code, skip-permissions)

Paths match your repo:
```
<repo>/
  CLAUDE.md                    <- add (attached)
  PLAN.md  PROBLEM.md  Problem_Statement.pdf
  .claude/settings.json        <- add (below)
  solvendo-problem-a/  register_a.csv register_b.csv sample_key.csv check_format.py
  solvendo-problem-b/  claims.json check_format.py
```

## How /goal works (why the conditions are written this way)
Docs: https://code.claude.com/docs/en/goal.md
- `/goal <condition>` (max 4,000 chars) starts working right away. After each turn, a small model checks the condition **against the conversation only**. It can't read files or run commands. That's why every condition says "shown as pasted output".
- There's no built-in turn cap, so each condition includes one. `/goal` shows status. `/goal clear` stops it, and so does `/clear`.
- A goal doesn't change permissions. The skip flag handles that.

## Launch
1. Open the repo **in WSL** (from the Ubuntu shell: `cd` to the repo, then `code .`; the bottom-left should show "WSL"). If the repo lives on `C:`, reach it at `/mnt/c/Users/<you>/...`, or copy it into `~/` for speed.
2. One-time setup in the VS Code terminal:
```bash
git init 2>/dev/null; printf '*.sh text eol=lf\n*.py text eol=lf\n' > .gitattributes
mkdir -p .claude prompt_history/raw
cat > .claude/settings.json <<'EOF'
{ "permissions": { "deny": [
  "Edit(solvendo-problem-a/register_a.csv)", "Edit(solvendo-problem-a/register_b.csv)",
  "Edit(solvendo-problem-a/sample_key.csv)", "Edit(solvendo-problem-a/check_format.py)",
  "Edit(solvendo-problem-b/claims.json)", "Edit(solvendo-problem-b/check_format.py)",
  "Bash(git push*)", "mcp__*mail*", "mcp__*Gmail*" ] } }
EOF
chmod a-w solvendo-problem-a/*.csv solvendo-problem-a/check_format.py solvendo-problem-b/claims.json solvendo-problem-b/check_format.py
git add -A && git commit -m "checkpoint: inputs + plan"
claude --dangerously-skip-permissions
```
Use the CLI in the integrated terminal, not the extension's side panel. The panel's support for bypass mode and /goal isn't documented.

**Guardrails:** WSL only. Run only from this repo folder. Git checkpoint before each run (`git reset --hard <sha>` undoes everything). No mail connectors in this session. You submit to hr@solvendo.io by hand.

---

## Run 1: Problem A

### Starting prompt (switch to plan mode first: Shift+Tab until it shows "plan mode")
```
Read @CLAUDE.md, @PROBLEM.md (Problem A) and @PLAN.md section 3. Then read solvendo-problem-a/check_format.py to learn exactly how it is invoked and what it checks.

Profile the data in solvendo-problem-a/: row counts, null rate per column, 30 random rows from each register shown side by side, every date format in `incorporated`, jurisdiction distribution, top 50 most frequent name tokens, and the structure of sample_key.csv (columns; how many A ids have 0, 1, >1 matches; does any B id match several A ids).

Then propose a plan following PLAN.md section 3: evaluator first (2 folds split by A id, bootstrap 95% CI, FP/FN dumps with names side by side), exact-normalised-name baseline, multi-key IDF blocking with measured blocking recall, pairwise features + logistic regression trained offline in eval/ and shipped as JSON weights, stdlib-only runtime, target <60 s on one core. Code goes in solvendo-problem-a/reconciler/ and solvendo-problem-a/eval/. Tell me where you disagree with PLAN.md and why, using evidence from the profile. Don't write the matcher yet.
```
Read the plan and **push back on at least one thing for real**. That exchange is your interview material. Approve it, leave plan mode, then paste:

### /goal for A
```
/goal Problem A is complete when ALL of the following are shown in this conversation as pasted command output from the final code: (1) the evaluator in solvendo-problem-a/eval/ reporting held-out precision, recall, F1 with bootstrap 95% CIs, where the model weights and threshold were fit only on the other fold of sample_key.csv; (2) `cd solvendo-problem-a && taskset -c 0 /usr/bin/time -v ./run.sh register_a.csv register_b.csv matches.csv` exiting 0 with wall time under 60 s; (3) the same run.sh succeeding inside `docker run --rm --network none --cpus=1 -v "$PWD":/w -w /w/solvendo-problem-a python:3.12-slim ./run.sh register_a.csv register_b.csv /tmp/m.csv`, or if Docker is unavailable, inside a fresh python venv with no extra packages, stated explicitly; (4) `python3 solvendo-problem-a/check_format.py` (invoked as that script requires) passing on solvendo-problem-a/matches.csv, which has no header row; (5) `cat solvendo-problem-a/claims.json` with expected_precision/recall/f1 equal to the held-out bootstrap estimate shaded slightly down for distribution shift and a how_you_measured paragraph explaining the folds, CI and shading; (6) `file solvendo-problem-a/run.sh` showing no CRLF and `ls -l` showing it executable; (7) solvendo-problem-a/SETUP.md and README.md exist, README covers approach, measured results, runtime, and the 5 biggest error categories from the FP/FN dumps with what was done about each; (8) `git log --oneline | head -25` showing per-iteration commits with metrics in messages. Constraints: runtime Python stdlib only; never modify the given input files; never tune on the reporting fold; after every change rerun the evaluator and show before/after numbers; commit each iteration. If held-out F1 improves by less than 0.005 over 3 consecutive iterations, stop tuning and finish items 2-8. Stop after 40 turns regardless and list anything unmet.
```

When it finishes: run `/export`, save the file to `prompt_history/problem_a_session.md`, then `/clear`.

---

## Run 2: Problem B

Being blunt: /goal can't finish B honestly by itself. Your Brier score depends on **you** opening every primary source you rate 0.8 or higher. So the goal stops at a verified draft plus a review queue.

### Starting prompt (plan mode is fine)
```
Read @CLAUDE.md, @PROBLEM.md (Problem B), @PLAN.md section 4, solvendo-problem-b/check_format.py (learn how it is invoked), and solvendo-problem-b/claims.json (THEIR input — never edit it). Triage pass only, no browsing: for each of the 30 claims list the atomic sub-facts, the authoritative publisher, which document type settles it, the most likely trap (unit/currency, period, GA vs SC, signed vs ratified vs in force, preliminary vs revised data, as_of timing, wrong stated_source, fabricated resolution/case number), and a gut verdict + gut confidence. Save to solvendo-problem-b/triage.md and show the table.
```

### /goal for B
```
/goal Problem B draft is complete when this conversation shows: (1) `ls solvendo-problem-b/evidence | wc -l` printing 30, one c-XXX.md per claim, each with sub-facts, the URL of a primary document actually fetched in this session (never news, Wikipedia or think-tank pages as primary), an exact quoted sentence or table row, an as_of check, verdict, and confidence per the rubric in CLAUDE.md (max 0.97, never 1.0, at most 0.6 if the primary document was not fetched); (2) a red-team pass that argues against every verdict, with a list of changed verdicts or confidences and why; (3) solvendo-problem-b/answers.json built from the evidence files, and solvendo-problem-b/check_format.py passing on it (output pasted); (4) solvendo-problem-b/tools/expected_brier.py computing expected_correct = sum of confidences and expected Brier per claim = c*[(1-c)^2 + 2((1-c)/2)^2] + (1-c)*[c^2 + (1-(1-c)/2)^2 + ((1-c)/2)^2], averaged, with its output and the resulting solvendo-problem-b/claims_check.json printed; (5) solvendo-problem-b/REVIEW_QUEUE.md listing every claim with confidence of 0.8 or more, with URL and exact quote, for my manual check; (6) a comparison table of gut verdict (triage.md) vs final verdict. Constraints: judge as of each as_of date; never edit solvendo-problem-b/claims.json; commit after every 5 claims. Stop after 45 turns regardless and list anything unmet.
```

### Then you, by hand (~1.5 h, Sunday morning)
Open every URL in REVIEW_QUEUE.md. Write your corrections in plain words, for example "c-017: that's the draft resolution, not the adopted one, contradicted 0.85". Then:
```
Apply my corrections to the evidence files, rebuild answers.json, rerun check_format.py and expected_brier.py, update claims_check.json and solvendo-problem-b/README.md (method + confidence rubric). Show the diff of answers.json and commit.
```

---

## Prompt history (before zipping)
```bash
cp ~/.claude/projects/*solvendo*/*.jsonl prompt_history/raw/
```
Also add any `/export` files, plus this planning chat. Write `prompt_history/README.md` yourself: which session covers what, and 5 to 8 timestamped turning points where you overrode the model.

The /goal runs give long autonomous stretches. Your plan-mode pushback and your B corrections are the parts that show *your* thinking, so don't skip them to save time.
