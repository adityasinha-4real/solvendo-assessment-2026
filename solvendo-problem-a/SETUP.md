# Setup

## Requirements

- Linux with a POSIX `sh`
- `python3` **3.10 or newer**, standard library only
- No pip installs, no network access, no compiled extensions

That is the whole list. The trained model ships as `reconciler/weights.json`.

## Run

```sh
./run.sh register_a.csv register_b.csv matches.csv
```

`run.sh` resolves the input and output paths before changing into its own directory, so it can be called from anywhere. Relative paths are taken relative to the caller's working directory. The output has two columns, `a_record_id,b_record_id`, no header, and LF line endings.

If the executable bit was lost (for example, after unzipping on Windows):

```sh
sh run.sh register_a.csv register_b.csv matches.csv
# or, equivalently
python3 -m reconciler register_a.csv register_b.csv matches.csv
```

Optional: `python3 -m reconciler A.csv B.csv out.csv --explain explained.csv` also writes each pair's score and its strongest feature contributions.

## What was tested

| Environment | Wall time (50k × 50k) | Peak RSS |
|---|---|---|
| `docker run --network none --cpus=1 python:3.10-slim` (Python 3.10.22) | 38.5 s | ~620 MB |
| WSL2 Ubuntu, Python 3.12.3, `taskset -c 0` | 30 s | ~620 MB |

Both ran on an Intel i5-13500H laptop. The checker `python3 check_format.py matches.csv` passes.

Time breakdown, roughly: about 7 s to load and normalise both files, about 6 s to generate candidates, and the rest to score about 1.06M candidate pairs.

## Re-training (optional, not needed to run)

Re-training needs `sample_key.csv` next to the registers. It also uses the standard library only.

```sh
python3 eval/train.py              # 2-fold held-out report + rewrites reconciler/weights.json
python3 eval/evaluate.py matches.csv --bootstrap 1000 --dump eval/errors/run
python3 eval/blocking_report.py    # candidate-generation recall
```
