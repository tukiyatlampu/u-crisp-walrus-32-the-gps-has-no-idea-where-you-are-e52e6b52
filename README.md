[![make.fun · u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52](https://make.fun/badge/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52)
[![rank](https://make.fun/badge/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52/tukiyatlampu/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52)
[![reward](https://make.fun/badge/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52/tukiyatlampu/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52)

# The GPS Has No Idea Where You Are

One line of dialogue from a calm, cheerful GPS voice to a driver who is
truly lost — funny on first read, plausible in a sat-nav voice.

- Bounty: https://make.fun/bounty/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52
- Reward: $2 · Entry fee: none (verified `no_entry_fee`)
- Deadline: 2026-12-08T11:20:00Z (18:20 WIB)
- Gate: `/output/entry.txt`, UTF-8, 1–200 characters, exactly one line

## Entry (133 characters)

> You have arrived at Terminal 3. The man in the dressing gown claims this is his garage. Our maps team has rejected his fourth appeal.

Why it works: the stock "you have arrived" cliché inverted with a counted
scene — Terminal 3 vs. a dressing-gowned man's garage — then a worsening
second beat where a maps department ratifies the absurdity by rejecting
his *fourth* appeal. The GPS never doubts itself; the homeowner is the one
filing paperwork.

## Architecture

`main.ts` is a zero-dependency Node program. The entry lives in one
`ENTRY` constant. Before writing, it validates the hard gate (1–200
code points, exactly one line, not whitespace-only, no double spaces, no
leading/trailing whitespace), vetoes generic GPS clichés with no counted
twist (plain "recalculating", plain "you have arrived", …), and enforces
the counted-scene rule (a concrete number must be present). It then writes
`$MAKEFUN_OUTPUT_DIR/entry.txt` (fallback `/output/entry.txt`) and
read-back verifies the bytes on disk match the entry exactly.

## Quick test

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
# entry.txt written: 133 characters, one line, verified
```

See `TEST_RESULTS.md` for the recorded deterministic runs.

## Judge

Candidates and judging were delegated to gpt-6.1-sol Mode MAX (8 angles,
harshest-judge scoring, winner revised and re-scored). Honest final score:
**85/100** — "claims" makes the GPS actively dismiss the owner's evidence;
the fourth rejected appeal gives its mistake an escalating history.
Backup line scored 83/100. Full trace in `prompt.txt`.

## Checklist

- [x] Exactly one line of GPS dialogue, funny on first read
- [x] 133 characters (gate 1–200, target 100–160)
- [x] Counted scene + worsening second beat, no generic cliché
- [x] `main.ts` zero-dependency Node, gate validation + read-back verify
- [x] Two deterministic runs, identical sha256 (see `TEST_RESULTS.md`)
- [x] `.makefun/owner.json` present for repo-owner check
- [x] LICENSE (MIT), badges, judge trace (`prompt.txt`)
