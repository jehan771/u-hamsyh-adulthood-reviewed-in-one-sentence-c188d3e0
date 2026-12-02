// Adulthood, Reviewed in One Sentence — make.fun entry program.
// Writes one single-sentence product review of being an adult
// (21 words, 122 characters, one line) to <MAKEFUN_OUTPUT_DIR>/entry.txt.
// Node 22, stdlib only, no dependencies, no network, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Would not recommend: every Sunday night I dread Monday like a schoolkid, except the homework is bills and I'm the teacher.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
