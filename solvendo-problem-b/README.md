# Problem B — The Verifier

**Status: final.**

- Every verdict at 0.80 or above was checked by hand against the primary page.
- A red-team pass then argued the opposite verdict for every claim (see `triage.md`): 0 verdict changes, 1 confidence change.

| | |
|---|---|
| Verdicts | 12 supported · 12 contradicted · 6 unverifiable |
| Expected correct | **27.1 / 30** |
| Expected Brier | **0.165** |

Both expected values come from the stated confidences (`tools/expected_brier.py`).

| File | What |
|---|---|
| `answers.json` | 30 verdicts. Passes `python3 check_format.py answers.json claims.json` |
| `claims_check.json` | Expected score, computed from the confidences by `tools/expected_brier.py --write` |
| `triage.md` | My prior for each claim, written before any browsing |
| `evidence/c-XX.md` | Sub-facts, primary URL, exact quoted text, as_of check, verdict and confidence for each claim |
| `evidence/raw/` | Raw pages as downloaded on 2026-12-05, plus their text extraction. Quotes come from these, not from model summaries |
| `tools/build.py` | Single source of truth: generates `evidence/*.md` and `answers.json` (re-running it reproduces both byte for byte) |
| `tools/expected_brier.py` | Validates `answers.json` and computes the expected score; `--write` produces `claims_check.json` |
| `tools/untc_text.py` | Turns a saved UNTC status page into plain text (stdlib only), so the quotes can be checked against `evidence/raw/` |

```sh
python3 check_format.py answers.json claims.json
python3 tools/build.py && python3 tools/expected_brier.py
```

## Method

1. **Triage first, no web** (`triage.md`). The 30 claims cluster on seven primary sources:
   - five UN Treaty Collection status pages: BBNJ, Rome Statute, ATT, TPNW, Paris
   - the NATO member-countries page
   - the WTO member pages
2. **Download the primary page itself** with `curl` and extract the text locally. No verdict rests on a search-engine snippet, a news report or a WebFetch summary. NGO, think-tank and news results were used only as leads.
3. **Decompose each claim into atomic sub-facts.** Every sub-fact must be in the document for `supported`; one conflicting sub-fact is enough for `contradicted`.
4. **as_of check.** Every claim's as_of is 2026-12-04. The UNTC pages are stamped "STATUS AS AT : 05-12-2026", and none of them records a deposit dated 4–5 Dec 2026 that changes a fact used.

## Confidence rubric (fixed before calibrating)

| Confidence | When |
|---|---|
| 0.95–0.96 | A primary document states every sub-fact, or the conflicting fact, verbatim |
| 0.90–0.94 | Primary document, but one element depends on a table convention (UNTC legend `a` = accession) or on the organisation's own data file (WTO `countrylib.js`) |
| 0.60 | Primary document found, but the verdict depends on how the claim's wording is read (c-09). The rule-derived date was computed: 60th instrument on 11 Apr 2002, plus 60 days = 10 Jun 2002, so entry into force 1 Jul 2002. The date is right, but Article 126 does not state it |
| unverifiable 0.80–0.85 | The claim describes private or confidential material, and the place it would be published was checked |
| unverifiable 0.60–0.75 | As above, but a public record might exist that was not exhausted (c-18 budget fascicle, c-29 conference records) |

Never above 0.97. CLAUDE.md caps confidence at 0.97, which overrides the "1.0 if verbatim" suggestion in the task prompt. At 0.97 the cost of being right is 0.001 Brier, while the extra cost of being wrong at 1.0 instead of 0.97 is about 0.12.

## What research changed

Most priors in `triage.md` held. What research added:

- **The trap pattern.** Four "count" claims report the *signatory* count as the *party* count: Rome 137/125, ATT 130/118, TPNW 96/75, BBNJ (117 claimed; 145 signatories, 118 parties).
- **c-16 moved from "?" to contradicted.** Tonga *acceded*; it never signed or ratified.
- **c-04 premise.** Hungary's withdrawal was rescinded on 29 May 2026. The premise ("before notifying its withdrawal") still holds, because the notification was made in 2025.
- **c-10.** The second US withdrawal from Paris is in the depositary record (effective 27 Jan 2026).

## Correlated risk

The six `unverifiable` answers stand or fall together on how the marker treats claims sourced to anonymous or private material. If the marker disagrees with that reading, all six fail at once.
