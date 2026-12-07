import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one sentence, a roast of overhyped AI agents, picked from 18
// candidates by a pairwise knockout scored on the bounty's judge brief, in
// the brief's own order: punch lands on a first read, angle is fresh, every
// word earns its place, tone playful about the hype itself. The roadmap
// reversal is the target's real behaviour — version two is always promised
// to fix everything version one never fixed — and no entry in the field
// uses it. It dodges the crowded angles (toddler with a corporate card,
// for-loop rebrand, Demo Babysitter, 3am email to the biggest client,
// approval loop, shell one-liner, chatbot with a calendar invite).
// Runner-up, beaten in the final on the brief's second criterion (its
// second turn, "still asks you what to do", leans on the crowded
// needs-a-human family; the roadmap reversal is a single sharp turn):
// "Give it one job and it forms a committee of itself, votes unanimously,
// and still asks you what to do."
/*
 * R4 note (2026-12-07): this file was revised in the finisher session; ENTRY and gate unchanged from the R3-reviewed version; only this note was added.
 */
const LINE =
  "The agent's roadmap says version two fixes everything, which is convenient, because version one fixed nothing.";

// Gate self-check, mirroring the house gate (competition.yaml -> Gate):
// the file must be UTF-8 text of 1-160 characters, a single line, a single
// sentence, not only white space.
function verifyLine(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 160) {
    throw new Error(`entry must be 1-160 characters, got ${chars}`);
  }
  if (line.includes("\n") || line.trim().length === 0) {
    throw new Error("entry must be a single non-blank line");
  }
  const sentences = line
    .replace(/["')\]]+$/, "")
    .split(/[.!?]+/)
    .filter((s) => /[A-Za-z0-9]/.test(s));
  if (sentences.length !== 1) {
    throw new Error(`entry must be a single sentence, got ${sentences.length}`);
  }
}

verifyLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
