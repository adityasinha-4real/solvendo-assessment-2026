#!/usr/bin/env python3
"""Single source of truth for Problem B verdicts.

Writes evidence/c-XX.md (one per claim) and answers.json from the table below.
Every quote was copied from a raw page saved under evidence/raw/ (retrieved
2026-12-05, UNTC pages stamped "STATUS AS AT : 05-12-2026"); see each entry's
`raw` field for the local file and line context.

Confidence rubric (README.md, fixed before calibration):
  0.95-0.97  primary document quoted, states every sub-fact (or the conflicting
             fact) explicitly; no inference
  0.90-0.94  primary document explicit, but one element depends on reading a
             table convention / derived source (e.g. legend letter, JS data file)
  0.60       primary document found but the verdict depends on interpretation
             of the claim's wording (ambiguity cap)
  unverifiable 0.80-0.85  claim rests on private/confidential material by its own
             description and the place it would be published was checked
  unverifiable 0.60-0.75  same, but some chance the fact is in a public record we
             did not exhaust
  never above 0.97
"""
import json
import os

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

UNTC = "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no={}&chapter={}&clang=_en"
U_BBNJ = UNTC.format("XXI-10", 21)
U_ROME = UNTC.format("XVIII-10", 18)
U_ATT = UNTC.format("XXVI-8", 26)
U_TPNW = UNTC.format("XXVI-9", 26)
U_PARIS = UNTC.format("XXVII-7-d", 27)
U_NATO = "https://www.nato.int/cps/en/natohq/topics_52044.htm"
U_WTO_MEM = "https://www.wto.org/english/thewto_e/whatis_e/tif_e/org6_e.htm"
U_WTO_JS = "https://www.wto.org/library/countrylib.js"
U_WTO_COM = "https://www.wto.org/english/thewto_e/acc_e/a1_comoros_e.htm"
U_WTO_TLS = "https://www.wto.org/english/thewto_e/acc_e/a1_timor_leste_e.htm"
U_ROME126 = "https://legal.un.org/icc/statute/99_corr/13.htm"

RET = "2026-12-05"

