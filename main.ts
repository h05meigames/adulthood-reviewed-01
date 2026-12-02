// adulthood-reviewed-01 — "Adulthood, Reviewed in One Sentence"
// Node 22 stdlib-only. Writes ONE original, funny one-sentence product
// review of being an adult to /output/entry.txt (fallback: ./output or
// $MAKEFUN_OUTPUT_DIR). Deterministic: the same bytes on every run.
//
// Gate (from the official kit RULES.txt):
//   - /output/entry.txt is UTF-8 text, 1-160 characters, not only whitespace
//   - single line, at most 25 words, plain text, no links/images/line breaks
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// REVISED v2 — fixes real defects in the v1 draft:
//   (1) v1's "bought freedom, received bills, laundry" read like a flat
//       packing list; v2 turns it into one coherent store-review metaphor
//       (freedom as a free trial, bills auto-renewing).
//   (2) v1's "calendar full of meetings about meetings" was a cliché that
//       padded the word count; v2 replaces it with a sharper, more specific
//       image — laundry that respawns overnight.
//   (3) v1 ended on a doubled punchline ("would not recommend, cannot
//       return"); v2 keeps only the review-voice closer, "would not
//       recommend", so the joke lands once, cleanly. 22 words -> 19.
const ENTRY =
  "Adulthood: one star \u2014 freedom was a free trial, bills auto-renew, and the laundry respawns overnight; would not recommend.";

function selfCheck(text) {
  if (typeof text !== "string" || text.trim().length === 0) {
    throw new Error("entry is empty");
  }
  if (text.length > 160) {
    throw new Error(`entry is ${text.length} chars, over the 160-char gate`);
  }
  const words = text.trim().split(/\s+/);
  if (words.length > 25) {
    throw new Error(`entry is ${words.length} words, over the 25-word limit`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  if (/https?:\/\//.test(text)) {
    throw new Error("entry must not contain links");
  }
}

function outputDir() {
  const envDir = process.env.MAKEFUN_OUTPUT_DIR;
  const candidates = envDir ? [envDir, "/output"] : ["/output"];
  for (const dir of candidates) {
    try {
      mkdirSync(dir, { recursive: true });
      return dir;
    } catch {
      // Not writable (e.g. /output in a dev container) — try the next one.
    }
  }
  const local = join(process.cwd(), "output");
  mkdirSync(local, { recursive: true });
  return local;
}

selfCheck(ENTRY);
const dir = outputDir();
writeFileSync(join(dir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${dir}/entry.txt (${ENTRY.length} chars, ${ENTRY.trim().split(/\s+/).length} words)`);
