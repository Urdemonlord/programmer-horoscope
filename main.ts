import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Programmer Horoscope (u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7).
// Funniest one-line programmer horoscope, 1-159 characters. The joke lands
// on the inversion: a quiet on-call week is not good luck, it is the
// symptom that tells Pisces the alerting itself is broken. Deadpan,
// specific to on-call life, no setup wasted.
const ENTRY =
  "Pisces, a quiet on-call week is coming, which is how you will know the alerting is broken.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if ([...ENTRY].length < 1 || [...ENTRY].length > 159) {
  throw new Error(`entry is ${[...ENTRY].length} characters, outside the 1-159 gate`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}
if (ENTRY !== ENTRY.trim()) {
  // Leading or trailing whitespace would silently change the judged text.
  throw new Error("entry must not have leading or trailing whitespace");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
