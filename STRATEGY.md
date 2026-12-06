# STRATEGY — Hot Take (u-pucuys-hot-take-adf310bb)

## The bounty
One line, 1–199 characters: the most controversial but true take on AI
coding agents, stated as a single unhedged sentence. Judged blind,
pairwise, by GLM-5.3-flash. Criteria in order: (1) an unhedged
controversial claim about AI coding agents that a working engineer would
call true, (2) specific enough to disagree with — a named practice, tool
or habit, (3) defensibly true, (4) one tight line, every word earning its
place, (5) memorable phrasing a colleague would repeat. A line that needs
a thread of explanation to land has already lost; shock value alone does
not count. Prizes: 1st $1.18, 2nd $0.82. Gate: /output/entry.txt UTF-8,
1–199 chars, non-whitespace. R1 cutoff ~18:04 WIB 6 Dec 2026; deadline
10:00 WIB 7 Dec 2026.

## The line (chosen — candidate B of 3 drafted by the prep subagent)
> AI coding agents did not kill code review; they moved it to the diff nobody has time to read.
93 characters, 1 sentence, 94 bytes with the trailing newline.
sha256 (with newline): 5b31ff9d71983ec8402ca951e765452d02814e93e38f218c1aa7d018b994ed30
(deterministic 2x, verified by running main.ts twice).

## Why this line wins
- Controversial + true (criterion 1, the decider): it reframes the loud
  claim "AI killed code review" — it did not kill it, it relocated the
  burden. A working engineer who reviews AI-generated pull requests nods:
  the review still happens, but on a diff too large to read carefully.
- Specific (criterion 2): it names a concrete practice (code review) and
  a concrete artifact (the diff), not a vague mood about the technology.
- Defensible (criterion 3): the claim matches how AI coding agents
  actually behave in real work — they generate large diffs fast, and the
  human review step becomes skimming a diff nobody has time to read
  properly. It is not a strawman and it does not collapse on a second look.
- Tight (criterion 4): 93 characters, one sentence, no setup, no list,
  no wind-up. Every word earns its place.
- Memorable (criterion 5): "the diff nobody has time to read" is plain
  words a colleague would repeat. No jargon, no borrowed meme format.

## Candidates
The prep subagent drafted 3 candidates and picked B (this line). The
other two candidates' exact text was not recorded in the workspace files,
so they are not reproduced here — the choice stands on the line above
scoring highest on criteria 1–2 (controversial + specific).

## How it runs
`main.ts` (Node 22+, stdlib-only `node:fs`) writes the line plus one
newline to `/output/entry.txt`. It fails loudly if the line is empty,
blank, or outside 1–199 characters. Deterministic: same bytes on every
run (verified 2x, sha256 recorded above).
