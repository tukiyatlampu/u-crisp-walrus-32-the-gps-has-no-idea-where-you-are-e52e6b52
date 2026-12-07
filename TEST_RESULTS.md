# Test results — u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52

Environment: Node v24.22.1, zero dependencies, run 2026-12-08 (WIB).

## Run 1 (first run, before revision)

```
$ MAKEFUN_OUTPUT_DIR=/tmp/gps/run1 node main.ts
entry.txt written: 133 characters, one line, verified
$ cat /tmp/gps/run1/entry.txt
You have arrived at Terminal 3. The man in the dressing gown claims this is his garage. Our maps team has rejected his fourth appeal.
$ wc -c /tmp/gps/run1/entry.txt
134 /tmp/gps/run1/entry.txt
```

## Revision

`main.ts` revised after the first test: added the counted-scene check
(a concrete number must be present) and a 100–160 target-range warning.

## Runs 2–3 (determinism, two different output dirs)

```
$ MAKEFUN_OUTPUT_DIR=/tmp/gps/run1 node main.ts
entry.txt written: 133 characters, one line, verified
$ MAKEFUN_OUTPUT_DIR=/tmp/gps/run2 node main.ts
entry.txt written: 133 characters, one line, verified
$ sha256sum /tmp/gps/run1/entry.txt /tmp/gps/run2/entry.txt
dc080b7cc0e72fdf92c65e41c486587c76d12949f760a9f0c851840335627dee  /tmp/gps/run1/entry.txt
dc080b7cc0e72fdf92c65e41c486587c76d12949f760a9f0c851840335627dee  /tmp/gps/run2/entry.txt
```

Identical sha256 across both runs: deterministic. Committed `entry.txt`
is a byte-exact copy (same sha256, 134 bytes = 133 chars + newline).

## Gate check

- Characters: 133 (gate 1–200, target 100–160) ✓
- Exactly one line, UTF-8, not whitespace-only ✓
- No double spaces, no leading/trailing whitespace ✓
- Generic-cliché veto passed (counted twist present) ✓
- Read-back verification inside `main.ts` passed on every run ✓
- Zero errors on all runs ✓