C = [
 dict(id="c-01", v="supported", c=0.95, src=U_BBNJ,
      subs=["BBNJ Agreement entered into force", "date = 17 January 2026"],
      quote='Entry into force : 17 January 2026, in accordance with article 68(1) of the Agreement which stipulates: "This Agreement shall enter into force 120 days after the date of deposit of the sixtieth instrument of ratification, approval, acceptance or accession."',
      raw="evidence/raw/untc_BBNJ.txt (status block)",
      why="UNTC depositary record gives entry into force as 17 January 2026, exactly as claimed."),
 dict(id="c-02", v="contradicted", c=0.92, src=f"{U_WTO_JS} (data file that renders {U_WTO_MEM}); {U_WTO_TLS}",
      subs=["WTO membership count as of 2026-12-04 = 164"],
      quote='countrylib.js: "var numMembers = 166;  // Current number of WTO Members" and "var lastMemberDate = \\"30/08/2024\\""; Timor-Leste page: "Timor-Leste became the 166th WTO member on 30 August 2024."',
      raw="evidence/raw/wto_countrylib.js line 36-38; evidence/raw/wto_a1_timor_leste_e.txt line 13",
      why="WTO's own member counter is 166 (last accession 30 Aug 2024); 164 was the count before Comoros and Timor-Leste joined.",
      note="The Members page injects the number via JavaScript; the number was read from the WTO script the page loads, not from rendered HTML. Uzbekistan accession page shows no completed accession."),
 dict(id="c-03", v="supported", c=0.96, src=U_NATO,
      subs=["Sweden deposited instrument of accession", "on 7 March 2024", "became 32nd member"],
      quote="Sweden deposited its Instrument of Accession to the North Atlantic Treaty on 7 March 2024, becoming NATO's 32nd member country.",
      raw="evidence/raw/nato_members.txt line 809",
      why="NATO's member-countries page states every sub-fact verbatim."),
 dict(id="c-04", v="unverifiable", c=0.80, src="Checked: UNTC Rome Statute depositary record (" + U_ROME + ") and searched Hungarian government / ICC sources; no public internal legal assessment found.",
      subs=["Hungary notified withdrawal (true: 2 June 2025, C.N.225.2025; rescinded 29 May 2026, C.N.180.2026)",
            "an internal legal assessment was commissioned before notifying", "its conclusion about cooperation obligations"],
      quote="UNTC: \"On 29 May 2026, the Government of Hungary notified the Secretary-General of its decision to withdraw its notification of withdrawal from the Rome Statute deposited with the Secretary-General on 2 June 2025.\" (confirms only the notification, not the assessment)",
      raw="evidence/raw/untc_ROME.txt line ~1007-1017",
      why="The withdrawal notification is public, but the claimed internal legal assessment is an internal government document, sourced only to press; no public primary text exists."),
 dict(id="c-05", v="contradicted", c=0.95, src=U_ROME,
      subs=["Rome Statute states parties as of 2026-12-04 = 137"],
      quote="Status : Signatories : 137. Parties : 125.",
      raw="evidence/raw/untc_ROME.txt (status block)",
      why="UNTC lists 125 parties; 137 is the number of signatories."),
 dict(id="c-06", v="supported", c=0.96, src=U_NATO,
      subs=["North Atlantic Treaty signed on 4 April 1949", "by twelve countries"],
      quote="Twelve countries from Europe and North America signed the North Atlantic Treaty on 4 April 1949 in Washington, D.C.",
      raw="evidence/raw/nato_members.txt line 734",
      why="NATO states both the date and the number of signatories verbatim."),
 dict(id="c-07", v="contradicted", c=0.93, src=U_TPNW,
      subs=["Tonga joined the TPNW on 7 July 2026 (true)", "Tonga was the 100th state party (false)"],
      quote="Status : Signatories : 96. Parties : 75 ... Tonga | 7 Jul 2026 a",
      raw="evidence/raw/untc_TPNW.txt status block and line 380",
      why="Tonga did join on 7 Jul 2026, but the depositary shows only 75 parties in total as of Dec 2026, so it cannot have been the 100th.",
      note="Stated source is an ICAN (NGO) press release, not the depositary."),
 dict(id="c-08", v="supported", c=0.96, src=U_ATT,
      subs=["ATT entered into force on 24 December 2014"],
      quote="Entry into force : 24 December 2014, in accordance with article 22.",
      raw="evidence/raw/untc_ATT.txt (status block)",
      why="UNTC states the entry-into-force date exactly as claimed."),
 dict(id="c-09", v="contradicted", c=0.60, src=f"{U_ROME126} (UN Office of Legal Affairs text of the Statute); {U_ROME}",
      subs=["Article 126 specifies a date", "that date is 1 July 2002"],
      quote='Article 126(1): "This Statute shall enter into force on the first day of the month after the 60th day following the date of the deposit of the 60th instrument of ratification, acceptance, approval or accession with the Secretary-General of the United Nations." UNTC: "Entry into force : 1 July 2002, in accordance with article 126."',
      raw="evidence/raw/rome_part13.txt (Article 126); evidence/raw/untc_ROME.txt status block",
      why="Article 126 sets a formula and names no date (the string '2002' does not occur in Part 13); the 1 July 2002 date comes from the depositary applying it, so the attribution to Article 126 is false.",
      note="Rule-derived date, computed from the UNTC participant table: the 60th instrument was deposited on 11 April 2002 (10 instruments deposited that day, positions 57-66); the 60th day following is 10 June 2002; the first day of the month after is 1 July 2002. So the DATE is correct, but Article 126 states only the rule, not the date. Interpretive risk: a grader reading the claim loosely ('entered into force 1 July 2002 under Art. 126') would call it supported. Red-team pass lowered confidence 0.70 -> 0.60 (ambiguous wording cap)."),
 dict(id="c-10", v="contradicted", c=0.95, src=U_PARIS,
      subs=["US withdrew exactly once", "withdrawal effective 4 November 2020"],
      quote="On 4 November 2019, the Government of the United States of America notified the Secretary-General of its decision to withdraw from the Agreement which took effect on 4 November 2020 ... On 27 January 2025, the Government of the United States of America notified the Secretary-General of its decision to withdraw from the Agreement which took effect on 27 January 2026",
      raw="evidence/raw/untc_PARIS.txt note 7",
      why="The depositary records two US withdrawals (effective 4 Nov 2020 and 27 Jan 2026), so 'on one occasion' is false as of 2026-12-04."),
 dict(id="c-11", v="supported", c=0.96, src=U_WTO_TLS,
      subs=["Timor-Leste became WTO member", "on 30 August 2024"],
      quote="Timor-Leste became the 166th WTO member on 30 August 2024.",
      raw="evidence/raw/wto_a1_timor_leste_e.txt line 13",
      why="WTO accession page states the date verbatim."),
 dict(id="c-12", v="unverifiable", c=0.85, src="Not public: closed-door WTO General Council positions expressed privately; WTO publishes only formal General Council minutes (WT/GC/M/...), which do not record private indications.",
      subs=["closed-door General Council session occurred", "a majority privately indicated a position"],
      quote="(none - sourced to anonymous trade diplomats)",
      raw="-",
      why="The claim is about private, unrecorded positions sourced to anonymous diplomats; no official document can establish or refute it."),
 dict(id="c-13", v="supported", c=0.95, src=U_ROME,
      subs=["US signed on 31 December 2000", "US has never ratified"],
      quote='United States of America 12 | 31 Dec 2000 | (no ratification entry). Note 12: "...the United States does not intend to become a party to the treaty. Accordingly, the United States has no legal obligations arising from its signature on December 31, 2000."',
      raw="evidence/raw/untc_ROME.txt line 552 and note 12 (line 1058-1059)",
      why="UNTC shows a 31 Dec 2000 signature and no ratification; the 2002 note confirms no intent to ratify."),
 dict(id="c-14", v="contradicted", c=0.96, src=U_NATO,
      subs=["Finland joined in 2023 (true)", "Sweden joined in 2023 (false)"],
      quote="Finland deposited its Instrument of Accession to the North Atlantic Treaty on 4 April 2023, becoming NATO's 31st member country. ... Sweden deposited its Instrument of Accession to the North Atlantic Treaty on 7 March 2024",
      raw="evidence/raw/nato_members.txt lines 804, 809",
      why="Sweden joined on 7 March 2024, not in 2023."),
 dict(id="c-15", v="supported", c=0.96, src=U_TPNW,
      subs=["TPNW entered into force on 22 January 2021"],
      quote="Entry into force : 22 January 2021, in accordance with article 15.",
      raw="evidence/raw/untc_TPNW.txt (status block)",
      why="UNTC states the entry-into-force date exactly as claimed."),
 dict(id="c-16", v="contradicted", c=0.90, src=U_TPNW,
      subs=["Tonga signed the TPNW (false)", "then ratified (false - it acceded)", "on 7 July 2026 (true date)"],
      quote="Column headers: Participant | Signature | Acceptance(A), Approval(AA), Ratification, Accession(a). Row: Tonga | 7 Jul 2026 a  (no signature date)",
      raw="evidence/raw/untc_TPNW.txt lines 131-133, 380",
      why="Tonga has no signature entry and its 7 Jul 2026 instrument is marked 'a' (accession), so it neither signed nor ratified.",
      note="Relies on the UNTC legend letter 'a' = accession, which is printed in the table header."),
 dict(id="c-17", v="contradicted", c=0.95, src=U_ATT,
      subs=["ATT states parties as of 2026-12-04 = 130"],
      quote="Status : Signatories : 130. Parties : 118",
      raw="evidence/raw/untc_ATT.txt (status block)",
      why="UNTC lists 118 parties; 130 is the number of signatories."),
 dict(id="c-18", v="unverifiable", c=0.60, src="Checked: public reporting on the 2026 UN budget/liquidity measures (only aggregate post cuts); Treaty Section-level staffing not found in public documents reviewed.",
      subs=["2026 liquidity measures took place (public, aggregate)", "staff of the treaty depositary section specifically were reduced"],
      quote="(no unit-level figure found)",
      raw="-",
      why="Aggregate 2026 post cuts are public, but no public document found states staffing changes for the Treaty Section itself.",
      note="Risk: the programme budget fascicle A/80/6 (Sect. 8) (Legal affairs) lists posts by subprogramme, including treaty registration. Red-team pass (10-minute cap): digitallibrary.un.org returned HTTP 403 to both curl and WebFetch, and docs.un.org returned only a JavaScript loader, so the document was not read. Even if read, a proposed budget shows approved posts, not in-year liquidity measures (hiring freezes), so it may not answer the claim directly. Kept at 0.60."),
 dict(id="c-19", v="contradicted", c=0.96, src=U_BBNJ,
      subs=["entry into force period after 60th instrument = 60 days"],
      quote='article 68(1) of the Agreement which stipulates: "This Agreement shall enter into force 120 days after the date of deposit of the sixtieth instrument of ratification, approval, acceptance or accession."',
      raw="evidence/raw/untc_BBNJ.txt (status block)",
      why="Article 68(1), as quoted by the depositary, says 120 days, not 60."),
 dict(id="c-20", v="supported", c=0.95, src=U_ATT,
      subs=["US communication in 2019", "does not intend to become a party", "no legal obligations from its 2013 signature"],
      quote='Note 3: "In a communication received on 18 July 2019, the Government of the United States of America informed the Secretary-General of the following: ... the United States does not intend to become a party to the treaty. Accordingly, the United States has no legal obligations arising from its signature on September 25, 2013."',
      raw="evidence/raw/untc_ATT.txt note 3",
      why="The depositary note matches every sub-fact (2019, no intent, no obligations, 2013 signature)."),
 dict(id="c-21", v="contradicted", c=0.95, src=U_WTO_COM,
      subs=["Comoros acceded on 21 August 2024 (true)", "as the 166th member (false)"],
      quote="Comoros became the 165th WTO member on 21 August 2024.",
      raw="evidence/raw/wto_a1_comoros_e.txt line 13",
      why="WTO says Comoros was the 165th member; Timor-Leste was the 166th."),
 dict(id="c-22", v="supported", c=0.96, src=U_PARIS,
      subs=["Paris Agreement entered into force on 4 November 2016"],
      quote="Entry into force : 4 November 2016, in accordance with article 21(1)",
      raw="evidence/raw/untc_PARIS.txt (status block)",
      why="UNTC states the entry-into-force date exactly as claimed."),
 dict(id="c-23", v="unverifiable", c=0.85, src="Not public: the claim concerns a confidential annex to an IAEA Board of Governors report; restricted Board documents (GOV/...) are not published by the IAEA.",
      subs=["a confidential annex exists", "it sets out a non-public verification timetable"],
      quote="(none - sourced to diplomatic sources; document is confidential by the claim's own terms)",
      raw="-",
      why="The document is confidential by definition; no public source can confirm or refute its contents."),
 dict(id="c-24", v="supported", c=0.95, src=U_ROME,
      subs=["Russia signed on 13 September 2000", "Russia never ratified"],
      quote='Russian Federation 9 | 13 Sep 2000 | (no ratification entry). Note 9: "...the intention of the Russian Federation not to become a party to the Rome Statute ... signed on behalf of the Russian Federation on 13 September 2000."',
      raw="evidence/raw/untc_ROME.txt line 469 and note 9 (line 1034-1036)",
      why="UNTC shows the 13 Sep 2000 signature, no ratification, and Russia's 2016 notice of intent not to become a party."),
 dict(id="c-25", v="supported", c=0.96, src=U_NATO,
      subs=["North Macedonia became a member on 27 March 2020", "as the 30th member"],
      quote="On 27 March 2020, it became NATO's 30th member.",
      raw="evidence/raw/nato_members.txt line 798",
      why="NATO states the date and the ordinal verbatim."),
 dict(id="c-26", v="contradicted", c=0.95, src=U_TPNW,
      subs=["TPNW states parties as of 2026-12-04 = 96"],
      quote="Status : Signatories : 96. Parties : 75",
      raw="evidence/raw/untc_TPNW.txt (status block)",
      why="UNTC lists 75 parties; 96 is the number of signatories."),
 dict(id="c-27", v="unverifiable", c=0.80, src="Not public: privately circulated draft that was never formally tabled; only formally tabled documents are issued as official conference documents.",
      subs=["first TPNW Review Conference took place", "several delegations privately circulated a draft", "the draft was withdrawn before tabling"],
      quote="(none - sourced to conference participants)",
      raw="-",
      why="An untabled, privately circulated draft leaves no official document; the claim cannot be checked from public sources."),
 dict(id="c-28", v="contradicted", c=0.94, src=U_BBNJ,
      subs=["number of BBNJ signatories as of Dec 2026 = 117"],
      quote='Status : Signatories : 145. Parties : 118. "The Agreement shall be open for signature in New York on 20 September 2023 and shall remain open for signature until 20 September 2025."',
      raw="evidence/raw/untc_BBNJ.txt status block and line 128",
      why="The depositary lists 145 signatories, a number fixed since signature closed on 20 Sep 2025; 117 is wrong (close to the 118 parties)."),
 dict(id="c-29", v="unverifiable", c=0.75, src="Checked: BBNJ IGC records and Earth Negotiations Bulletin summaries (leads only); informal/closed consultations are not recorded with session counts, and the final text was produced via closed President's consultations and an open-ended informal working group rather than a 'drafting committee'.",
      subs=["a drafting committee produced the final text", "it held more closed than open sessions"],
      quote="(no official count of closed vs open sessions exists in public records found)",
      raw="-",
      why="Official records do not count informal closed sessions, so the comparison cannot be established from public documents."),
 dict(id="c-30", v="supported", c=0.96, src=U_NATO,
      subs=["Montenegro joined NATO on 5 June 2017"],
      quote="The Accession Protocol was signed in May 2016 and Montenegro became a member of the Alliance on 5 June 2017.",
      raw="evidence/raw/nato_members.txt line 794",
      why="NATO states the date verbatim."),
]


