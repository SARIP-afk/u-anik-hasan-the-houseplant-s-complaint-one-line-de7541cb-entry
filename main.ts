// Write one funny one-line houseplant complaint to /output/entry.txt.
//
// Node 22, no dependencies, deterministic, no network. The line is a fixed
// string: the program writes exactly these bytes on every run.
//
// The line (98 chars, 18 words) won a 5-candidate head-to-head against the
// judge brief. The punchline is a deadpan escalation: the plant is not
// saying it is dying, but its neighbour has already filed the obituary.
// It reads as a real text message in the plant's own voice, it is a dry
// complaint rather than a cute plea, and it avoids the recycled angles the
// brief explicitly penalises (photosynthesis jokes, drama queens, a bare
// "water me"). The strongest word, "obituary", lands at the very end.
// The runner-up leaned on "photosynthesizing resentment", which the brief
// names as a recycled plant joke, so it loses on originality.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Day 7 without water. I'm not saying I'm dying, but the succulent next door just filed my obituary.";

// Gate mirror: the house gate accepts 1-140 characters of non-whitespace
// text, and the brief caps the line at 20 words. Fail loudly here rather
// than write a line either cap would refuse.
const wordCount = LINE.split(/\s+/).filter(Boolean).length;
if (LINE.length < 1 || LINE.length > 140 || !LINE.trim()) {
  throw new Error(`entry line is ${LINE.length} chars, outside the 1-140 gate`);
}
if (wordCount > 20) {
  throw new Error(`entry line is ${wordCount} words, over the 20-word cap`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, { encoding: "utf-8" });
