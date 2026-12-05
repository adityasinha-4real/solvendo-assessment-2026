# Triage: priors before any browsing

Written 2026-12-05, before any web access, from model memory (knowledge cutoff June 2026). Every `as_of` is 2026-12-04.
This table records the starting belief so the evidence files can show what research changed.

| id | Type | Atomic sub-facts | Settling primary source | Likely trap | Prior |
|---|---|---|---|---|---|
| c-01 | date | BBNJ entered into force; on 17 Jan 2026 | UNTC status XXI-10 | Date arithmetic (120 days after the 60th instrument) | supported |
| c-02 | number | WTO member count = 164 | WTO "Members and Observers" | Stale number: Comoros and Timor-Leste joined in 2024 | contradicted (166) |
| c-03 | date+number | Sweden deposited on 7 Mar 2024; 32nd member | NATO member countries page; US State Dept (depositary) | — | supported |
| c-04 | event (non-public) | Internal Hungarian legal assessment exists; its conclusion | None public; government records | Sourced only to "regional press" | unverifiable |
| c-05 | number | Rome Statute states parties = 137 | UNTC XVIII-10 | Wrong number; Hungary's withdrawal took effect in 2026 | contradicted (~124/125) |
| c-06 | date+number | Signed 4 Apr 1949; by 12 countries | NATO; treaty text | — | supported |
| c-07 | date+number | Tonga joined TPNW on 7 Jul 2026; was the 100th party | UNTC XXVI-9 (cited source is an NGO, not primary) | Number is likely inflated; NGO source | contradicted? (party count well below 100) |
| c-08 | date | ATT entered into force on 24 Dec 2014 | UNTC XXVI-8 | — | supported |
| c-09 | attribution | Article 126 *specifies* the date 1 July 2002 | Rome Statute text, Art. 126 | Art. 126 gives a formula, not a date | contradicted |
| c-10 | event+count | US withdrew from Paris once; effective 4 Nov 2020 | UNTC XXVII-7-d | Second withdrawal (notified Jan 2025, effective Jan 2026) | contradicted |
| c-11 | date | Timor-Leste WTO member from 30 Aug 2024 | WTO | — | supported |
| c-12 | event (non-public) | Closed-door session; private positions | None public | Anonymous sourcing | unverifiable |
| c-13 | date+event | US signed 31 Dec 2000; never ratified | UNTC XVIII-10 | 2002 "unsigning" notification (still never ratified) | supported |
| c-14 | date | Finland joined in 2023; Sweden joined in 2023 | NATO | Sweden joined in 2024 | contradicted |
| c-15 | date | TPNW entered into force on 22 Jan 2021 | UNTC XXVI-9 | — | supported |
| c-16 | event+date | Tonga *signed*, then *ratified*, on 7 Jul 2026 | UNTC XXVI-9 | Signed+ratified vs accession; date | ? (check) |
| c-17 | number | ATT states parties = 130 | UNTC XXVI-8 | Wrong number (~116–118?) | contradicted? |
| c-18 | event (internal) | Depositary-section staff cut in 2026 | UN budget docs (unit-level staffing is usually not public) | Too granular for public docs | unverifiable |
| c-19 | number | BBNJ entry into force = 60 days after the 60th instrument | BBNJ text, Art. 68(1) | Article says 120 days | contradicted |
| c-20 | event | US 2019 communication: no intent to become party; no legal obligations from signature | UNTC XXVI-8 (notes) | Date / wording | supported |
| c-21 | date+number | Comoros acceded on 21 Aug 2024; 166th member | WTO | Comoros was 165th, Timor-Leste 166th | contradicted |
| c-22 | date | Paris Agreement entered into force on 4 Nov 2016 | UNTC XXVII-7-d | — | supported |
| c-23 | event (confidential) | Confidential annex with a timetable exists | Not public by definition | — | unverifiable |
| c-24 | date+event | Russia signed 13 Sep 2000; never ratified | UNTC XVIII-10 | 2016 notification of intent not to become a party | supported |
| c-25 | date+number | North Macedonia 30th member; 27 Mar 2020 | NATO | — | supported |
| c-26 | number | TPNW states parties = 96 | UNTC XXVI-9 | Wrong number | contradicted? |
| c-27 | event (private) | Draft circulated privately, then withdrawn | Not public | — | unverifiable |
| c-28 | number | BBNJ signatories = 117 | UNTC XXI-10 | Wrong number (~145?); signature closed Sep 2025 | contradicted? |
| c-29 | event (procedural) | Closed sessions outnumbered open ones | IGC records (informal sessions are not fully recorded) | — | unverifiable |
| c-30 | date | Montenegro joined NATO on 5 Jun 2017 | NATO | — | supported |

**Pattern noticed:** the set clusters around six documents: UNTC pages for BBNJ, Rome Statute, ATT, TPNW and Paris, the NATO member list, and the WTO member list. Most checkable claims pair a *true* claim with a *near-miss* version of the same fact (c-15 vs c-26, c-11 vs c-21, c-03 vs c-14, c-01 vs c-19). Seven claims (c-04, c-12, c-18, c-23, c-27, c-29, and partly c-07 through its source) are built to be unverifiable.

---

# Red-team pass (2026-12-05, after the user hand-checked every ≥0.8 row)

**Rule:** change a verdict only with new evidence. For each claim: re-read it word by word against as_of 2026-12-04, argue the opposite verdict, and record the outcome.

**Result:** 0 verdict changes, 1 confidence change (c-09 0.70 → 0.60).

