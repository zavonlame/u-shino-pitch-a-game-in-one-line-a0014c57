// Last Light Inn — a one-line game pitch for make.fun.
// The entry is a single pitch line: it names the game, states its hook,
// and conjures one concrete moment of play (serving breakfast, then
// choosing who lives). The text below is the whole entry, kept as a
// literal so the grader sees exactly what was authored here.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "Last Light Inn: run a bed-and-breakfast for heroes arriving to slay you — serve them breakfast, then decide who lives to check out.";

// The gate allows 1 to 140 characters; this line is 131. Keeping the
// check here means a bad edit fails loudly instead of shipping invalid.
const GATE_MIN = 1;
const GATE_MAX = 140;

function pitchLength(text: string): number {
  return [...text].length;
}

function main(): void {
  const length = pitchLength(PITCH);
  if (length < GATE_MIN || length > GATE_MAX || PITCH.trim().length === 0) {
    throw new Error(`pitch is ${length} chars, outside the 1-140 gate`);
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, PITCH, "utf8");

  // Read it back: what the grader reads must be exactly the pitch above.
  const written = readFileSync(outPath, "utf8");
  if (written !== PITCH) {
    throw new Error("entry.txt does not match the pitch literal");
  }
  console.log(`wrote ${length} chars to ${outPath}`);
}

main();
