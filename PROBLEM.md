# Solvendo Internship 2026 — Two Problems

> Faithful Markdown transcription of `Problem_Statement.pdf` (Solvendo HR, released Fri 4 Dec 2026).
> Wording is kept as in the source; only layout was converted. If this file and the PDF ever disagree, the PDF wins.

There are two problems below. Problem A is a building problem. Problem B is a research problem. They test different things, and we want to see both.

Do both, in either order.

---

## Problem A — The Reconciler

### What the problem is

You get two files. Both files are lists of companies. You write a program.

The same company often appears in both files. But the two files do not write its name the same way. One file says `Reliance Industries Ltd.` The other says `RELIANCE INDUSTRIES LIMITED` or `Reliance Inds.`

Your job: find which rows in file A and file B are the same company.

The files are `register_a.csv` and `register_b.csv`. Each has about 50,000 rows.

Your program must do this in **under 90 seconds, on one CPU core, with no internet, on data it has never seen before.**

### The columns

| Column | Meaning |
|---|---|
| `record_id` | a number for the row. Unique inside its own file. |
| `name` | the company name, as that file writes it. |
| `jurisdiction` | a two-letter country code. Sometimes empty. |
| `city` | sometimes empty, sometimes shortened. |
| `address_line` | often empty, written in different ways. |
| `incorporated` | a date. Several date formats. Sometimes only a year. Often empty. |
| `registry_ref` | the file's own reference number. Different in the two files. Usually empty. |

### What to send us

1. **`matches.csv`** — your answer. Two columns. **No header row.**

   ```
   a_record_id,b_record_id
   ```

   One row for each pair you think is the same company. Order does not matter.

2. **`run.sh`** — one command that runs everything:

   ```
   ./run.sh register_a.csv register_b.csv matches.csv
   ```

   It must work on a clean Linux computer with no internet. Include anything you need, or write exact install steps in `SETUP.md`. If we cannot run it, we cannot score it.

3. **Your code.** Organise it however you like.

4. **`claims.json`** — the score you expect:

   ```json
   { "expected_precision": 0.00, "expected_recall": 0.00,
     "expected_f1": 0.00, "how_you_measured": "one paragraph" }
   ```

### How we score it

We compare your `matches.csv` with our correct answers, **using a second pair of files you never see.** We use the F1 score. It uses two numbers:

- **Precision** — of the pairs you sent us, how many were correct?
- **Recall** — of all the correct pairs that exist, how many did you find?

F1 is high only when both numbers are high. If either one is low, F1 is low. So you cannot win by sending very few pairs, and you cannot win by sending every possible pair.

We give you the metric, the exact file format, and a small program that checks whether your file is formatted correctly. We do not give you the program that calculates your score.

So how do you know how you are doing? We give you **`sample_key.csv`**. It contains **2,500 rows from file A, with all their correct matches.** Use it to measure yourself. It is a sample, not the full answer — think carefully about what a sample can and cannot tell you.

---

## Problem B — The Verifier

### What the problem is

You get thirty statements about world affairs. Each one sounds believable. Each one comes with a source. You find out whether things are true.

For each statement, decide whether it is true. Then say how sure you are.

They are mixed. Some are true, some are not, and some cannot be checked at all from public sources. **If you are confident and wrong, you lose more points than if you are unsure and wrong.** This is the main idea of the problem.

### The statements

`claims.json` — thirty entries:

```json
{ "claim_id": "c-013",
  "claim": "One sentence stating a fact.",
  "stated_source": "Where the statement says the fact comes from.",
  "as_of": "2026-XX-XX" }
```

The topic is geopolitics: treaties, sanctions, trade numbers, election results, United Nations votes, court filings, official government statements. Every statement is based on an official document — something published by the organisation that has the authority to publish it.

We chose it this way on purpose. We left out anything where the facts are genuinely disputed: death tolls in ongoing wars, who was responsible for an attack, anything where the answer depends on which government you ask. Those questions matter, but we could not mark them fairly. Every statement here has an answer that a document settles.

**`as_of` is a date. Judge each statement as it stood on that date.** If something changed later, that does not make the statement wrong.

One thing we will not leave you to guess, because we mark against it. **A statement counts as supported only if the document that establishes the fact says so** — the treaty text, the voting record, the statistics release, the filing itself. **A news report about that document is not that document, however good the newspaper.**

### What to send us

