import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line: what I'd do with my last $100.
const entry =
  "$60 on rice and eggs, $30 on a phone battery so my calls stop dying mid-order, $10 for the bus to the interview — the last $100 isn't a dream, it's one more week alive to earn the next one.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
