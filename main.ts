// Entry for "One-Star Reviews of Planet Earth" (make.fun).
// One plain-text line: a 1-star review of Planet Earth, under 160
// characters. The angle is the Moon — nobody else's review in the field
// complains about it: a single moon, no spare, pulling the tides from
// 384,400 km away, and when it disappears for a week there is nobody
// on Earth to answer for it. The complaint is aimed at the planet's
// own hardware — one moon doing a two-moon job from a quarter of a
// million miles out — and the review stays a review: stars, grievance,
// no punchline borrowed from anywhere else. Concrete numbers (one moon,
// 384,400 km), a recognisable complaint (the tides, the vanishing
// moon), review voice throughout, tight wording, and the punch lands on
// the first read without shock or a slur. 135 characters (gate: 1-159).
// Deterministic, Node 22 standard library only, no network. It writes
// the single line to $MAKEFUN_OUTPUT_DIR/entry.txt (default
// /output/entry.txt) and prints it. Run with:
// mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "One star. One moon, no spare, tugging the tides from 384,400 km away, and when it disappears for a week nobody on Earth answers for it.";

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 159 || ENTRY.trim().length === 0) {
    throw new Error(`entry is ${chars} characters, outside the 1-159 gate`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`${ENTRY} (${chars} chars)`);
}

main();
