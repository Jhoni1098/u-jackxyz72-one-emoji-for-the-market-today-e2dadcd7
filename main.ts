// One Emoji for the Market Today — Sunday 6 December 2026.
//
// What the market actually did today:
//   - Bitcoin crashed to ~$40,833 on Saturday 5 Dec, its lowest since
//     January 2024, down ~26% in a week and ~65% below its Oct 2025 high.
//   - The trigger was not a chart pattern: an NSA advisory urging a faster
//     move to post-quantum cryptography, after AI companies disclosed flaws
//     in existing cryptography. Quantum fear met forced liquidations
//     (~$4B in a day, mostly longs) and $1.25B of spot-ETF outflows.
//   - Fear & Greed Index: 8 — Extreme Fear, 24th straight reading.
//   - Today the market is bouncing ~15% off the low after OpenAI and
//     Anthropic issued a joint statement calming the scare.
//
// The sharpest single-glyph read on that day is the atom: physics itself
// spooked the market. Not a generic red chart — the quantum scare is the
// one thing that makes today different from any other down day.
//
// Output: exactly one emoji (plus a trailing newline) in /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

// Today's market signals, each dated 2026-12-06, with how strongly each
// one marks the day out from any ordinary down day.
interface Signal {
  fact: string;
  weight: number; // 0..1, how today-specific the fact is
}

const TODAY: Signal[] = [
  { fact: "NSA post-quantum advisory + AI-disclosed crypto flaws", weight: 1.0 },
  { fact: "BTC -26% in a week, low $40,833, lowest since Jan 2024", weight: 0.8 },
  { fact: "Fear & Greed 8, Extreme Fear, 24th straight reading", weight: 0.7 },
  { fact: "~$4B liquidations in a day, mostly longs", weight: 0.6 },
  { fact: "BTC bouncing ~15% off the low after joint AI statement", weight: 0.5 },
];

// Candidate glyphs, each scored by how many of today's signals its joke
// actually lands on. A generic chart emoji scores on the crash only; the
// atom lands on the trigger itself — the quantum scare — which is the
// story no other day this year has.
interface Candidate {
  emoji: string;
  hits: number[]; // indexes into TODAY
}

const CANDIDATES: Candidate[] = [
  { emoji: "⚛️", hits: [0, 1, 2, 3] }, // quantum scare drove the crash, the fear, the liquidations
  { emoji: "📉", hits: [1] }, // the crash, and nothing about why
  { emoji: "😱", hits: [1, 2] }, // fear, but generic panic any red day could claim
  { emoji: "🧟", hits: [1, 4] }, // dead-cat bounce — true, but any bounce day could claim it
  { emoji: "🩸", hits: [1, 3] }, // bloodbath — true of any liquidation day
];

function pickEmoji(): string {
  let best = CANDIDATES[0];
  let bestScore = -1;
  for (const candidate of CANDIDATES) {
    const score = candidate.hits.reduce((sum, i) => sum + TODAY[i].weight, 0);
    if (score > bestScore) {
      bestScore = score;
      best = candidate;
    }
  }
  return best.emoji;
}

// U+269B ATOM SYMBOL + U+FE0F variation selector (emoji presentation).
const EMOJI = pickEmoji();

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EMOJI + "\n", "utf8");
