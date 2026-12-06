#!/usr/bin/env python3
"""Build aditya_sinha.zip from the committed tree (git archive) + prompt_history/raw if present.
Layout: README.md, CLAUDE.md, PLAN.md, GOAL.md, tools/build_viewer.py, prompt_history/, solvendo-problem-a/,
solvendo-problem-b/, viewer/.
Unix modes are preserved (run.sh stays 0755)."""
import io, os, subprocess, sys, tarfile, zipfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, "aditya_sinha.zip")
KEEP_TOP = ("README.md", "CLAUDE.md", "PLAN.md", "GOAL.md", "tools/build_viewer.py")
KEEP_DIRS = ("prompt_history/", "solvendo-problem-a/", "solvendo-problem-b/", "viewer/")

tar = subprocess.run(["git", "-C", ROOT, "archive", "--format=tar", "HEAD"], capture_output=True, check=True).stdout
n = 0
with zipfile.ZipFile(OUT, "w", zipfile.ZIP_DEFLATED, compresslevel=9) as z:
    with tarfile.open(fileobj=io.BytesIO(tar)) as t:
        for m in t.getmembers():
            if not m.isfile() or not (m.name in KEEP_TOP or m.name.startswith(KEEP_DIRS)):
                continue
            zi = zipfile.ZipInfo(m.name, date_time=(2026, 12, 5, 12, 0, 0))
            zi.external_attr = (0o100000 | (m.mode & 0o777)) << 16
            zi.compress_type = zipfile.ZIP_DEFLATED
            zi.create_system = 3                # Unix; otherwise unzip ignores the mode on Windows-built zips
            z.writestr(zi, t.extractfile(m).read()); n += 1
    raw = os.path.join(ROOT, "prompt_history", "raw")
    if os.path.isdir(raw):                      # transcripts may be untracked; include as-is
        for d, _, fs in os.walk(raw):
            for f in fs:
                p = os.path.join(d, f)
                z.write(p, os.path.relpath(p, ROOT).replace(os.sep, "/")); n += 1
print(f"{OUT}: {n} files, {os.path.getsize(OUT):,} bytes; prompt_history/raw included: {os.path.isdir(raw)}")