1. **`answers.json`** — one entry for each statement:

   ```json
   { "claim_id": "c-013", "verdict": "supported", "confidence": 0.82,
     "primary_source": "link or exact citation of the document you read",
     "reasoning": "One line. What in the document decided it." }
   ```

   `verdict` must be one of three words:

   - **`supported`** — the official document says what the statement says.
   - **`contradicted`** — the official document says something that cannot both be true.
   - **`unverifiable`** — you could not check it using public sources. This is a real answer, not giving up. Sometimes it is the only correct answer.

   `confidence` is a number **between 0.34 and 1.0**. It means: how likely do you think it is that your verdict is correct? There are three possible verdicts, so 0.34 means you are guessing.

2. **`claims_check.json`** — the score you expect:

   ```json
   { "expected_correct": 0, "expected_brier": 0.00,
     "how_you_measured": "one paragraph" }
   ```

### How we score it

We check two things: whether you were right, and whether your confidence was honest. We read your answer as a set of probabilities. Your confidence `c` goes on the verdict you chose. The rest, `1 − c`, is divided equally between the other two verdicts.

Then we use the **Brier score**. Lower is better. 0 is perfect.

| Case | Brier |
|---|---|
| right, confidence 1.0 | 0.000 — perfect |
| right, confidence 0.9 | 0.015 |
| right, confidence 0.7 | 0.135 |
| right, confidence 0.5 | 0.375 |
| saying 0.34 for everything | about 0.66 |
| wrong, confidence 0.7 | 1.235 |
| wrong, confidence 0.9 | 1.715 |
| wrong, confidence 1.0 | 2.000 — the worst possible |

Your final score is the average across all thirty statements. The important property: your best strategy is to give the confidence you really believe. Not higher. Not lower.

Here is why. Suppose you get about 70 out of every 100 right:

- If you write 0.7 every time, your average score is 0.465
- If you write 0.9 every time, your average score is 0.525 — worse
- If you write 0.34 every time, your average score is 0.659 — much worse

Being too confident costs you more than it gains. And writing 0.34 for everything is not safe either: even a person who is right only half the time scores better writing 0.5 (0.625) than writing 0.34 (0.663). So the honest answer is also the answer that scores best. We chose this scoring method for exactly that reason.

**Saying `unverifiable` about something that truly cannot be checked gets full marks.**

We give you the formula, the file format, and a small program that checks whether your file is formatted correctly. We do not give you the scoring program, and we do not give you the answers.

---

## Rules for both problems

### Please use AI

We use AI every day for our own work. Using AI will not count against you. We want to see what you build with the tools you actually use. AI alone will not get you a good score on either problem. **Both are built so that the first answer a model gives you works, but is not good.**

### Send us your prompt history

If you used an AI tool, send the conversation along with your work. Any format is fine. We ask for this because it is the most useful thing you can give us.

Your code and your answers show us where you ended up. The conversation shows us how you got there: where you started, what you did when the model gave you something wrong, when you changed direction, and why. Nothing else in a submission can show us that. It does not change your score — nothing you write does, only what you produce. But if we speak to you, this is what we will want to talk about.

**Send the untidy version.** Real work has wrong turns, dead ends, and moments of frustration. A conversation that reads like a clean demonstration tells us less, not more.

We are not making this a requirement, because some tools keep no usable history, and some sessions contain things you cannot share. If that is your situation, say so in one line and send what you can.

### The work belongs to you

These problems have nothing to do with Solvendo's business. They use no company data. They produce nothing we will use. You keep the copyright. Keep it on GitHub if you want to.

---

## How to send your work

| | |
|---|---|
| Released | Friday 4 December 2026 |
| Deadline | **Sunday 6 December 2026, 23:59 IST** |
| The data files | https://netorgft7210864-my.sharepoint.com/:f:/g/personal/admin_solvendo_io/IgDhQ_9ZqNvKTLV0qaI0cikyAR4PByNReMxxOFXxW-br0LE |
| Send to | hr@solvendo.io |
| Questions to | hr@solvendo.io |

That is about 55 hours from release to deadline, and a strong answer to both problems takes 7 to 9 hours of work. You have room.

Send **one archive file named `yourname.zip`, containing a folder for each problem.** A link to a code repository is also fine.

### A short checklist before you send

- [ ] Both problems are in the archive
- [ ] Your answer files have the exact names and formats we asked for
- [ ] You ran the format checkers and they passed
- [ ] Someone else could run your Problem A code on a clean computer with no internet
- [ ] You included the score you expect, for both problems
- [ ] You included your prompt history

One last thing. We know a weekend is a real amount of time to ask for, from a company most of you have not heard of. Thank you for considering it. We have tried to make these problems worth doing even if we do not end up working with you — they are real problems, and what you learn from them is yours to keep.
