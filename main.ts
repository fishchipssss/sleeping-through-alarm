// Funniest Excuse for Sleeping Through Your Alarm — make.fun bounty entry.
// Writes one spoken excuse, blurted out half asleep, to entry.txt in
// the output directory (MAKEFUN_OUTPUT_DIR, default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised: make the mishearing specific — the alarm is the microwave
// finishing — and land the payoff on the sleeper waiting to be taken
// out, like leftovers. That last image is the laugh, and it still
// sounds like something muttered half asleep.
const entry =
  "Sorry, in my dream the alarm was just the microwave finishing, so I stayed put waiting for someone to take me out.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