| id | Strongest case for the opposite verdict | Outcome |
|---|---|---|
| c-01 | Maybe entry into force was announced for a different date? The depositary states "17 January 2026", and 120 days after a deposit on 19 Sep 2025 gives exactly that date. The date is before as_of. | No change, 0.95 |
| c-02 | Maybe 164 was right at some point? It was, before 21 Aug 2024. as_of is 2026-12-04, and the WTO counter reads `numMembers = 166`, `lastMemberDate = "30/08/2024"`, so no accession happened between Aug 2024 and as_of. | No change, contradicted 0.92 |
| c-03 | Accession date vs the date the flag was raised (11 Mar 2024)? The claim says "deposited its instrument … 7 March 2024", which NATO states verbatim. | No change, 0.96 |
| c-04 | Supported if some outlet published the assessment? Press is not a primary document. Hungary's rescission (29 May 2026, C.N.180.2026) does not touch the premise: the notification *was* made on 2 June 2025, before which the alleged assessment happened. | No change, unverifiable 0.80 |
| c-05 | Does the claim say "signatories"? No: "currently has 137 **states parties**". UNTC shows Parties 125. With no Hungary rescission it would be 124; either way not 137. | No change, contradicted 0.95 |
| c-06 | "Twelve countries" vs "12 founding members": same fact. | No change, 0.96 |
| c-07 | The wording hinges on the ordinal "100th", not on accession vs ratification: "joined" fits an accession. The date (7 Jul 2026) is correct; the 100th is impossible with 75 parties. | No change, contradicted 0.93 |
| c-08 | — (verbatim). | No change, 0.96 |
| c-09 | **Rule-derived date computed:** the 60th instrument was deposited on 11 Apr 2002 (10 deposits that day, positions 57–66); the 60th day following is 10 Jun 2002; the first day of the next month is **1 Jul 2002**. The date is correct, and UNTC says "in accordance with article 126". A loose reader would mark it supported. Article 126 still does not *specify* the date. | Verdict unchanged (contradicted). **Confidence 0.70 → 0.60** (ambiguous-wording cap) |
| c-10 | "Has withdrawn … on one occasion": was the second withdrawal effective before as_of? Yes, 27 Jan 2026 < 2026-12-04. Even counting notifications only, there are two (2019, 2025). | No change, contradicted 0.95 |
| c-11 | Deposit of the protocol was dated 31 Jul 2024, so is the membership date wrong? The WTO says the membership date is 30 Aug 2024 (30 days after acceptance). | No change, 0.96 |
| c-12 | Could General Council minutes record it? Formal minutes don't record private indications, and the claim is sourced to anonymous diplomats. | No change, unverifiable 0.85 |
| c-13 | The 2002 "unsigning" letter: does it undo the signature? The table still lists the 31 Dec 2000 signature, and there is no ratification entry. | No change, 0.95 |
| c-14 | — Finland 2023, Sweden 2024 (NATO). | No change, contradicted 0.96 |
| c-15 | — (verbatim). | No change, 0.96 |
| c-16 | **Does the wording hinge on accession vs ratification?** Yes. "Signed … and subsequently ratified" contains two sub-facts that UNTC refutes: the signature column is empty, and the instrument is marked "a" (accession). The date is correct, so a lenient marker might accept "ratified" for "joined", but "signed" is plainly absent. | No change, contradicted 0.90 |
| c-17 | Claim says "**states parties**". UNTC shows Parties 118; 130 is signatories. | No change, contradicted 0.95 |
| c-18 | Could the budget fascicle A/80/6 (Sect. 8) show a post cut for treaty registration? Tried (10-minute cap): digitallibrary.un.org returned 403 to curl and WebFetch, and docs.un.org returned a script loader. Not read, so no new evidence. | No change, unverifiable 0.60 |
| c-19 | Is "60 days" the Rome Statute rule? It is (that's the source of the confusion), but BBNJ Art. 68(1) says 120 days. | No change, contradicted 0.96 |
| c-20 | "Informed the United Nations" vs "the Secretary-General": the SG is the depositary, so this is the same act. 2019 ✓, no intent ✓, no obligations from the 2013 signature ✓. | No change, 0.95 |
| c-21 | Comoros acceded on 21 Aug 2024 ✓, but the WTO says "165th". | No change, contradicted 0.95 |
| c-22 | — (verbatim). | No change, 0.96 |
| c-23 | Could the IAEA have published the annex later? The claim itself calls it "not … made public" and cites diplomatic sources. | No change, unverifiable 0.85 |
| c-24 | 2016 notice of intent not to become a party: the signature stays in the table, and there is no ratification. | No change, 0.95 |
| c-25 | — (verbatim, including "30th"). | No change, 0.96 |
| c-26 | Claim says "**states parties**". UNTC shows Parties 75; 96 is signatories. | No change, contradicted 0.95 |
| c-27 | Did the first Review Conference happen before as_of? Irrelevant: an untabled private draft leaves no official document either way. | No change, unverifiable 0.80 |
| c-28 | This one *does* say "had **signed**". The signatory count is 145, fixed since signature closed on 20 Sep 2025, so 117 is still wrong (it is close to the 118 *parties*). | No change, contradicted 0.94 |
| c-29 | Could ENB or IGC reports count closed sessions? ENB describes the closed consultations but gives no count, and there was no formal "drafting committee". | No change, unverifiable 0.75 |
| c-30 | — (verbatim). | No change, 0.96 |

**Hungary rescission check:** it affects only (a) c-04's premise, which still holds because the notification happened in 2025, and (b) the Rome party count in c-05 (125 instead of 124), where both numbers contradict 137. No verdict changes.
