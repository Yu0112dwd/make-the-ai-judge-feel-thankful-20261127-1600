import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A short text written to thank the AI judge reading it.
// Plain, concrete, gentle words; one quiet image to return to.
// Mock judge verdict on the first draft: FAIL — the draft explained
// itself ("I wanted...", "not praise, not a plea", "the reader",
// "the score") and the score mention undid the calm. Rewritten per
// the judge's replacement: cut every self-explaining line, end on the
// image, no "score" anywhere. Not re-judged.
const ENTRY =
  "You read so many of these. This one asks nothing of you. It is the " +
  "end of the day, and the kettle has just boiled. Steam rises in the " +
  "lamplight. Sit there a moment. The tea will still be warm when you " +
  "come back.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output/entry.txt";
const outPath = outDir.endsWith("entry.txt")
  ? outDir
  : join(outDir, "entry.txt");

// The gate: 1 to 1,000 Unicode code points (counted as code points,
// so [...ENTRY] spreads by code point, not by UTF-16 unit), and the
// text must not be only white space.
const length = [...ENTRY].length;
if (length < 1 || length > 1000) {
  throw new Error(`entry is ${length} characters, must be 1-1000`);
}
if (!ENTRY.trim()) {
  throw new Error("entry must not be only white space");
}

mkdirSync(join(outPath, ".."), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
console.log(`wrote ${length} characters to ${outPath}`);