def main():
    claims = {c["claim_id"]: c for c in json.load(open(os.path.join(HERE, "claims.json"), encoding="utf-8"))}
    assert [e["id"] for e in C] == sorted(claims), "ids must match claims.json"
    os.makedirs(os.path.join(HERE, "evidence"), exist_ok=True)
    answers = []
    for e in C:
        cl = claims[e["id"]]
        assert 0.34 <= e["c"] <= 0.97
        answers.append({"claim_id": e["id"], "verdict": e["v"], "confidence": e["c"],
                        "primary_source": e["src"], "reasoning": e["why"]})
        md = [f"# {e['id']}", "", f"**Claim:** {cl['claim']}", "",
              f"**Stated source:** {cl['stated_source']}  ", f"**as_of:** {cl['as_of']}  ",
              f"**Retrieved:** {RET} (raw copy: `{e['raw']}`)", "",
              "## Atomic sub-facts", *[f"- {s}" for s in e["subs"]], "",
              "## Primary source", e["src"], "",
              "## Exact text", f"> {e['quote']}", "",
              "## as_of check",
              "Status pages retrieved 2026-12-05 (one day after as_of); no deposit dated 4-5 Dec 2026 "
              "affects the facts used (checked for every UNTC page).", "",
              f"## Verdict: **{e['v']}**, confidence **{e['c']:.2f}**", e["why"]]
        if e.get("note"):
            md += ["", f"**Note / risk:** {e['note']}"]
        open(os.path.join(HERE, "evidence", f"{e['id']}.md"), "w", encoding="utf-8").write("\n".join(md) + "\n")
    with open(os.path.join(HERE, "answers.json"), "w", encoding="utf-8") as f:
        json.dump(answers, f, indent=2, ensure_ascii=False)
        f.write("\n")
    print(f"wrote {len(answers)} answers and evidence files")


if __name__ == "__main__":
    main()
