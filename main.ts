import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: UNRAVEL — a one-line pitch for an original game.
// ATM: the judge weighs originality first, then clarity, then whether the
// line conjures a concrete moment of play. Yesterday's 15 one-liners all
// lost (294k-576k vs top ~750k-820k), so this line avoids the generic
// genre-pitch pattern entirely: the name IS the mechanic (knitting the
// world), the hook is a trade-off you feel in one sentence (climb higher
// by deleting the ground behind you), and every word earns its place.
// No jargon, no hype, no cliche — just a moment of play an editor can see.
const entry =
  "UNRAVEL: you knit the world as you walk it, and every stitch you pull to climb higher deletes the ground behind you.";

// Gate: the sealed scorer only accepts entry.txt of 1-140 UTF-8 characters,
// not only white space. Refuse to write anything outside the gate rather
// than submit an invalid line. The entry is trimmed first so a stray
// space can never push it over the limit.
const text = entry.trim();
if (text.length < 1 || text.length > 140 || text.trim().length === 0) {
  throw new Error(`entry is ${text.length} characters, outside the 1-140 gate`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), text, "utf8");
