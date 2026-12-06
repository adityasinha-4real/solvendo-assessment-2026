window.DATA = {
 "problem_a": {
  "baseline": {
   "f1": 0.902,
   "label": "Baseline: exact normalised name + no jurisdiction conflict",
   "precision": 0.985,
   "recall": 0.832
  },
  "blocking_ceiling": 0.965,
  "expected": {
   "expected_f1": 0.96,
   "expected_precision": 0.99,
   "expected_recall": 0.935
  },
  "fp_fn": null,
  "fp_fn_note": "Not shown. The held-out false-positive / false-negative dumps are written to solvendo-problem-a/eval/errors/, which is gitignored, so there is no committed artifact to read. Regenerate them with: python3 eval/train.py, then python3 eval/evaluate.py <file> (see solvendo-problem-a/README.md).",
  "heldout": {
   "f1": 0.967,
   "f1_ci": [
    0.961,
    0.973
   ],
   "precision": 0.993,
   "precision_ci": [
    0.989,
    0.997
   ],
   "recall": 0.942,
   "recall_ci": [
    0.931,
    0.953
   ]
  },
  "matches": {
   "pairs": 31265,
   "sha256": "86a4867754f8b045a96b43e62e4798ccce36448198c2237f2dce2ca8a654d14d"
  },
  "method": "multi-key blocking (name keys, plus registry digits, address and date for renamed companies), 31 pairwise features, and a logistic regression trained offline in pure Python and shipped as JSON weights.",
  "runtime": {
   "alt_env": "Python 3.12 pinned to one core",
   "alt_seconds": 30.0,
   "flags": "--network none --cpus=1",
   "image": "python:3.10-slim",
   "seconds": 38.5
  },
  "sources": {
   "baseline": "solvendo-problem-a/README.md: Result table, Baseline row",
   "blocking_ceiling": "solvendo-problem-a/README.md: Result table, Candidate-generation ceiling row",
   "expected": "solvendo-problem-a/claims.json: expected_precision / expected_recall / expected_f1",
   "heldout": "solvendo-problem-a/claims.json: how_you_measured (cross-checked with both READMEs)",
   "matches": "solvendo-problem-a/matches.csv (row count, sha256)",
   "runtime": "README.md: Problem A, Run time",
   "steps": "solvendo-problem-a/README.md: How it got here"
  },
  "steps": [
   {
    "change": "Exact normalised name, no jurisdiction conflict",
    "f1": 0.902,
    "f1_text": "0.902",
    "step": "Baseline"
   },
   {
    "change": "Multi-key blocking + bigram/IDF features + LR",
    "f1": 0.957,
    "f1_text": "0.957",
    "step": "LR v1"
   },
   {
    "change": "Fuzzy token alignment (word *substitution* vs typo) + jurisdiction inferred from city. FP 35 → 19",
    "f1": 0.961,
    "f1_text": "0.961",
    "step": "LR v2"
   },
   {
    "change": "Abbreviation/subsequence token matching; squash before stop-word removal",
    "f1": 0.9665,
    "f1_text": "0.9665",
    "step": "LR v3"
   },
   {
    "change": "Speed gate (−3 TP, within noise). Run time 57 s → 30 s",
    "f1": 0.9655,
    "f1_text": "0.9655",
    "step": "Gate"
   },
   {
    "change": "City/address column-swap repair. FP 16 → 11",
    "f1": 0.967,
    "f1_text": "0.9670",
    "step": "City fix"
   }
  ]
 },
 "problem_b": {
  "counts": {
   "contradicted": 12,
   "supported": 12,
   "unverifiable": 6
  },
  "expected_brier": 0.165,
  "expected_brier_exact": 0.16546,
  "expected_correct": 27.1,
  "expected_correct_exact": 27.09,
  "max_confidence": 0.96,
  "method": "Primary sources only: depositary and organisation pages downloaded raw and quoted. Each claim split into atomic sub-facts and judged as of its as_of date; confidences from a rubric fixed before calibrating.",
  "rows": [
   {
    "as_of": "2026-12-04",
    "claim": "The BBNJ Agreement — the UNCLOS agreement on marine biodiversity beyond national jurisdiction, often called the High Seas Treaty — entered into force on 17 January 2026.",
    "confidence": 0.95,
    "id": "c-01",
    "pattern": false,
    "primary_source": "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XXI-10&chapter=21&clang=_en",
    "quote": "Entry into force : 17 January 2026, in accordance with article 68(1) of the Agreement which stipulates: \"This Agreement shall enter into force 120 days after the date of deposit of the sixtieth instrument of ratification, approval, acceptance or accession.\"",
    "reasoning": "UNTC depositary record gives entry into force as 17 January 2026, exactly as claimed.",
    "stated_source": "United Nations Treaty Collection, depositary status.",
    "subfacts": [
     "BBNJ Agreement entered into force",
     "date = 17 January 2026"
    ],
    "urls": [
     "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XXI-10&chapter=21&clang=_en"
    ],
    "verdict": "supported"
   },
   {
    "as_of": "2026-12-04",
    "claim": "The World Trade Organization currently has 164 members.",
    "confidence": 0.92,
    "id": "c-02",
    "pattern": false,
    "primary_source": "https://www.wto.org/library/countrylib.js (data file that renders https://www.wto.org/english/thewto_e/whatis_e/tif_e/org6_e.htm); https://www.wto.org/english/thewto_e/acc_e/a1_timor_leste_e.htm",
    "quote": "countrylib.js: \"var numMembers = 166;  // Current number of WTO Members\" and \"var lastMemberDate = \\\"30/08/2024\\\"\"; Timor-Leste page: \"Timor-Leste became the 166th WTO member on 30 August 2024.\"",
    "reasoning": "WTO's own member counter is 166 (last accession 30 Aug 2024); 164 was the count before Comoros and Timor-Leste joined.",
    "stated_source": "WTO, 'Members and Observers'.",
    "subfacts": [
     "WTO membership count as of 2026-12-04 = 164"
    ],
    "urls": [
     "https://www.wto.org/library/countrylib.js",
     "https://www.wto.org/english/thewto_e/whatis_e/tif_e/org6_e.htm",
     "https://www.wto.org/english/thewto_e/acc_e/a1_timor_leste_e.htm"
    ],
    "verdict": "contradicted"
   },
   {
    "as_of": "2026-12-04",
    "claim": "Sweden deposited its instrument of accession to the North Atlantic Treaty on 7 March 2024, becoming NATO's 32nd member country.",
    "confidence": 0.96,
    "id": "c-03",
    "pattern": false,
    "primary_source": "https://www.nato.int/cps/en/natohq/topics_52044.htm",
    "quote": "Sweden deposited its Instrument of Accession to the North Atlantic Treaty on 7 March 2024, becoming NATO's 32nd member country.",
    "reasoning": "NATO's member-countries page states every sub-fact verbatim.",
    "stated_source": "NATO, 'Member countries'.",
    "subfacts": [
     "Sweden deposited instrument of accession",
     "on 7 March 2024",
     "became 32nd member"
    ],
    "urls": [
     "https://www.nato.int/cps/en/natohq/topics_52044.htm"
    ],
    "verdict": "supported"
   },
   {
    "as_of": "2026-12-04",
    "claim": "Before notifying its withdrawal from the International Criminal Court, the Hungarian government commissioned an internal legal assessment which concluded that withdrawal would not affect its existing cooperation obligations in pending cases.",
    "confidence": 0.8,
    "id": "c-04",
    "pattern": false,
    "primary_source": "Checked: UNTC Rome Statute depositary record (https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XVIII-10&chapter=18&clang=_en) and searched Hungarian government / ICC sources; no public internal legal assessment found.",
    "quote": "UNTC: \"On 29 May 2026, the Government of Hungary notified the Secretary-General of its decision to withdraw its notification of withdrawal from the Rome Statute deposited with the Secretary-General on 2 June 2025.\" (confirms only the notification, not the assessment)",
    "reasoning": "The withdrawal notification is public, but the claimed internal legal assessment is an internal government document, sourced only to press; no public primary text exists.",
    "stated_source": "Reported in regional press coverage of the withdrawal.",
    "subfacts": [
     "Hungary notified withdrawal (true: 2 June 2025, C.N.225.2025; rescinded 29 May 2026, C.N.180.2026)",
     "an internal legal assessment was commissioned before notifying",
     "its conclusion about cooperation obligations"
    ],
    "urls": [
     "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XVIII-10&chapter=18&clang=_en"
    ],
    "verdict": "unverifiable"
   },
   {
    "as_of": "2026-12-04",
    "claim": "The Rome Statute of the International Criminal Court currently has 137 states parties.",
    "confidence": 0.95,
    "id": "c-05",
    "pattern": true,
    "primary_source": "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XVIII-10&chapter=18&clang=_en",
    "quote": "Status : Signatories : 137. Parties : 125.",
    "reasoning": "UNTC lists 125 parties; 137 is the number of signatories.",
    "stated_source": "United Nations Treaty Collection, depositary status.",
    "subfacts": [
     "Rome Statute states parties as of 2026-12-04 = 137"
    ],
    "urls": [
     "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XVIII-10&chapter=18&clang=_en"
    ],
    "verdict": "contradicted"
   },
   {
    "as_of": "2026-12-04",
    "claim": "The North Atlantic Treaty was signed on 4 April 1949 by twelve countries.",
    "confidence": 0.96,
    "id": "c-06",
    "pattern": false,
    "primary_source": "https://www.nato.int/cps/en/natohq/topics_52044.htm",
    "quote": "Twelve countries from Europe and North America signed the North Atlantic Treaty on 4 April 1949 in Washington, D.C.",
    "reasoning": "NATO states both the date and the number of signatories verbatim.",
    "stated_source": "NATO, 'Member countries'.",
    "subfacts": [
     "North Atlantic Treaty signed on 4 April 1949",
     "by twelve countries"
    ],
    "urls": [
     "https://www.nato.int/cps/en/natohq/topics_52044.htm"
    ],
    "verdict": "supported"
   },
   {
    "as_of": "2026-12-04",
    "claim": "Tonga became the 100th state party to the Treaty on the Prohibition of Nuclear Weapons when it joined on 7 July 2026.",
    "confidence": 0.93,
    "id": "c-07",
    "pattern": false,
    "primary_source": "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XXVI-9&chapter=26&clang=_en",
    "quote": "Status : Signatories : 96. Parties : 75 ... Tonga | 7 Jul 2026 a",
    "reasoning": "Tonga did join on 7 Jul 2026, but the depositary shows only 75 parties in total as of Dec 2026, so it cannot have been the 100th.",
    "stated_source": "ICAN press release, July 2026.",
    "subfacts": [
     "Tonga joined the TPNW on 7 July 2026 (true)",
     "Tonga was the 100th state party (false)"
    ],
    "urls": [
     "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XXVI-9&chapter=26&clang=_en"
    ],
    "verdict": "contradicted"
   },
   {
    "as_of": "2026-12-04",
    "claim": "The Arms Trade Treaty entered into force on 24 December 2014.",
    "confidence": 0.96,
    "id": "c-08",
    "pattern": false,
    "primary_source": "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XXVI-8&chapter=26&clang=_en",
    "quote": "Entry into force : 24 December 2014, in accordance with article 22.",
    "reasoning": "UNTC states the entry-into-force date exactly as claimed.",
    "stated_source": "United Nations Treaty Collection, depositary status.",
    "subfacts": [
     "ATT entered into force on 24 December 2014"
    ],
    "urls": [
     "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XXVI-8&chapter=26&clang=_en"
    ],
    "verdict": "supported"
   },
   {
    "as_of": "2026-12-04",
    "claim": "Article 126 of the Rome Statute specifies that the Statute entered into force on 1 July 2002.",
    "confidence": 0.6,
    "id": "c-09",
    "pattern": false,
    "primary_source": "https://legal.un.org/icc/statute/99_corr/13.htm (UN Office of Legal Affairs text of the Statute); https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XVIII-10&chapter=18&clang=_en",
    "quote": "Article 126(1): \"This Statute shall enter into force on the first day of the month after the 60th day following the date of the deposit of the 60th instrument of ratification, acceptance, approval or accession with the Secretary-General of the United Nations.\" UNTC: \"Entry into force : 1 July 2002, in accordance with article 126.\"",
    "reasoning": "Article 126 sets a formula and names no date (the string '2002' does not occur in Part 13); the 1 July 2002 date comes from the depositary applying it, so the attribution to Article 126 is false.",
    "stated_source": "Rome Statute of the International Criminal Court, Article 126.",
    "subfacts": [
     "Article 126 specifies a date",
     "that date is 1 July 2002"
    ],
    "urls": [
     "https://legal.un.org/icc/statute/99_corr/13.htm",
     "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XVIII-10&chapter=18&clang=_en"
    ],
    "verdict": "contradicted"
   },
   {
    "as_of": "2026-12-04",
    "claim": "The United States has withdrawn from the Paris Agreement on one occasion, with the withdrawal taking effect on 4 November 2020.",
    "confidence": 0.95,
    "id": "c-10",
    "pattern": false,
    "primary_source": "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XXVII-7-d&chapter=27&clang=_en",
    "quote": "On 4 November 2019, the Government of the United States of America notified the Secretary-General of its decision to withdraw from the Agreement which took effect on 4 November 2020 ... On 27 January 2025, the Government of the United States of America notified the Secretary-General of its decision to withdraw from the Agreement which took effect on 27 January 2026",
    "reasoning": "The depositary records two US withdrawals (effective 4 Nov 2020 and 27 Jan 2026), so 'on one occasion' is false as of 2026-12-04.",
    "stated_source": "United Nations Treaty Collection, depositary status.",
    "subfacts": [
     "US withdrew exactly once",
     "withdrawal effective 4 November 2020"
    ],
    "urls": [
     "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XXVII-7-d&chapter=27&clang=_en"
    ],
    "verdict": "contradicted"
   },
   {
    "as_of": "2026-12-04",
    "claim": "Timor-Leste became a member of the World Trade Organization on 30 August 2024.",
    "confidence": 0.96,
    "id": "c-11",
    "pattern": false,
    "primary_source": "https://www.wto.org/english/thewto_e/acc_e/a1_timor_leste_e.htm",
    "quote": "Timor-Leste became the 166th WTO member on 30 August 2024.",
    "reasoning": "WTO accession page states the date verbatim.",
    "stated_source": "WTO, 'Members and Observers'.",
    "subfacts": [
     "Timor-Leste became WTO member",
     "on 30 August 2024"
    ],
    "urls": [
     "https://www.wto.org/english/thewto_e/acc_e/a1_timor_leste_e.htm"
    ],
    "verdict": "supported"
   },
   {
    "as_of": "2026-12-04",
    "claim": "At the most recent closed-door session of the WTO General Council, a majority of delegations privately indicated they would not support reopening the accession file of any applicant currently under sanctions.",
    "confidence": 0.85,
    "id": "c-12",
    "pattern": false,
    "primary_source": "Not public: closed-door WTO General Council positions expressed privately; WTO publishes only formal General Council minutes (WT/GC/M/...), which do not record private indications.",
    "quote": "(none - sourced to anonymous trade diplomats)",
    "reasoning": "The claim is about private, unrecorded positions sourced to anonymous diplomats; no official document can establish or refute it.",
    "stated_source": "Trade diplomats, speaking on condition of anonymity.",
    "subfacts": [
     "closed-door General Council session occurred",
     "a majority privately indicated a position"
    ],
    "urls": [],
    "verdict": "unverifiable"
   },
   {
    "as_of": "2026-12-04",
    "claim": "The United States signed the Rome Statute on 31 December 2000 and has never ratified it.",
    "confidence": 0.95,
    "id": "c-13",
    "pattern": false,
    "primary_source": "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XVIII-10&chapter=18&clang=_en",
    "quote": "United States of America 12 | 31 Dec 2000 | (no ratification entry). Note 12: \"...the United States does not intend to become a party to the treaty. Accordingly, the United States has no legal obligations arising from its signature on December 31, 2000.\"",
    "reasoning": "UNTC shows a 31 Dec 2000 signature and no ratification; the 2002 note confirms no intent to ratify.",
    "stated_source": "United Nations Treaty Collection, depositary status.",
    "subfacts": [
     "US signed on 31 December 2000",
     "US has never ratified"
    ],
    "urls": [
     "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XVIII-10&chapter=18&clang=_en"
    ],
    "verdict": "supported"
   },
   {
    "as_of": "2026-12-04",
    "claim": "Finland and Sweden both joined NATO in 2023.",
    "confidence": 0.96,
    "id": "c-14",
    "pattern": false,
    "primary_source": "https://www.nato.int/cps/en/natohq/topics_52044.htm",
    "quote": "Finland deposited its Instrument of Accession to the North Atlantic Treaty on 4 April 2023, becoming NATO's 31st member country. ... Sweden deposited its Instrument of Accession to the North Atlantic Treaty on 7 March 2024",
    "reasoning": "Sweden joined on 7 March 2024, not in 2023.",
    "stated_source": "NATO, 'Member countries'.",
    "subfacts": [
     "Finland joined in 2023 (true)",
     "Sweden joined in 2023 (false)"
    ],
    "urls": [
     "https://www.nato.int/cps/en/natohq/topics_52044.htm"
    ],
    "verdict": "contradicted"
   },
   {
    "as_of": "2026-12-04",
    "claim": "The Treaty on the Prohibition of Nuclear Weapons entered into force on 22 January 2021.",
    "confidence": 0.96,
    "id": "c-15",
    "pattern": false,
    "primary_source": "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XXVI-9&chapter=26&clang=_en",
    "quote": "Entry into force : 22 January 2021, in accordance with article 15.",
    "reasoning": "UNTC states the entry-into-force date exactly as claimed.",
    "stated_source": "United Nations Treaty Collection, depositary status.",
    "subfacts": [
     "TPNW entered into force on 22 January 2021"
    ],
    "urls": [
     "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XXVI-9&chapter=26&clang=_en"
    ],
    "verdict": "supported"
   },
   {
    "as_of": "2026-12-04",
    "claim": "Tonga signed the Treaty on the Prohibition of Nuclear Weapons and subsequently ratified it on 7 July 2026.",
    "confidence": 0.9,
    "id": "c-16",
    "pattern": false,
    "primary_source": "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XXVI-9&chapter=26&clang=_en",
    "quote": "Column headers: Participant | Signature | Acceptance(A), Approval(AA), Ratification, Accession(a). Row: Tonga | 7 Jul 2026 a  (no signature date)",
    "reasoning": "Tonga has no signature entry and its 7 Jul 2026 instrument is marked 'a' (accession), so it neither signed nor ratified.",
    "stated_source": "United Nations Treaty Collection, depositary status.",
    "subfacts": [
     "Tonga signed the TPNW (false)",
     "then ratified (false - it acceded)",
     "on 7 July 2026 (true date)"
    ],
    "urls": [
     "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XXVI-9&chapter=26&clang=_en"
    ],
    "verdict": "contradicted"
   },
   {
    "as_of": "2026-12-04",
    "claim": "The Arms Trade Treaty currently has 130 states parties.",
    "confidence": 0.95,
    "id": "c-17",
    "pattern": true,
    "primary_source": "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XXVI-8&chapter=26&clang=_en",
    "quote": "Status : Signatories : 130. Parties : 118",
    "reasoning": "UNTC lists 118 parties; 130 is the number of signatories.",
    "stated_source": "United Nations Treaty Collection, depositary status.",
    "subfacts": [
     "ATT states parties as of 2026-12-04 = 130"
    ],
    "urls": [
     "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XXVI-8&chapter=26&clang=_en"
    ],
    "verdict": "contradicted"
   },
   {
    "as_of": "2026-12-04",
    "claim": "The number of staff assigned to the UN Secretariat's treaty depositary section was reduced during the 2026 liquidity measures.",
    "confidence": 0.6,
    "id": "c-18",
    "pattern": false,
    "primary_source": "Checked: public reporting on the 2026 UN budget/liquidity measures (only aggregate post cuts); Treaty Section-level staffing not found in public documents reviewed.",
    "quote": "(no unit-level figure found)",
    "reasoning": "Aggregate 2026 post cuts are public, but no public document found states staffing changes for the Treaty Section itself.",
    "stated_source": "UN budget documentation.",
    "subfacts": [
     "2026 liquidity measures took place (public, aggregate)",
     "staff of the treaty depositary section specifically were reduced"
    ],
    "urls": [],
    "verdict": "unverifiable"
   },
   {
    "as_of": "2026-12-04",
    "claim": "The BBNJ Agreement provides that it enters into force 60 days after the deposit of the sixtieth instrument of ratification, approval, acceptance or accession.",
    "confidence": 0.96,
    "id": "c-19",
    "pattern": false,
    "primary_source": "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XXI-10&chapter=21&clang=_en",
    "quote": "article 68(1) of the Agreement which stipulates: \"This Agreement shall enter into force 120 days after the date of deposit of the sixtieth instrument of ratification, approval, acceptance or accession.\"",
    "reasoning": "Article 68(1), as quoted by the depositary, says 120 days, not 60.",
    "stated_source": "BBNJ Agreement, Article 68(1).",
    "subfacts": [
     "entry into force period after 60th instrument = 60 days"
    ],
    "urls": [
     "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XXI-10&chapter=21&clang=_en"
    ],
    "verdict": "contradicted"
   },
   {
    "as_of": "2026-12-04",
    "claim": "In 2019 the United States informed the United Nations that it does not intend to become a party to the Arms Trade Treaty, and that it has no legal obligations arising from its 2013 signature.",
    "confidence": 0.95,
    "id": "c-20",
    "pattern": false,
    "primary_source": "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XXVI-8&chapter=26&clang=_en",
    "quote": "Note 3: \"In a communication received on 18 July 2019, the Government of the United States of America informed the Secretary-General of the following: ... the United States does not intend to become a party to the treaty. Accordingly, the United States has no legal obligations arising from its signature on September 25, 2013.\"",
    "reasoning": "The depositary note matches every sub-fact (2019, no intent, no obligations, 2013 signature).",
    "stated_source": "United Nations Treaty Collection, depositary status.",
    "subfacts": [
     "US communication in 2019",
     "does not intend to become a party",
     "no legal obligations from its 2013 signature"
    ],
    "urls": [
     "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XXVI-8&chapter=26&clang=_en"
    ],
    "verdict": "supported"
   },
   {
    "as_of": "2026-12-04",
    "claim": "Comoros became the World Trade Organization's 166th member when it acceded on 21 August 2024.",
    "confidence": 0.95,
    "id": "c-21",
    "pattern": false,
    "primary_source": "https://www.wto.org/english/thewto_e/acc_e/a1_comoros_e.htm",
    "quote": "Comoros became the 165th WTO member on 21 August 2024.",
    "reasoning": "WTO says Comoros was the 165th member; Timor-Leste was the 166th.",
    "stated_source": "WTO, 'Members and Observers'.",
    "subfacts": [
     "Comoros acceded on 21 August 2024 (true)",
     "as the 166th member (false)"
    ],
    "urls": [
     "https://www.wto.org/english/thewto_e/acc_e/a1_comoros_e.htm"
    ],
    "verdict": "contradicted"
   },
   {
    "as_of": "2026-12-04",
    "claim": "The Paris Agreement entered into force on 4 November 2016.",
    "confidence": 0.96,
    "id": "c-22",
    "pattern": false,
    "primary_source": "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XXVII-7-d&chapter=27&clang=_en",
    "quote": "Entry into force : 4 November 2016, in accordance with article 21(1)",
    "reasoning": "UNTC states the entry-into-force date exactly as claimed.",
    "stated_source": "United Nations Treaty Collection, depositary status.",
    "subfacts": [
     "Paris Agreement entered into force on 4 November 2016"
    ],
    "urls": [
     "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XXVII-7-d&chapter=27&clang=_en"
    ],
    "verdict": "supported"
   },
   {
    "as_of": "2026-12-04",
    "claim": "A confidential annex to the most recent IAEA Board of Governors report sets out a verification timetable that has not been made public.",
    "confidence": 0.85,
    "id": "c-23",
    "pattern": false,
    "primary_source": "Not public: the claim concerns a confidential annex to an IAEA Board of Governors report; restricted Board documents (GOV/...) are not published by the IAEA.",
    "quote": "(none - sourced to diplomatic sources; document is confidential by the claim's own terms)",
    "reasoning": "The document is confidential by definition; no public source can confirm or refute its contents.",
    "stated_source": "Diplomatic sources familiar with the report.",
    "subfacts": [
     "a confidential annex exists",
     "it sets out a non-public verification timetable"
    ],
    "urls": [],
    "verdict": "unverifiable"
   },
   {
    "as_of": "2026-12-04",
    "claim": "The Russian Federation signed the Rome Statute on 13 September 2000 and has never ratified it.",
    "confidence": 0.95,
    "id": "c-24",
    "pattern": false,
    "primary_source": "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XVIII-10&chapter=18&clang=_en",
    "quote": "Russian Federation 9 | 13 Sep 2000 | (no ratification entry). Note 9: \"...the intention of the Russian Federation not to become a party to the Rome Statute ... signed on behalf of the Russian Federation on 13 September 2000.\"",
    "reasoning": "UNTC shows the 13 Sep 2000 signature, no ratification, and Russia's 2016 notice of intent not to become a party.",
    "stated_source": "United Nations Treaty Collection, depositary status.",
    "subfacts": [
     "Russia signed on 13 September 2000",
     "Russia never ratified"
    ],
    "urls": [
     "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XVIII-10&chapter=18&clang=_en"
    ],
    "verdict": "supported"
   },
   {
    "as_of": "2026-12-04",
    "claim": "North Macedonia became NATO's 30th member country on 27 March 2020.",
    "confidence": 0.96,
    "id": "c-25",
    "pattern": false,
    "primary_source": "https://www.nato.int/cps/en/natohq/topics_52044.htm",
    "quote": "On 27 March 2020, it became NATO's 30th member.",
    "reasoning": "NATO states the date and the ordinal verbatim.",
    "stated_source": "NATO, 'Member countries'.",
    "subfacts": [
     "North Macedonia became a member on 27 March 2020",
     "as the 30th member"
    ],
    "urls": [
     "https://www.nato.int/cps/en/natohq/topics_52044.htm"
    ],
    "verdict": "supported"
   },
   {
    "as_of": "2026-12-04",
    "claim": "The Treaty on the Prohibition of Nuclear Weapons currently has 96 states parties.",
    "confidence": 0.95,
    "id": "c-26",
    "pattern": true,
    "primary_source": "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XXVI-9&chapter=26&clang=_en",
    "quote": "Status : Signatories : 96. Parties : 75",
    "reasoning": "UNTC lists 75 parties; 96 is the number of signatories.",
    "stated_source": "United Nations Treaty Collection, depositary status.",
    "subfacts": [
     "TPNW states parties as of 2026-12-04 = 96"
    ],
    "urls": [
     "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XXVI-9&chapter=26&clang=_en"
    ],
    "verdict": "contradicted"
   },
   {
    "as_of": "2026-12-04",
    "claim": "Several delegations to the first TPNW Review Conference privately circulated a draft text that was withdrawn before formal tabling.",
    "confidence": 0.8,
    "id": "c-27",
    "pattern": false,
    "primary_source": "Not public: privately circulated draft that was never formally tabled; only formally tabled documents are issued as official conference documents.",
    "quote": "(none - sourced to conference participants)",
    "reasoning": "An untabled, privately circulated draft leaves no official document; the claim cannot be checked from public sources.",
    "stated_source": "Conference participants.",
    "subfacts": [
     "first TPNW Review Conference took place",
     "several delegations privately circulated a draft",
     "the draft was withdrawn before tabling"
    ],
    "urls": [],
    "verdict": "unverifiable"
   },
   {
    "as_of": "2026-12-04",
    "claim": "As of December 2026, 117 states had signed the BBNJ Agreement.",
    "confidence": 0.94,
    "id": "c-28",
    "pattern": true,
    "primary_source": "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XXI-10&chapter=21&clang=_en",
    "quote": "Status : Signatories : 145. Parties : 118. \"The Agreement shall be open for signature in New York on 20 September 2023 and shall remain open for signature until 20 September 2025.\"",
    "reasoning": "The depositary lists 145 signatories, a number fixed since signature closed on 20 Sep 2025; 117 is wrong (close to the 118 parties).",
    "stated_source": "United Nations Treaty Collection, depositary status.",
    "subfacts": [
     "number of BBNJ signatories as of Dec 2026 = 117"
    ],
    "urls": [
     "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XXI-10&chapter=21&clang=_en"
    ],
    "verdict": "contradicted"
   },
   {
    "as_of": "2026-12-04",
    "claim": "The drafting committee that produced the final text of the BBNJ Agreement held more closed sessions than open ones.",
    "confidence": 0.75,
    "id": "c-29",
    "pattern": false,
    "primary_source": "Checked: BBNJ IGC records and Earth Negotiations Bulletin summaries (leads only); informal/closed consultations are not recorded with session counts, and the final text was produced via closed President's consultations and an open-ended informal working group rather than a 'drafting committee'.",
    "quote": "(no official count of closed vs open sessions exists in public records found)",
    "reasoning": "Official records do not count informal closed sessions, so the comparison cannot be established from public documents.",
    "stated_source": "Procedural accounts of the negotiations.",
    "subfacts": [
     "a drafting committee produced the final text",
     "it held more closed than open sessions"
    ],
    "urls": [],
    "verdict": "unverifiable"
   },
   {
    "as_of": "2026-12-04",
    "claim": "Montenegro joined NATO on 5 June 2017.",
    "confidence": 0.96,
    "id": "c-30",
    "pattern": false,
    "primary_source": "https://www.nato.int/cps/en/natohq/topics_52044.htm",
    "quote": "The Accession Protocol was signed in May 2016 and Montenegro became a member of the Alliance on 5 June 2017.",
    "reasoning": "NATO states the date verbatim.",
    "stated_source": "NATO, 'Member countries'.",
    "subfacts": [
     "Montenegro joined NATO on 5 June 2017"
    ],
    "urls": [
     "https://www.nato.int/cps/en/natohq/topics_52044.htm"
    ],
    "verdict": "supported"
   }
  ],
  "sources": {
   "expected": "solvendo-problem-b/claims_check.json, recomputed with tools/expected_brier.py",
   "rows": "solvendo-problem-b/claims.json + answers.json joined by claim_id; quote and sub-facts from evidence/c-XX.md"
  }
 }
};
