# TEST_RESULTS.md — u-anhtan7d123-the-office-one-liner-open-0f603e8f

Verified 2026-12-09 ~07:00 WIB by the build coordinator (built-in model), from clean copies of the package. Node v24.22.1 local (grader runs Node 22.23.4; `main.ts` uses only type-strippable TypeScript, no enums/namespaces/parameter properties).

## Entry text (the shipped joke)

> My boss saw me taking my mug home. 'Are you quitting?' For my pay review, I'm bringing a cardboard box.

## Gate check (sealed scorer: UTF-8, 1–280 chars, not only whitespace)

- Characters: **103** (limit 280) — PASS
- Bytes: **103** (pure ASCII) — PASS
- UTF-8 valid: yes — PASS
- Only whitespace: no — PASS
- Trailing newline: none — PASS

## Clean-copy runs (determinism)

Two runs from two separate clean copies of `main.ts` (only the file copied, fresh dirs):

| Run | Command | Exit | sha256 of /output/entry.txt |
|-----|---------|------|------------------------------|
| 1 | `node main.ts` | 0 | `65074a134153952239a55a1428295255889e63fb55deb0674dc002e0787a4317` |
| 2 | `node main.ts` | 0 | `65074a134153952239a55a1428295255889e63fb55deb0674dc002e0787a4317` |

- Byte-identical across both runs (`cmp` PASS) — determinism PASS
- No network, no randomness, no environment reads, no hardcoded paths except the required absolute `/output/entry.txt` output path from RULES.txt
- No secrets in the package

## Judge-critique scores (SolAPI gpt-6.1-sol Mode MAX, pairwise vs 3 strong rivals)

| Round | Entry | Score | Pairwise (vs A standup / B FINAL-folders / C reply-all) |
|-------|-------|-------|----------------------------------------------------------|
| Design | 6 candidates, #1 picked | — | — |
| R1 | v1, 127 chars | 80/100 | W 2 / W 3 / W 1 |
| R2 | v2, 111 chars | 82/100 | W 1 / W 2 / L 1 |
| R3 | v3 (final), 103 chars | **84/100** | **W 2 / W 2 / W 1 — SHIP AS-IS** |

Ceiling noted by the judge: the payoff's destination (cardboard box) is partly foreseeable once "Are you quitting?" is asked; the mug misunderstanding supplies most of the freshness. No further wording change justified ≥3 points. Scores rose every round (80 → 82 → 84), no plateau.

## Package contents

- `main.ts` — entrypoint, writes the joke to `/output/entry.txt`
- `README.md` — badges filled, run/test instructions
- `LICENSE` — MIT
- `TEST_RESULTS.md` — this file
